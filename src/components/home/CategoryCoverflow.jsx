import React, { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { LeftOutlined, RightOutlined } from '@ant-design/icons'
import './CategoryCoverflow.css'

const coverflowItems = [
  {
    id: 'bridal-chokers',
    label: 'Bridal Chokers',
    image: '/images/cat-6.png',
    position: 'center 42%',
    to: '/products',
  },
  {
    id: 'earrings',
    label: 'Earrings',
    image: '/images/cat-4.png',
    position: 'center 50%',
    to: '/products',
  },
  {
    id: 'bangles-kadas',
    label: 'Bangles & Kadas',
    image: '/images/cat-3.png',
    position: 'center 42%',
    to: '/products',
  },
  {
    id: 'all-rings',
    label: 'All Rings',
    image: '/images/cat-1.png',
    position: 'center 62%',
    to: '/products',
  },
  {
    id: 'polki-necklaces',
    label: 'Polki Necklaces',
    image: '/images/cat-5.png',
    position: 'center 54%',
    to: '/products',
  },
  {
    id: 'brooches-pins',
    label: 'Brooches & Pins',
    image: '/images/cat-2.png',
    position: 'center 46%',
    to: '/products',
  },
  {
    id: 'all-categories',
    label: 'All Categories',
    image: '/images/prod-4.jpg',
    position: 'center 38%',
    to: '/products',
  },
]

const getCircularOffset = (index, active, total) => {
  let diff = index - active
  if (diff > total / 2) diff -= total
  if (diff < -total / 2) diff += total
  return diff
}

const getSlotClass = (offset) => {
  if (offset === 0) return 'msj-cf-slot--center'
  if (offset === -1) return 'msj-cf-slot--left-1'
  if (offset === 1) return 'msj-cf-slot--right-1'
  if (offset === -2) return 'msj-cf-slot--left-2'
  if (offset === 2) return 'msj-cf-slot--right-2'
  return offset < 0 ? 'msj-cf-slot--hidden-left' : 'msj-cf-slot--hidden-right'
}

const CategoryCoverflow = () => {
  const total = coverflowItems.length
  const [activeIndex, setActiveIndex] = useState(3) // Starts on "ALL RINGS" centered
  const [paused, setPaused] = useState(false)
  const dragStartX = useRef(null)
  const navigate = useNavigate()

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total)
  }, [total])

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }
    const timer = setInterval(goNext, 4200)
    return () => clearInterval(timer)
  }, [paused, goNext])

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX
  }

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return
    const delta = e.clientX - dragStartX.current
    dragStartX.current = null
    if (Math.abs(delta) > 45) {
      if (delta > 0) goPrev()
      else goNext()
    }
  }

  const handleCardClick = (index, offset, to) => {
    if (offset === 0) {
      navigate(to)
    } else {
      setActiveIndex(index)
    }
  }

  return (
    <section
      className="msj-cf-section"
      aria-label="Shop by Categories"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setPaused(false)
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') goPrev()
        if (e.key === 'ArrowRight') goNext()
      }}
      tabIndex={0}
    >
      <div className="msj-cf-header">
        <h2 className="msj-cf-title">Shop by Categories</h2>
      </div>

      <div className="msj-cf-viewport">
        <button
          type="button"
          onClick={goPrev}
          className="msj-cf-arrow msj-cf-arrow--prev"
          aria-label="Previous category"
        >
          <LeftOutlined />
        </button>

        <div
          className="msj-cf-track"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          {coverflowItems.map((item, index) => {
            const offset = getCircularOffset(index, activeIndex, total)
            const slotClass = getSlotClass(offset)
            const isCenter = offset === 0

            return (
              <div
                key={item.id}
                className={`msj-cf-slot ${slotClass}`}
                onClick={() => handleCardClick(index, offset, item.to)}
                role="button"
                tabIndex={isCenter ? 0 : -1}
                aria-label={isCenter ? `Explore ${item.label}` : `Center ${item.label}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleCardClick(index, offset, item.to)
                  }
                }}
              >
                <div className="msj-cf-card">
                  <img
                    src={item.image}
                    alt={item.label}
                    className="msj-cf-img"
                    style={{ objectPosition: item.position }}
                    draggable={false}
                    loading="lazy"
                  />
                  <div className="msj-cf-scrim" aria-hidden="true" />
                  <span className="msj-cf-label">{item.label}</span>
                </div>

                {/* Glossy Mirror Reflection Below Card */}
                <div className="msj-cf-reflection" aria-hidden="true">
                  <img
                    src={item.image}
                    alt=""
                    className="msj-cf-reflection-img"
                    style={{ objectPosition: item.position }}
                    draggable={false}
                    loading="lazy"
                  />
                </div>
              </div>
            )
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          className="msj-cf-arrow msj-cf-arrow--next"
          aria-label="Next category"
        >
          <RightOutlined />
        </button>

        {/* Minimal Gold Indicator Dots */}
        <div className="msj-cf-dots" aria-label="Category slides">
          {coverflowItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`msj-cf-dot ${index === activeIndex ? 'msj-cf-dot--active' : ''}`}
              aria-label={`Show ${item.label}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategoryCoverflow
