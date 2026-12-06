import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import JobListing from './JobListing'
import { fetchJobs } from '../api/jobs'

function JobCarousel() {
  const [autoplay] = useState(() =>
    Autoplay({ delay: 3000, stopOnInteraction: false })
  )
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: 'start',
      slidesToScroll: 1,
      loop: true,
    },
    [autoplay]
  )
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [jobs, setJobs] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let cancelled = false

    fetchJobs({ page: 0, size: 12 })
      .then((data) => {
        if (cancelled) return
        setJobs(data.content)
        setStatus('success')
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [])

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  const onSelect = useCallback((api) => {
    setCanScrollPrev(api.canScrollPrev())
    setCanScrollNext(api.canScrollNext())
  }, [])

  useEffect(() => {
    if (!emblaApi) return
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads emblaApi's initial scroll state once on mount, per Embla's documented usage
    onSelect(emblaApi)
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
  }, [emblaApi, onSelect])

  return (
    <section className="bg-mist-50 px-4 py-10 dark:bg-gray-900">
      <div className="container-xl lg:container m-auto">
        <h2 className="text-3xl font-bold text-mist-600 mb-6 text-center dark:text-mist-300">
          Recent Jobs
        </h2>

        {status === 'loading' && (
          <p className="text-center text-gray-500 dark:text-gray-400">
            Loading jobs...
          </p>
        )}
        {status === 'error' && (
          <p className="text-center text-gray-500 dark:text-gray-400">
            Couldn't load jobs right now. Please check back later.
          </p>
        )}

        {status === 'success' && (
          <div className="relative">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex gap-6">
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    className="flex-none basis-full lg:basis-[calc((100%-3rem)/3)]"
                  >
                    <JobListing job={job} />
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              aria-label="Previous jobs"
              className="absolute left-0 top-1/2 flex h-10 w-10 -translate-x-4 -translate-y-1/2 items-center justify-center rounded-full bg-white text-mist-600 shadow-md transition hover:bg-mist-50 disabled:opacity-30 dark:bg-gray-800 dark:text-mist-300 dark:hover:bg-gray-700"
            >
              <FaChevronLeft />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              disabled={!canScrollNext}
              aria-label="Next jobs"
              className="absolute right-0 top-1/2 flex h-10 w-10 translate-x-4 -translate-y-1/2 items-center justify-center rounded-full bg-white text-mist-600 shadow-md transition hover:bg-mist-50 disabled:opacity-30 dark:bg-gray-800 dark:text-mist-300 dark:hover:bg-gray-700"
            >
              <FaChevronRight />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default JobCarousel
