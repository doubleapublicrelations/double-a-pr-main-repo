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

export default function BlogCard({ blog, variant = 'card' }) {
  const href = `/blogs/${blog.slug}`
  const showImage = variant === 'lead' || variant === 'card'
  const hasCover = Boolean(blog.cover_image_url)
  const src = hasCover ? coverImageUrl(blog.cover_image_url) : null
  const fb = fallbackCoverImage()
  const imgRef = useRef(null)

  useEffect(() => {
    if (!imgRef.current || !fb || !hasCover) return
    const timer = setTimeout(() => {
      if (imgRef.current && !imgRef.current.complete && imgRef.current.src !== fb) {
        imgRef.current.src = fb
      }
    }, 3000)
    return () => clearTimeout(timer)
  }, [src, fb, hasCover])

  return (
    <article className={`${styles.card} ${styles[variant]}`}>
      {showImage && hasCover && src && (
        <Link href={href} className={styles.cardMedia} tabIndex={-1} aria-hidden="true">
          <img ref={imgRef} src={src} alt={blog.title} loading={variant === 'lead' ? 'eager' : 'lazy'} referrerPolicy="no-referrer" onError={(e) => { if (fb && e.target.src !== fb) e.target.src = fb }} />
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
