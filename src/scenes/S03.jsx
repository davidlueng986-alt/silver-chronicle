import { WINDOWS, camS03, localProgress, plate, sceneOpacity } from '../motion/timeline.js'

export default function S03({ progress, reduced }) {
  const t = localProgress(progress, WINDOWS.S03[0], WINDOWS.S03[1])
  const opacity = sceneOpacity(progress, WINDOWS.S03[0], WINDOWS.S03[1])
  const cam = camS03(t, reduced)

  return (
    <div className="scene" style={{ opacity, zIndex: 3 }} aria-hidden="true">
      <img
        className="plate"
        src={plate('silver_s03_valley_v01.jpg')}
        alt=""
        draggable="false"
        style={cam}
      />
    </div>
  )
}
