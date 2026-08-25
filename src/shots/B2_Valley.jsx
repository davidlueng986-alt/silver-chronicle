import {
  ASSETS,
  WINDOWS,
  localProgress,
  sceneOpacity,
  shotStyle,
  valleyCrane,
} from '../camera/rig.js'

export default function B2Valley({ progress, reduced }) {
  const [start, end] = WINDOWS.B2
  const t = localProgress(progress, start, end)
  const opacity = sceneOpacity(progress, start, end)
  const cam = valleyCrane(t, reduced)

  return (
    <div className="shot" style={shotStyle(opacity, 6)} aria-hidden="true">
      <img className="plate" src={ASSETS.s03} alt="" draggable="false" style={cam} />
    </div>
  )
}
