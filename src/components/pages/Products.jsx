import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Drawer, Select, Slider, Checkbox, Tag, Button, Empty, message } from 'antd'
import {
  HeartOutlined,
  HeartFilled,
  FilterOutlined,
  SearchOutlined,
  StarFilled,
  CloseOutlined,
  SafetyCertificateOutlined,
  CalendarOutlined,
  HomeOutlined,
  RightOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons'
import {
  CATALOG_PRODUCTS,
  PRODUCT_CATEGORIES,
  METAL_VARIANTS,
  imageUrl,
} from '../../data/catalog'

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedKarats, setSelectedKarats] = useState([])
  const [selectedMetals, setSelectedMetals] = useState([])
  const [priceRange, setPriceRange] = useState([50000, 450000])
  const [sortBy, setSortBy] = useState('popular')
  const [wishlistIds, setWishlistIds] = useState([])
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false)

  const toggleWishlist = (e, product) => {
    e.preventDefault()
    e.stopPropagation()
    setWishlistIds((prev) => {
      const exists = prev.includes(product.id)
      if (exists) {
        message.info(`Removed ${product.name} from Wishlist`)
        return prev.filter((id) => id !== product.id)
      }
      message.success(`Saved ${product.name} to Wishlist`)
      return [...prev, product.id]
    })
  }

  const clearAllFilters = () => {
    setSelectedCategory('all')
    setSearchQuery('')
    setSelectedKarats([])
    setSelectedMetals([])
    setPriceRange([50000, 450000])
    setSortBy('popular')
  }

  const filteredProducts = useMemo(() => {
    let list = CATALOG_PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all') {
        const matchesCat =
          p.category === selectedCategory || p.tags.includes(selectedCategory)
        if (!matchesCat) return false
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const hay = `${p.name} ${p.collection} ${p.gemstones} ${p.metal}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (selectedKarats.length > 0 && !selectedKarats.includes(p.karat)) {
        return false
      }
      if (
        selectedMetals.length > 0 &&
        !p.availableMetals.some((m) => selectedMetals.includes(m))
      ) {
        return false
      }
      if (p.price < priceRange[0] || p.price > priceRange[1]) {
        return false
      }
      return true
    })

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [selectedCategory, searchQuery, selectedKarats, selectedMetals, priceRange, sortBy])

  const activeFilterCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    selectedKarats.length +
    selectedMetals.length +
    (priceRange[0] > 50000 || priceRange[1] < 450000 ? 1 : 0)

  const FilterPanel = (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#efe3e6]">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#222222] flex items-center gap-2">
          <FilterOutlined className="text-[#8a152d]" /> Filters
        </span>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-xs font-semibold text-[#8a152d] hover:underline"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Price Range */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#222222] mb-3">
          Price Range
        </h4>
        <Slider
          range
          min={50000}
          max={450000}
          step={10000}
          value={priceRange}
          onChange={(val) => setPriceRange(val)}
          trackStyle={[{ backgroundColor: '#8a152d' }]}
          handleStyle={[
            { borderColor: '#8a152d', backgroundColor: '#fff' },
            { borderColor: '#8a152d', backgroundColor: '#fff' },
          ]}
        />
        <div className="flex items-center justify-between text-xs font-semibold text-[#4a4a4a] mt-2">
          <span>₹{priceRange[0].toLocaleString('en-IN')}</span>
          <span>₹{priceRange[1].toLocaleString('en-IN')}</span>
        </div>
      </div>

      {/* Metal Purity */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#222222] mb-3">
          Metal Purity
        </h4>
        <Checkbox.Group
          className="flex flex-col gap-2.5"
          value={selectedKarats}
          onChange={(vals) => setSelectedKarats(vals)}
        >
          <Checkbox value="22K">
            <span className="text-sm text-[#333333]">22K BIS Hallmarked (916)</span>
          </Checkbox>
          <Checkbox value="18K">
            <span className="text-sm text-[#333333]">18K Fine Gold (750)</span>
          </Checkbox>
        </Checkbox.Group>
      </div>

      {/* Metal Color */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#222222] mb-3">
          Metal Tone
        </h4>
        <div className="flex flex-col gap-2.5">
          {METAL_VARIANTS.map((metal) => {
            const checked = selectedMetals.includes(metal.key)
            return (
              <button
                key={metal.key}
                type="button"
                onClick={() =>
                  setSelectedMetals((prev) =>
                    checked ? prev.filter((m) => m !== metal.key) : [...prev, metal.key]
                  )
                }
                className={`flex items-center gap-3 px-3 py-2 rounded-lg border text-left text-sm transition-all ${
                  checked
                    ? 'border-[#8a152d] bg-[#fdf2f4] text-[#8a152d] font-semibold'
                    : 'border-[#eee2e5] bg-white text-[#333333] hover:border-[#d7b2ba]'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                  style={{ backgroundColor: metal.swatch }}
                />
                <span className="flex-1">{metal.label}</span>
                {checked && <CheckCircleOutlined className="text-[#8a152d] text-xs" />}
              </button>
            )
          })}
        </div>
      </div>

      {/* Assurance Card */}
      <div className="rounded-xl bg-[#fcf6f7] border border-[#f0dce0] p-4 space-y-2">
        <div className="flex items-center gap-2 text-[#8a152d] text-xs font-bold uppercase tracking-wider">
          <SafetyCertificateOutlined /> Maa Satti Promise
        </div>
        <p className="text-xs text-[#5c5154] leading-relaxed">
          Every design is 100% BIS Hallmarked with lifetime exchange &amp; insured
          pan-India delivery.
        </p>
        <Link
          to="/appointment"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8a152d] hover:underline no-underline pt-1"
        >
          <CalendarOutlined /> Book Private Viewing →
        </Link>
      </div>
    </div>
  )

  return (
    <div className="bg-white min-h-screen text-[#222222]">
      {/* Breadcrumb & CaratLane-style Header Banner */}
      <div className="bg-gradient-to-r from-[#fdf2f4] via-[#fcf6f7] to-[#faf5ee] border-b border-[#efe2e5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <nav className="flex items-center gap-2 text-xs text-[#706064] mb-3">
            <Link to="/" className="hover:text-[#8a152d] no-underline flex items-center gap-1 text-inherit">
              <HomeOutlined /> Home
            </Link>
            <RightOutlined className="text-[9px]" />
            <span className="text-[#8a152d] font-semibold">Jewellery Collections</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#222222] tracking-tight">
                {PRODUCT_CATEGORIES.find((c) => c.key === selectedCategory)?.label || 'All Jewellery'}
                <span className="ml-3 font-sans text-sm font-medium text-[#706064]">
                  ({filteredProducts.length} Designs)
                </span>
              </h1>
              <p className="text-sm text-[#5c5053] mt-1 max-w-2xl">
                Handcrafted 22K Polki, Jadau Kundan &amp; IGI-certified diamond jewellery
                from our Jaipur flagship atelier. Click any piece to view full breakup &amp; specs.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <SearchOutlined className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8a152d]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search earrings, polki, rings..."
                className="w-full h-11 pl-10 pr-9 rounded-full border border-[#e3cfd4] bg-white text-sm text-[#222222] placeholder:text-[#8a7d80] focus:outline-none focus:border-[#8a152d] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888888] hover:text-[#8a152d]"
                  aria-label="Clear search"
                >
                  <CloseOutlined className="text-xs" />
                </button>
              )}
            </div>
          </div>

          {/* Horizontal Quick-Filter Pills (CaratLane Signature UI) */}
          <div className="mt-6 flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar">
            {PRODUCT_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.key
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all border ${
                    active
                      ? 'bg-[#8a152d] text-white border-[#8a152d] shadow-sm'
                      : 'bg-white text-[#3d3134] border-[#e6d5d9] hover:border-[#8a152d] hover:text-[#8a152d]'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Desktop Sticky Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 bg-white rounded-2xl border border-[#efe2e5] p-5 shadow-xs">
              {FilterPanel}
            </div>
          </aside>

          {/* Product Grid Column */}
          <div className="lg:col-span-9">
            {/* Toolbar: Mobile Filter Trigger + Active Tags + Sort */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#f0e5e8]">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFilterDrawerOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#8a152d] text-[#8a152d] text-xs font-semibold bg-[#fdf2f4]"
                >
                  <FilterOutlined /> Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
                </button>

                {selectedCategory !== 'all' && (
                  <Tag
                    closable
                    onClose={() => setSelectedCategory('all')}
                    className="rounded-full px-3 py-0.5 text-xs bg-[#fdf2f4] border-[#ebc9d1] text-[#8a152d]"
                  >
                    {PRODUCT_CATEGORIES.find((c) => c.key === selectedCategory)?.label}
                  </Tag>
                )}
                {selectedKarats.map((k) => (
                  <Tag
                    key={k}
                    closable
                    onClose={() => setSelectedKarats((prev) => prev.filter((x) => x !== k))}
                    className="rounded-full px-3 py-0.5 text-xs bg-[#fdf2f4] border-[#ebc9d1] text-[#8a152d]"
                  >
                    {k} Gold
                  </Tag>
                ))}
                {selectedMetals.map((m) => (
                  <Tag
                    key={m}
                    closable
                    onClose={() => setSelectedMetals((prev) => prev.filter((x) => x !== m))}
                    className="rounded-full px-3 py-0.5 text-xs bg-[#fdf2f4] border-[#ebc9d1] text-[#8a152d]"
                  >
                    {METAL_VARIANTS.find((v) => v.key === m)?.label}
                  </Tag>
                ))}
              </div>

              <div className="flex items-center gap-2.5 ml-auto">
                <span className="text-xs text-[#666666] font-medium">Sort by:</span>
                <Select
                  value={sortBy}
                  onChange={(val) => setSortBy(val)}
                  className="w-44"
                  options={[
                    { value: 'popular', label: 'Popularity' },
                    { value: 'price-asc', label: 'Price: Low to High' },
                    { value: 'price-desc', label: 'Price: High to Low' },
                    { value: 'rating', label: 'Highest Rated' },
                  ]}
                />
              </div>
            </div>

            {/* Product Cards (CaratLane-style Clean Grid) */}
            {filteredProducts.length === 0 ? (
              <div className="py-20 bg-[#fcf6f7] rounded-2xl border border-[#efe2e5] text-center">
                <Empty description="No jewellery matches your selected filters" />
                <Button
                  type="primary"
                  onClick={clearAllFilters}
                  className="mt-4 rounded-full bg-[#8a152d] border-none px-6"
                >
                  Reset All Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map((item) => {
                  const isWishlisted = wishlistIds.includes(item.id)
                  const savings = item.mrp - item.price
                  return (
                    <Link
                      key={item.id}
                      to={`/products/${item.id}`}
                      className="group bg-white rounded-2xl border border-[#eee2e5] hover:border-[#cf97a3] hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col no-underline"
                    >
                      {/* Image Box with Hover Swap */}
                      <div className="relative aspect-[4/4] bg-[#fcf6f7] overflow-hidden">
                        <img
                          src={imageUrl(item.image, 700)}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                        />
                        <img
                          src={imageUrl(item.hoverImage || item.image, 700)}
                          alt={`${item.name} alternate view`}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100"
                        />

                        {/* Badge */}
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#8a152d] text-[#f9e7a7] text-[10px] font-bold uppercase tracking-wider shadow-sm">
                          {item.badge}
                        </span>

                        {/* Wishlist Button */}
                        <button
                          type="button"
                          onClick={(e) => toggleWishlist(e, item)}
                          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 shadow-sm flex items-center justify-center hover:scale-110 transition-transform"
                          aria-label="Toggle wishlist"
                        >
                          {isWishlisted ? (
                            <HeartFilled className="text-[#8a152d] text-base" />
                          ) : (
                            <HeartOutlined className="text-[#5c5154] text-base" />
                          )}
                        </button>

                        {/* Rating Pill */}
                        <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-white/95 shadow-sm flex items-center gap-1 text-[11px] font-semibold text-[#222222]">
                          <span>{item.rating.toFixed(1)}</span>
                          <StarFilled className="text-[#e0ae0a] text-[10px]" />
                          <span className="text-[#777777] font-normal">
                            ({item.reviewsCount})
                          </span>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          {/* Price Row */}
                          <div className="flex items-baseline gap-2 flex-wrap">
                            <span className="text-lg font-bold text-[#222222]">
                              ₹{item.price.toLocaleString('en-IN')}
                            </span>
                            <span className="text-xs text-[#888888] line-through">
                              ₹{item.mrp.toLocaleString('en-IN')}
                            </span>
                            <span className="text-[11px] font-semibold text-[#8a152d]">
                              Save ₹{savings.toLocaleString('en-IN')}
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className="font-serif text-[18px] font-semibold text-[#222222] group-hover:text-[#8a152d] transition-colors mt-1 line-clamp-1">
                            {item.name}
                          </h3>

                          {/* Sub meta */}
                          <p className="text-xs text-[#666666] mt-0.5 line-clamp-1">
                            {item.karat} · {item.grossWeight}g · {item.offerText}
                          </p>
                        </div>

                        {/* Bottom Swatches + Try at Salon CTA */}
                        <div className="pt-3 border-t border-[#f3eaec] flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            {item.availableMetals.map((mk) => {
                              const m = METAL_VARIANTS.find((v) => v.key === mk)
                              return (
                                <span
                                  key={mk}
                                  title={m?.label}
                                  className="w-3.5 h-3.5 rounded-full border border-black/15"
                                  style={{ backgroundColor: m?.swatch }}
                                />
                              )
                            })}
                          </div>

                          <span className="text-[11px] font-semibold text-[#8a152d] bg-[#fdf2f4] border border-[#f0d5dc] px-2.5 py-1 rounded-full">
                            View Details →
                          </span>
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <Drawer
        title={<span className="font-serif text-xl font-semibold text-[#222222]">Filter Jewellery</span>}
        placement="left"
        onClose={() => setFilterDrawerOpen(false)}
        open={filterDrawerOpen}
      >
        {FilterPanel}
      </Drawer>
    </div>
  )
}

export default Products
