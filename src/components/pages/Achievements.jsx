import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightOutlined, TrophyOutlined } from '@ant-design/icons'
import './Achievements.css'

const recognitions = [
  {
    year: '2023',
    title: 'Polki Bangle/Bracelet of the year',
    description:
      "At the 2023 Jewellery Eminence Awards, Maa Satti Jewels secured the Polki Bangle/Bracelet of the Year title for a design that epitomizes 'modern heritage' and 'silent luxury.'",
    image: '/images/achievement-2023.jpg',
    imageAlt: 'Maa Satti Jewels receiving a Jewellery Eminence Award in 2023',
  },
  {
    year: '2024',
    title: 'JEA Polki Bangle/Bracelet',
    description:
      'The 2024 Jewellery Eminence Awards honored a Polki Bangle that defines the new era of "Architectural Heritage," shifting from the regal silhouettes of the past toward a more fluid, structural form.',
    image: '/images/achievement-2024.jpg',
    imageAlt: 'The Maa Satti Jewels team at the 2024 Jewellery Eminence Awards',
  },
  {
    year: '2025',
    title: 'Polki Necklace of the Year',
    description:
      'The 2025 Jewellery Eminence Awards honored the Polki Necklace of the Year for a design that transcends traditional boundaries, shifting from structural rigidity toward "Fluid Heritage."',
    image: '/images/achievement-2025.jpg',
    imageAlt: 'Maa Satti Jewels receiving the 2025 Polki Necklace award',
  },
]

const Achievements = () => {
  const cardsRef = useRef(null)

  useEffect(() => {
    const cards = Array.from(
      cardsRef.current?.querySelectorAll('[data-award-card]') || []
    )

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      cards.forEach((card) => card.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -5% 0px' }
    )

    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#342d2a]">
      <section className="bg-white px-4 pb-12 pt-20 text-center sm:px-6 sm:pb-16 sm:pt-24 lg:pt-28">
        <div className="mx-auto max-w-3xl">
          <span className="achievement-eyebrow inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#a98a5a]">
            <TrophyOutlined aria-hidden="true" />
            Jewellery Eminence Awards
          </span>
          <h1 className="achievement-heading mt-4 font-serif text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
            Awards &amp; Achievements
          </h1>
          <div className="mx-auto mt-5 flex w-24 items-center justify-center gap-2">
            <span className="h-px flex-1 bg-[#d8c6a5]" />
            <span className="size-2 rotate-45 border border-[#a98a5a]" />
            <span className="h-px flex-1 bg-[#d8c6a5]" />
          </div>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#746b66] sm:text-base">
            Celebrating the design, craft and heritage behind Maa Satti Jewels,
            recognised across three years of Jewellery Eminence Awards.
          </p>
        </div>
      </section>

      <section
        aria-label="Jewellery Eminence Award recognitions"
        className="bg-[#f6f1e8] px-4 py-10 sm:px-6 sm:py-14"
      >
        <div
          ref={cardsRef}
          className="mx-auto grid max-w-[980px] gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {recognitions.map((recognition, index) => (
            <article
              key={recognition.year}
              data-award-card
              className="achievement-reveal achievement-card group flex flex-col"
              style={{ '--reveal-delay': `${index * 110}ms` }}
            >
              <div className="achievement-card-image">
                <img
                  src={recognition.image}
                  alt={recognition.imageAlt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
                <span className="achievement-card-badge">
                  <TrophyOutlined aria-hidden="true" />
                  {recognition.year} · JEA
                </span>
              </div>
              <div className="achievement-card-content">
                <p className="achievement-card-eyebrow">Award recognition</p>
                <h2 className="achievement-card-title">{recognition.title}</h2>
                <span className="achievement-card-rule" aria-hidden="true" />
                <p className="achievement-card-description">
                  {recognition.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#e9e2d9] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a98a5a]">
              The work continues
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl">
              Discover the people and process behind every piece.
            </h2>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#70404b] no-underline hover:text-[#5e3540]"
            >
              Explore gallery <ArrowRightOutlined aria-hidden="true" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#70404b] no-underline hover:text-[#5e3540]"
            >
              Our story <ArrowRightOutlined aria-hidden="true" />
            </Link>
            <Link
              to="/our-team"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#70404b] no-underline hover:text-[#5e3540]"
            >
              Meet our team <ArrowRightOutlined aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Achievements
