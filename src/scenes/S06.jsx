import {
  UV,
  WINDOWS,
  lerp,
  localProgress,
  plate,
  sceneOpacity,
  smoothstep,
} from '../motion/timeline.js'

export default function S06({ progress, reduced }) {
  const t = localProgress(progress, WINDOWS.S06[0], WINDOWS.S06[1])
  const opacity = sceneOpacity(progress, WINDOWS.S06[0], WINDOWS.S06[1])
  const { u, v } = UV.s06Point
  const open = reduced ? smoothstep(0, 0.35, t) : smoothstep(0.02, 0.72, t)
  const radius = lerp(1.2, 160, open)
  const scale = reduced ? 1 : lerp(1.12, 1.0, smoothstep(0.15, 1, t))

  return (
    <div className="scene" style={{ opacity, zIndex: 6 }} aria-hidden="true">
      <img
        className="plate"
        src={plate('silver_s06_threshold_v01.jpg')}
        alt=""
        draggable="false"
        style={{
          transform: reduced ? 'none' : `scale(${scale})`,
          transformOrigin: `${u * 100}% ${v * 100}%`,
          clipPath: `circle(${radius}vw at ${u * 100}% ${v * 100}%)`,
        }}
      />
    </div>
  )
}
