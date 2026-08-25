import {
  ASSETS,
  WINDOWS,
  followWorld,
  localProgress,
  sceneOpacity,
  shotStyle,
} from '../camera/rig.js'

export default function A2Follow({ progress, reduced }) {
  const [start, end] = WINDOWS.A2
  const t = localProgress(progress, start, end)
  const opacity = sceneOpacity(progress, start, end, 0.012)
  const cam = followWorld(t, reduced)

  return (
    <div className="shot shot-dark" style={shotStyle(opacity, 2)} aria-hidden="true">
      <div className="void-plate" style={cam.far} />
      <img
        className="plate"
        src={ASSETS.river}
        alt=""
        draggable="false"
        style={{ ...cam.mid, opacity: cam.riverOpacity }}
      />
      <img
        className="drop-sprite"
        src={ASSETS.drop}
        alt=""
        draggable="false"
        style={{
          left: `${cam.dropX}%`,
          top: `${cam.dropY}%`,
          height: '58%',
          transform: `translate(-50%, -50%) scale(${cam.dropScale})`,
        }}
      />
    </div>
  )
}
