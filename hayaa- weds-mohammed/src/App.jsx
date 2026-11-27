import { useRef, useState } from 'react'
import IntroPage    from './pages/IntroPage'
import HomePage     from './pages/HomePage'
import Page2        from './pages/Page2'
import GateSection  from './pages/GateSection'
import Page4        from './pages/Page4'
import Footer       from './pages/Footer'
import songSrc      from './assets/song2.mp3'

const App = () => {
  const [introGone, setIntroGone] = useState(false)
  const audioRef = useRef(null)

  const handleEnvelopeOpen = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = 0
    audio.play().catch(() => {})
  }

  return (
    <div className="relative w-full h-dvh">

      <audio ref={audioRef} src={songSrc} loop preload="auto" />

      <div
        className="w-full h-dvh overflow-y-scroll"
        style={{ scrollbarWidth: 'none' }}
      >
        <style>{`div::-webkit-scrollbar { display: none; }`}</style>

        <div className="w-full h-dvh shrink-0">
          <HomePage ready={introGone} />
        </div>

        <div className="w-full h-dvh flex-shrink-0">
          <Page2 />
        </div>

        <GateSection />

        <div className="w-full h-dvh flex-shrink-0">
          <Page4 />
        </div>

        <Footer />
      </div>

      {!introGone && (
        <IntroPage
          onComplete={() => setIntroGone(true)}
          onEnvelopeOpen={handleEnvelopeOpen}
        />
      )}
    </div>
  )
}

export default App
