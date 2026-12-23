'use client'

import { fallbackCoverImage } from '@/lib/site'

function absoluteUrl(value) {
  if (!value) return null
  try {
    return new URL(value, window.location.href).href
  } catch {
    return value
  }
}

export default function CoverImage({ src, alt, className, loading = 'lazy', width, height }) {
  const fb = fallbackCoverImage()
  const initialSrc = src || fb

  const handleError = (e) => {
    const img = e.currentTarget
    const fallback = absoluteUrl(fb)
    if (!fallback) return
    if (img.src !== fallback) img.src = fallback
  }

  return (
    <img
      src={initialSrc}
      alt={alt}
      className={className}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={handleError}
      {...(width ? { width } : {})}
      {...(height ? { height } : {})}
    />
  )
}
