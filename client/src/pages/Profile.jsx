import { useEffect, useState } from "react"
import { apiFetch } from "../services/api"
import ProfileCard from "../components/profil/ProfileCard"

const Profile = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await apiFetch('/auth/me')
        setUser(response.data)
        // console.log(response.data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  if (loading) return <p className="text-center mt-10">Loading...</p>
  if (error) return <p className="text-center text-red-500">{error}</p>

  return (
    <div className="min-h-screen  flex items-start justify-start px-4">
      <ProfileCard user={user} />
    </div>
  )
}

export default Profile
