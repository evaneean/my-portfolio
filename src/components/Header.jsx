import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="bg-green-900 text-white p-4">
      <nav className="bg-green-900 flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/work">Work</Link>
        <Link to="/resume">Resume</Link>
      </nav>
    </header>
  )
}
export default Header;