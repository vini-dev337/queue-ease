import { NavLink } from "react-router";

const linkClass = ({ isActive }) =>
  isActive
    ? "font-semibold text-primary"
    : "text-subtext hover:text-primary";

const NavItem = ({ to, children }) => {
  return (
    <NavLink to={to} end={to === "/"} className={linkClass}>
      {children}
    </NavLink>
  );
};

export default NavItem;
