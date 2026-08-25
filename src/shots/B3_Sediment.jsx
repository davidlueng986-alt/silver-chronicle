import {
  ASSETS,
  WINDOWS,
  cam3d,
  localProgress,
  sceneOpacity,
  sedimentBeat,
  shotStyle,
} from '../camera/rig.js'

export default function B3Sediment({ progress, reduced }) {
  const [start, end] = WINDOWS.B3
  const t = localProgress(progress, start, end)
  const opacity = sceneOpacity(progress, start, end)
  const beat = sedimentBeat(t, reduced)
  const inner = reduced
    ? cam3d({ scale: 1 })
    : cam3d({
        y: beat.bTy,
        scale: beat.bScale,
        origin: '50% 50%',
      })

  return (
    <div className="shot" style={shotStyle(opacity, 7)} aria-hidden="true">
      <img className="plate" src={ASSETS.s04a} alt="" draggable="false" style={beat.a} />
      <div className="mask-layer" style={{ clipPath: reduced ? 'none' : beat.circle }}>
        <img
          className="plate plate-over"
          src={ASSETS.s04b}
          alt=""
          draggable="false"
          style={{
            ...inner,
            opacity: beat.bOpacity,
            clipPath: reduced ? 'none' : beat.rise,
          }}
        />
        <img
          className="plate plate-over"
          src={ASSETS.s04tx}
          alt=""
          draggable="false"
          style={{
            ...inner,
            opacity: beat.txOpacity,
            clipPath: reduced ? 'none' : beat.rise,
          }}
        />
      </div>
    </div>
  )
}
