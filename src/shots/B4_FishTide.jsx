import {
  ASSETS,
  WINDOWS,
  fishPush,
  localProgress,
  sceneOpacity,
  shotStyle,
  tideClip,
} from '../camera/rig.js'

export default function B4FishTide({ progress, reduced }) {
  const [start, end] = WINDOWS.B4
  const t = localProgress(progress, start, end)
  const opacity = sceneOpacity(progress, start, end)
  const cam = fishPush(t, reduced)
  const clip = tideClip(t, reduced)

  return (
    <div className="shot" style={shotStyle(opacity, 8)} aria-hidden="true">
      <img className="plate" src={ASSETS.s05} alt="" draggable="false" style={cam} />
      <img
        className="plate plate-over"
        src={ASSETS.s05hg}
        alt=""
        draggable="false"
        style={{ ...cam, clipPath: clip }}
      />
    </div>
  )
}
