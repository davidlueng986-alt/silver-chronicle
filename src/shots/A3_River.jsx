import {
  ASSETS,
  WINDOWS,
  filmEase,
  localProgress,
  riverCam,
  sceneOpacity,
  shotStyle,
  smoothstep,
} from '../camera/rig.js'

export default function A3River({ progress, reduced }) {
  const [start, end] = WINDOWS.A3
  const t = localProgress(progress, start, end)
  const opacity = sceneOpacity(progress, start, end)
  const cam = riverCam(t, reduced)
  const dropFade = 1 - filmEase(smoothstep(0, 0.38, t))
  const dropY = 42 + 22 * filmEase(smoothstep(0, 0.5, t))
  const dropScale = 0.94 - 0.45 * filmEase(smoothstep(0, 0.48, t))

  return (
    <div className="shot" style={shotStyle(opacity, 3)} aria-hidden="true">
      <img className="plate" src={ASSETS.river} alt="" draggable="false" style={cam} />
      {dropFade > 0.02 && (
        <img
          className="drop-sprite"
          src={ASSETS.drop}
          alt=""
          draggable="false"
          style={{
            left: '50%',
            top: `${dropY}%`,
            height: '42%',
            opacity: reduced ? 0 : dropFade,
            transform: `translate(-50%, -50%) scale(${dropScale})`,
          }}
        />
      )}
    </div>
  )
}
