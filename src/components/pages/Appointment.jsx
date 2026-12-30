import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { DatePicker, Select, message } from 'antd'
import {
  CalendarOutlined,
  VideoCameraOutlined,
  HomeOutlined,
  ShopOutlined,
  CheckCircleOutlined,
  PhoneOutlined,
  ClockCircleOutlined,
  EnvironmentOutlined,
} from '@ant-design/icons'

const timeSlots = [
  '10:30 AM – 11:30 AM',
  '12:00 PM – 01:00 PM',
  '02:30 PM – 03:30 PM',
  '04:00 PM – 05:00 PM',
  '05:30 PM – 06:30 PM',
]

const Appointment = () => {
  const [format, setFormat] = useState('salon')
  const [slot, setSlot] = useState(timeSlots[0])
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    interest: 'bridal',
    notes: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.phone) {
      message.error('Please enter your name and phone number.')
      return
    }
    setSubmitted(true)
    message.success('Your private appointment request has been confirmed!')
  }

  return (
    <div className="bg-[#fcf6f7] min-h-screen text-[#222222] py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#ebd3d9] text-[#8a152d] text-[11px] font-bold uppercase tracking-[0.2em]">
            <CalendarOutlined /> Private Consultation
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#222222]">
            Book a <em className="text-[#8a152d] font-normal">Salon Appointment</em>
          </h1>
          <p className="text-sm sm:text-base text-[#5c5154]">
            Reserve a dedicated 1-on-1 session with our Senior Gemologist at our Jaipur
            flagship atelier, over Ultra-HD video call, or at your residence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Form */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#ece0e2] shadow-sm p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <CheckCircleOutlined className="text-5xl text-[#2f7d52]" />
                <h2 className="font-serif text-3xl font-semibold text-[#222222]">
                  Appointment Reserved
                </h2>
                <p className="text-sm text-[#554a4d] max-w-md mx-auto">
                  Thank you, <strong>{formData.name}</strong>. Our concierge team will
                  call you on <strong>{formData.phone}</strong> shortly to confirm your{' '}
                  <strong>{slot}</strong> slot.
                </p>
                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full border border-[#8a152d] text-[#8a152d] text-xs font-bold uppercase tracking-wider hover:bg-[#fdf2f4]"
                  >
                    Book Another Slot
                  </button>
                  <Link
                    to="/products"
                    className="px-6 py-2.5 rounded-full bg-[#8a152d] text-white text-xs font-bold uppercase tracking-wider no-underline hover:bg-[#660d20]"
                  >
                    Browse Collections
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Format Selector */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-3">
                    1. Choose Consultation Format
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { key: 'salon', icon: <ShopOutlined />, label: 'Jaipur Atelier Visit', sub: 'F-60, EPIP, Sitapura' },
                      { key: 'video', icon: <VideoCameraOutlined />, label: 'HD Video Call', sub: 'WhatsApp / Zoom' },
                      { key: 'home', icon: <HomeOutlined />, label: 'Private Home Suite', sub: 'By Request' },
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setFormat(opt.key)}
                        className={`p-4 rounded-xl border text-left transition-all ${
                          format === opt.key
                            ? 'border-[#8a152d] bg-[#fdf2f4] shadow-xs'
                            : 'border-[#e8dce0] bg-white hover:border-[#cfa0ab]'
                        }`}
                      >
                        <div className={`text-lg mb-1.5 ${format === opt.key ? 'text-[#8a152d]' : 'text-[#666666]'}`}>
                          {opt.icon}
                        </div>
                        <div className="text-sm font-bold text-[#222222]">{opt.label}</div>
                        <div className="text-[11px] text-[#666666]">{opt.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date & Time Slot */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-2">
                      2. Preferred Date
                    </label>
                    <DatePicker className="w-full h-11 rounded-lg border-[#dfcdd1]" />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-2">
                      3. Jewellery Interest
                    </label>
                    <Select
                      value={formData.interest}
                      onChange={(val) => setFormData({ ...formData, interest: val })}
                      className="w-full h-11"
                      options={[
                        { value: 'bridal', label: 'Royal Bridal Trousseau' },
                        { value: 'polki', label: 'Jadau Polki & Meenakari' },
                        { value: 'solitaires', label: 'Certified Solitaires & Rings' },
                        { value: 'b2b', label: 'Retail / Wholesale Partnership' },
                        { value: 'custom', label: 'Bespoke Custom Design' },
                      ]}
                    />
                  </div>
                </div>

                {/* Time Slots */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-2.5">
                    4. Select Preferred Time Slot
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {timeSlots.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(s)}
                        className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                          slot === s
                            ? 'bg-[#8a152d] text-white border-[#8a152d]'
                            : 'bg-white text-[#3d3134] border-[#e6d5d9] hover:border-[#8a152d]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-1.5">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your full name"
                      className="w-full h-11 px-4 rounded-lg border border-[#dfcdd1] bg-white text-sm text-[#222222] placeholder:text-[#8c7e82] focus:outline-none focus:border-[#8a152d]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full h-11 px-4 rounded-lg border border-[#dfcdd1] bg-white text-sm text-[#222222] placeholder:text-[#8c7e82] focus:outline-none focus:border-[#8a152d]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full h-11 px-4 rounded-lg border border-[#dfcdd1] bg-white text-sm text-[#222222] placeholder:text-[#8c7e82] focus:outline-none focus:border-[#8a152d]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-1.5">
                    Special Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Mention preferred designs, wedding date, or budget range..."
                    className="w-full p-4 rounded-lg border border-[#dfcdd1] bg-white text-sm text-[#222222] placeholder:text-[#8c7e82] focus:outline-none focus:border-[#8a152d]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-12 rounded-full bg-[#8a152d] hover:bg-[#660d20] text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors shadow-md"
                >
                  Confirm Appointment Request
                </button>
              </form>
            )}
          </div>

          {/* Right: Info Card */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-gradient-to-br from-[#8a152d] to-[#580b1c] text-white rounded-2xl p-6 space-y-4 shadow-md">
              <h3 className="font-serif text-2xl font-semibold text-white">
                Jaipur Flagship Atelier
              </h3>
              <div className="space-y-3 text-sm text-[#f7e5e9]">
                <p className="flex items-start gap-3">
                  <EnvironmentOutlined className="text-[#f3dc98] mt-1" />
                  <span>F-60, EPIP, Sitapura, Jaipur, Rajasthan 302022</span>
                </p>
                <p className="flex items-center gap-3">
                  <PhoneOutlined className="text-[#f3dc98]" />
                  <span>+91 141 451 7725</span>
                </p>
                <p className="flex items-center gap-3">
                  <ClockCircleOutlined className="text-[#f3dc98]" />
                  <span>Mon – Sat: 10:30 AM – 7:00 PM</span>
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#ece0e2] p-6 space-y-3">
              <h4 className="font-serif text-xl font-semibold text-[#222222]">
                Have a Quick Question?
              </h4>
              <p className="text-xs text-[#5c5154] leading-relaxed">
                For pricing, custom sizing, or wholesale catalogue inquiries, send us a
                direct message and our team will reply promptly.
              </p>
              <Link
                to="/inquiry"
                className="inline-flex w-full justify-center py-2.5 rounded-full border border-[#8a152d] text-[#8a152d] hover:bg-[#fdf2f4] text-xs font-bold uppercase tracking-wider no-underline"
              >
                Open Inquiry Form
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default Appointment
