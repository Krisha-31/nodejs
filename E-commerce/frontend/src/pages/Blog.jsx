import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { BLOG_CATEGORIES, BLOG_POSTS, BLOG_TAGS } from '../assets/shopData'

function TagIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="blog-tag-icon"
    >
      <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z" />
    </svg>
  )
}

export default function Blog() {
  const { slug } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const activeTag = searchParams.get('tag') || ''

  const [addedCommentsByPost, setAddedCommentsByPost] = useState({})
  const [authorName, setAuthorName] = useState('')
  const [authorEmail, setAuthorEmail] = useState('')
  const [commentBody, setCommentBody] = useState('')
  const [commentSuccess, setCommentSuccess] = useState(false)

  const activePost = useMemo(
    () => (slug ? BLOG_POSTS.find((p) => p.slug === slug) : null),
    [slug],
  )

  const visiblePosts = useMemo(() => {
    if (!activeTag) return BLOG_POSTS
    return BLOG_POSTS.filter((post) => post.tags.includes(activeTag))
  }, [activeTag])

  const recentUserComments = useMemo(() => {
    const entries = []
    BLOG_POSTS.forEach((post) => {
      const added = addedCommentsByPost[post.id] || []
      added.forEach((c) => {
        entries.push({ ...c, postTitle: post.fullTitle, postSlug: post.slug })
      })
    })
    return entries
  }, [addedCommentsByPost])

  const getCommentsForPost = (post) => {
    const extra = addedCommentsByPost[post.id] || []
    return {
      count: post.commentsCount + extra.length,
      items: [...post.initialComments, ...extra],
    }
  }

  const handleTagClick = (tag) => {
    const next = new URLSearchParams(searchParams)
    if (activeTag === tag) {
      next.delete('tag')
    } else {
      next.set('tag', tag)
    }
    const qs = next.toString()
    navigate(qs ? `/blog?${qs}` : '/blog')
  }

  const handleCommentSubmit = (e, postId) => {
    e.preventDefault()
    if (!authorName.trim() || !commentBody.trim()) return

    const newComment = {
      id: `user-${Date.now()}`,
      author: authorName.trim(),
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
      }),
      text: commentBody.trim(),
    }

    setAddedCommentsByPost((prev) => ({
      ...prev,
      [postId]: [...(prev[postId] || []), newComment],
    }))
    setAuthorName('')
    setAuthorEmail('')
    setCommentBody('')
    setCommentSuccess(true)
  }

  return (
    <>
      <Header />

      <div className="container">
        <div className="breadcrumbs-bar">
          <Link to="/">Home</Link>
          <span> &gt; </span>
          {activePost ? (
            <>
              <Link to="/blog">Blog</Link>
              <span> &gt; </span>
              <span>{activePost.fullTitle}</span>
            </>
          ) : (
            <span>Blog</span>
          )}
        </div>

        <div className="blog-layout">
          <aside className="blog-sidebar">
            <div className="blog-sidebar-block">
              <h2 className="blog-sidebar-heading">Categories</h2>
              <ul className="blog-categories-list">
                {BLOG_CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link to={`/collection?category=${cat.slug}`}>
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="blog-sidebar-block">
              <h2 className="blog-sidebar-heading">Blog Comments</h2>
              {recentUserComments.length > 0 ? (
                <ul className="blog-sidebar-comments">
                  {recentUserComments.map((comment) => (
                    <li key={comment.id}>
                      <strong>{comment.author}</strong> on{' '}
                      <Link to={`/blog/${comment.postSlug}`}>
                        {comment.postTitle}
                      </Link>
                      <p>{comment.text}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="blog-comments-spacer" />
              )}
            </div>

            <div className="blog-sidebar-block">
              <h2 className="blog-sidebar-heading">Blog Tags</h2>
              <div className="blog-tags-list">
                {BLOG_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={`blog-tag-item ${activeTag === tag ? 'active' : ''}`}
                    onClick={() => handleTagClick(tag)}
                  >
                    <TagIcon />
                    <span>{tag}</span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <main className="blog-main">
            {activePost ? (
              <article className="blog-article-detail">
                <div className="blog-article-hero">
                  <img
                    src={activePost.image}
                    alt={activePost.fullTitle}
                  />
                </div>

                <h1 className="blog-article-detail-title">
                  {activePost.fullTitle}
                </h1>

                <div className="blog-post-meta">
                  <span className="blog-post-date">{activePost.date}</span>
                  <span className="blog-post-comments">
                    {getCommentsForPost(activePost).count} COMMENTS
                  </span>
                </div>

                <div className="blog-article-body">
                  {activePost.content.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="blog-article-tags-row">
                  <span>Tags:</span>
                  {activePost.tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className="blog-tag-item"
                      onClick={() => handleTagClick(tag)}
                    >
                      <TagIcon />
                      <span>{tag}</span>
                    </button>
                  ))}
                </div>

                <section className="blog-comments-section">
                  <h2 className="blog-sidebar-heading">
                    Comments ({getCommentsForPost(activePost).count})
                  </h2>

                  {getCommentsForPost(activePost).items.length > 0 && (
                    <div className="blog-comments-list">
                      {getCommentsForPost(activePost).items.map((item) => (
                        <div key={item.id} className="blog-comment-card">
                          <div className="blog-comment-meta">
                            <strong>{item.author}</strong>
                            <span>{item.date}</span>
                          </div>
                          <p>{item.text}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <form
                    className="blog-comment-form"
                    onSubmit={(e) => handleCommentSubmit(e, activePost.id)}
                  >
                    <h3>Leave a Comment</h3>
                    <div className="blog-comment-inputs">
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        value={authorName}
                        onChange={(e) => {
                          setAuthorName(e.target.value)
                          setCommentSuccess(false)
                        }}
                      />
                      <input
                        type="email"
                        required
                        placeholder="Your email"
                        value={authorEmail}
                        onChange={(e) => {
                          setAuthorEmail(e.target.value)
                          setCommentSuccess(false)
                        }}
                      />
                    </div>
                    <textarea
                      required
                      rows={4}
                      placeholder="Write your comment..."
                      value={commentBody}
                      onChange={(e) => {
                        setCommentBody(e.target.value)
                        setCommentSuccess(false)
                      }}
                    />
                    <div className="blog-comment-actions">
                      <button type="submit" className="btn-accent blog-read-more">
                        Post Comment
                      </button>
                      <Link to="/blog" className="blog-back-link">
                        ← Back to Blog
                      </Link>
                    </div>
                    {commentSuccess && (
                      <p className="blog-comment-success">
                        Your comment has been posted.
                      </p>
                    )}
                  </form>
                </section>
              </article>
            ) : (
              <>
                {activeTag && (
                  <div className="active-filters-bar">
                    <button
                      type="button"
                      className="filter-chip"
                      onClick={() => setSearchParams({})}
                    >
                      Tag: {activeTag} ×
                    </button>
                  </div>
                )}

                <div className="blog-posts-list">
                  {visiblePosts.map((post) => {
                    const commentCount = getCommentsForPost(post).count
                    return (
                      <article key={post.id} className="blog-post-card">
                        <Link
                          to={`/blog/${post.slug}`}
                          className="blog-post-thumb"
                        >
                          <img src={post.image} alt={post.fullTitle} />
                        </Link>

                        <div className="blog-post-content">
                          <h2 className="blog-post-title">
                            <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                          </h2>

                          <p className="blog-post-excerpt">{post.excerpt}</p>

                          <div className="blog-post-meta">
                            <span className="blog-post-date">{post.date}</span>
                            <Link
                              to={`/blog/${post.slug}`}
                              className="blog-post-comments"
                            >
                              {commentCount} COMMENTS
                            </Link>
                          </div>

                          <Link
                            to={`/blog/${post.slug}`}
                            className="btn-accent blog-read-more"
                          >
                            Read More
                          </Link>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </>
  )
}