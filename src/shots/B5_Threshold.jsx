import {
  ASSETS,
  WINDOWS,
  localProgress,
  sceneOpacity,
  shotStyle,
  thresholdBeat,
} from '../camera/rig.js'

export default function B5Threshold({ progress, reduced }) {
  const [start, end] = WINDOWS.B5
  const t = localProgress(progress, start, end)
  const opacity = sceneOpacity(progress, start, end)
  const beat = thresholdBeat(t, reduced)

  return (
    <div className="shot" style={shotStyle(opacity, 9)} aria-hidden="true">
      <img
        className="plate"
        src={ASSETS.s06}
        alt=""
        draggable="false"
        style={{
          ...beat.plate,
          clipPath: beat.clip,
        }}
      />
    </div>
  )
}
