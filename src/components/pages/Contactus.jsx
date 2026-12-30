import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { message } from 'antd'
import {
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  ClockCircleOutlined,
  WhatsAppOutlined,
  CalendarOutlined,
  SendOutlined,
} from '@ant-design/icons'

const Contactus = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.message) {
      message.error('Please enter your name and message.')
      return
    }
    message.success('Message sent! Our Jaipur desk will get back to you shortly.')
    setForm({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <div className="bg-white min-h-screen text-[#222222]">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-[#8a152d] via-[#680e21] to-[#4a0917] text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#f3dc98] font-bold">
            Get In Touch
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
            Contact Maa Satti Jewels
          </h1>
          <p className="text-sm sm:text-base text-[#f6e5e9] max-w-2xl mx-auto">
            Visit our Sitapura flagship atelier in Jaipur, call our concierge desk, or
            write to us for bridal, retail, and trade inquiries.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {[
              {
                icon: <EnvironmentOutlined />,
                title: 'Flagship Atelier & Office',
                line1: 'F-60, EPIP, Sitapura,',
                line2: 'Jaipur, Rajasthan 302022, India',
              },
              {
                icon: <PhoneOutlined />,
                title: 'Direct Concierge Desk',
                line1: '+91 141 451 7725',
                line2: 'Instant support during business hours',
                href: 'tel:+911414517725',
              },
              {
                icon: <MailOutlined />,
                title: 'Email Us',
                line1: 'maasattijewels@gmail.com',
                line2: 'Replies within 2–4 business hours',
                href: 'mailto:maasattijewels@gmail.com',
              },
              {
                icon: <ClockCircleOutlined />,
                title: 'Business Hours',
                line1: 'Monday – Saturday: 10:30 AM – 7:00 PM',
                line2: 'Sunday: By Private Appointment Only',
              },
            ].map((c) => (
              <div
                key={c.title}
                className="bg-[#fcf6f7] rounded-2xl border border-[#efe2e5] p-5 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-full bg-[#8a152d] text-[#f3dc98] flex items-center justify-center text-lg shrink-0">
                  {c.icon}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#222222]">
                    {c.title}
                  </h3>
                  {c.href ? (
                    <a
                      href={c.href}
                      className="text-sm font-semibold text-[#8a152d] hover:underline no-underline block"
                    >
                      {c.line1}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-[#2d2527]">{c.line1}</p>
                  )}
                  <p className="text-xs text-[#666666] mt-0.5">{c.line2}</p>
                </div>
              </div>
            ))}

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/appointment"
                className="flex-1 min-w-[160px] py-3 rounded-full bg-[#8a152d] hover:bg-[#660d20] text-white text-xs font-bold uppercase tracking-wider text-center no-underline inline-flex items-center justify-center gap-2"
              >
                <CalendarOutlined /> Book Salon
              </Link>
              <a
                href="https://wa.me/911414517725"
                target="_blank"
                rel="noreferrer"
                className="flex-1 min-w-[160px] py-3 rounded-full bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider text-center no-underline inline-flex items-center justify-center gap-2"
              >
                <WhatsAppOutlined /> WhatsApp
              </a>
            </div>
          </div>

          {/* Message Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#ece0e2] p-6 sm:p-8 shadow-sm">
            <h2 className="font-serif text-3xl font-semibold text-[#222222]">
              Send Us a Message
            </h2>
            <p className="text-sm text-[#666666] mt-1 mb-6">
              Need help selecting a piece or planning a bridal consultation? Write to us below.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-1.5">
                    Your Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full name"
                    className="w-full h-11 px-4 rounded-lg border border-[#dfcdd1] text-sm text-[#222222] placeholder:text-[#8c7e82] focus:outline-none focus:border-[#8a152d]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full h-11 px-4 rounded-lg border border-[#dfcdd1] text-sm text-[#222222] placeholder:text-[#8c7e82] focus:outline-none focus:border-[#8a152d]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full h-11 px-4 rounded-lg border border-[#dfcdd1] text-sm text-[#222222] placeholder:text-[#8c7e82] focus:outline-none focus:border-[#8a152d]"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-1.5">
                  Message *
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we assist you today?"
                  className="w-full p-4 rounded-lg border border-[#dfcdd1] text-sm text-[#222222] placeholder:text-[#8c7e82] focus:outline-none focus:border-[#8a152d]"
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 rounded-full bg-[#8a152d] hover:bg-[#660d20] text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors shadow-md inline-flex items-center justify-center gap-2"
              >
                <SendOutlined /> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contactus
