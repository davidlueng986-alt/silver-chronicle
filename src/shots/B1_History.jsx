import {
  ASSETS,
  WINDOWS,
  historyTruck,
  localProgress,
  sceneOpacity,
  shotStyle,
} from '../camera/rig.js'

export default function B1History({ progress, reduced }) {
  const [start, end] = WINDOWS.B1
  const t = localProgress(progress, start, end)
  const opacity = sceneOpacity(progress, start, end)
  const cam = historyTruck(t, reduced)

  return (
    <div className="shot" style={shotStyle(opacity, 5)} aria-hidden="true">
      <img className="plate" src={ASSETS.s02} alt="" draggable="false" style={cam} />
    </div>
  )
}
