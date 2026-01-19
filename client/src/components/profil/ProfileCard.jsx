const ProfileCard = ({ user }) => {
  return (
    <div className="w-full max-w-md bg-white text-black rounded-2xl shadow-xl p-6 border">
      
      {/* Header */}
      <div className="border-b border-gray-200 pb-4 mb-6">
        <h2 className="text-xl font-semibold tracking-tight">
          Profile
        </h2>
        <p className="text-sm text-gray-600">
          Account information
        </p>
      </div>

      {/* Content */}
      <div className="space-y-4">
        <ProfileItem label="Name" value={user.name} />
        <ProfileItem label="Email" value={user.email} />
        <ProfileItem label="Role" value={user.role} />
        <ProfileItem
          label="Joined"
          value={new Date(user.createdAt).toLocaleDateString('id-ID')}
        />
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-gray-200 text-right">
        <span className="text-xs text-gray-600">
          Secured by authentication
        </span>
      </div>
    </div>
  )
}

const ProfileItem = ({ label, value }) => (
  <div className="flex justify-between items-center">
    <span className="text-sm text-black">{label}</span>
    <span className="text-sm font-medium text-gray-800">{value}</span>
  </div>
)

export default ProfileCard
