import React, { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  Carousel,
  Tabs,
  Modal,
  Drawer,
  Rate,
  Badge,
  Tag,
  Collapse,
  Button,
  Input,
  InputNumber,
  Select,
  DatePicker,
  FloatButton,
  message,
} from 'antd'
import {
  HeartOutlined,
  HeartFilled,
  EyeOutlined,
  WhatsAppOutlined,
  CalendarOutlined,
  SafetyCertificateOutlined,
  CrownOutlined,
  StarFilled,
  CheckCircleOutlined,
  EnvironmentOutlined,
  PhoneOutlined,
  ArrowRightOutlined,
  LeftOutlined,
  RightOutlined,
  CalculatorOutlined,
  MailOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons'
import CategoryCoverflow from '../home/CategoryCoverflow'
import './Home.css'

// Image helper: supports local /images/* assets downloaded from maasattijewels.com and Unsplash fallback
const imageUrl = (photoId, width = 1200) => {
  if (!photoId) return '/images/prod-1.jpg'
  if (photoId.startsWith('/') || photoId.startsWith('http')) return photoId
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=85`
}

// Hero slides for Ant Design Carousel
const heroSlides = [
  {
    id: 1,
    tag: 'Maa Satti Jewels Jaipur · Est. 2003',
    title: 'The Royal Rajputana',
    subtitle: 'Bridal Heirloom Edit',
    description:
      'Founded in 2003, Maa Satti Jewels brings Jaipur’s royal heritage to life through award-winning 14K, 18K & 22K handcrafted Polki, certified diamonds, and natural gemstones.',
    image: '/images/banner-bg.jpg',
    bgPosition: 'center 12%',
    isCampaign: true,
    ctaPrimary: 'Explore Bridal Vault',
    ctaSecondary: 'Book Private Viewing',
    specs: 'Est. 2003 · 14K / 18K / 22K Gold · Heritage Polki',
  },
  {
    id: 2,
    tag: 'Johari Bazaar Heritage Craft',
    title: 'Generations of Karigari',
    subtitle: 'Timeless Meenakari & Gold',
    description:
      'From the royal ateliers of Jaipur to your modern sanctuary. Hand-carved gold, vibrant glass enamel, and natural Basra pearls that tell unforgettable stories.',
    image: 'photo-1611652022419-a9419f74343d',
    ctaPrimary: 'Discover Heirlooms',
    ctaSecondary: 'Meet Our Artisans',
    specs: 'Hand-enameled · Uncut Diamonds · 40+ Years Legacy',
  },
  {
    id: 3,
    tag: 'Solitaire & Fine Diamonds',
    title: 'The Modern Solitaire',
    subtitle: 'Conflict-Free Radiance',
    description:
      'Precision-cut natural diamonds certified by GIA & IGI. Set in warm 18K rose and yellow gold to celebrate your quiet victories and eternal promises.',
    image: 'photo-1605100804763-247f67b3557e',
    ctaPrimary: 'Explore Solitaires',
    ctaSecondary: 'Custom Ring Studio',
    specs: 'IGI Certified · VVS-VS Clarity · Ideal Cut Brilliance',
  },
  {
    id: 4,
    tag: 'Modern Everyday Luxury',
    title: 'Everyday 18K Gold',
    subtitle: 'Effortless Subtle Splendour',
    description:
      'Sculptural kadas, featherweight chain necklaces, and diamond-studded huggies designed to live with you through morning sun to twilight dinners.',
    image: 'photo-1535632066927-ab7c9ab60908',
    ctaPrimary: 'Shop Daily Gold',
    ctaSecondary: 'Curated Gifts',
    specs: 'Lightweight · BIS 750 Gold · Tarnish Resistant',
  },
]

// Curated jewelry silhouettes / categories
const categories = [
  {
    id: 'chokers',
    name: 'Royal Chokers & Haar',
    count: '38 Designs',
    image: '/images/cat-1.png',
    tag: 'Bridal Icon',
  },
  {
    id: 'earrings',
    name: 'Chandbalis & Jhumkas',
    count: '64 Designs',
    image: '/images/cat-2.png',
    tag: 'Bestseller',
  },
  {
    id: 'kadas',
    name: 'Jadau Kadas & Bangles',
    count: '42 Designs',
    image: '/images/cat-3.png',
    tag: 'Handcrafted',
  },
  {
    id: 'rings',
    name: 'Solitaire & Statement Rings',
    count: '55 Designs',
    image: '/images/cat-4.png',
    tag: 'IGI Certified',
  },
  {
    id: 'mathapatti',
    name: 'Mathapattis & Haathphool',
    count: '24 Designs',
    image: '/images/cat-5.png',
    tag: 'Royal Rajputana',
  },
  {
    id: 'pendants',
    name: 'Mangalsutras & Pendants',
    count: '49 Designs',
    image: '/images/cat-6.png',
    tag: 'Everyday Gold',
  },
  {
    id: 'mens',
    name: "Men's Heritage Jewels",
    count: '18 Designs',
    image: '/images/prod-3.jpg',
    tag: 'Royal Brooches',
  },
  {
    id: 'gemstones',
    name: 'Uncut Emeralds & Polki',
    count: '31 Designs',
    image: '/images/prod-4.jpg',
    tag: 'Rare Earth',
  },
]

// Detailed catalog items
const productsVault = [
  {
    id: 'p1',
    name: 'The Mehrangarh Royal Polki Choker',
    category: 'bridal',
    karat: '22K Gold',
    grossWeight: '58.40g',
    netGoldWeight: '46.10g',
    gemstones: 'Natural Uncut Polki, Russian Emerald Beads & Pearls',
    hallmark: 'BIS 916 HUID Laser Certified',
    price: 345000,
    rating: 5.0,
    reviewsCount: 34,
    badge: 'Bestseller',
    image: 'photo-1599643477877-530eb83abc8e',
    description:
      'A masterpiece reminiscent of royal Rajputana courts. Handcrafted in 22K yellow gold with natural uncut Polki diamonds framed by lush emerald beads.',
  },
  {
    id: 'p2',
    name: 'Padmavati Jadau Kundan Chandbalis',
    category: 'bridal',
    karat: '22K Gold',
    grossWeight: '26.80g',
    netGoldWeight: '22.30g',
    gemstones: 'Natural Seed Pearls, Burmese Rubies & Polki',
    hallmark: 'BIS 916 Hallmarked',
    price: 128000,
    rating: 4.9,
    reviewsCount: 52,
    badge: 'Royal Heirloom',
    image: 'photo-1535632066927-ab7c9ab60908',
    description:
      'Flawless crescent moon chandbalis finished with traditional Jaipur Meenakari enamelling on the reverse and dangling micro seed pearls.',
  },
  {
    id: 'p3',
    name: 'The Jaipur Noor Solitaire Diamond Ring',
    category: 'solitaires',
    karat: '18K Rose Gold',
    grossWeight: '5.20g',
    netGoldWeight: '4.95g',
    gemstones: '1.25 Carat Natural Diamond, VVS1, E Color (IGI Certified)',
    hallmark: 'BIS 750 & IGI Laser Inscribed',
    price: 210000,
    rating: 5.0,
    reviewsCount: 29,
    badge: 'IGI Certified',
    image: 'photo-1605100804763-247f67b3557e',
    description:
      'A singular brilliant-cut solitaire held securely in a six-prong platinum crown atop an 18K warm rose gold pave band.',
  },
  {
    id: 'p4',
    name: 'Sunehri Meenakari Kada Pair',
    category: 'polki',
    karat: '22K Pure Gold',
    grossWeight: '44.50g',
    netGoldWeight: '41.20g',
    gemstones: 'Jaipur Gulabi Meenakari & Uncut Jadau Stones',
    hallmark: 'BIS 916 HUID Certified',
    price: 285000,
    rating: 4.8,
    reviewsCount: 19,
    badge: 'Jaipur Mastercraft',
    image: 'photo-1611652022419-a9419f74343d',
    description:
      'A pair of openable screw kadas featuring intricately engraved floral motifs and royal peacock Meenakari enameled by master Johari karigars.',
  },
  {
    id: 'p5',
    name: 'Aaditri Navratna Temple Haar',
    category: 'bridal',
    karat: '22K Antique Gold',
    grossWeight: '68.20g',
    netGoldWeight: '61.50g',
    gemstones: '9 Certified Astrological Gemstones & Kundan',
    hallmark: 'BIS 916 Hallmarked',
    price: 420000,
    rating: 5.0,
    reviewsCount: 16,
    badge: 'Limited Edition',
    image: 'photo-1599643478518-a784e5dc4c8f',
    description:
      'Inspired by eternal temple iconography, each stone is hand-selected and nestled in ancient nakashi gold relief work.',
  },
  {
    id: 'p6',
    name: 'The Riva Minimalist Diamond Pendant',
    category: 'everyday',
    karat: '18K Yellow Gold',
    grossWeight: '3.80g',
    netGoldWeight: '3.71g',
    gemstones: '0.45 Carat Round Brilliant Diamond (VS-GH)',
    hallmark: 'BIS 750 Hallmarked',
    price: 68000,
    rating: 4.9,
    reviewsCount: 47,
    badge: 'Daily Luxury',
    image: 'photo-1515562141207-7a88fb7ce338',
    description:
      'Designed for effortless layering. A floating diamond halo on a 16-inch delicate Italian gold chain.',
  },
  {
    id: 'p7',
    name: 'Rajputana Royal Haathphool',
    category: 'bridal',
    karat: '22K Gold',
    grossWeight: '34.00g',
    netGoldWeight: '29.80g',
    gemstones: 'Uncut Polki & Basra Seed Pearls',
    hallmark: 'BIS 916 Hallmarked',
    price: 195000,
    rating: 5.0,
    reviewsCount: 22,
    badge: 'Bridal Edit',
    image: 'photo-1617038220319-276d3cfab638',
    description:
      'Drapes gracefully across the hand with five delicate gold chains connecting an articulated ring to an ornate wrist cuff.',
  },
  {
    id: 'p8',
    name: 'Sitara Diamond Tennis Bracelet',
    category: 'solitaires',
    karat: '18K White Gold',
    grossWeight: '14.20g',
    netGoldWeight: '12.80g',
    gemstones: '3.20 Carat Natural Diamonds (VVS-EF)',
    hallmark: 'BIS 750 & SGL Certified',
    price: 275000,
    rating: 5.0,
    reviewsCount: 31,
    badge: 'Signature Icon',
    image: 'photo-1611591437281-460bfbe1220a',
    description:
      'A continuous ribbon of scintillating round diamonds with double safety clasp and flawless mirror polish.',
  },
]

// Lookbook Hotspots
const lookbookHotspots = [
  {
    id: 'neck',
    title: 'Mehrangarh Royal Choker',
    karat: '22K Jadau Gold',
    price: '₹3,45,000',
    top: '46%',
    left: '52%',
    image: 'photo-1599643477877-530eb83abc8e',
  },
  {
    id: 'ears',
    title: 'Padmavati Chandbalis',
    karat: '22K Kundan & Pearls',
    price: '₹1,28,000',
    top: '36%',
    left: '42%',
    image: 'photo-1535632066927-ab7c9ab60908',
  },
  {
    id: 'ring',
    title: 'The Jaipur Noor Solitaire',
    karat: '18K Rose Gold',
    price: '₹2,10,000',
    top: '72%',
    left: '58%',
    image: 'photo-1605100804763-247f67b3557e',
  },
]

// Client reviews
const testimonials = [
  {
    id: 1,
    quote:
      'Wearing Maa Satti Jewels on my wedding day felt like wearing living art. The Polki necklace has a depth and fire that photographs cannot fully capture. The Sitapura atelier team made the custom fitting an unforgettable luxury experience.',
    bride: 'Radhika Singhania',
    occasion: 'Royal Wedding · Udaipur',
    rating: 5,
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 2,
    quote:
      'We flew to Jaipur specifically to visit Maa Satti after hearing about their generational Karigari. Their transparency with BIS hallmarking, gold weights, and certified stones gave us complete peace of mind. Truly the finest jewellery house in Rajasthan.',
    bride: 'Ananya & Kabir Mehta',
    occasion: 'Anniversary Heirlooms · Mumbai & London',
    rating: 5,
    avatar:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 3,
    quote:
      'The virtual video consultation was as seamless as being inside their private salon. Every single facet, Hallmark inscription, and pearl drop was demonstrated in high definition. Delivery was fully insured and impeccably presented.',
    bride: 'Meera Rao-Deshmukh',
    occasion: 'Bridal Trousseau · New Delhi',
    rating: 5,
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  },
]

// Instagram / Lookbook reel wall
const instagramPosts = [
  {
    id: 1,
    photo: 'photo-1599643477877-530eb83abc8e',
    likes: '1.8k',
    caption: 'The Rajputana Choker in candlelit amber splendour.',
  },
  {
    id: 2,
    photo: 'photo-1535632066927-ab7c9ab60908',
    likes: '2.4k',
    caption: 'Handcrafted Chandbalis waiting for royal pheras.',
  },
  {
    id: 3,
    photo: 'photo-1611652022419-a9419f74343d',
    likes: '3.1k',
    caption: 'Gold kada detailing carved by our Johari Bazaar karigars.',
  },
  {
    id: 4,
    photo: 'photo-1605100804763-247f67b3557e',
    likes: '4.5k',
    caption: 'A 1.25ct Solitaire capturing the morning Jaipur light.',
  },
  {
    id: 5,
    photo: 'photo-1617038220319-276d3cfab638',
    likes: '2.9k',
    caption: 'Real bride Shivangi adorned in Maa Satti jewels.',
  },
  {
    id: 6,
    photo: 'photo-1515562141207-7a88fb7ce338',
    likes: '1.5k',
    caption: 'Subtle daily 18K luxuries, made to be treasured.',
  },
]

const karigariSteps = [
  {
    num: '01',
    title: 'Gouache Sketching',
    desc: 'Our master illustrators create 1:1 scale gouache and charcoal portraits, mapping the placement of each gemstone and floral silhouette.',
    tag: 'Conceptual Origin',
  },
  {
    num: '02',
    title: 'Ghaat & Jadai Setting',
    desc: 'Raw 24K pure gold foil (kundan) is sculpted millimeter by millimeter around uncut Polki diamonds without artificial adhesives.',
    tag: '24K Pure Foil Setting',
  },
  {
    num: '03',
    title: 'Meenakari Enamelling',
    desc: 'The reverse of the jewellery is hand-engraved and filled with crushed mineral glass, baked in high-temperature kilns to create vibrant motifs.',
    tag: 'Royal Glass Enamel',
  },
  {
    num: '04',
    title: 'BIS Laser Hallmarking',
    desc: 'Each completed creation undergoes spectrometer purity assay and receives its government HUID laser hallmark before velvet boxing.',
    tag: 'Sovereign Certification',
  },
]

const Home = () => {
  const carouselRef = useRef(null)

  // Interactive state
  const [wishlist, setWishlist] = useState([])
  const [wishlistDrawerOpen, setWishlistDrawerOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [quickViewOpen, setQuickViewOpen] = useState(false)
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false)
  const [activeHotspot, setActiveHotspot] = useState(lookbookHotspots[0])
  const [newsletterEmail, setNewsletterEmail] = useState('')

  // Live Gold Rate Calculator state
  const [calcKarat, setCalcKarat] = useState('22K')
  const [calcGrams, setCalcGrams] = useState(25)

  // Bullion rates per gram
  const bullionRates = {
    '24K': 7425,
    '22K': 6806,
    '18K': 5568,
    '14K': 4330,
  }

  // Calculate live bullion metrics
  const metalValue = Math.round(bullionRates[calcKarat] * calcGrams)
  const makingCharges = Math.round(metalValue * 0.12) // 12% fair artisanal craft
  const gst = Math.round((metalValue + makingCharges) * 0.03) // 3% GST
  const totalEstimated = metalValue + makingCharges + gst

  // Wishlist handler
  const toggleWishlist = (product) => {
    const exists = wishlist.some((item) => item.id === product.id)
    if (exists) {
      setWishlist(wishlist.filter((item) => item.id !== product.id))
      message.info(`Removed ${product.name} from your Private Wishlist.`)
    } else {
      setWishlist([...wishlist, product])
      message.success(`Saved ${product.name} to your Private Wishlist!`)
    }
  }

  const openQuickView = (product) => {
    setSelectedProduct(product)
    setQuickViewOpen(true)
  }

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      message.error('Please provide a valid email address.')
      return
    }
    message.success('Welcome to the Maa Satti Salon Privé Circle.')
    setNewsletterEmail('')
  }

  const handleAppointmentSubmit = () => {
    message.success(
      'Your VIP Salon Consultation has been reserved. Our Senior Gemologist will contact you within 2 hours.'
    )
    setAppointmentModalOpen(false)
  }

  // FAQ accordion items
  const faqItems = [
    {
      key: '1',
      label: (
        <span className="font-serif text-lg text-[#222222]">
          How is gold purity verified at Maa Satti Jewels?
        </span>
      ),
      children: (
        <div className="text-sm leading-relaxed text-[#5e5255]">
          Every single piece crafted at our Jaipur atelier bears the official{' '}
          <strong>Bureau of Indian Standards (BIS) Hallmark</strong> along with
          the unique 6-digit laser-engraved <strong>HUID</strong> (Hallmark
          Unique Identification) code. You can verify this HUID directly on the
          official BIS Care government mobile application. All natural diamonds
          above 0.30 carats come with individualized international gemological
          certificates from <strong>IGI</strong> or <strong>GIA</strong>.
        </div>
      ),
    },
    {
      key: '2',
      label: (
        <span className="font-serif text-lg text-[#222222]">
          Can we customize or commission bespoke bridal heirlooms?
        </span>
      ),
      children: (
        <div className="text-sm leading-relaxed text-[#5e5255]">
          Yes, bespoke bridal commissions are the pride of our Jaipur heritage.
          Our master karigars work with you directly—from gouache sketches to wax
          carving, custom gold karatage selection (22K or 18K), and gemstone
          curation (certified emeralds, uncut Polki, Basra pearls). A bespoke
          bridal suite typically requires 3 to 6 weeks of dedicated handcrafting.
        </div>
      ),
    },
    {
      key: '3',
      label: (
        <span className="font-serif text-lg text-[#222222]">
          What is your Lifetime Buyback and Exchange guarantee?
        </span>
      ),
      children: (
        <div className="text-sm leading-relaxed text-[#5e5255]">
          We offer a transparent <strong>100% Lifetime Exchange</strong> and
          buyback policy based on prevailing market gold and diamond bullion
          rates across all authentic Maa Satti pieces accompanied by their
          original invoice and certificate. Your investment remains secure for
          future generations.
        </div>
      ),
    },
    {
      key: '4',
      label: (
        <span className="font-serif text-lg text-[#222222]">
          How is precious jewellery shipped and insured to our home?
        </span>
      ),
      children: (
        <div className="text-sm leading-relaxed text-[#5e5255]">
          We provide complimentary <strong>100% Insured White-Glove Transit</strong>{' '}
          across India and to over 24 countries worldwide (via secure armored
          logistics partners like Brink’s and Sequel Logistics). Your parcel is
          tamper-evident, fully insured from our atelier vault directly to your
          hands, and requires government ID verification upon delivery.
        </div>
      ),
    },
    {
      key: '5',
      label: (
        <span className="font-serif text-lg text-[#222222]">
          How should I care for handcrafted Polki and Jadau jewellery?
        </span>
      ),
      children: (
        <div className="text-sm leading-relaxed text-[#5e5255]">
          Polki and Jadau pieces are set in pure 24K gold foil and should never
          be exposed to water, perfume, hairsprays, or chemical cleaners. Store
          them in airtight suede-lined boxes with natural moisture absorbers. We
          also offer complimentary lifetime professional ultrasonic inspection
          and repolishing at our Jaipur flagship boutique.
        </div>
      ),
    },
  ]

  // Product grid renderer
  const renderProductGrid = (categoryFilter) => {
    const filtered =
      categoryFilter === 'all'
        ? productsVault
        : productsVault.filter((p) => p.category === categoryFilter)

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
        {filtered.map((item) => {
          const isWishlisted = wishlist.some((w) => w.id === item.id)
          return (
            <div
              key={item.id}
              className="msj-product-card group flex flex-col justify-between overflow-hidden"
            >
              {/* Image Container with Badges */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#fcf5f6]">
                <img
                  src={imageUrl(item.image, 700)}
                  alt={item.name}
                  loading="lazy"
                  className="product-img w-full h-full object-cover"
                />

                {/* Top-Left Pill Badge (Joyalukkas style) */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.08em] bg-[#8a152d] text-[#f9e7a7] shadow-sm">
                    {item.badge}
                  </span>
                </div>

                {/* Top-Right Wishlist Button */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(item)}
                  className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/95 flex items-center justify-center text-[#8a152d] hover:scale-110 transition-transform shadow-sm"
                  aria-label="Save to Wishlist"
                >
                  {isWishlisted ? (
                    <HeartFilled className="text-base text-[#8a152d]" />
                  ) : (
                    <HeartOutlined className="text-base text-[#666666]" />
                  )}
                </button>

                {/* Quick Action Overlay on Hover */}
                <div className="product-overlay-action absolute bottom-3 inset-x-3 z-10 flex gap-2">
                  <button
                    type="button"
                    onClick={() => openQuickView(item)}
                    className="flex-1 py-2.5 rounded-full bg-white/95 text-[#8a152d] hover:bg-[#8a152d] hover:text-white text-xs font-semibold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <EyeOutlined /> Quick Specs
                  </button>
                  <a
                    href={`https://wa.me/911414517725?text=Hello%20Maa%20Satti%20Jewels%2C%20I%20am%20interested%20in%20${encodeURIComponent(
                      item.name
                    )}%20(${item.karat}%20-%20Rs.${item.price.toLocaleString(
                      'en-IN'
                    )}).%20Please%20share%20details.`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center text-base hover:opacity-90 transition-opacity no-underline shadow-md"
                    aria-label="Enquire on WhatsApp"
                  >
                    <WhatsAppOutlined />
                  </a>
                </div>
              </div>

              {/* Product Details */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#fdf2f4] text-[#8a152d] border border-[#f2d6dc]">
                      {item.karat}
                    </span>
                    <span className="text-[11px] font-medium text-[#777777]">
                      {item.grossWeight}
                    </span>
                  </div>

                  <h3 className="font-serif text-[19px] font-semibold text-[#222222] group-hover:text-[#8a152d] transition-colors leading-snug">
                    {item.name}
                  </h3>

                  <p className="text-xs text-[#737373] line-clamp-1 mt-1">
                    {item.gemstones}
                  </p>
                </div>

                <div className="pt-3.5 mt-3.5 border-t border-[#f2e8ea] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase text-[#888888] block tracking-wider">
                      Atelier Value
                    </span>
                    <span className="text-lg font-bold text-[#8a152d]">
                      ₹{item.price.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-xs bg-[#fdf8e8] border border-[#f0dfb0] px-2 py-1 rounded-full">
                    <StarFilled className="text-[11px] text-[#e0ae0a]" />
                    <span className="font-semibold text-[#3a2f12]">{item.rating}</span>
                    <span className="text-[#8d7d52] text-[10px]">
                      ({item.reviewsCount})
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div className="msj-joy-home">
      {/* 1. JOYALUKKAS-STYLE TOP UTILITY / LIVE GOLD RATE TICKER BAR */}
      <div className="bg-[#8a152d] text-white border-b border-[#c99a2e]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#f3dc98] uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e0ae0a] animate-pulse" />
              Today&apos;s Gold Rate
            </span>
            <span>
              24K: <strong className="text-[#f3dc98]">₹7,425/g</strong>
            </span>
            <span className="hidden sm:inline text-white/35">|</span>
            <span>
              22K: <strong className="text-[#f3dc98]">₹6,806/g</strong>
            </span>
            <span className="hidden md:inline text-white/35">|</span>
            <span className="hidden md:inline">
              18K: <strong className="text-[#f3dc98]">₹5,568/g</strong>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setWishlistDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#f3dc98] transition-colors font-medium"
            >
              <HeartOutlined />
              <span>Wishlist ({wishlist.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setAppointmentModalOpen(true)}
              className="inline-flex items-center gap-1.5 text-[#f3dc98] hover:text-white transition-colors font-semibold"
            >
              <CalendarOutlined />
              <span className="hidden sm:inline">Private Appointment</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. FULL-WIDTH PROMOTIONAL HERO CAROUSEL */}
      <section className="relative overflow-hidden bg-[#4e0918]">
        <Carousel
          ref={carouselRef}
          autoplay
          autoplaySpeed={6500}
          effect="fade"
          className="msj-hero-carousel"
        >
          {heroSlides.map((slide) => (
            <div key={slide.id}>
              <div className="msj-hero-slide">
                <div
                  className="msj-hero-bg"
                  style={{
                    backgroundImage: `url(${imageUrl(slide.image, 1920)})`,
                    backgroundPosition: slide.bgPosition || 'center',
                  }}
                />
                <div
                  className={
                    slide.isCampaign
                      ? 'msj-hero-overlay msj-hero-overlay--campaign'
                      : 'msj-hero-overlay'
                  }
                />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 w-full">
                  <div
                    className={`msj-hero-content space-y-5 text-white ${
                      slide.isCampaign ? 'max-w-md lg:max-w-lg' : 'max-w-xl'
                    }`}
                  >
                    {/* Eyebrow badge */}
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/12 border border-[#f3dc98]/50 backdrop-blur-sm">
                      <CrownOutlined className="text-[#f3dc98] text-xs" />
                      <span className="text-[10px] sm:text-xs uppercase tracking-[0.18em] font-semibold text-[#f9ebc0]">
                        {slide.tag}
                      </span>
                    </div>

                    {/* Hero Headline */}
                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-white">
                      {slide.title}
                      <span className="block italic text-[#f3dc98] font-normal mt-1">
                        {slide.subtitle}
                      </span>
                    </h1>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-[#f7e9ec] max-w-lg leading-relaxed font-light">
                      {slide.description}
                    </p>

                    {/* Specs line */}
                    <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#f3dc98] font-medium border-l-2 border-[#e0ae0a] pl-3">
                      {slide.specs}
                    </div>

                    {/* CTAs */}
                    <div className="pt-2 flex flex-wrap items-center gap-3.5">
                      <Link
                        to="/products"
                        className="msj-shimmer-btn px-7 py-3.5 rounded-full bg-gradient-to-r from-[#e6bc3b] to-[#c99a2e] hover:from-[#f0cb56] hover:to-[#d4a437] text-[#3a0712] font-bold text-xs uppercase tracking-[0.14em] transition-all duration-300 shadow-[0_10px_28px_-8px_rgba(224,174,10,0.55)] no-underline inline-flex items-center gap-2"
                      >
                        {slide.ctaPrimary} <ArrowRightOutlined />
                      </Link>

                      <button
                        type="button"
                        onClick={() => setAppointmentModalOpen(true)}
                        className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/60 font-semibold text-xs uppercase tracking-[0.14em] transition-all duration-200 backdrop-blur-sm inline-flex items-center gap-2"
                      >
                        <CalendarOutlined /> {slide.ctaSecondary}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Carousel>

        {/* Left & Right Circular Hero Arrows (Joyalukkas style) */}
        <button
          type="button"
          onClick={() => carouselRef.current?.prev()}
          className="msj-hero-arrow absolute left-4 lg:left-7 top-1/2 -translate-y-1/2 z-20 hidden md:flex"
          aria-label="Previous slide"
        >
          <LeftOutlined />
        </button>
        <button
          type="button"
          onClick={() => carouselRef.current?.next()}
          className="msj-hero-arrow absolute right-4 lg:right-7 top-1/2 -translate-y-1/2 z-20 hidden md:flex"
          aria-label="Next slide"
        >
          <RightOutlined />
        </button>
      </section>

      {/* 2B. 3D COVERFLOW "SHOP BY CATEGORIES" SLIDER (Obsidian Showcase Stage) */}
      <CategoryCoverflow />

      {/* 3. SHOP BY CATEGORY — CIRCULAR VISUAL GRID (SIGNATURE JOYALUKKAS STYLE) */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8a152d] font-bold mb-1.5">
              Curated Silhouettes
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#222222] font-semibold tracking-tight">
              Discover Your <em className="text-[#8a152d] font-normal">Kind of Beautiful</em>
            </h2>
            <div className="msj-ornament-divider">
              <span className="msj-ornament-diamond" />
            </div>
            <p className="text-sm text-[#666666] mt-3.5">
              From imperial bridal haar to delicate solitaire rings, explore our
              timeless categories sculpted in pure gold and radiant gems.
            </p>
          </div>

          <div className="msj-3d-stage grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-5 gap-y-8 lg:gap-x-8 lg:gap-y-10">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to="/products"
                className="msj-cat-circle-card group flex flex-col items-center text-center no-underline"
              >
                <div className="msj-cat-ring w-36 h-36 sm:w-40 sm:h-40 lg:w-44 lg:h-44 relative">
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#fcf5f6]">
                    <img
                      src={imageUrl(cat.image, 500)}
                      alt={cat.name}
                      loading="lazy"
                      className="category-img w-full h-full object-cover"
                    />
                  </div>
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-[#8a152d] text-[#f9e7a7] text-[9px] font-bold uppercase tracking-wider shadow-sm">
                    {cat.tag}
                  </span>
                </div>

                <h3 className="font-serif text-lg sm:text-xl text-[#222222] group-hover:text-[#8a152d] transition-colors font-semibold mt-4 leading-snug">
                  {cat.name}
                </h3>
                <p className="text-xs text-[#777777] mt-0.5">{cat.count}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROMISE & ASSURANCE STRIP (JOYALUKKAS TRUST BAR) */}
      <section className="py-10 bg-[#fcf6f7] border-y border-[#efe1e4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white rounded-xl border border-[#efe2e5] p-5 flex items-start gap-4 shadow-sm hover:border-[#8a152d]/40 transition-colors">
              <div className="w-12 h-12 rounded-full bg-[#fdf2f4] border border-[#f0d0d7] flex items-center justify-center text-[#8a152d] shrink-0 text-xl">
                <SafetyCertificateOutlined />
              </div>
              <div>
                <h4 className="font-serif text-lg font-semibold text-[#222222] leading-tight">
                  100% BIS Hallmarked
                </h4>
                <p className="text-xs text-[#666666] mt-1 leading-snug">
                  Govt. certified 6-digit laser HUID gold authenticity on every piece.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#efe2e5] p-5 flex items-start gap-4 shadow-sm hover:border-[#8a152d]/40 transition-colors">
              <div className="w-12 h-12 rounded-full bg-[#fdf2f4] border border-[#f0d0d7] flex items-center justify-center text-[#8a152d] shrink-0 text-xl">
                <CrownOutlined />
              </div>
              <div>
                <h4 className="font-serif text-lg font-semibold text-[#222222] leading-tight">
                  Certified Diamonds
                </h4>
                <p className="text-xs text-[#666666] mt-1 leading-snug">
                  GIA, IGI &amp; SGL accredited conflict-free natural diamonds.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#efe2e5] p-5 flex items-start gap-4 shadow-sm hover:border-[#8a152d]/40 transition-colors">
              <div className="w-12 h-12 rounded-full bg-[#fdf2f4] border border-[#f0d0d7] flex items-center justify-center text-[#8a152d] shrink-0 text-xl">
                <EnvironmentOutlined />
              </div>
              <div>
                <h4 className="font-serif text-lg font-semibold text-[#222222] leading-tight">
                  Jaipur Master Karigari
                </h4>
                <p className="text-xs text-[#666666] mt-1 leading-snug">
                  Hand-finished by 3rd-generation goldsmiths in Johari Bazaar.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#efe2e5] p-5 flex items-start gap-4 shadow-sm hover:border-[#8a152d]/40 transition-colors">
              <div className="w-12 h-12 rounded-full bg-[#fdf2f4] border border-[#f0d0d7] flex items-center justify-center text-[#8a152d] shrink-0 text-xl">
                <ThunderboltOutlined />
              </div>
              <div>
                <h4 className="font-serif text-lg font-semibold text-[#222222] leading-tight">
                  Insured Delivery &amp; Buyback
                </h4>
                <p className="text-xs text-[#666666] mt-1 leading-snug">
                  100% white-glove transit insurance &amp; lifetime exchange promise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4B. ABOUT MSJ & AWARD-WINNING HERITAGE (From maasattijewels.com) */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#efe2e5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="msj-3d-stage grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#8a152d] font-bold">
                About MSJ · Est. 2003
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#222222] font-semibold leading-tight">
                Jaipur’s Royal Heritage,{' '}
                <em className="text-[#8a152d] font-normal">Crafted for Today</em>
              </h2>
              <p className="text-sm sm:text-base text-[#4d4446] leading-relaxed">
                Established in 2003 in Jaipur, Rajasthan, <strong>Maa Satti Jewels Private Limited</strong> operates a
                state-of-the-art <strong>65,000 sq. ft.</strong> manufacturing facility at F-60, EPIP, Sitapura.
                We specialize in real <strong>14K, 18K, and 22K gold jewellery</strong> featuring Polki (uncut diamonds),
                certified diamonds, and natural gemstones for wholesalers, retailers, global brands, and bespoke bridal commissions.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-xl bg-[#fcf6f7] border border-[#efe2e5] p-3.5 text-center">
                  <span className="font-display text-xl sm:text-2xl font-bold text-[#8a152d] block">2003</span>
                  <span className="text-[11px] text-[#666666] font-medium">Established</span>
                </div>
                <div className="rounded-xl bg-[#fcf6f7] border border-[#efe2e5] p-3.5 text-center">
                  <span className="font-display text-xl sm:text-2xl font-bold text-[#8a152d] block">65K+</span>
                  <span className="text-[11px] text-[#666666] font-medium">Sq. Ft. Atelier</span>
                </div>
                <div className="rounded-xl bg-[#fcf6f7] border border-[#efe2e5] p-3.5 text-center">
                  <span className="font-display text-xl sm:text-2xl font-bold text-[#8a152d] block">3× JEA</span>
                  <span className="text-[11px] text-[#666666] font-medium">Award Winner</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="px-7 py-3 rounded-full bg-[#8a152d] hover:bg-[#660d20] text-white text-xs font-bold uppercase tracking-wider no-underline inline-flex items-center gap-2 transition-colors shadow-sm"
                >
                  Read About MSJ <ArrowRightOutlined />
                </Link>
                <Link
                  to="/our-team"
                  className="px-6 py-3 rounded-full border border-[#8a152d] text-[#8a152d] hover:bg-[#fdf2f4] text-xs font-bold uppercase tracking-wider no-underline inline-flex items-center gap-2 transition-colors"
                >
                  Meet Leadership
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="msj-3d-float grid grid-cols-2 gap-3.5">
                <img
                  src="/images/atelier-1.jpg"
                  alt="MSJ Sitapura Manufacturing Atelier"
                  className="msj-3d-card rounded-2xl aspect-[4/3] w-full object-cover border border-[#efe2e5] shadow-md"
                />
                <img
                  src="/images/atelier-2.jpg"
                  alt="MSJ Master Craftsmanship"
                  className="msj-3d-card rounded-2xl aspect-[4/3] w-full object-cover border border-[#efe2e5] shadow-md"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { img: '/images/award-1.png', year: '2023 JEA', label: 'Silent Luxury' },
                  { img: '/images/award-2.png', year: '2024 JEA', label: 'Architectural Heritage' },
                  { img: '/images/award-3.png', year: '2025 JEA', label: 'Fluid Heritage' },
                ].map((aw) => (
                  <div
                    key={aw.year}
                    className="msj-3d-card rounded-xl bg-[#fcf6f7] border border-[#efe2e5] p-2.5 text-center"
                  >
                    <img
                      src={aw.img}
                      alt={`${aw.year} ${aw.label}`}
                      className="w-full h-20 object-cover rounded-lg mb-2"
                    />
                    <span className="text-[10px] font-bold text-[#8a152d] block">{aw.year}</span>
                    <span className="text-[10px] text-[#555555] block leading-tight">{aw.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SIGNATURE BESTSELLERS & CURATED VAULT */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#8a152d] font-bold mb-1.5">
                The Maa Satti Vault
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#222222] font-semibold tracking-tight">
                Signature <em className="text-[#8a152d] font-normal">Masterpieces</em>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setWishlistDrawerOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#fdf2f4] border border-[#e9cad1] hover:border-[#8a152d] text-xs font-semibold uppercase tracking-wider text-[#8a152d] transition-colors"
              >
                <Badge count={wishlist.length} size="small" color="#8a152d">
                  <HeartOutlined className="text-base text-[#8a152d] mr-1" />
                </Badge>
                <span>Private Wishlist</span>
              </button>

              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#8a152d] hover:bg-[#660d20] text-white text-xs font-semibold uppercase tracking-wider no-underline transition-colors shadow-sm"
              >
                <span>View Full Catalog</span> <ArrowRightOutlined />
              </Link>
            </div>
          </div>

          <Tabs
            defaultActiveKey="all"
            centered
            className="msj-joy-tabs"
            items={[
              {
                key: 'all',
                label: 'All Icons',
                children: renderProductGrid('all'),
              },
              {
                key: 'bridal',
                label: 'Royal Bridal',
                children: renderProductGrid('bridal'),
              },
              {
                key: 'polki',
                label: 'Polki & Kundan',
                children: renderProductGrid('polki'),
              },
              {
                key: 'solitaires',
                label: 'Solitaires & Diamonds',
                children: renderProductGrid('solitaires'),
              },
              {
                key: 'everyday',
                label: 'Everyday 18K Gold',
                children: renderProductGrid('everyday'),
              },
            ]}
          />
        </div>
      </section>

      {/* 6. BRIDAL LOOKBOOK SHOWCASE (SPLIT CARD) */}
      <section className="py-16 lg:py-22 bg-[#faf6f1] border-y border-[#efe6db]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-[#ece0e2] shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Editorial Visual with Hotspots */}
            <div className="lg:col-span-6 relative">
              <div className="relative overflow-hidden aspect-[4/4] sm:aspect-[4/3] lg:aspect-[4/5] bg-[#f5ebed]">
                <img
                  src={imageUrl('photo-1599643477877-530eb83abc8e', 1400)}
                  alt="Royal Jaipur Bride wearing Maa Satti Jewellery"
                  className="w-full h-full object-cover"
                />

                {lookbookHotspots.map((spot) => (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspot(spot)}
                    style={{ top: spot.top, left: spot.left }}
                    className={`hotspot-pin ${
                      activeHotspot.id === spot.id
                        ? 'scale-125 bg-[#8a152d] text-white border-[#e0ae0a]'
                        : ''
                    }`}
                    aria-label={`Inspect ${spot.title}`}
                  >
                    <EyeOutlined className="text-xs" />
                  </button>
                ))}

                <div className="absolute bottom-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-[#8a152d]/90 backdrop-blur-sm text-[11px] font-medium text-[#f9e7a7]">
                  ✦ Interactive Lookbook · Tap Pins to Inspect
                </div>
              </div>
            </div>

            {/* Hotspot Detail Card & Story */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#8a152d] font-bold mb-2">
                  Editorial Styling Studio
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#222222] font-semibold leading-tight">
                  The Noor Mahal <em className="text-[#8a152d] font-normal">Bridal Ensemble</em>
                </h2>
                <p className="text-sm text-[#666666] mt-3 leading-relaxed">
                  Curated by our head stylist in Jaipur. Every element—from the
                  tiered Polki choker to the seed pearl chandbalis—is balanced in
                  harmony to accentuate feminine royalty.
                </p>
              </div>

              {/* Active Hotspot Spotlight Box */}
              <div className="rounded-xl bg-[#fcf6f7] border-2 border-[#8a152d]/25 p-5">
                <div className="flex gap-4 items-center">
                  <img
                    src={imageUrl(activeHotspot.image, 200)}
                    alt={activeHotspot.title}
                    className="w-20 h-20 rounded-lg object-cover bg-white border border-[#eadde0]"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#9c741b] block">
                      {activeHotspot.karat}
                    </span>
                    <h4 className="font-serif text-xl font-semibold text-[#222222] truncate">
                      {activeHotspot.title}
                    </h4>
                    <span className="text-lg font-bold text-[#8a152d] block mt-0.5">
                      {activeHotspot.price}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-[#ebd9dd] flex flex-wrap items-center gap-3">
                  <a
                    href={`https://wa.me/911414517725?text=I%20would%20like%20to%20inquire%20about%20the%20${encodeURIComponent(
                      activeHotspot.title
                    )}%20(${activeHotspot.price})%20from%20the%20Noor%20Mahal%20Lookbook.`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2.5 px-4 rounded-full bg-[#8a152d] hover:bg-[#660d20] text-white text-xs font-semibold uppercase tracking-wider text-center no-underline transition-colors flex items-center justify-center gap-2"
                  >
                    <WhatsAppOutlined /> Direct Atelier Inquiry
                  </a>

                  <button
                    type="button"
                    onClick={() => setAppointmentModalOpen(true)}
                    className="px-5 py-2.5 rounded-full border border-[#8a152d] text-[#8a152d] hover:bg-[#8a152d] hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    Try In Salon
                  </button>
                </div>
              </div>

              <div className="space-y-2 text-xs text-[#555555]">
                <div className="flex items-center gap-2">
                  <CheckCircleOutlined className="text-[#8a152d]" />
                  <span>Complimentary custom neck &amp; wrist sizing included</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircleOutlined className="text-[#8a152d]" />
                  <span>Available for private viewing at Jaipur Flagship Boutique</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. LIVE GOLD RATE & TRANSPARENCY CALCULATOR (CRIMSON SCHEME BANNER) */}
      <section className="msj-crimson-banner py-16 lg:py-22 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="msj-3d-stage grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/12 border border-[#f3dc98]/50 text-[#f3dc98] text-[10px] uppercase tracking-[0.18em] font-semibold">
                <CalculatorOutlined /> Bullion Transparency System
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight text-white">
                Fair &amp; Honest <em className="text-[#f3dc98] font-normal">Gold Pricing</em>
              </h2>

              <p className="text-sm sm:text-base text-[#f5e3e7] leading-relaxed font-light">
                At Maa Satti Jewels, luxury is built on transparency. Unlike
                opaque retail markups, our heirloom pricing strictly decouples
                live international bullion rates from our artisan making craft.
                Test our live transparency calculator below.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="rounded-xl p-3.5 bg-white/10 border border-[#f3dc98]/35 backdrop-blur-sm text-center">
                  <span className="text-[10px] uppercase tracking-wider text-[#f3d6dc] block">
                    24K Pure Gold
                  </span>
                  <span className="text-lg sm:text-xl text-[#f3dc98] font-bold">
                    ₹7,425/g
                  </span>
                </div>
                <div className="rounded-xl p-3.5 bg-white/10 border border-[#f3dc98]/35 backdrop-blur-sm text-center">
                  <span className="text-[10px] uppercase tracking-wider text-[#f3d6dc] block">
                    22K Hallmarked
                  </span>
                  <span className="text-lg sm:text-xl text-[#f3dc98] font-bold">
                    ₹6,806/g
                  </span>
                </div>
                <div className="rounded-xl p-3.5 bg-white/10 border border-[#f3dc98]/35 backdrop-blur-sm text-center">
                  <span className="text-[10px] uppercase tracking-wider text-[#f3d6dc] block">
                    18K Diamond Gold
                  </span>
                  <span className="text-lg sm:text-xl text-[#f3dc98] font-bold">
                    ₹5,568/g
                  </span>
                </div>
              </div>
            </div>

            {/* White Rounded Calculator Card */}
            <div className="lg:col-span-6">
              <div className="bg-white text-[#222222] rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#f3dc98]/50 space-y-5">
                <div className="border-b border-[#f0e3e6] pb-3.5 flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-[#222222] font-semibold">
                    Jewellery Valuation Estimator
                  </h3>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#fdf2f4] text-[#8a152d]">
                    Live Rates
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-wider text-[#666666] block mb-1.5 font-semibold">
                      Select Gold Karat
                    </label>
                    <Select
                      value={calcKarat}
                      onChange={(val) => setCalcKarat(val)}
                      className="w-full h-11"
                      options={[
                        { value: '24K', label: '24 Karat Pure Bullion (999)' },
                        { value: '22K', label: '22 Karat Royal Hallmark (916)' },
                        { value: '18K', label: '18 Karat Fine Gold (750)' },
                        { value: '14K', label: '14 Karat Minimalist (585)' },
                      ]}
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider text-[#666666] block mb-1.5 font-semibold">
                      Estimated Weight (Grams)
                    </label>
                    <InputNumber
                      min={1}
                      max={500}
                      value={calcGrams}
                      onChange={(val) => setCalcGrams(val || 1)}
                      className="w-full h-11 text-base flex items-center"
                      addonAfter="Grams"
                    />
                  </div>
                </div>

                <div className="rounded-xl bg-[#fcf6f7] p-4 border border-[#eedde1] space-y-2 text-xs">
                  <div className="flex justify-between text-[#555555]">
                    <span>
                      Pure Metal Bullion ({calcGrams}g @ ₹{bullionRates[calcKarat]}/g):
                    </span>
                    <span className="font-semibold text-[#222222]">
                      ₹{metalValue.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#555555]">
                    <span>Atelier Hand-Karigari (12% fair craft):</span>
                    <span className="font-semibold text-[#222222]">
                      ₹{makingCharges.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#555555]">
                    <span>Statutory GST (3% Govt):</span>
                    <span className="font-semibold text-[#222222]">
                      ₹{gst.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="border-t border-[#e8d4d8] pt-3 mt-2 flex justify-between items-center">
                    <span className="text-[#8a152d] font-serif text-base font-semibold">
                      Estimated Investment:
                    </span>
                    <span className="text-2xl text-[#8a152d] font-bold">
                      ₹{totalEstimated.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <a
                  href={`https://wa.me/911414517725?text=Hello%20Maa%20Satti%20Jewels%2C%20I%20used%20your%20Gold%20Calculator%20for%20${calcGrams}g%20of%20${calcKarat}%20Gold%20(Estimated%20Rs.${totalEstimated.toLocaleString(
                    'en-IN'
                  )}).%20I%20would%20like%20to%20discuss%20a%20commission.`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 rounded-full bg-[#8a152d] hover:bg-[#660d20] text-white text-xs font-bold uppercase tracking-wider text-center no-underline transition-colors flex items-center justify-center gap-2 shadow-md"
                >
                  <WhatsAppOutlined /> Request Custom Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. THE ATELIER & JAIPUR CRAFTSMANSHIP JOURNEY */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8a152d] font-bold mb-1.5">
              The Maa Satti Heritage
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#222222] font-semibold tracking-tight">
              The 4 Sacred Steps of <em className="text-[#8a152d] font-normal">Jaipuri Karigari</em>
            </h2>
            <div className="msj-ornament-divider">
              <span className="msj-ornament-diamond" />
            </div>
            <p className="text-sm text-[#666666] mt-4 leading-relaxed">
              Every jewel at Maa Satti begins in the ancient alleys of Johari
              Bazaar, Jaipur. Over 120 dedicated hours of generational handcrafting
              transform raw gold into family heirlooms.
            </p>
          </div>

          <div className="msj-3d-stage grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {karigariSteps.map((step) => (
              <div
                key={step.num}
                className="msj-3d-card bg-white rounded-xl border border-[#ece0e2] border-t-4 border-t-[#8a152d] p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#fdf2f4] border border-[#f0d0d7] font-serif text-xl font-bold text-[#8a152d] mb-4">
                    {step.num}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#222222]">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#666666] mt-2 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <div className="mt-5 pt-3.5 border-t border-[#f3eaec] text-[10px] uppercase tracking-widest text-[#9c741b] font-bold">
                  ✦ {step.tag}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CLIENT LOVE & ROYAL BRIDES TESTIMONIALS */}
      <section className="py-16 lg:py-22 bg-[#fcf6f7] border-y border-[#efe1e4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8a152d] font-bold mb-1.5">
              Beloved by Royal Brides
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#222222] font-semibold tracking-tight">
              Stories We <em className="text-[#8a152d] font-normal">Cherish Forever</em>
            </h2>
            <div className="msj-ornament-divider">
              <span className="msj-ornament-diamond" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((test) => (
              <div
                key={test.id}
                className="bg-white rounded-2xl border border-[#ece0e2] p-7 shadow-sm flex flex-col justify-between hover:border-[#8a152d]/35 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(test.rating)].map((_, i) => (
                      <StarFilled key={i} className="text-sm text-[#e0ae0a]" />
                    ))}
                  </div>

                  <p className="text-[#444444] leading-relaxed italic font-serif text-[17px]">
                    &ldquo;{test.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-[#f3eaec] flex items-center gap-3.5">
                  <img
                    src={test.avatar}
                    alt={test.bride}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#8a152d]/40"
                  />
                  <div>
                    <h4 className="font-serif text-base font-semibold text-[#222222]">
                      {test.bride}
                    </h4>
                    <span className="text-[11px] text-[#8a152d] uppercase tracking-wider font-medium block">
                      {test.occasion}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. VIP PRIVATE SALON CONSULTATION BANNER */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="msj-crimson-banner rounded-2xl px-6 sm:px-12 py-14 text-center text-white overflow-hidden shadow-xl">
            <div className="relative z-10 max-w-3xl mx-auto space-y-5">
              <p className="text-xs uppercase tracking-[0.24em] text-[#f3dc98] font-bold">
                Private VIP Viewing Suite
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white leading-tight">
                Some Masterpieces Deserve to be{' '}
                <em className="text-[#f3dc98] font-normal">Experienced in Person.</em>
              </h2>
              <p className="text-sm sm:text-base text-[#f6e4e8] max-w-xl mx-auto leading-relaxed font-light">
                Step into our private salon suite at the Jaipur flagship boutique or
                schedule an exclusive Ultra-HD video preview with our Senior
                Gemologist.
              </p>
              <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setAppointmentModalOpen(true)}
                  className="px-8 py-3.5 rounded-full bg-[#e0ae0a] hover:bg-[#c99a2e] text-[#3a0712] font-bold text-xs uppercase tracking-[0.14em] transition-all shadow-lg flex items-center gap-2"
                >
                  <CalendarOutlined /> Reserve Private Salon Viewing
                </button>
                <a
                  href="tel:+911414517725"
                  className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/60 font-semibold text-xs uppercase tracking-[0.14em] transition-all no-underline flex items-center gap-2"
                >
                  <PhoneOutlined /> Direct Concierge Desk
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. INSTAGRAM & COMMUNITY LOOKBOOK WALL */}
      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8a152d] font-bold mb-1">
              Social Salon
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#222222] font-semibold">
              #MaaSattiJewels on Instagram
            </h2>
          </div>
          <a
            href="https://www.instagram.com/maasattijewels/"
            target="_blank"
            rel="noreferrer"
            className="text-xs uppercase tracking-wider text-[#8a152d] hover:text-[#660d20] font-bold no-underline flex items-center gap-1.5"
          >
            Follow @maasattijewels <ArrowRightOutlined />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              href="https://www.instagram.com/maasattijewels/"
              target="_blank"
              rel="noreferrer"
              className="relative aspect-square rounded-xl overflow-hidden group bg-[#f6ecef] no-underline shadow-sm"
            >
              <img
                src={imageUrl(post.photo, 400)}
                alt={post.caption}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#660d20]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-3 text-white text-center">
                <HeartFilled className="text-lg text-[#f3dc98] mb-1" />
                <span className="text-xs font-bold">{post.likes}</span>
                <span className="text-[10px] line-clamp-2 mt-1 text-[#fcecf0]">
                  {post.caption}
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 12. FAQ & CARE ACCORDION */}
      <section className="py-16 lg:py-20 bg-[#fcf6f7] border-t border-[#efe1e4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8a152d] font-bold mb-1.5">
              Curated Guidance
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#222222] font-semibold">
              Frequently Asked Questions &amp; Care
            </h2>
            <div className="msj-ornament-divider">
              <span className="msj-ornament-diamond" />
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#ece0e2] shadow-sm bg-white">
            <Collapse
              items={faqItems}
              defaultActiveKey={['1']}
              bordered={false}
              className="msj-joy-collapse bg-white"
            />
          </div>
        </div>
      </section>

      {/* 13. VIP NEWSLETTER & SALON PRIVÉ CIRCLE */}
      <section className="py-14 bg-[#4e0918] text-white border-t-2 border-[#c99a2e]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xl text-[#f3dc98] block">❖</span>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
            Join the Salon Privé Circle
          </h3>
          <p className="text-xs sm:text-sm text-[#f2dce1] max-w-md mx-auto leading-relaxed">
            Receive private invitations to limited heirloom unveils, seasonal
            lookbooks, and priority salon bookings.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
          >
            <Input
              size="large"
              placeholder="Enter your private email..."
              prefix={<MailOutlined className="text-[#8a152d] mr-2" />}
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="py-2.5 px-4 bg-white text-[#222222] border-transparent rounded-full"
            />
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              className="w-full sm:w-auto px-7 font-bold uppercase tracking-wider text-xs bg-[#e0ae0a] hover:bg-[#c99a2e] text-[#3a0712] rounded-full h-11 border-none"
            >
              Subscribe
            </Button>
          </form>

          <p className="text-[10px] text-[#d9b8c0] tracking-wider uppercase pt-1">
            Discretion guaranteed · Unsubscribe at any time
          </p>
        </div>
      </section>

      {/* =========================================================================
          MODALS & DRAWERS (ANT DESIGN)
          ========================================================================= */}

      {/* A. PRODUCT QUICK VIEW MODAL */}
      <Modal
        open={quickViewOpen}
        onCancel={() => setQuickViewOpen(false)}
        footer={null}
        width={850}
        centered
        styles={{
          content: {
            padding: '0px',
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            overflow: 'hidden',
          },
        }}
      >
        {selectedProduct && (
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="aspect-[4/5] bg-[#fcf5f6]">
              <img
                src={imageUrl(selectedProduct.image, 900)}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center justify-between text-xs text-[#777777] uppercase tracking-wider mb-2">
                  <span className="font-bold text-[#8a152d]">
                    {selectedProduct.badge}
                  </span>
                  <span>{selectedProduct.hallmark}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#222222] leading-snug">
                  {selectedProduct.name}
                </h3>

                <div className="mt-2 flex items-center gap-2">
                  <Rate
                    disabled
                    defaultValue={selectedProduct.rating}
                    allowHalf
                    className="text-xs text-[#e0ae0a]"
                  />
                  <span className="text-xs text-[#777777]">
                    ({selectedProduct.reviewsCount} verified reviews)
                  </span>
                </div>

                <div className="mt-4 pb-4 border-b border-[#f0e5e8]">
                  <span className="text-3xl font-bold text-[#8a152d]">
                    ₹{selectedProduct.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[11px] text-[#777777] block mt-0.5">
                    Inclusive of all taxes &amp; BIS insured delivery
                  </span>
                </div>

                <div className="py-4 space-y-2 text-xs text-[#555555]">
                  <div className="flex justify-between py-1 border-b border-[#f6eff0]">
                    <span className="font-semibold text-[#222222]">Metal Purity:</span>
                    <span>{selectedProduct.karat}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#f6eff0]">
                    <span className="font-semibold text-[#222222]">Gross Weight:</span>
                    <span>{selectedProduct.grossWeight}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#f6eff0]">
                    <span className="font-semibold text-[#222222]">Net Gold Weight:</span>
                    <span>{selectedProduct.netGoldWeight}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#f6eff0]">
                    <span className="font-semibold text-[#222222]">Gemstones:</span>
                    <span className="text-right max-w-[200px]">
                      {selectedProduct.gemstones}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#666666] leading-relaxed">
                  {selectedProduct.description}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <a
                  href={`https://wa.me/911414517725?text=Hello%20Maa%20Satti%20Jewels%2C%20I%20am%20inquiring%20about%20${encodeURIComponent(
                    selectedProduct.name
                  )}%20(Price:%20Rs.${selectedProduct.price.toLocaleString(
                    'en-IN'
                  )}).%20Please%20share%20HD%20video%20and%20availability.`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 rounded-full bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider text-center no-underline transition-opacity hover:opacity-90 flex items-center justify-center gap-2"
                >
                  <WhatsAppOutlined className="text-base" /> Inquire With Gemologist
                </a>

                <button
                  type="button"
                  onClick={() => toggleWishlist(selectedProduct)}
                  className="w-full py-3 rounded-full border border-[#8a152d] text-[#8a152d] hover:bg-[#fdf2f4] text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  {wishlist.some((w) => w.id === selectedProduct.id) ? (
                    <>
                      <HeartFilled className="text-[#8a152d]" /> Remove from Wishlist
                    </>
                  ) : (
                    <>
                      <HeartOutlined /> Save to Private Wishlist
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* B. WISHLIST DRAWER */}
      <Drawer
        title={
          <div className="flex items-center justify-between py-1">
            <span className="font-serif text-xl font-semibold text-[#222222]">
              Your Private Wishlist
            </span>
            <Tag color="#8a152d">{wishlist.length} Items</Tag>
          </div>
        }
        placement="right"
        width={420}
        onClose={() => setWishlistDrawerOpen(false)}
        open={wishlistDrawerOpen}
        styles={{
          header: { background: '#fcf6f7', borderBottom: '1px solid #eadde0' },
          body: { background: '#ffffff', padding: '20px' },
        }}
      >
        {wishlist.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <HeartOutlined className="text-4xl text-[#d7b2ba]" />
            <h4 className="font-serif text-xl text-[#222222]">
              Your Wishlist is Empty
            </h4>
            <p className="text-xs text-[#666666] max-w-xs mx-auto">
              Tap the heart icon on any piece across our collection to save your
              personal heirloom selection.
            </p>
            <Button
              type="primary"
              onClick={() => setWishlistDrawerOpen(false)}
              className="mt-2 bg-[#8a152d] text-white font-semibold text-xs uppercase rounded-full border-none px-6"
            >
              Explore Collections
            </Button>
          </div>
        ) : (
          <div className="flex flex-col justify-between h-full">
            <div className="space-y-4 overflow-y-auto pr-1">
              {wishlist.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#fcf6f7] rounded-xl border border-[#ece0e2] p-3 flex gap-3 items-center justify-between"
                >
                  <img
                    src={imageUrl(item.image, 160)}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover bg-white"
                  />
                  <div className="flex-1 min-w-0">
                    <h5 className="font-serif text-sm font-semibold text-[#222222] truncate">
                      {item.name}
                    </h5>
                    <span className="text-[11px] text-[#777777] block">
                      {item.karat} · {item.grossWeight}
                    </span>
                    <span className="text-sm font-bold text-[#8a152d] block mt-0.5">
                      ₹{item.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(item)}
                    className="text-xs text-[#8a152d] font-medium hover:underline p-1"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-[#ece0e2] mt-6 space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-[#666666]">Total Wishlist Valuation:</span>
                <span className="text-xl font-bold text-[#8a152d]">
                  ₹
                  {wishlist
                    .reduce((sum, item) => sum + item.price, 0)
                    .toLocaleString('en-IN')}
                </span>
              </div>

              <a
                href={`https://wa.me/911414517725?text=Hello%20Maa%20Satti%20Jewels%2C%20here%20is%20my%20curated%20wishlist%20(${
                  wishlist.length
                }%20items):%20${encodeURIComponent(
                  wishlist.map((w) => w.name).join(', ')
                )}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 rounded-full bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider text-center no-underline flex items-center justify-center gap-2"
              >
                <WhatsAppOutlined /> Inquire All on WhatsApp
              </a>

              <Button
                block
                onClick={() => {
                  setWishlistDrawerOpen(false)
                  setAppointmentModalOpen(true)
                }}
                className="py-3 h-auto rounded-full border-[#8a152d] text-xs font-semibold uppercase tracking-wider text-[#8a152d]"
              >
                Schedule Private Viewing For Wishlist
              </Button>
            </div>
          </div>
        )}
      </Drawer>

      {/* C. PRIVATE VIP SALON APPOINTMENT MODAL */}
      <Modal
        open={appointmentModalOpen}
        onCancel={() => setAppointmentModalOpen(false)}
        footer={null}
        width={600}
        centered
        styles={{
          content: {
            padding: '32px',
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            border: '1px solid #eadde0',
          },
        }}
      >
        <div className="space-y-6">
          <div className="text-center">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#8a152d] font-bold block">
              Haute Joaillerie Atelier
            </span>
            <h3 className="font-serif text-3xl font-semibold text-[#222222] mt-1">
              Book a Private Salon Viewing
            </h3>
            <p className="text-xs text-[#666666] mt-1 max-w-sm mx-auto">
              Experience personalized styling with our Master Gemologist in
              Jaipur or via 1-on-1 Ultra-HD Video Call.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleAppointmentSubmit()
            }}
            className="space-y-4"
          >
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#555555] block mb-1">
                Your Full Name
              </label>
              <Input
                required
                size="large"
                placeholder="e.g. Maharani Gayatri / Advait Sharma"
                className="rounded-lg border-[#e0cfd3]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#555555] block mb-1">
                  Phone Number
                </label>
                <Input
                  required
                  size="large"
                  placeholder="+91 98765 43210"
                  className="rounded-lg border-[#e0cfd3]"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#555555] block mb-1">
                  Email Address
                </label>
                <Input
                  required
                  type="email"
                  size="large"
                  placeholder="name@domain.com"
                  className="rounded-lg border-[#e0cfd3]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#555555] block mb-1">
                  Consultation Format
                </label>
                <Select
                  defaultValue="jaipur"
                  className="w-full h-10"
                  options={[
                    { value: 'jaipur', label: 'In-Person: Jaipur Flagship Atelier' },
                    { value: 'video', label: 'Virtual: Ultra-HD Video Session' },
                    { value: 'home', label: 'Private Home Suite (By Request)' },
                  ]}
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#555555] block mb-1">
                  Jewellery Interest
                </label>
                <Select
                  defaultValue="bridal"
                  className="w-full h-10"
                  options={[
                    { value: 'bridal', label: 'Royal Bridal Trousseau' },
                    { value: 'polki', label: 'Jadau Polki & Heirlooms' },
                    { value: 'solitaire', label: 'Certified Solitaire Engagement' },
                    { value: 'custom', label: 'Bespoke Custom Remodeling' },
                  ]}
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#555555] block mb-1">
                Preferred Date
              </label>
              <DatePicker className="w-full h-10 rounded-lg border-[#e0cfd3]" />
            </div>

            <div className="pt-2">
              <Button
                type="primary"
                htmlType="submit"
                block
                size="large"
                className="h-12 bg-[#8a152d] hover:bg-[#660d20] text-white font-bold text-xs uppercase tracking-[0.14em] rounded-full border-none"
              >
                Confirm Salon Reservation
              </Button>
            </div>
          </form>

          <p className="text-[11px] text-[#777777] text-center pt-1">
            Need urgent assistance? Call our desk directly at{' '}
            <strong className="text-[#8a152d]">+91 141 451 7725</strong>
          </p>
        </div>
      </Modal>

      {/* D. FLOAT BUTTON GROUP */}
      <FloatButton.Group shape="circle" style={{ right: 24, bottom: 24 }}>
        <FloatButton
          icon={<WhatsAppOutlined style={{ color: '#25D366' }} />}
          tooltip="Direct WhatsApp Concierge"
          onClick={() =>
            window.open(
              'https://wa.me/911414517725?text=Hello%20Maa%20Satti%20Jewels%2C%20I%20would%20like%20to%20inquire%20about%20your%20jewellery%20collections.',
              '_blank'
            )
          }
        />
        <FloatButton
          icon={<CalendarOutlined style={{ color: '#8a152d' }} />}
          tooltip="Book VIP Salon"
          onClick={() => setAppointmentModalOpen(true)}
        />
        <FloatButton.BackTop tooltip="Scroll to Top" />
      </FloatButton.Group>
    </div>
  )
}

export default Home
