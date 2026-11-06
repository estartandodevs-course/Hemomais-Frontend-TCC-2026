import { Link } from 'react-router'
import './styles.css'

export function Header() {
  return (
    <header className="header-root">
      <Link to="/" className="header-logo">
        basic-boilerplate-react
      </Link>
    </header>
  )
}
