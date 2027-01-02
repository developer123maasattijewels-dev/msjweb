import React, { useState, useCallback } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import Home from './components/pages/Home'
import About from './components/pages/About'
import Achievements from './components/pages/Achievements'
import Contact from './components/pages/Contactus'
import Products from './components/pages/Products'
import SingleProducts from './components/pages/SingleProducts'
import Gallery from './components/pages/Gallery'
import PrivacyPolicy from './components/pages/PrivacyPolicy'
import CookiePolicy from './components/pages/CookiePolicy'
import TermsPolicy from './components/pages/Termspolicy'
import OurTeam from './components/pages/OurTeam'
import Events from './components/pages/Events'
import Appointment from './components/pages/Appointment'
import Inquery from './components/pages/Inquery'
import Authentication from './components/pages/Authentication'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import SplashScreen from './components/layout/SplashScreen'

const luxuryTheme = {
  token: {
    colorPrimary: '#70404b',
    colorInfo: '#70404b',
    colorSuccess: '#52715d',
    colorWarning: '#a98a5a',
    colorError: '#a34b4b',
    colorTextBase: '#342d2a',
    colorBgBase: '#fbf9f6',
    borderRadius: 6,
    fontFamily: '"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  components: {
    Button: {
      colorPrimary: '#70404b',
      colorPrimaryHover: '#5e3540',
      colorPrimaryActive: '#4f2d36',
      borderRadius: 999,
      controlHeight: 44,
      fontFamily: '"DM Sans", sans-serif',
    },
    Tabs: {
      itemSelectedColor: '#70404b',
      inkBarColor: '#a98a5a',
      itemHoverColor: '#5e3540',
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
        <div className="flex min-h-screen flex-col bg-[#fbf9f6] text-[#342d2a]">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/our-achievements" element={<Achievements />} />
              <Route path="/our-acheivements" element={<Achievements />} />
              <Route path="/events" element={<Events />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<SingleProducts />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/cookie-policy" element={<CookiePolicy />} />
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
