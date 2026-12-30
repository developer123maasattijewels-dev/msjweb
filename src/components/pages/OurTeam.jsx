import React from 'react'
import { Link } from 'react-router-dom'
import {
  CrownOutlined,
  TrophyOutlined,
  CheckCircleOutlined,
  CalendarOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons'
import { DIRECTORS, imageUrl } from '../../data/catalog'

const departments = [
  {
    title: 'Design & Gouache Studio',
    count: '18 Designers',
    desc: 'Hand-drawn 1:1 heirloom sketches, CAD structural refinement, and trend forecasting for bridal & lightweight daily wear.',
  },
  {
    title: 'Ghaat & Jadai Bench',
    count: '60+ Karigars',
    desc: 'Master goldsmiths sculpting 24K kundan foil and setting natural uncut Polki diamonds with zero synthetic adhesives.',
  },
  {
    title: 'Meenakari & Stone Craft',
    count: '24 Artisans',
    desc: 'Traditional Jaipur enamelling artists firing mineral colours at high heat to breathe vivid detail onto jewellery reverses.',
  },
  {
    title: 'Assay & BIS HUID Lab',
    count: '12 Specialists',
    desc: 'Strict XRF purity testing, diamond grading verification, and multi-stage finishing inspection before velvet presentation.',
  },
]

const OurTeam = () => {
  return (
    <div className="bg-white min-h-screen text-[#222222]">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-[#8a152d] via-[#680e21] to-[#4a0917] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-[#f3dc98]/50 text-[#f3dc98] text-[11px] font-bold uppercase tracking-[0.2em]">
            <CrownOutlined /> Leadership &amp; Master Artisans
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
            The People Behind Every{' '}
            <em className="text-[#f3dc98] font-normal">Masterpiece</em>
          </h1>
          <p className="text-sm sm:text-base text-[#f6e5e9] max-w-2xl mx-auto leading-relaxed">
            Guided by experienced directors and brought to life by over a hundred
            skilled Jaipur karigars committed to integrity, precision, and timeless design.
          </p>
        </div>
      </section>

      {/* Directors Grid */}
      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#8a152d] font-bold">
            Board of Directors
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#222222] mt-1">
            Vision, Craft &amp; Stewardship
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {DIRECTORS.map((director) => (
            <article
              key={director.name}
              className="bg-white rounded-2xl border border-[#ece0e2] overflow-hidden shadow-sm hover:shadow-xl hover:border-[#cf97a3] transition-all flex flex-col"
            >
              <div className="relative h-72 bg-[#fcf6f7] overflow-hidden">
                <img
                  src={imageUrl(director.photo, 700)}
                  alt={director.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4a0917]/90 via-[#4a0917]/40 to-transparent p-5">
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    {director.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#f3dc98] tracking-wide">
                    {director.role}
                  </p>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <p className="text-sm text-[#4d4446] leading-relaxed">
                  {director.bio}
                </p>

                <div className="space-y-1.5 pt-3 border-t border-[#f3eaec]">
                  {director.focus.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs font-semibold text-[#3d3134]">
                      <CheckCircleOutlined className="text-[#8a152d]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Atelier Departments */}
      <section className="py-16 bg-[#fcf6f7] border-y border-[#efe2e5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8a152d] font-bold">
              Sitapura EPIP Atelier
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#222222] mt-1">
              Our Craftsmanship Departments
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {departments.map((dept) => (
              <div
                key={dept.title}
                className="bg-white rounded-2xl border border-[#ece0e2] p-6 shadow-xs"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-[#fdf2f4] border border-[#f0d0d7] text-[#8a152d] text-[11px] font-bold uppercase tracking-wider mb-3">
                  {dept.count}
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#222222]">
                  {dept.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5c5154] mt-2 leading-relaxed">
                  {dept.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#8a152d] text-white p-8 sm:p-12 text-center space-y-5 shadow-lg">
          <TrophyOutlined className="text-3xl text-[#f3dc98]" />
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
            Experience Our Jaipur Atelier in Person
          </h2>
          <p className="text-sm sm:text-base text-[#f6e5e9] max-w-xl mx-auto">
            Meet our directors and senior gemologists for bespoke bridal consultations,
            private previews, or wholesale partnership inquiries.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5 pt-2">
            <Link
              to="/appointment"
              className="px-7 py-3 rounded-full bg-[#e0ae0a] hover:bg-[#c99a2e] text-[#3a0712] text-xs font-bold uppercase tracking-wider no-underline inline-flex items-center gap-2"
            >
              <CalendarOutlined /> Book Appointment
            </Link>
            <Link
              to="/inquiry"
              className="px-7 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/60 text-xs font-bold uppercase tracking-wider no-underline inline-flex items-center gap-2"
            >
              Send Inquiry <ArrowRightOutlined />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default OurTeam
