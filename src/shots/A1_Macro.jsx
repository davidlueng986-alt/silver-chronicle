import {
  ASSETS,
  WINDOWS,
  filmEase,
  lerp,
  localProgress,
  sceneOpacity,
  shotStyle,
} from '../camera/rig.js'

export default function A1Macro({ progress, reduced }) {
  const [start, end] = WINDOWS.A1
  const t = localProgress(progress, start, end)
  const opacity = sceneOpacity(progress, start, end, 0.01)
  const breath = reduced ? 1 : lerp(1, 1.02, filmEase(t))
  const h = reduced ? 66 : lerp(64, 70, filmEase(t))

  return (
    <div className="shot shot-dark" style={shotStyle(opacity, 1)} aria-hidden="true">
      <div className="void-plate" />
      <img
        className="drop-sprite"
        src={ASSETS.drop}
        alt=""
        draggable="false"
        style={{
          left: '50%',
          top: '50%',
          height: `${h}%`,
          transform: `translate(-50%, -50%) scale(${breath})`,
        }}
      />
    </div>
  )
}
