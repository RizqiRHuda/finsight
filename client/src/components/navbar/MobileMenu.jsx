import NavItem from "./NavItem";
import { useAuth } from '../../context/AuthContext'

const MobileMenu = ({ links }) => {
   const { logout } = useAuth()
  return (
    <div className="mt-4 flex flex-col gap-4 border-t border-gray-800 pt-4">
      {links.map((link) => (
        <NavItem key={link.path} to={link.path} label={link.label} />
      ))}

       <button
        onClick={logout}
        className="text-xs font-medium text-gray-400 hover:text-white transition"
      >
        Logout
      </button>
      
    </div>
  )
}

export default MobileMenu
