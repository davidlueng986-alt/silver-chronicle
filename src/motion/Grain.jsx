import { grainUrl } from './timeline.js'

export default function Grain() {
  return (
    <div
      className="grain"
      aria-hidden="true"
      style={{ backgroundImage: `url(${grainUrl()})` }}
    />
  )
}
