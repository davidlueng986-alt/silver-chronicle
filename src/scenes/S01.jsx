import { WINDOWS, lerp, localProgress, plate, sceneOpacity, smoothstep } from '../motion/timeline.js'

export default function S01({ progress, reduced }) {
  const t = localProgress(progress, WINDOWS.S01[0], WINDOWS.S01[1])
  const opacity = sceneOpacity(progress, WINDOWS.S01[0], WINDOWS.S01[1])
  const scale = reduced ? 1 : lerp(2.05, 1.08, smoothstep(0, 1, t))
  const pulse = 0.72 + 0.28 * Math.sin(t * Math.PI * 7.0) * (1 - t)

  return (
    <div className="scene" style={{ opacity, zIndex: 1 }} aria-hidden="true">
      <img
        className="plate"
        src={plate('silver_s01_omen_v01.jpg')}
        alt=""
        draggable="false"
        style={{
          transform: reduced ? 'none' : `scale(${scale})`,
          transformOrigin: '50% 58%',
        }}
      />
      {!reduced && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 22% 42%, rgba(176, 154, 97, 0.16), transparent 34%)',
            opacity: pulse,
            mixBlendMode: 'soft-light',
          }}
        />
      )}
    </div>
  )
}
