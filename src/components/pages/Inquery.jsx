import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Select, message } from 'antd'
import {
  MailOutlined,
  WhatsAppOutlined,
  CheckCircleOutlined,
  SendOutlined,
  CalendarOutlined,
} from '@ant-design/icons'

const Inquery = () => {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    type: 'product',
    budget: '1-3l',
    details: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.phone || !formData.details) {
      message.error('Please fill in your name, phone, and inquiry details.')
      return
    }
    setSubmitted(true)
    message.success('Inquiry submitted! Our team will respond within 2 business hours.')
  }

  return (
    <div className="bg-[#fcf6f7] min-h-screen text-[#222222] py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#ebd3d9] text-[#8a152d] text-[11px] font-bold uppercase tracking-[0.2em]">
            <MailOutlined /> Direct Inquiry Desk
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#222222]">
            Send a Jewellery <em className="text-[#8a152d] font-normal">Inquiry</em>
          </h1>
          <p className="text-sm sm:text-base text-[#5c5154]">
            Ask about custom bridal sets, solitaire availability, BIS hallmark pricing,
            or B2B wholesale partnerships with Maa Satti Jewels.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#ece0e2] shadow-sm p-6 sm:p-10">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <CheckCircleOutlined className="text-5xl text-[#2f7d52]" />
              <h2 className="font-serif text-3xl font-semibold text-[#222222]">
                Thank You for Reaching Out
              </h2>
              <p className="text-sm text-[#554a4d] max-w-md mx-auto">
                Your inquiry has been logged for <strong>{formData.name}</strong>. Our
                Jaipur concierge desk will contact you on <strong>{formData.phone}</strong>.
              </p>
              <div className="pt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full border border-[#8a152d] text-[#8a152d] text-xs font-bold uppercase tracking-wider hover:bg-[#fdf2f4]"
                >
                  Send Another Inquiry
                </button>
                <Link
                  to="/appointment"
                  className="px-6 py-2.5 rounded-full bg-[#8a152d] text-white text-xs font-bold uppercase tracking-wider no-underline inline-flex items-center gap-1.5"
                >
                  <CalendarOutlined /> Book Salon Visit
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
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
                    placeholder="Your name"
                    className="w-full h-11 px-4 rounded-lg border border-[#dfcdd1] bg-white text-sm text-[#222222] placeholder:text-[#8c7e82] focus:outline-none focus:border-[#8a152d]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-1.5">
                    Company / City (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Jaipur / Showroom Name"
                    className="w-full h-11 px-4 rounded-lg border border-[#dfcdd1] bg-white text-sm text-[#222222] placeholder:text-[#8c7e82] focus:outline-none focus:border-[#8a152d]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-1.5">
                    Inquiry Type
                  </label>
                  <Select
                    value={formData.type}
                    onChange={(val) => setFormData({ ...formData, type: val })}
                    className="w-full h-11"
                    options={[
                      { value: 'product', label: 'Product Availability & Price' },
                      { value: 'bridal', label: 'Custom Bridal Commission' },
                      { value: 'wholesale', label: 'B2B / Wholesale Trade Inquiry' },
                      { value: 'export', label: 'International Shipping & Export' },
                    ]}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-1.5">
                    Approximate Budget
                  </label>
                  <Select
                    value={formData.budget}
                    onChange={(val) => setFormData({ ...formData, budget: val })}
                    className="w-full h-11"
                    options={[
                      { value: 'under-1l', label: 'Under ₹1,00,000' },
                      { value: '1-3l', label: '₹1,00,000 – ₹3,00,000' },
                      { value: '3-7l', label: '₹3,00,000 – ₹7,00,000' },
                      { value: 'above-7l', label: '₹7,00,000 & Above / Trade Order' },
                    ]}
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-1.5">
                  Inquiry Details *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  placeholder="Share SKU codes, preferred gold purity, timeline, or trade requirements..."
                  className="w-full p-4 rounded-lg border border-[#dfcdd1] bg-white text-sm text-[#222222] placeholder:text-[#8c7e82] focus:outline-none focus:border-[#8a152d]"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 h-12 rounded-full bg-[#8a152d] hover:bg-[#660d20] text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors shadow-md inline-flex items-center justify-center gap-2"
                >
                  <SendOutlined /> Submit Inquiry
                </button>
                <a
                  href={`https://wa.me/911414517725?text=Hello%20Maa%20Satti%20Jewels%2C%20I%20would%20like%20to%20send%20an%20inquiry.%20${encodeURIComponent(
                    formData.details || ''
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 h-12 rounded-full bg-[#25D366] hover:opacity-95 text-white text-xs font-bold uppercase tracking-wider no-underline inline-flex items-center justify-center gap-2"
                >
                  <WhatsAppOutlined className="text-base" /> Chat on WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default Inquery
