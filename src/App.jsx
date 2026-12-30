import React, { useState, useCallback } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import Home from './components/pages/Home'
import About from './components/pages/About'
import Contact from './components/pages/Contactus'
import Products from './components/pages/Products'
import SingleProducts from './components/pages/SingleProducts'
import Gallery from './components/pages/Gallery'
import PrivacyPolicy from './components/pages/PrivacyPolicy'
import TermsPolicy from './components/pages/Termspolicy'
import OurTeam from './components/pages/OurTeam'
import Appointment from './components/pages/Appointment'
import Inquery from './components/pages/Inquery'
import Authentication from './components/pages/Authentication'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import SplashScreen from './components/layout/SplashScreen'

const luxuryTheme = {
  token: {
    colorPrimary: '#8a152d',
    colorInfo: '#8a152d',
    colorSuccess: '#2f7d52',
    colorWarning: '#c99a2e',
    colorError: '#b83b3b',
    colorTextBase: '#222222',
    colorBgBase: '#ffffff',
    borderRadius: 8,
    fontFamily: '"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  components: {
    Button: {
      colorPrimary: '#8a152d',
      colorPrimaryHover: '#660d20',
      colorPrimaryActive: '#4e0918',
      borderRadius: 999,
      controlHeight: 44,
      fontFamily: '"DM Sans", sans-serif',
    },
    Tabs: {
      itemSelectedColor: '#8a152d',
      inkBarColor: '#8a152d',
      itemHoverColor: '#660d20',
      titleFontSize: 14,
      horizontalMargin: '0 0 24px 0',
    },
    Modal: {
      contentBg: '#ffffff',
      headerBg: '#ffffff',
      borderRadiusLG: 16,
    },
    Drawer: {
      colorBgElevated: '#ffffff',
    },
    Collapse: {
      contentBg: '#ffffff',
      headerBg: '#ffffff',
      borderRadiusLG: 12,
    },
    Rate: {
      colorFillContent: '#e8d8dc',
    },
  },
}

const App = () => {
  const [showSplash, setShowSplash] = useState(true)
  const handleSplashFinish = useCallback(() => {
    setShowSplash(false)
  }, [])

  return (
    <ConfigProvider theme={luxuryTheme}>
      {showSplash && <SplashScreen onFinish={handleSplashFinish} />}
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-white text-[#222222]">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<SingleProducts />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-policy" element={<TermsPolicy />} />
              <Route path="/our-team" element={<OurTeam />} />
              <Route path="/appointment" element={<Appointment />} />
              <Route path="/inquiry" element={<Inquery />} />
              <Route path="/login" element={<Authentication />} />
              <Route path="/register" element={<Authentication />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ConfigProvider>
  )
}

export default App
