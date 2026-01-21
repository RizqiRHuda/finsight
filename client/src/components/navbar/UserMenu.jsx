import { useState, useRef, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import Avatar from '../common/Avatar'

const UserMenu = () => {
  const { logout } = useAuth()
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <div ref={menuRef} className="relative">
      {/* Trigger */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900 px-2 py-1.5 hover:bg-neutral-800 transition"
        aria-label="User menu"
      >
        <Avatar />
        <svg
          className={`h-4 w-4 text-neutral-400 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-3 w-44 rounded-xl border border-neutral-800 bg-neutral-950 shadow-xl overflow-hidden">
          <button
            onClick={logout}
            className="w-full px-4 py-3 text-left text-sm text-red-400 hover:bg-neutral-900 hover:text-red-300 transition"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  )
}

export default UserMenu
