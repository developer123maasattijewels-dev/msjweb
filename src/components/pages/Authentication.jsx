import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { message } from 'antd'
import {
  MailOutlined,
  LockOutlined,
  UserOutlined,
  PhoneOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
  CrownOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons'
import { imageUrl } from '../../data/catalog'

const Authentication = () => {
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
  })
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.email || !form.password) {
      message.error('Please enter your email and password.')
      return
    }
    if (mode === 'register' && !form.name) {
      message.error('Please enter your full name to register.')
      return
    }
    message.success(
      mode === 'login'
        ? 'Welcome back to Maa Satti Jewels!'
        : `Welcome to the Salon Privé Circle, ${form.name}!`
    )
    navigate('/')
  }

  return (
    <div className="min-h-[82vh] bg-[#fcf6f7] flex items-center justify-center px-4 py-12 sm:py-16">
      <div className="w-full max-w-5xl bg-white rounded-3xl overflow-hidden border border-[#ece0e2] shadow-xl grid grid-cols-1 lg:grid-cols-12">
        {/* Left Luxury Brand Panel */}
        <div className="lg:col-span-5 relative bg-[#4a0917] text-white p-8 sm:p-10 flex flex-col justify-between min-h-[280px]">
          <img
            src={imageUrl('photo-1599643477877-530eb83abc8e', 900)}
            alt="Maa Satti Jewels"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#4a0917] via-[#680e21]/75 to-[#4a0917]/60" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-[#f3dc98]/50 text-[#f3dc98] text-[10px] font-bold uppercase tracking-[0.2em]">
              <CrownOutlined /> Salon Privé
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mt-4 leading-tight">
              Your Personal{' '}
              <em className="text-[#f3dc98] font-normal">Jewellery Vault</em>
            </h2>
            <p className="text-sm text-[#f7e5e9] mt-3 leading-relaxed">
              Save your favourite bridal suites, manage salon appointments, and receive
              early access to limited Jaipur heirloom launches.
            </p>
          </div>

          <div className="relative z-10 pt-6 flex items-center gap-2.5 text-xs text-[#f3dc98]">
            <SafetyCertificateOutlined className="text-base" />
            <span>100% Secure · Discretion Guaranteed</span>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-7 sm:p-12">
          {/* Toggle Tabs */}
          <div className="inline-flex rounded-full bg-[#fcf6f7] p-1 border border-[#eadde0] mb-7">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                mode === 'login'
                  ? 'bg-[#8a152d] text-white shadow-sm'
                  : 'text-[#5c5154] hover:text-[#8a152d]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                mode === 'register'
                  ? 'bg-[#8a152d] text-white shadow-sm'
                  : 'text-[#5c5154] hover:text-[#8a152d]'
              }`}
            >
              Create Account
            </button>
          </div>

          <h1 className="font-serif text-3xl font-semibold text-[#222222]">
            {mode === 'login' ? 'Welcome Back' : 'Join Maa Satti Jewels'}
          </h1>
          <p className="text-sm text-[#666666] mt-1 mb-6">
            {mode === 'login'
              ? 'Sign in to access your wishlist, inquiries, and salon bookings.'
              : 'Create your account in seconds for a tailored luxury experience.'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserOutlined className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8a152d]" />
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full h-11 pl-10 pr-4 rounded-lg border border-[#dfcdd1] text-sm text-[#222222] placeholder:text-[#8c7e82] focus:outline-none focus:border-[#8a152d]"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-1.5">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <PhoneOutlined className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8a152d]" />
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full h-11 pl-10 pr-4 rounded-lg border border-[#dfcdd1] text-sm text-[#222222] placeholder:text-[#8c7e82] focus:outline-none focus:border-[#8a152d]"
                    />
                  </div>
                </div>
              </div>
            )}

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <MailOutlined className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8a152d]" />
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full h-11 pl-10 pr-4 rounded-lg border border-[#dfcdd1] text-sm text-[#222222] placeholder:text-[#8c7e82] focus:outline-none focus:border-[#8a152d]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#222222] block mb-1.5">
                Password
              </label>
              <div className="relative">
                <LockOutlined className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8a152d]" />
                <input
                  required
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Enter your password"
                  className="w-full h-11 pl-10 pr-10 rounded-lg border border-[#dfcdd1] text-sm text-[#222222] placeholder:text-[#8c7e82] focus:outline-none focus:border-[#8a152d]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777777] hover:text-[#8a152d]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                </button>
              </div>
            </div>

            {mode === 'login' && (
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 text-[#555555] cursor-pointer">
                  <input type="checkbox" className="accent-[#8a152d]" />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() => message.info('Password reset link sent to your email.')}
                  className="text-[#8a152d] font-semibold hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="w-full h-12 rounded-full bg-[#8a152d] hover:bg-[#660d20] text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors shadow-md mt-2"
            >
              {mode === 'login' ? 'Sign In Securely' : 'Create My Account'}
            </button>
          </form>

          <p className="text-xs text-[#666666] text-center mt-6">
            By continuing, you agree to our{' '}
            <Link to="/terms-policy" className="text-[#8a152d] font-semibold hover:underline">
              Terms
            </Link>{' '}
            &amp;{' '}
            <Link to="/privacy-policy" className="text-[#8a152d] font-semibold hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  )
}

export default Authentication
