import { WINDOWS, camS02, localProgress, plate, sceneOpacity } from '../motion/timeline.js'

export default function S02({ progress, reduced }) {
  const t = localProgress(progress, WINDOWS.S02[0], WINDOWS.S02[1])
  const opacity = sceneOpacity(progress, WINDOWS.S02[0], WINDOWS.S02[1])
  const cam = camS02(t, reduced)

  return (
    <div className="scene" style={{ opacity, zIndex: 2 }} aria-hidden="true">
      <img
        className="plate"
        src={plate('silver_s02_history_v01.jpg')}
        alt=""
        draggable="false"
        style={cam}
      />
    </div>
  )
}
