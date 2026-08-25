import {
  ASSETS,
  WINDOWS,
  localProgress,
  sceneOpacity,
  scrollBeat,
  shotStyle,
} from '../camera/rig.js'

export default function A4ScrollOpen({ progress, reduced }) {
  const [start, end] = WINDOWS.A4
  const t = localProgress(progress, start, end)
  const opacity = sceneOpacity(progress, start, end)
  const beat = scrollBeat(t, reduced)

  return (
    <div className="shot" style={shotStyle(opacity, 4)} aria-hidden="true">
      <div className="scroll-rig" style={beat.world}>
        <img
          className="plate"
          src={ASSETS.scroll}
          alt=""
          draggable="false"
          style={{ opacity: beat.scrollOpacity }}
        />
        <img
          className="plate plate-over"
          src={ASSETS.s02}
          alt=""
          draggable="false"
          style={{ clipPath: beat.muralClip }}
        />
      </div>
    </div>
  )
}
