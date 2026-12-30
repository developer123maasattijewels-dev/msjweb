import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Modal } from 'antd'
import {
  EyeOutlined,
  LeftOutlined,
  RightOutlined,
  WhatsAppOutlined,
  CalendarOutlined,
  CrownOutlined,
} from '@ant-design/icons'
import { GALLERY_ITEMS, imageUrl } from '../../data/catalog'

const filters = [
  { key: 'all', label: 'All Showcase' },
  { key: 'bridal', label: 'Bridal Suites' },
  { key: 'heritage', label: 'Heritage Polki' },
  { key: 'diamonds', label: 'Solitaires & Diamonds' },
  { key: 'atelier', label: 'Atelier & Salon' },
]

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const visibleItems =
    activeFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter)

  const activeItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null

  const goPrev = () => {
    if (lightboxIndex === null) return
    setLightboxIndex((lightboxIndex - 1 + visibleItems.length) % visibleItems.length)
  }

  const goNext = () => {
    if (lightboxIndex === null) return
    setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
  }

  return (
    <div className="bg-white min-h-screen text-[#222222]">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#fdf2f4] via-[#fcf6f7] to-[#faf5ee] border-b border-[#efe2e5] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#ebd3d9] text-[#8a152d] text-[11px] font-bold uppercase tracking-[0.2em]">
            <CrownOutlined /> Lookbook &amp; Archive
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#222222]">
            The Maa Satti <em className="text-[#8a152d] font-normal">Gallery</em>
          </h1>
          <p className="text-sm sm:text-base text-[#5c5154] max-w-2xl mx-auto">
            A curated visual archive of our award-winning Polki bridal suites,
            hand-enamelled Meenakari heirlooms, certified diamonds, and Jaipur atelier moments.
          </p>

          {/* Filter Pills */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2.5">
            {filters.map((f) => {
              const active = activeFilter === f.key
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => {
                    setActiveFilter(f.key)
                    setLightboxIndex(null)
                  }}
                  className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wide border transition-all ${
                    active
                      ? 'bg-[#8a152d] text-white border-[#8a152d] shadow-sm'
                      : 'bg-white text-[#3d3134] border-[#e6d5d9] hover:border-[#8a152d] hover:text-[#8a152d]'
                  }`}
                >
                  {f.label}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative rounded-2xl overflow-hidden bg-[#fcf6f7] border border-[#efe2e5] text-left aspect-[4/4] shadow-xs hover:shadow-xl transition-all duration-300"
            >
              <img
                src={imageUrl(item.photo, 900)}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4a0917]/90 via-[#4a0917]/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-5">
                <div className="flex justify-between items-start">
                  <span className="px-3 py-1 rounded-full bg-white/95 text-[#8a152d] text-[10px] font-bold uppercase tracking-wider shadow-xs">
                    {item.karat}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-white/90 text-[#8a152d] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                    <EyeOutlined />
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#f6e3e7] mt-1 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <Modal
        open={activeItem !== null}
        onCancel={() => setLightboxIndex(null)}
        footer={null}
        width={920}
        centered
        styles={{
          content: {
            padding: 0,
            borderRadius: '16px',
            overflow: 'hidden',
          },
        }}
      >
        {activeItem && (
          <div className="grid grid-cols-1 md:grid-cols-12 bg-white">
            <div className="md:col-span-7 relative bg-[#1a0a0d] aspect-[4/4] md:aspect-auto md:min-h-[460px]">
              <img
                src={imageUrl(activeItem.photo, 1200)}
                alt={activeItem.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={goPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#8a152d] flex items-center justify-center shadow-md hover:bg-white"
                aria-label="Previous image"
              >
                <LeftOutlined />
              </button>
              <button
                type="button"
                onClick={goNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#8a152d] flex items-center justify-center shadow-md hover:bg-white"
                aria-label="Next image"
              >
                <RightOutlined />
              </button>
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#fdf2f4] border border-[#f0d0d7] text-[#8a152d] text-[10px] font-bold uppercase tracking-wider">
                  {activeItem.karat}
                </span>
                <h2 className="font-serif text-3xl font-semibold text-[#222222] mt-3 leading-tight">
                  {activeItem.title}
                </h2>
                <p className="text-sm text-[#554a4d] leading-relaxed mt-3">
                  {activeItem.caption}
                </p>
                <p className="text-xs text-[#777777] mt-4">
                  Image {lightboxIndex + 1} of {visibleItems.length}
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`https://wa.me/911414517725?text=Hello%20Maa%20Satti%20Jewels%2C%20I%20saw%20"${encodeURIComponent(
                    activeItem.title
                  )}"%20in%20your%20Gallery%20and%20would%20like%20details.`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 rounded-full bg-[#8a152d] hover:bg-[#660d20] text-white text-xs font-bold uppercase tracking-wider no-underline flex items-center justify-center gap-2 transition-colors"
                >
                  <WhatsAppOutlined /> Enquire About This Design
                </a>
                <Link
                  to="/appointment"
                  onClick={() => setLightboxIndex(null)}
                  className="w-full py-3 rounded-full border border-[#8a152d] text-[#8a152d] hover:bg-[#fdf2f4] text-xs font-bold uppercase tracking-wider no-underline flex items-center justify-center gap-2 transition-colors"
                >
                  <CalendarOutlined /> Book Private Viewing
                </Link>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Gallery
