'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { categoryLabel, relativeTime, coverImageUrl, fallbackCoverImage } from '@/lib/site'
import styles from './Stories.module.css'

function Meta({ blog }) {
  return (
    <div className={`meta ${styles.metaRow}`}>
      <span className="time">{relativeTime(blog.published_at || blog.created_at)}</span>
      <span className="sep">|</span>
      <Link href={`/category/${blog.category}`}>{categoryLabel(blog.category)}</Link>
    </div>
  )
}

function absoluteUrl(value) {
  if (!value) return null
  try {
    return new URL(value, window.location.href).href
  } catch {
    return value
  }
}

export default function BlogCard({ blog, variant = 'card' }) {
  const href = `/blogs/${blog.slug}`
  const showImage = variant === 'lead' || variant === 'card'
  const src = coverImageUrl(blog.cover_image_url)
  const fb = fallbackCoverImage()
  const imgRef = useRef(null)

  useEffect(() => {
    if (!imgRef.current || !fb || !blog.cover_image_url) return
    const timer = setTimeout(() => {
      const img = imgRef.current
      if (!img || img.complete) return
      const fallback = absoluteUrl(fb)
      if (img.src !== fallback) img.src = fallback
    }, 3000)
    return () => clearTimeout(timer)
  }, [src, fb, blog.cover_image_url])

  const handleError = (e) => {
    const img = e.currentTarget
    const fallback = absoluteUrl(fb)
    if (!fallback) return
    if (img.src !== fallback) img.src = fallback
  }

  return (
    <article className={`${styles.card} ${styles[variant]}`}>
      {showImage && src && (
        <Link href={href} className={styles.cardMedia} tabIndex={-1} aria-hidden="true">
          <img
            ref={imgRef}
            src={src}
            alt={blog.title}
            loading={variant === 'lead' ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={handleError}
          />
        </Link>
      )}
      <div className={styles.cardBody}>
        {blog.is_breaking && variant === 'lead' && (
          <span className="breakingChip" style={{ marginBottom: 8 }}>Breaking</span>
        )}
        <h3 className={styles.cardTitle}>
          <Link href={href}>{blog.title}</Link>
        </h3>
        {blog.excerpt && variant !== 'compact' && variant !== 'small' && (
          <p className={styles.cardExcerpt}>{blog.excerpt}</p>
        )}
        <Meta blog={blog} />
      </div>
    </article>
  )
}
