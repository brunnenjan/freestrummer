import full from '../assets/freestrummer-logo-horizontal-current.svg?raw'
import icon from '../assets/freestrummer-icon-current.svg?raw'

/** Freestrummer-Logo: Grau folgt der Textfarbe (im Dunkelmodus weiß), Orange bleibt */
export function Logo() {
  return (
    <>
      <span className="logo-full" aria-label="Freestrummer" dangerouslySetInnerHTML={{ __html: full }} />
      <span className="logo-icon" aria-hidden dangerouslySetInnerHTML={{ __html: icon }} />
    </>
  )
}
