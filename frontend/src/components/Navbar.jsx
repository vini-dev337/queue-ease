import { NavLink, Link, useNavigate } from 'react-router'
import LoginMenu from './LoginMenu'
import api from '../api/axios';

const linkClass = ({ isActive }) =>
  isActive ? 'font-semibold text-primary' : 'text-subtext hover:text-primary'

function Navbar() {
  const navigate = useNavigate();

  const handleLogOut = async () => {
    try {
      const response = await api.post("/auth/logout");
  
      if (response.data.success) {
        navigate("/");
      }
    } catch (error) {
      console.log("Full error:", error);
  console.log("Backend response:", error.response);
  console.log("Error message:", error.message);
}
    
  }
  return (
    <nav className="flex h-18 items-center justify-between border-b border-line bg-white px-8 shadow-md">
      <Link to="/" className="text-2xl font-bold text-primary">
        QueueEase
      </Link>

      <div className="flex items-center gap-8">
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/my-bookings" className={linkClass}>My Bookings</NavLink>
        <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        <LoginMenu />
        <button onClick={handleLogOut} className={linkClass({ isActive: false })}>
          Log out
        </button>
      </div>
    </nav>
  )
}

export default Navbar
