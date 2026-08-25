import Grain from '../motion/Grain.jsx'
import { ASSETS } from '../camera/rig.js'

export default function PictureFrame({ children, pullback = 1, reduced = false }) {
  return (
    <div
      className="picture-frame"
      style={{ transform: reduced ? 'none' : `scale(${pullback})` }}
    >
      <div className="film-window">
        {children}
        <Grain />
      </div>
      <img className="frame-front" src={ASSETS.frame} alt="" draggable="false" />
    </div>
  )
}
