import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { FaChevronLeft, FaChevronRight, FaQuoteLeft } from 'react-icons/fa'
import successStories from '../data/successStories.json'

function SuccessStoryCarousel() {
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
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-8">
          {successStories.map((story) => (
            <div
              key={story.name}
              className="flex-none basis-full md:basis-[calc((100%-2rem)/2)]"
            >
              <div className="flex h-full flex-col rounded-xl bg-sky-100 p-8 shadow-lg">
                <FaQuoteLeft className="mb-4 text-2xl text-mist-500" />
                <p className="text-gray-700 italic">"{story.quote}"</p>
                <div className="mt-6 border-t border-sky-200 pt-4">
                  <p className="font-bold text-gray-800">{story.name}</p>
                  <p className="text-sm text-gray-600">
                    {story.from} &rarr; {story.to}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={scrollPrev}
        disabled={!canScrollPrev}
        aria-label="Previous success stories"
        className="absolute left-0 top-1/2 flex h-10 w-10 -translate-x-4 -translate-y-1/2 items-center justify-center rounded-full bg-white text-mist-600 shadow-md transition hover:bg-mist-50 disabled:opacity-30 dark:bg-gray-800 dark:text-mist-300 dark:hover:bg-gray-700"
      >
        <FaChevronLeft />
      </button>
      <button
        type="button"
        onClick={scrollNext}
        disabled={!canScrollNext}
        aria-label="Next success stories"
        className="absolute right-0 top-1/2 flex h-10 w-10 translate-x-4 -translate-y-1/2 items-center justify-center rounded-full bg-white text-mist-600 shadow-md transition hover:bg-mist-50 disabled:opacity-30 dark:bg-gray-800 dark:text-mist-300 dark:hover:bg-gray-700"
      >
        <FaChevronRight />
      </button>
    </div>
  )
}

export default SuccessStoryCarousel
