import { useEffect, useState } from 'react'
import envelopeUp   from '../assets/env_up.webp'
import envelopeDown from '../assets/envelope_down.png'
import envelopeBtn  from '../assets/envelope_button.png'

const IntroPage = ({ onComplete, onEnvelopeOpen }) => {
  const [opened,    setOpened]    = useState(false)
  const [allLoaded, setAllLoaded] = useState(false)
  const [fadeLoader, setFadeLoader] = useState(false)

  // Preload envelope images — no auto-open, waits for user click
  useEffect(() => {
    const srcs = [envelopeUp, envelopeDown]
    let loaded = 0

    const check = () => {
      loaded++
      if (loaded >= srcs.length) {
        setFadeLoader(true)
        setTimeout(() => {
          setAllLoaded(true)
        }, 1000)
      }
    }

    srcs.forEach(src => {
      const img = new Image()
      img.onload  = check
      img.onerror = check
      img.src = src
      if (img.complete) {
        img.onload  = null
        img.onerror = null
        check()
      }
    })
  }, [])

  const handleEnvelopeClick = () => {
    if (opened || !allLoaded) return
    setOpened(true)
    onEnvelopeOpen?.()
    setTimeout(() => {
      onComplete?.()
    }, 1500)
  }

  return (
    <>
      {/* ── LOADING SCREEN ── covers everything until envelope images are ready */}
      {!allLoaded && (
        <div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
          style={{
            background: '#fdf6ee',
            opacity: fadeLoader ? 0 : 1,
            transition: 'opacity 0.4s ease',
            pointerEvents: fadeLoader ? 'none' : 'auto',
          }}
        >
          {/* Decorative ring spinner */}
          <div className="relative flex items-center justify-center mb-6">
            <div
              className="w-16 h-16 rounded-full border-[3px]"
              style={{
                borderColor: '#e8c4b8',
                borderTopColor: '#7a1f1f',
                animation: 'spin 1s linear infinite',
              }}
            />
            <span
              className="absolute text-xl"
              style={{ color: '#7a1f1f' }}
            >
              ❤️
            </span>
          </div>

          <p
            className="font-cormorant tracking-[0.25em] text-lg"
            style={{ color: '#7a1f1f' }}
          >
            Please wait…
          </p>
        </div>
      )}

      {/* ── ENVELOPE OVERLAY ── clickable once loaded */}
      <div
        className="fixed inset-0 z-50"
        style={{
          opacity:       allLoaded ? 1 : 0,
          transition:    'opacity 0.3s ease',
          cursor:        allLoaded && !opened ? 'pointer' : 'default',
          pointerEvents: allLoaded && !opened ? 'auto' : 'none',
        }}
        onClick={handleEnvelopeClick}
      >

        {/* TOP piece — slides off the top on open */}
        <img
          src={envelopeUp}
          alt=""
          draggable={false}
          className={`
            absolute top-0 left-0 w-full z-30
            transition-transform duration-[1500ms] ease-in-out
            ${opened ? '-translate-y-full' : 'translate-y-0'}
          `}
        />

        {/* BOTTOM piece — slides off the bottom on open */}
        <img
          src={envelopeDown}
          alt=""
          draggable={false}
          className={`
            absolute -bottom-2 -left-2 max-w-xl z-20
            transition-transform duration-[1500ms] ease-in-out
            ${opened ? 'translate-y-full' : 'translate-y-0'}
          `}
        />

        {/* CENTER button — decorative only, fades out on open */}
        <div className="absolute inset-0 flex items-center justify-center z-40">
          <img
            src={envelopeBtn}
            alt=""
            draggable={false}
            className={`
              w-40 h-40 object-contain
              transition-all duration-200
              ${opened ? 'opacity-0 scale-75' : 'opacity-100 scale-100'}
            `}
          />
        </div>

      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </>
  )
}

export default IntroPage
