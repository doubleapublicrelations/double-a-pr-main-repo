/** Blog cover image storage helpers. */

import crypto from 'node:crypto'
import { getSupabaseAdmin } from '@/lib/db'

const COVER_BUCKET = 'blog-covers'
export const MAX_COVER_BYTES = 5 * 1024 * 1024
const COVER_EXTENSIONS = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
}

let bucketReady = false

export function isBlogCoverFile(file) {
  return Boolean(
    file &&
      typeof file !== 'string' &&
      typeof file.arrayBuffer === 'function' &&
      file.size > 0
  )
}

export function validateBlogCoverFile(file) {
  if (!isBlogCoverFile(file)) return 'Choose an image file to upload.'
  if (!COVER_EXTENSIONS[file.type]) return 'Upload a JPG, PNG, WebP or GIF image.'
  if (file.size > MAX_COVER_BYTES) return 'Cover image must be 5 MB or smaller.'
  return null
}

async function ensureCoverBucket() {
  if (bucketReady) return
  const supabase = getSupabaseAdmin()
  const { data: buckets, error: listError } = await supabase.storage.listBuckets()
  if (listError) throw new Error(`Could not check image storage: ${listError.message}`)
  if (buckets?.some((bucket) => bucket.name === COVER_BUCKET)) {
    bucketReady = true
    return
  }

  const { error } = await supabase.storage.createBucket(COVER_BUCKET, {
    public: true,
    allowedMimeTypes: Object.keys(COVER_EXTENSIONS),
    fileSizeLimit: MAX_COVER_BYTES,
  })
  if (error && !/already exists|duplicate/i.test(error.message || '')) {
    throw new Error(`Could not prepare image storage: ${error.message}`)
  }
  bucketReady = true
}

export async function uploadBlogCover(file) {
  const problem = validateBlogCoverFile(file)
  if (problem) throw new Error(problem)

  await ensureCoverBucket()

  const extension = COVER_EXTENSIONS[file.type]
  const path = `${crypto.randomUUID()}.${extension}`
  const bytes = Buffer.from(await file.arrayBuffer())
  const supabase = getSupabaseAdmin()
  const { error } = await supabase.storage.from(COVER_BUCKET).upload(path, bytes, {
    contentType: file.type,
    upsert: false,
    cacheControl: '31536000',
  })
  if (error) throw new Error(`Could not upload the cover image: ${error.message}`)

  const { data } = supabase.storage.from(COVER_BUCKET).getPublicUrl(path)
  return { url: data.publicUrl, path }
}

export async function deleteBlogCoverByUrl(url) {
  if (!url) return
  const marker = `/storage/v1/object/public/${COVER_BUCKET}/`
  const value = String(url)
  const markerIndex = value.indexOf(marker)
  if (markerIndex === -1) return
  const path = decodeURIComponent(value.slice(markerIndex + marker.length).split('?')[0])
  if (!path) return

  try {
    await getSupabaseAdmin().storage.from(COVER_BUCKET).remove([path])
  } catch {
    // Cover cleanup should never block saving or deleting a blog.
  }
}
