import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

function formatDate(isoString) {
  return new Date(isoString).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

function ProfileCard() {
  const { user } = useAuth()

  if (!user) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 rounded-2xl bg-sky-100 p-4 text-center shadow-2xl">
        <div className="h-16 w-16 animate-pulse rounded-full bg-gray-200" />
        <div className="h-3 w-24 animate-pulse rounded bg-gray-200" />
        <div className="h-3 w-16 animate-pulse rounded bg-gray-200" />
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

  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 rounded-2xl bg-sky-100 p-4 text-center shadow-2xl">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-mist-600 text-xl font-bold text-white">
        {user.name.charAt(0)}
      </div>
      <p className="font-bold text-gray-800">{user.name}</p>
      <p className="text-sm text-gray-600">{user.title}</p>
      <p className="mt-1 text-xs text-gray-400">
        Updated {formatDate(user.lastUpdated)}
      </p>
    </div>
  )
}

export default ProfileCard
