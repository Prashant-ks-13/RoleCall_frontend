import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

function ProfileCard() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 rounded-2xl bg-sky-100 p-4 text-center shadow-2xl">
        <div className="h-16 w-16 animate-pulse rounded-full bg-white/60" />
        <div className="h-3 w-24 animate-pulse rounded bg-white/60" />
        <div className="h-3 w-16 animate-pulse rounded bg-white/60" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 rounded-2xl bg-sky-100 p-4 text-center shadow-2xl">
        <div className="h-16 w-16 animate-pulse rounded-full bg-white/60" />
        <div className="h-3 w-24 animate-pulse rounded bg-white/60" />
        <div className="h-3 w-16 animate-pulse rounded bg-white/60" />
        <p className="mt-1 text-sm text-gray-600">
          Log in to view your profile
        </p>
        <NavLink
          to="/login"
          className="rounded-md bg-mist-500 px-4 py-1.5 text-sm font-medium text-white no-underline hover:bg-mist-600"
        >
          Log In
        </NavLink>
      </div>
    )
  }

  const displayName = user.fullName || user.email
  const title =
    user.headline ||
    (user.role === 'EMPLOYER'
      ? user.companyName || 'Employer'
      : 'Job Seeker')

  return (
    <div className="animate-fade-in flex h-full flex-col items-center justify-center gap-2 rounded-2xl bg-sky-100 p-4 text-center shadow-2xl">
      {user.avatarUrl ? (
        <img
          src={user.avatarUrl}
          alt={displayName}
          className="h-16 w-16 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-mist-600 text-xl font-bold text-white">
          {displayName.charAt(0).toUpperCase()}
        </div>
      )}
      <p className="font-bold text-gray-800">{displayName}</p>
      <p className="text-sm text-gray-600">{title}</p>
      <NavLink
        to="/profile"
        className="text-xs font-medium text-mist-600 no-underline hover:underline"
      >
        View Profile
      </NavLink>
    </div>
  )
}

export default ProfileCard
