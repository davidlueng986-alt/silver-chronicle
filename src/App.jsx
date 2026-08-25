import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Dither from './motion/Dither.jsx'
import Grain from './motion/Grain.jsx'
import MercuryTracer from './motion/MercuryTracer.jsx'
import MuseumFrame from './motion/MuseumFrame.jsx'
import { nextScene, plate } from './motion/timeline.js'
import { useLenis, usePrefersReducedMotion } from './motion/useLenis.js'
import S01 from './scenes/S01.jsx'
import S02 from './scenes/S02.jsx'
import S03 from './scenes/S03.jsx'
import S04 from './scenes/S04.jsx'
import S05 from './scenes/S05.jsx'
import S06 from './scenes/S06.jsx'

gsap.registerPlugin(ScrollTrigger)

const POSTER = [
  'silver_s01_omen_v01.jpg',
  'silver_s02_history_v01.jpg',
]

function preload(file) {
  if (!file) return
  const img = new Image()
  img.decoding = 'async'
  img.src = plate(file)
}

export default function App() {
  const stageRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const reduced = usePrefersReducedMotion()
  useLenis(reduced)

  useEffect(() => {
    POSTER.forEach(preload)
  }, [])

  useEffect(() => {
    window.__progress = progress
  }, [progress])

  useEffect(() => {
    nextScene(progress).forEach(preload)
  }, [progress])

  useGSAP(
    () => {
      const stage = stageRef.current
      if (!stage) return undefined

      const st = ScrollTrigger.create({
        trigger: stage,
        start: 'top top',
        end: 'bottom bottom',
        scrub: reduced ? true : 0.85,
        onUpdate: (self) => {
          window.__progress = self.progress
          setProgress(self.progress)
        },
      })

      return () => st.kill()
    },
    { scope: stageRef, dependencies: [reduced] },
  )

  return (
    <div className="stage" ref={stageRef}>
      <div className="pin">
        <S01 progress={progress} reduced={reduced} />
        <S02 progress={progress} reduced={reduced} />
        <S03 progress={progress} reduced={reduced} />
        <S04 progress={progress} reduced={reduced} />
        <S05 progress={progress} reduced={reduced} />
        <S06 progress={progress} reduced={reduced} />
        <MercuryTracer progress={progress} reduced={reduced} />
        <Dither progress={progress} reduced={reduced} />
        <MuseumFrame />
        <Grain />
      </div>
    </div>
  )
}
