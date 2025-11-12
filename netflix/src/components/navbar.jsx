import './Navbar.css'
import { Link } from 'react-router-dom'
import useStore from '../pages/store'
import { BiLogOut } from "react-icons/bi";


const handleLogout = () => {
  const logout = useStore.getState().logout
  logout()
}

const Navbar = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>NETFLIX</h1>
      </div>
      <div className="navbar-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/shows" className="nav-link">Shows</Link>
        <Link to="/movies" className="nav-link">Movies</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link onClick={handleLogout} className="nav-link-1"><BiLogOut /></Link>
      </div>
    </nav>
  )
}

export default Navbar