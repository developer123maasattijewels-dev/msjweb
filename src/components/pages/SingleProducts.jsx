import React, { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { Rate, Collapse, message } from 'antd'
import {
  HeartOutlined,
  HeartFilled,
  WhatsAppOutlined,
  CalendarOutlined,
  SafetyCertificateOutlined,
  CrownOutlined,
  SyncOutlined,
  CarOutlined,
  HomeOutlined,
  RightOutlined,
  CheckCircleOutlined,
  ArrowLeftOutlined,
} from '@ant-design/icons'
import { CATALOG_PRODUCTS, METAL_VARIANTS, imageUrl } from '../../data/catalog'

const SingleProducts = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const product =
    CATALOG_PRODUCTS.find((p) => p.id === id) || CATALOG_PRODUCTS[0]

  const [activeImage, setActiveImage] = useState(product.gallery[0] || product.image)
  const [selectedMetal, setSelectedMetal] = useState(product.availableMetals[0] || 'yellow')
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'Standard')
  const [wishlisted, setWishlisted] = useState(false)

  const related = CATALOG_PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.collection === product.collection)
  ).slice(0, 4)

  const savings = product.mrp - product.price

  const handleToggleWishlist = () => {
    setWishlisted(!wishlisted)
    message[wishlisted ? 'info' : 'success'](
      wishlisted ? 'Removed from Wishlist' : `Saved ${product.name} to Wishlist`
    )
  }

  const breakupItems = [
    {
      key: '1',
      label: (
        <div className="flex items-center justify-between w-full pr-2">
          <span className="font-semibold text-[#222222] text-sm">
            Transparent Price Breakup
          </span>
          <span className="text-xs font-semibold text-[#8a152d]">
            BIS 916 / IGI Verified
          </span>
        </div>
      ),
      children: (
        <div className="space-y-2.5 text-sm">
          <div className="flex justify-between text-[#555555]">
            <span>Gold Value ({product.netGoldWeight}g net · {product.karat})</span>
            <span className="font-semibold text-[#222222]">
              ₹{product.priceBreakup.gold.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex justify-between text-[#555555]">
            <span>Diamonds / Gemstones ({product.diamondWeight})</span>
            <span className="font-semibold text-[#222222]">
              ₹{product.priceBreakup.stones.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex justify-between text-[#555555]">
            <span>Jaipur Artisanal Making Charges</span>
            <span className="font-semibold text-[#222222]">
              ₹{product.priceBreakup.making.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex justify-between text-[#555555]">
            <span>GST (3% Statutory)</span>
            <span className="font-semibold text-[#222222]">
              ₹{product.priceBreakup.gst.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="border-t border-[#ebd8dc] pt-2.5 flex justify-between font-bold text-[#8a152d] text-base">
            <span>Grand Total</span>
            <span>₹{product.price.toLocaleString('en-IN')}</span>
          </div>
        </div>
      ),
    },
    {
      key: '2',
      label: (
        <span className="font-semibold text-[#222222] text-sm">
          Product Specifications &amp; Craftsmanship
        </span>
      ),
      children: (
        <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
          <span className="text-[#666666]">SKU Code</span>
          <span className="font-semibold text-[#222222]">{product.sku}</span>
          <span className="text-[#666666]">Collection</span>
          <span className="font-semibold text-[#222222]">{product.collection}</span>
          <span className="text-[#666666]">Gross Weight</span>
          <span className="font-semibold text-[#222222]">{product.grossWeight} g</span>
          <span className="text-[#666666]">Net Gold Weight</span>
          <span className="font-semibold text-[#222222]">{product.netGoldWeight} g</span>
          <span className="text-[#666666]">Purity Certification</span>
          <span className="font-semibold text-[#222222]">{product.hallmark}</span>
          <span className="text-[#666666]">Gemstones</span>
          <span className="font-semibold text-[#222222]">{product.gemstones}</span>
        </div>
      ),
    },
  ]

  return (
    <div className="bg-white min-h-screen text-[#222222]">
      {/* Breadcrumb Bar */}
      <div className="bg-[#fcf6f7] border-b border-[#efe2e5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 flex-wrap">
          <nav className="flex items-center gap-2 text-xs text-[#6e5d61]">
            <Link to="/" className="hover:text-[#8a152d] no-underline text-inherit flex items-center gap-1">
              <HomeOutlined /> Home
            </Link>
            <RightOutlined className="text-[9px]" />
            <Link to="/products" className="hover:text-[#8a152d] no-underline text-inherit">
              Collections
            </Link>
            <RightOutlined className="text-[9px]" />
            <span className="text-[#8a152d] font-semibold line-clamp-1">
              {product.name}
            </span>
          </nav>

          <button
            type="button"
            onClick={() => navigate('/products')}
            className="text-xs font-semibold text-[#8a152d] hover:underline flex items-center gap-1.5"
          >
            <ArrowLeftOutlined /> Back to All Designs
          </button>
        </div>
      </div>

      {/* Main PDP Split */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Gallery (CaratLane Clean Showcase) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#fcf6f7] border border-[#efe2e5]">
              <img
                src={imageUrl(activeImage, 1200)}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#8a152d] text-[#f9e7a7] text-[11px] font-bold uppercase tracking-wider shadow-sm">
                {product.badge}
              </span>
              <button
                type="button"
                onClick={handleToggleWishlist}
                className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center hover:scale-105 transition-transform"
                aria-label="Save to Wishlist"
              >
                {wishlisted ? (
                  <HeartFilled className="text-[#8a152d] text-lg" />
                ) : (
                  <HeartOutlined className="text-[#5c5154] text-lg" />
                )}
              </button>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {product.gallery.map((photo) => (
                <button
                  key={photo}
                  type="button"
                  onClick={() => setActiveImage(photo)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === photo
                      ? 'border-[#8a152d] shadow-sm'
                      : 'border-[#efe2e5] opacity-80 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imageUrl(photo, 300)}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Specs, Variants, Price & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#fdf2f4] text-[#8a152d] border border-[#f0d0d7]">
                  {product.collection}
                </span>
                <span className="text-xs text-[#666666]">SKU: {product.sku}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#222222] leading-tight">
                {product.name}
              </h1>

              <div className="mt-2.5 flex items-center gap-2.5">
                <Rate disabled allowHalf value={product.rating} className="text-sm text-[#e0ae0a]" />
                <span className="text-xs font-semibold text-[#222222]">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-xs text-[#666666]">
                  ({product.reviewsCount} verified reviews)
                </span>
              </div>
            </div>

            {/* Price Card */}
            <div className="rounded-2xl bg-[#fcf6f7] border border-[#f0dce0] p-5">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-3xl sm:text-4xl font-bold text-[#8a152d]">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                <span className="text-base text-[#888888] line-through">
                  ₹{product.mrp.toLocaleString('en-IN')}
                </span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#e0ae0a]/20 text-[#7d5b08]">
                  Save ₹{savings.toLocaleString('en-IN')}
                </span>
              </div>
              <p className="text-xs text-[#5e5054] mt-1.5 flex items-center gap-1.5">
                <CheckCircleOutlined className="text-[#2f7d52]" />
                Inclusive of all taxes · {product.hallmark} · Free Insured Transit
              </p>
            </div>

            {/* Metal Tone Selector */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-2.5">
                Metal Tone:{' '}
                <span className="text-[#8a152d]">
                  {METAL_VARIANTS.find((m) => m.key === selectedMetal)?.label} ({product.karat})
                </span>
              </span>
              <div className="flex flex-wrap gap-2.5">
                {product.availableMetals.map((mk) => {
                  const m = METAL_VARIANTS.find((v) => v.key === mk)
                  const active = selectedMetal === mk
                  return (
                    <button
                      key={mk}
                      type="button"
                      onClick={() => setSelectedMetal(mk)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold transition-all ${
                        active
                          ? 'border-[#8a152d] bg-[#fdf2f4] text-[#8a152d]'
                          : 'border-[#e6d8db] bg-white text-[#444444] hover:border-[#8a152d]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/20"
                        style={{ backgroundColor: m?.swatch }}
                      />
                      {m?.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-2.5">
                Select Size / Fit
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg border text-xs font-semibold transition-all ${
                      selectedSize === size
                        ? 'bg-[#8a152d] text-white border-[#8a152d]'
                        : 'bg-white text-[#333333] border-[#e2d2d6] hover:border-[#8a152d]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-sm text-[#4e4648] leading-relaxed">
              {product.description}
            </p>

            {/* Primary CTAs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <a
                href={`https://wa.me/911414517725?text=Hello%20Maa%20Satti%20Jewels%2C%20I%20am%20interested%20in%20${encodeURIComponent(
                  product.name
                )}%20(SKU:%20${product.sku}%2C%20Size:%20${encodeURIComponent(
                  selectedSize
                )}%2C%20Price:%20Rs.${product.price.toLocaleString(
                  'en-IN'
                )}).%20Please%20share%20HD%20video.`}
                target="_blank"
                rel="noreferrer"
                className="py-3.5 px-5 rounded-full bg-[#8a152d] hover:bg-[#660d20] text-white text-xs font-bold uppercase tracking-wider no-underline flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <WhatsAppOutlined className="text-base" /> Enquire / Order Now
              </a>

              <Link
                to="/appointment"
                className="py-3.5 px-5 rounded-full border-2 border-[#8a152d] text-[#8a152d] hover:bg-[#fdf2f4] text-xs font-bold uppercase tracking-wider no-underline flex items-center justify-center gap-2 transition-colors"
              >
                <CalendarOutlined className="text-base" /> Try At Jaipur Salon
              </Link>
            </div>

            {/* Trust Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {[
                { icon: <SafetyCertificateOutlined />, label: 'BIS 916 HUID' },
                { icon: <CrownOutlined />, label: 'IGI / SGL Certified' },
                { icon: <SyncOutlined />, label: 'Lifetime Exchange' },
                { icon: <CarOutlined />, label: 'Insured Delivery' },
              ].map((t) => (
                <div
                  key={t.label}
                  className="rounded-xl bg-[#fcf6f7] border border-[#f0dce0] p-3 text-center"
                >
                  <div className="text-[#8a152d] text-lg mb-1">{t.icon}</div>
                  <span className="text-[11px] font-semibold text-[#3d3134] block leading-tight">
                    {t.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Price Breakup & Specs Collapse */}
            <div className="rounded-2xl border border-[#efe2e5] overflow-hidden bg-white">
              <Collapse items={breakupItems} defaultActiveKey={['1']} bordered={false} />
            </div>
          </div>
        </div>

        {/* Related Designs */}
        {related.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#efe2e5]">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#8a152d] font-bold">
                  Curated For You
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#222222] mt-1">
                  You May Also Love
                </h2>
              </div>
              <Link
                to="/products"
                className="text-xs font-bold uppercase tracking-wider text-[#8a152d] hover:underline no-underline"
              >
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/products/${item.id}`}
                  onClick={() => {
                    setActiveImage(item.gallery[0] || item.image)
                    setSelectedMetal(item.availableMetals[0] || 'yellow')
                    setSelectedSize(item.sizes[0] || 'Standard')
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  className="group bg-white rounded-2xl border border-[#eee2e5] hover:border-[#cf97a3] hover:shadow-lg transition-all overflow-hidden no-underline"
                >
                  <div className="aspect-square overflow-hidden bg-[#fcf6f7]">
                    <img
                      src={imageUrl(item.image, 600)}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-base font-bold text-[#8a152d] block">
                      ₹{item.price.toLocaleString('en-IN')}
                    </span>
                    <h3 className="font-serif text-base font-semibold text-[#222222] mt-0.5 line-clamp-1 group-hover:text-[#8a152d]">
                      {item.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export default SingleProducts
