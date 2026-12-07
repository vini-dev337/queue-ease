import LoginMenu from './LoginMenu';
import LogOut from './LogOut';
import NavItem from './NavItem';
import QueueEaseLogo from './QueueEaseLogo';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { isLoggedIn } = useAuth();

  return (
    <nav className="flex h-18 items-center justify-between border-b border-line bg-white px-8 shadow-md">
      <QueueEaseLogo />

      <div className="flex items-center gap-8">
        <NavItem to="/">Home</NavItem>
        <NavItem to="/my-bookings">My Bookings</NavItem>
        <NavItem to="/contact">Contact</NavItem>

        {isLoggedIn ? <LogOut /> : <LoginMenu />}
      </div>
    </nav>
  );
}

export default Navbar;