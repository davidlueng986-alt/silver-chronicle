import {
  UV,
  WINDOWS,
  lerp,
  localProgress,
  plate,
  sceneOpacity,
  smoothstep,
} from '../motion/timeline.js'

export default function S04({ progress, reduced }) {
  const t = localProgress(progress, WINDOWS.S04[0], WINDOWS.S04[1])
  const opacity = sceneOpacity(progress, WINDOWS.S04[0], WINDOWS.S04[1])
  const { u, v, r } = UV.s04Portal

  const push = reduced ? 1 : lerp(1.0, 1.42, smoothstep(0, 0.4, t))
  const reveal = reduced ? (t > 0.4 ? 1 : 0) : smoothstep(0.34, 0.62, t)
  const toB = reduced ? (t > 0.42 ? 1 : 0) : smoothstep(0.32, 0.48, t)
  const toTx = reduced ? (t > 0.78 ? 1 : 0) : smoothstep(0.7, 0.9, t)

  const clipR = lerp(r * 100, 160, reveal)
  const clip = `circle(${clipR}vw at ${u * 100}% ${v * 100}%)`

  const bScale = lerp(r / 0.21, 1, reveal)
  const bTy = lerp((v - 0.5) * 100, 0, reveal)

  return (
    <div className="scene" style={{ opacity, zIndex: 4 }} aria-hidden="true">
      <img
        className="plate"
        src={plate('silver_s04a_sediment_v01.jpg')}
        alt=""
        draggable="false"
        style={{
          opacity: 1 - toB * 0.92,
          transform: reduced ? 'none' : `scale(${push})`,
          transformOrigin: `${u * 100}% ${v * 100}%`,
        }}
      />
      <img
        className="plate"
        src={plate('silver_s04b_microbes_v01.jpg')}
        alt=""
        draggable="false"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: toB * (1 - toTx),
          transform: reduced ? 'none' : `translate3d(0, ${bTy}%, 0) scale(${bScale})`,
          transformOrigin: '50% 50%',
          clipPath: reduced ? 'none' : clip,
        }}
      />
      <img
        className="plate"
        src={plate('silver_s04b_microbes_transformed_v01.jpg')}
        alt=""
        draggable="false"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: toTx,
          transform: reduced ? 'none' : `translate3d(0, ${bTy}%, 0) scale(${bScale})`,
          transformOrigin: '50% 50%',
          clipPath: reduced ? 'none' : clip,
        }}
      />
    </div>
  )
}
