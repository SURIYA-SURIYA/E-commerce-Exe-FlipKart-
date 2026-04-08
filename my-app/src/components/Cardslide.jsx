import React, { useEffect, useRef, useState } from "react";

// CardSlider.jsx
// A responsive, professional multi-card slider component styled with Tailwind CSS.
// Place your images in the public/images folder and pass file names in the `items` array below
// Usage: import CardSlider from './CardSlider' and include <CardSlider /> in your page.

export default function CardSlider({ items }) {
  // fallback sample items when none provided
  const sample = [
    {
      id: 1,
      title: "Wireless Headphones",
      price: "₹2,499",
      rating: 4.5,
      img: "/Images/headphone.jpg",
      tag: "Best Seller",
    },
    {
      id: 2,
      title: "Smart Watch Series 6",
      price: "₹7,999",
      rating: 4.2,
      img: "/Images/smartwatch.jpg",
      tag: "New",
    },
    {
      id: 3,
      title: "Portable Bluetooth Speaker",
      price: "₹1,299",
      rating: 4.4,
      img: "/Images/speaker.jpg",
      tag: "Limited",
    },
    {
      id: 4,
      title: "Dell Keyboard",
      price: "₹999",
      rating: 4.0,
      img: "/Images/keyboard.jpg",
      tag: "Deal",
    },
    {
      id: 5,
      title: "Hp Laptop",
      price: "₹3,199",
      rating: 4.6,
      img: "/Images/laptop.jpg",
      tag: "Trending",
    },
  ]

  const cards = items && items.length ? items : sample
  const [currentIndex, setCurrentIndex] = useState(0) // index of first visible card
  const [perView, setPerView] = useState(4)
  const containerRef = useRef(null)
  const autoplayRef = useRef(null)

  // determine how many cards to show based on width
  useEffect(() => {
    function onResize() {
      const w = window.innerWidth
      if (w < 640) setPerView(1)
      else if (w < 1024) setPerView(2)
      else if (w < 1280) setPerView(3)
      else setPerView(4)
    }
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const maxIndex = Math.max(0, cards.length - perView)

  // autoplay
  useEffect(() => {
    autoplayRef.current = () => {
      setCurrentIndex((idx) => (idx >= maxIndex ? 0 : idx + 1))
    }
  }, [maxIndex])

  useEffect(() => {
    const play = () => autoplayRef.current()
    const id = setInterval(play, 3500)
    return () => clearInterval(id)
  }, [])

  function goPrev() {
    setCurrentIndex((i) => Math.max(0, i - 1))
  }
  function goNext() {
    setCurrentIndex((i) => (i >= maxIndex ? 0 : i + 1))
  }

  // compute transform percentage for translateX
  const translatePercent = (currentIndex * 100) / perView

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl md:text-2xl font-semibold text-center">Electronics products</h2>
        <div className="flex items-center gap-2">
          <button onClick={goPrev} aria-label="previous" className="p-2 rounded-lg shadow hover:shadow-md bg-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button onClick={goNext} aria-label="next" className="p-2 rounded-lg shadow hover:shadow-md bg-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="relative">
        <div className="overflow-hidden rounded-2xl" ref={containerRef}>
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${translatePercent}%)` }}
          >
            {cards.map((card) => (
              <article
                key={card.id}
                className={`flex-shrink-0 px-3 pb-6 w-1/${perView} md:w-1/${perView}`} // width will be overridden by inline style below
                style={{ width: `${100 / perView}%` }}
              >
                <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden h-full flex flex-col">
                  <div className="relative h-44 md:h-48 lg:h-52 w-full">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="w-full h-full object-cover"
                      onError={(e) => (e.currentTarget.src = '/images/placeholder.png')}
                    />
                    {card.tag && (
                      <span className="absolute top-3 left-3 bg-yellow-400 text-xs font-semibold px-2 py-1 rounded">{card.tag}</span>
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="text-sm md:text-base font-medium line-clamp-2">{card.title}</h3>
                    <div className="mt-2 flex items-center justify-between">
                      <div>
                        <p className="text-lg font-semibold">{card.price}</p>
                        <p className="text-xs text-gray-500">Free delivery</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{card.rating} ★</p>
                        <p className="text-xs text-gray-400">(1.2k)</p>
                      </div>
                    </div>

                    <div className="mt-4">
                      <button className="w-full text-sm py-2 rounded-lg border border-gray-200 hover:bg-gray-50">Add to cart</button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Indicators */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-10 h-2 rounded-full ${idx === currentIndex ? 'bg-gray-800' : 'bg-gray-300'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

// If you want to test this component directly, you can render it with the sample data below (uncomment):

// const TestPage = () => <CardSlider />
// export default TestPage
