import React from 'react'
import { Link } from 'react-router-dom'
import {
  CrownOutlined,
  SafetyCertificateOutlined,
  EnvironmentOutlined,
  TrophyOutlined,
  ArrowRightOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons'
import { DIRECTORS, imageUrl } from '../../data/catalog'

const milestones = [
  {
    year: '2003',
    title: 'Founded in Jaipur',
    desc: 'Established with a vision to blend Jaipur’s royal Polki heritage with modern design and precision craftsmanship.',
  },
  {
    year: '65,000',
    title: 'Sq. Ft. Sitapura Atelier',
    desc: 'State-of-the-art B2B manufacturing facility at F-60, EPIP, RIICO, Sitapura, Jaipur crafting 14K, 18K & 22K gold jewellery.',
  },
  {
    year: '2023–25',
    title: 'Jewellery Eminence Awards',
    desc: 'Three consecutive JEA honours: 2023 Polki Bangle (Silent Luxury), 2024 Architectural Heritage, 2025 Polki Necklace (Fluid Heritage).',
  },
  {
    year: 'Global',
    title: 'Trusted B2B & Bridal Legacy',
    desc: 'Supplying wholesalers, retailers, global brands, and bespoke bridal commissions with BIS HUID & IGI assurance.',
  },
]

const pillars = [
  {
    icon: <CrownOutlined />,
    title: 'Generational Karigari',
    desc: 'Every jewel passes through master illustrators, ghaat engravers, jadai setters, and kiln-fired Meenakari artisans.',
  },
  {
    icon: <SafetyCertificateOutlined />,
    title: 'Sovereign Purity & Ethics',
    desc: '100% BIS 916/750 Hallmarked gold with laser HUID verification and conflict-free IGI/SGL certified diamonds.',
  },
  {
    icon: <TrophyOutlined />,
    title: 'Award-Winning Design',
    desc: 'Recognised at the Jewellery Eminence Awards for bridging royal Jaipur grandeur with modern lightweight comfort.',
  },
  {
    icon: <EnvironmentOutlined />,
    title: 'Modern Atelier Facility',
    desc: 'Crafted under one roof at F-60, EPIP, Sitapura, Jaipur — uniting traditional artistry with precision quality control.',
  },
]

const About = () => {
  return (
    <div className="bg-white min-h-screen text-[#222222]">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#8a152d] via-[#680e21] to-[#4a0917] text-white">
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${imageUrl('photo-1599643477877-530eb83abc8e', 1800)})` }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-[#f3dc98]/50 text-[#f3dc98] text-[11px] font-bold uppercase tracking-[0.2em]">
              <CrownOutlined /> About Maa Satti Jewels
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight text-white">
              Crafting Jaipur’s Royal Heritage Into{' '}
              <em className="text-[#f3dc98] font-normal">Timeless Fine Jewellery</em>
            </h1>
            <p className="text-sm sm:text-base text-[#f6e5e9] leading-relaxed max-w-2xl">
              Headquartered at F-60, EPIP, Sitapura, Jaipur, Maa Satti Jewels Private Limited
              unites centuries-old Rajasthani craftsmanship with modern structural precision—creating
              heirloom Polki, Jadau, gold, and diamond jewellery celebrated across India.
            </p>
            <div className="pt-2 flex flex-wrap gap-3.5">
              <Link
                to="/products"
                className="px-7 py-3 rounded-full bg-[#e0ae0a] hover:bg-[#c99a2e] text-[#3a0712] text-xs font-bold uppercase tracking-wider no-underline inline-flex items-center gap-2 transition-colors"
              >
                Explore Collections <ArrowRightOutlined />
              </Link>
              <Link
                to="/appointment"
                className="px-7 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/60 text-xs font-bold uppercase tracking-wider no-underline inline-flex items-center gap-2 transition-colors"
              >
                <CalendarOutlined /> Visit Jaipur Atelier
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story Split */}
      <section className="py-16 lg:py-22 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 relative">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-[#efe2e5] aspect-[4/3]">
              <img
                src="/images/atelier-1.jpg"
                alt="Maa Satti Jewels Jaipur Atelier"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 right-4 sm:right-6 bg-white rounded-xl border border-[#f0d5dc] shadow-lg p-4 max-w-[230px]">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#8a152d] font-bold block">
                Recognition
              </span>
              <p className="font-serif text-lg font-semibold text-[#222222] leading-snug mt-0.5">
                Jewellery Eminence Award Winner
              </p>
              <p className="text-[11px] text-[#666666] mt-1">
                Silent Luxury · Fluid Heritage
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8a152d] font-bold">
              Our Philosophy &amp; Craft
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#222222] leading-tight">
              Where Traditional Karigari Meets{' '}
              <em className="text-[#8a152d] font-normal">Modern Precision</em>
            </h2>
            <p className="text-sm sm:text-base text-[#4d4446] leading-relaxed">
              At Maa Satti Jewels, every creation begins as a conversation between heritage
              and innovation. From hand-selected uncut Polki and natural gemstones to
              kiln-fired Meenakari enamel, our artisans craft lightweight yet regal pieces
              engineered for enduring beauty and effortless wear.
            </p>
            <p className="text-sm sm:text-base text-[#4d4446] leading-relaxed">
              Operating from our state-of-the-art manufacturing facility in Jaipur’s Sitapura
              Export Promotion Industrial Park (EPIP), we maintain uncompromising transparency in
              purity, stone grading, and ethical sourcing—earning lasting trust from brides,
              families, and partner jewellers alike.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                '100% BIS 916 & 750 Hallmarked',
                'Certified Natural Polki & Diamonds',
                'Bespoke Bridal Commissions',
                'Transparent Gold Weight & Pricing',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-[#2f2729] font-medium">
                  <CheckCircleOutlined className="text-[#8a152d]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-16 bg-[#fcf6f7] border-y border-[#efe2e5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8a152d] font-bold">
              What Defines Us
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#222222] mt-1">
              The Four Pillars of <em className="text-[#8a152d] font-normal">Maa Satti Jewels</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="bg-white rounded-2xl border border-[#ece0e2] p-6 shadow-xs hover:border-[#cf97a3] transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-[#fdf2f4] border border-[#f0d0d7] flex items-center justify-center text-[#8a152d] text-xl mb-4">
                  {p.icon}
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#222222]">
                  {p.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5c5154] mt-2 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#8a152d] font-bold">
            Our Journey
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#222222] mt-1">
            A Legacy Shaped in Gold
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {milestones.map((m) => (
            <div
              key={m.year}
              className="rounded-2xl border border-[#ece0e2] border-t-4 border-t-[#8a152d] p-6 bg-white shadow-xs"
            >
              <span className="font-display text-2xl font-bold text-[#8a152d] block">
                {m.year}
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#222222] mt-2">
                {m.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5c5154] mt-2 leading-relaxed">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Preview */}
      <section className="py-16 bg-[#faf6f1] border-t border-[#efe6db]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#8a152d] font-bold">
                Directorial Board
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#222222] mt-1">
                Meet Our Leadership
              </h2>
            </div>
            <Link
              to="/our-team"
              className="text-xs font-bold uppercase tracking-wider text-[#8a152d] hover:underline no-underline"
            >
              Explore Full Team →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DIRECTORS.map((d) => (
              <div
                key={d.name}
                className="bg-white rounded-2xl border border-[#ece0e2] p-6 shadow-xs flex flex-col gap-3"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-[#8a152d] text-[#f9e7a7] font-serif text-xl font-bold flex items-center justify-center shrink-0">
                    {d.initials}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#222222]">
                      {d.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#8a152d]">
                      {d.role}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-[#554a4d] leading-relaxed">{d.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
