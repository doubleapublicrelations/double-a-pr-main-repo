'use client'

import { useActionState, useState } from 'react'
import Link from 'next/link'
import { CATEGORIES } from '@/lib/site'
import pageStyles from '@/app/dashboard/DashboardPage.module.css'
import styles from './BlogForm.module.css'

const STATUS_LABEL = {
  draft: 'Draft',
  pending: 'Pending review',
  published: 'Published',
  rejected: 'Rejected',
}

export default function BlogForm({ mode, action, blog = null, isAdmin = false }) {
  const [state, formAction, pending] = useActionState(action, null)
  const [fileName, setFileName] = useState('')

  return (
    <form action={formAction}>
      {blog?.id && <input type="hidden" name="id" value={blog.id} />}
      {state?.error && (
        <div className="alert alertError" role="alert">{state.error}</div>
      )}
      {state?.success && (
        <div className="alert alertSuccess" role="status">{state.success}</div>
      )}

      <label className="field">
        <span>Headline</span>
        <input
          className="input"
          type="text"
          name="title"
          defaultValue={blog?.title || ''}
          required
          maxLength={200}
          placeholder="Say what happened, in one line"
          autoFocus={!blog}
        />
      </label>

      <div className={styles.grid2}>
        <label className="field">
          <span>Category</span>
          <select className="select" name="category" defaultValue={blog?.category || 'blog'}>
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>{c.label}</option>
            ))}
          </select>
        </label>

        {isAdmin && (
          <label className="field">
            <span>Status</span>
            <select className="select" name="status" defaultValue={blog?.status || 'published'}>
              {['draft', 'pending', 'published', 'rejected'].map((s) => (
                <option key={s} value={s}>{STATUS_LABEL[s]}</option>
              ))}
            </select>
          </label>
        )}
      </div>

      <label className="field">
        <span>
          Summary / excerpt <span className="hint">— shown in previews and social shares</span>
        </span>
        <textarea
          className="textarea"
          name="excerpt"
          defaultValue={blog?.excerpt || ''}
          rows={2}
          maxLength="500"
          placeholder="One or two sentences that summarise the blog"
          style={{ minHeight: 80 }}
        />
      </label>

      <label className="field">
        <span>Blog body</span>
        <span className={styles.fieldHint}>
          Each new line becomes a paragraph. No HTML needed.
        </span>
        <textarea
          className="textarea big"
          name="content"
          defaultValue={blog?.content || ''}
          required
          placeholder={'Write the opening paragraph…\n\nThen a new paragraph begins after a blank line.'}
        />
      </label>

      <div className={styles.grid2}>
        <label className="field">
          <span>
            Cover image{' '}
            {blog?.cover_image_url && <span className="hint">— leave empty to keep current</span>}
          </span>
          <input className="input" type="file" name="cover_file" accept="image/*" onChange={(e) => setFileName(e.target.files?.[0]?.name || '')} />
          <span className={styles.fieldHint}>JPG, PNG, WebP or GIF, up to 5 MB.</span>
          {fileName && (
            <span className={styles.selectedFile}>Selected: {fileName}</span>
          )}
          {blog?.cover_image_url && (
            <img
              src={blog.cover_image_url}
              alt="Current cover"
              style={{ width: '100%', maxWidth: 280, aspectRatio: '16 / 9', objectFit: 'cover', borderRadius: 8, marginTop: 8, display: 'block' }}
            />
          )}
        </label>
        <label className="field">
          <span>…or image URL</span>
          <input
            className="input"
            type="url"
            name="cover_url"
            defaultValue={blog?.cover_image_url && /^https?:/.test(blog.cover_image_url) ? blog.cover_image_url : ''}
            placeholder="https://…"
          />
        </label>
      </div>

      <div className={styles.actions}>
        {mode === 'create' && isAdmin ? (
          <button className={`${pageStyles.btn} ${pageStyles.btnPrimary}`} type="submit" name="intent" value="published" disabled={pending}>
            {pending ? 'Publishing…' : 'Publish'}
          </button>
        ) : (
          <button className={`${pageStyles.btn} ${pageStyles.btnSecondary}`} type="submit" name="intent" value="draft" disabled={pending}>
            {pending ? 'Saving…' : mode === 'create' ? 'Save draft' : 'Save changes'}
          </button>
        )}
        {mode === 'create' && !isAdmin && (
          <button className={`${pageStyles.btn} ${pageStyles.btnPrimary}`} type="submit" name="intent" value="pending" disabled={pending}>
            {pending ? 'Saving…' : 'Save & submit for review'}
          </button>
        )}
        <Link href="/dashboard" className={`${pageStyles.btn} ${pageStyles.btnGhost}`}>
          Cancel
        </Link>
        {blog && (
          <span className={styles.statusNote}>
            Status: <strong>{STATUS_LABEL[blog.status] || blog.status}</strong>
          </span>
        )}
      </div>
    </form>
  )
}
