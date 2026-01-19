import { NavLink } from 'react-router-dom'

const NavItem = ({ to, label }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `text-sm font-medium transition-colors duration-200
         ${isActive ? 'text-white' : 'text-gray-400 hover:text-white'}`
      }
    >
      {label}
    </NavLink>
  )
}

export default NavItem
