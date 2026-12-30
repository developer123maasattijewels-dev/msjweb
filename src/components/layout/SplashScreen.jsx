import React, { useEffect, useState } from 'react'
import './SplashScreen.css'

const SplashScreen = ({ onFinish }) => {
  const [phase, setPhase] = useState('enter') // 'enter' -> 'exit' -> unmounted

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const exitTimer = setTimeout(() => {
      setPhase('exit')
    }, 2000)

    const doneTimer = setTimeout(() => {
      document.body.style.overflow = prevOverflow
      if (onFinish) onFinish()
    }, 2600)

    return () => {
      clearTimeout(exitTimer)
      clearTimeout(doneTimer)
      document.body.style.overflow = prevOverflow
    }
  }, [onFinish])

  return (
    <div
      className={`msj-splash ${phase === 'exit' ? 'msj-splash--exit' : ''}`}
      role="status"
      aria-label="Loading Maa Satti Jewels"
    >
      {/* Subtle decorative corner flourishes */}
      <div className="msj-splash__aura" />
      <div className="msj-splash__frame" aria-hidden="true" />

      {/* Center Emblem & Brand Identity */}
      <div className="msj-splash__center">
        <div className="msj-splash__emblem-wrap">
          <div className="msj-splash__ring-outer" aria-hidden="true" />
          <div className="msj-splash__ring-inner" aria-hidden="true" />
          <img
            src="/images/favicon.png"
            alt="Maa Satti Jewels MSJ Emblem"
            className="msj-splash__logo"
          />
        </div>

        <h1 className="msj-splash__title">Maa Satti Jewels</h1>

        <div className="msj-splash__divider" aria-hidden="true">
          <span className="msj-splash__line" />
          <span className="msj-splash__diamond" />
          <span className="msj-splash__line" />
        </div>

        <p className="msj-splash__subtitle">
          Jaipur · Haute Joaillerie · Est. 2003
        </p>

        {/* Minimal 2-second gold progress track */}
        <div className="msj-splash__progress" aria-hidden="true">
          <span className="msj-splash__progress-bar" />
        </div>
      </div>
    </div>
  )
}

export default SplashScreen
