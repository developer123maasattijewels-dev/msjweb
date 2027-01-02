import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Drawer, Modal, Input, Tooltip, Dropdown } from 'antd'
import {
  SearchOutlined,
  MenuOutlined,
  DownOutlined,
  CalendarOutlined,
  PhoneOutlined,
  ArrowRightOutlined,
  UserOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons'

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchModalOpen, setSearchModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const quickSearches = [
    'Rajputana Polki Choker',
    'Solitaire Engagement Rings',
    'Meenakari Gold Kadas',
    'Chandbali Earrings',
    'Diamond Tennis Bracelets',
    'Bridal Heirloom Sets',
  ]

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collections', path: '/products' },
    { name: 'Contact', path: '/contact' },
  ]
  const storyLinks = [
    { name: 'About MSJ', path: '/about' },
    { name: 'Our Achievements', path: '/our-achievements' },
    { name: 'Events', path: '/events' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Our Team', path: '/our-team' },
  ]
  const storyMenuItems = storyLinks.map((link) => ({
    key: link.path,
    label: (
      <Link to={link.path} className="block py-1 text-[#514944] no-underline hover:text-[#70404b]">
        {link.name}
      </Link>
    ),
  }))
  const isStoryActive = storyLinks.some((link) => location.pathname === link.path)

  return (
    <>
      {/* Sleek Royal Top Announcement Strip */}
      <div className="bg-[#f5f1eb] text-[#625852] text-[11px] border-b border-[#e9e2d9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 text-[#70404b] font-semibold tracking-[0.1em] uppercase">
              <SafetyCertificateOutlined className="text-xs" />
              Est. 2003 · Jaipur
            </span>
            <span className="hidden sm:inline text-[#c8beb3]">|</span>
            <span className="hidden sm:inline text-[#625852] tracking-wide">
              100% BIS Hallmarked &amp; IGI Certified Polki &amp; Diamonds
            </span>
            <span className="hidden lg:inline text-[#c8beb3]">|</span>
            <span className="hidden lg:inline text-[#70404b] tracking-wide">
              3× Jewellery Eminence Award Winner
            </span>
          </div>

          <a
            href="tel:+911414517725"
            className="shrink-0 hover:text-[#70404b] transition-colors flex items-center gap-1.5 text-[#625852] font-medium no-underline tracking-wide"
          >
            <PhoneOutlined className="text-[#a98a5a]" />
            <span>+91 141 451 7725</span>
          </a>
        </div>
      </div>

      {/* Main Executive Luxury Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${scrolled
            ? 'bg-[#fbf9f6]/95 backdrop-blur-xl shadow-[0_8px_24px_-18px_rgba(52,45,42,0.28)] border-b border-[#e9e2d9]'
            : 'bg-[#fbf9f6]/98 backdrop-blur-md border-b border-[#eee8df]'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between gap-4 transition-all duration-300 ${scrolled ? 'h-16 sm:h-[70px]' : 'h-[72px] sm:h-20'
              }`}
          >
            {/* Left: Mobile Trigger + Brand Identity */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#3a0712] hover:bg-[#fdf2f4] transition-colors"
                aria-label="Open menu"
              >
                <MenuOutlined className="text-lg" />
              </button>

              <Link to="/" className="flex items-center gap-3 no-underline group">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#c99a2e]/60 bg-[#fcf6f7] p-1 flex items-center justify-center overflow-hidden shadow-xs group-hover:border-[#8a152d] transition-colors">
                  <img
                    src="/images/logo.png"
                    alt="Maa Satti Jewels"
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                </div>
                <div className="leading-none">
                  <span className="block font-display text-lg sm:text-xl font-semibold tracking-[0.06em] text-[#221619] group-hover:text-[#8a152d] transition-colors">
                    MAA SATTI JEWELS
                  </span>
                  <span className="block text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.32em] text-[#9c741b] mt-1">
                    Jaipur
                  </span>
                </div>
              </Link>
            </div>

            {/* Center: Crisp Executive Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-7 xl:gap-8"
            >
              {navLinks.slice(0, 2).map((link) => {
                const isActive = location.pathname === link.path
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative py-2 text-[12px] uppercase tracking-[0.14em] font-semibold no-underline transition-colors duration-200 ${isActive
                        ? 'text-[#70404b]'
                        : 'text-[#514944] hover:text-[#70404b]'
                      }`}
                  >
                    {link.name}
                    <span
                      className={`absolute left-0 right-0 bottom-0 h-px rounded-full bg-[#a98a5a] transition-transform duration-300 origin-center ${isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                    />
                  </Link>
                )
              })}
              <Dropdown
                menu={{ items: storyMenuItems }}
                trigger={['hover', 'click']}
                placement="bottom"
              >
                <button
                  type="button"
                  className={`relative inline-flex items-center gap-2 py-2 text-[12px] uppercase tracking-[0.14em] font-semibold transition-colors duration-200 ${isStoryActive ? 'text-[#70404b]' : 'text-[#514944] hover:text-[#70404b]'
                    }`}
                  aria-haspopup="menu"
                >
                  Our Story
                  <DownOutlined className="text-[9px]" />
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-px rounded-full bg-[#a98a5a] transition-transform duration-300 origin-center ${isStoryActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                  />
                </button>
              </Dropdown>
              {navLinks.slice(2).map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative py-2 text-[12px] uppercase tracking-[0.14em] font-semibold no-underline transition-colors duration-200 ${location.pathname === link.path
                      ? 'text-[#70404b]'
                      : 'text-[#514944] hover:text-[#70404b]'
                    }`}
                >
                  {link.name}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-px rounded-full bg-[#a98a5a] transition-transform duration-300 origin-center ${location.pathname === link.path ? 'scale-x-100' : 'scale-x-0'
                      }`}
                  />
                </Link>
              ))}
            </nav>

            {/* Right: Search, Account & Refined CTA */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <Tooltip title="Search Collections">
                <button
                  type="button"
                  onClick={() => setSearchModalOpen(true)}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#3c3033] hover:bg-[#fdf2f4] hover:text-[#8a152d] transition-all"
                  aria-label="Search"
                >
                  <SearchOutlined className="text-[17px]" />
                </button>
              </Tooltip>

              <Tooltip title="Sign In / Register">
                <Link
                  to="/login"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#3c3033] hover:bg-[#fdf2f4] hover:text-[#8a152d] transition-all no-underline"
                  aria-label="Account"
                >
                  <UserOutlined className="text-[17px]" />
                </Link>
              </Tooltip>

              <Link
                to="/appointment"
                className="msj-shimmer-btn hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#8a152d] to-[#680e21] text-white text-[11px] font-bold uppercase tracking-[0.14em] no-underline shadow-[0_6px_18px_-6px_rgba(138,21,45,0.55)] hover:shadow-[0_10px_24px_-6px_rgba(138,21,45,0.65)] transition-all duration-300 border border-[#c99a2e]/40"
              >
                <CalendarOutlined className="text-[#f3dc98]" />
                <span>Private Appointment</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Luxury Search Modal */}
      <Modal
        open={searchModalOpen}
        onCancel={() => setSearchModalOpen(false)}
        footer={null}
        centered
        width={660}
        styles={{
          content: {
            padding: '32px',
            backgroundColor: '#ffffff',
            borderRadius: '18px',
            border: '1px solid #eadde0',
          },
        }}
      >
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#8a152d] font-bold">
              Curated Vault Search
            </p>
            <h3 className="font-serif text-3xl text-[#222222] font-semibold mt-1">
              Discover Timeless Creations
            </h3>
          </div>

          <Input
            size="large"
            placeholder="Search 22K Polki, bridal sets, solitaires, jhumkas..."
            prefix={<SearchOutlined className="text-[#8a152d] text-lg mr-2" />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="py-3 px-4 text-base border-[#e2cfd3] hover:border-[#8a152d] focus:border-[#8a152d] rounded-full"
            allowClear
          />

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#666666] mb-3">
              Popular Searches
            </p>
            <div className="flex flex-wrap gap-2">
              {quickSearches.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSearchQuery(item)}
                  className="px-3.5 py-1.5 rounded-full bg-[#fcf6f7] border border-[#ebd7dc] hover:border-[#8a152d] hover:text-[#8a152d] text-xs font-medium text-[#3f3336] transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#f0e5e8] flex items-center justify-between text-xs text-[#666666]">
            <span>Looking for bespoke bridal pieces?</span>
            <Link
              to="/inquiry"
              onClick={() => setSearchModalOpen(false)}
              className="text-[#8a152d] font-bold hover:underline flex items-center gap-1 no-underline"
            >
              Send Inquiry <ArrowRightOutlined />
            </Link>
          </div>
        </div>
      </Modal>

      {/* Mobile Navigation Drawer */}
      <Drawer
        title={
          <div className="flex items-center gap-3 py-1">
            <img
              src="/images/logo.png"
              alt="MSJ"
              className="w-8 h-8 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
            <div>
              <span className="font-display text-base font-semibold text-[#221619] block leading-tight">
                MAA SATTI JEWELS
              </span>
              <span className="text-[9px] uppercase tracking-[0.22em] text-[#9c741b] block">
                Jaipur · Est. 2003
              </span>
            </div>
          </div>
        }
        placement="left"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        styles={{
          header: { background: '#fcf6f7', borderBottom: '1px solid #eadde0' },
          body: { background: '#ffffff', padding: '24px' },
        }}
      >
        <div className="flex flex-col justify-between h-full space-y-8">
          <div className="space-y-6">
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm uppercase tracking-[0.14em] font-semibold transition-colors no-underline py-3 border-b border-[#f3eaec] flex items-center justify-between ${location.pathname === link.path
                      ? 'text-[#8a152d]'
                      : 'text-[#32282a] hover:text-[#8a152d]'
                    }`}
                >
                  <span>{link.name}</span>
                  <ArrowRightOutlined className="text-xs text-[#c99a2e]" />
                </Link>
              ))}
            </div>

            <div className="border-b border-[#f3eaec] pb-2">
              <p className="py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#9c8260]">
                Our Story
              </p>
              <div className="flex flex-col pl-3">
                {storyLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between border-b border-[#f3eaec] py-3 text-sm font-medium no-underline transition-colors ${location.pathname === link.path
                        ? 'text-[#70404b]'
                        : 'text-[#514944] hover:text-[#70404b]'
                      }`}
                  >
                    {link.name}
                    <ArrowRightOutlined className="text-xs text-[#a98a5a]" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <Link
                to="/appointment"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#8a152d] to-[#680e21] text-white flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em] font-bold no-underline shadow-sm"
              >
                <CalendarOutlined className="text-[#f3dc98]" /> Private Appointment
              </Link>
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 rounded-full border border-[#8a152d] text-[#8a152d] flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em] font-bold no-underline"
              >
                <UserOutlined /> Sign In / Register
              </Link>
            </div>
          </div>

          <div className="border-t border-[#f0e5e8] pt-4 text-xs text-[#666666] space-y-1">
            <p className="font-bold text-[#222222]">Sitapura Flagship Atelier</p>
            <p>F-60, EPIP, Sitapura, Jaipur, Rajasthan 302022</p>
            <p className="pt-1 text-[#8a152d] font-semibold">+91 141 451 7725</p>
          </div>
        </div>
      </Drawer>
    </>
  )
}

export default Header
