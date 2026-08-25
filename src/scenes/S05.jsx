import {
  UV,
  WINDOWS,
  lerp,
  localProgress,
  plate,
  sceneOpacity,
  smoothstep,
} from '../motion/timeline.js'

export default function S05({ progress, reduced }) {
  const t = localProgress(progress, WINDOWS.S05[0], WINDOWS.S05[1])
  const opacity = sceneOpacity(progress, WINDOWS.S05[0], WINDOWS.S05[1])
  const { u, v } = UV.s05Eye

  const track = smoothstep(0, 0.78, t)
  const settle = smoothstep(0.78, 1, t)
  const ox = lerp(0.5, lerp(u, 0.5, settle), track)
  const oy = lerp(0.94, lerp(v, 0.42, settle), track)
  const scale = reduced ? 1 : lerp(1.22, 2.08, smoothstep(0, 1, t))

  return (
    <div className="scene" style={{ opacity, zIndex: 5 }} aria-hidden="true">
      <img
        className="plate"
        src={plate('silver_s05_altarpiece_v01.jpg')}
        alt=""
        draggable="false"
        style={{
          transform: reduced ? 'none' : `scale(${scale})`,
          transformOrigin: `${ox * 100}% ${oy * 100}%`,
        }}
      />
    </div>
  )
}
