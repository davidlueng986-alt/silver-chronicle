import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Dither from './motion/Dither.jsx'
import { useLenis, usePrefersReducedMotion } from './motion/useLenis.js'
import {
  ASSETS,
  WINDOWS,
  localProgress,
  nextPlates,
  preloadUrl,
  thresholdBeat,
} from './camera/rig.js'
import PictureFrame from './stage/PictureFrame.jsx'
import A1Macro from './shots/A1_Macro.jsx'
import A2Follow from './shots/A2_Follow.jsx'
import A3River from './shots/A3_River.jsx'
import A4ScrollOpen from './shots/A4_ScrollOpen.jsx'
import B1History from './shots/B1_History.jsx'
import B2Valley from './shots/B2_Valley.jsx'
import B3Sediment from './shots/B3_Sediment.jsx'
import B4FishTide from './shots/B4_FishTide.jsx'
import B5Threshold from './shots/B5_Threshold.jsx'

gsap.registerPlugin(ScrollTrigger)

const BOOT = [
  ASSETS.drop,
  ASSETS.frame,
  ASSETS.dropHero,
  ASSETS.river,
  ASSETS.scroll,
  ASSETS.s02,
]

export default function App() {
  const stageRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const reduced = usePrefersReducedMotion()
  useLenis(reduced)

  useEffect(() => {
    BOOT.forEach(preloadUrl)
  }, [])

  useEffect(() => {
    window.__progress = progress
  }, [progress])

  useEffect(() => {
    nextPlates(progress).forEach(preloadUrl)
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

  const b5 = localProgress(progress, WINDOWS.B5[0], WINDOWS.B5[1])
  const pullback = thresholdBeat(b5, reduced).pullback

  return (
    <div className="stage" ref={stageRef}>
      <div className="pin">
        <PictureFrame pullback={pullback} reduced={reduced}>
          <A1Macro progress={progress} reduced={reduced} />
          <A2Follow progress={progress} reduced={reduced} />
          <A3River progress={progress} reduced={reduced} />
          <A4ScrollOpen progress={progress} reduced={reduced} />
          <B1History progress={progress} reduced={reduced} />
          <B2Valley progress={progress} reduced={reduced} />
          <B3Sediment progress={progress} reduced={reduced} />
          <B4FishTide progress={progress} reduced={reduced} />
          <B5Threshold progress={progress} reduced={reduced} />
          <Dither progress={progress} reduced={reduced} />
        </PictureFrame>
      </div>
    </div>
  )
}
