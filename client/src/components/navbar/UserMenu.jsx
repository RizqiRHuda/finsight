import { useAuth } from '../../context/AuthContext'
import Avatar from '../common/Avatar'

const UserMenu = () => {
  const { logout } = useAuth()

  return (
    <div className="flex items-center gap-3">
      <Avatar />

      <button
        onClick={logout}
        className="text-xs font-medium text-gray-400 hover:text-white transition"
      >
        Logout
      </button>
    </div>
  )
}

export default UserMenu
