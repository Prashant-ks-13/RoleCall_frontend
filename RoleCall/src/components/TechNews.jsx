import { useEffect, useState } from 'react'
import { isSafeUrl } from '../utils/safeUrl'

const GOOGLE_NEWS_RSS =
  'https://news.google.com/rss/search?q=technology&hl=en-US&gl=US&ceid=US:en'
const FEED_API_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(
  GOOGLE_NEWS_RSS
)}`
const HEADLINE_MAX_LENGTH = 50

const TILE_COLORS = [
  'bg-gradient-to-br from-orange-400 to-orange-500',
  'bg-gradient-to-br from-teal-400 to-teal-500',
  'bg-gradient-to-br from-pink-400 to-pink-500',
  'bg-gradient-to-br from-amber-400 to-amber-500',
  'bg-gradient-to-br from-lime-400 to-lime-500',
]

function truncate(text) {
  return text.length > HEADLINE_MAX_LENGTH
    ? `${text.slice(0, HEADLINE_MAX_LENGTH).trimEnd()}…`
    : text
}

function TechNews() {
  const [articles, setArticles] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let cancelled = false

    fetch(FEED_API_URL)
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return
        if (data.status !== 'ok' || !Array.isArray(data.items)) {
          throw new Error('Unexpected response shape')
        }
        setArticles(data.items.filter((item) => isSafeUrl(item.link)).slice(0, 5))
        setStatus('success')
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="flex h-full flex-col gap-3 rounded-2xl bg-white p-4 shadow-xl dark:bg-gray-800">
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-400 text-sm">
          🔥
        </span>
        <h2 className="text-lg font-extrabold tracking-tight text-gray-800 dark:text-gray-100">
          Latest Tech News
        </h2>
      </div>

      {status === 'loading' && (
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Loading headlines...
        </p>
      )}

      {status === 'error' && (
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Couldn't load tech news right now. Please check back later.
        </p>
      )}

      {status === 'success' &&
        articles.map((article, index) => (
          <a
            key={article.link}
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`block rounded-xl p-4 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02] hover:shadow-xl ${
              TILE_COLORS[index % TILE_COLORS.length]
            }`}
          >
            {truncate(article.title)}
          </a>
        ))}
    </div>
  )
}

export default TechNews
