import { useLayoutEffect, useRef, useState } from 'react'
import {
  WINDOWS,
  camS02,
  camS03,
  localProgress,
  sceneOpacity,
  smoothstep,
  svgUrl,
} from './timeline.js'

async function readPath(url) {
  const res = await fetch(url)
  const text = await res.text()
  const match = text.match(/\sd="([^"]+)"/)
  return match ? match[1] : ''
}

export default function MercuryTracer({ progress, reduced }) {
  const [d2, setD2] = useState('')
  const [d3, setD3] = useState('')
  const p2 = useRef(null)
  const p3 = useRef(null)
  const [len2, setLen2] = useState(0)
  const [len3, setLen3] = useState(0)

  useLayoutEffect(() => {
    let alive = true
    Promise.all([readPath(svgUrl('tracer-s02.svg')), readPath(svgUrl('tracer-s03.svg'))]).then(
      ([a, b]) => {
        if (!alive) return
        setD2(a)
        setD3(b)
      },
    )
    return () => {
      alive = false
    }
  }, [])

  useLayoutEffect(() => {
    if (p2.current) setLen2(p2.current.getTotalLength())
  }, [d2])

  useLayoutEffect(() => {
    if (p3.current) setLen3(p3.current.getTotalLength())
  }, [d3])

  const t2 = localProgress(progress, WINDOWS.S02[0], WINDOWS.S02[1])
  const t3 = localProgress(progress, WINDOWS.S03[0], WINDOWS.S03[1])
  const o2 = sceneOpacity(progress, WINDOWS.S02[0], WINDOWS.S02[1])
  const o3 = sceneOpacity(progress, WINDOWS.S03[0], WINDOWS.S03[1])
  const draw2 = reduced ? (t2 > 0.12 ? 1 : 0) : smoothstep(0.06, 0.9, t2)
  const draw3 = reduced ? (t3 > 0.12 ? 1 : 0) : smoothstep(0.04, 0.88, t3)
  const cam2 = camS02(t2, reduced)
  const cam3 = camS03(t3, reduced)

  return (
    <>
      <div className="tracer-layer" style={{ opacity: o2, ...cam2 }} aria-hidden="true">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" fill="none">
          <path
            ref={p2}
            d={d2}
            stroke="#D5DCE0"
            strokeWidth="1.1"
            vectorEffect="nonScalingStroke"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            strokeDasharray={len2 || undefined}
            strokeDashoffset={len2 ? len2 * (1 - draw2) : undefined}
          />
        </svg>
      </div>
      <div className="tracer-layer" style={{ opacity: o3, ...cam3 }} aria-hidden="true">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" fill="none">
          <path
            ref={p3}
            d={d3}
            stroke="#D5DCE0"
            strokeWidth="1.1"
            vectorEffect="nonScalingStroke"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            strokeDasharray={len3 || undefined}
            strokeDashoffset={len3 ? len3 * (1 - draw3) : undefined}
          />
        </svg>
      </div>
    </>
  )
}
