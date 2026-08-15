import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { FaSearch, FaSun, FaMoon } from 'react-icons/fa'
import { useAuth } from '../context/useAuth'
import { useTheme } from '../context/useTheme'
import logo from '../assets/images/logo.jpeg'

const NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Jobs', to: '/jobs' },
  { label: 'About', to: '/about' },
]

function SearchBar({ value, onChange, onSubmit, className = '' }) {
  return (
    <form
      onSubmit={onSubmit}
      className={`flex w-full max-w-md overflow-hidden rounded-md shadow-sm ${className}`}
    >
      <input
        type="search"
        value={value}
        onChange={onChange}
        placeholder="Search jobs..."
        aria-label="Search jobs"
        className="w-full border-0 bg-white px-3 py-2 text-sm text-gray-800 focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Search"
        className="flex items-center justify-center bg-white px-3 text-mist-700 hover:bg-mist-50"
      >
        <FaSearch />
      </button>
    </form>
  )
}

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()

  const linkClass = ({ isActive }) =>
    isActive
      ? 'bg-black text-white hover:bg-gray-900 hover:text-white rounded-md px-3 py-2'
      : 'text-white hover:bg-gray-900 hover:text-white rounded-md px-3 py-2';

  const handleSearch = (event) => {
    event.preventDefault()
    setIsMenuOpen(false)
    navigate(
      searchTerm.trim()
        ? `/jobs?search=${encodeURIComponent(searchTerm.trim())}`
        : '/jobs'
    )
  }

  const handleLogout = () => {
    logout()
    setIsMenuOpen(false)
    navigate('/')
  }

  return (
    <nav className='bg-mist-700 border-b border-mist-500'>
      <div className='mx-auto max-w-7xl px-2 sm:px-6 lg:px-8'>
        <div className='grid h-14 grid-cols-[auto_1fr_auto] items-center gap-4'>
          <NavLink className='flex flex-shrink-0 items-center' to='/'>
            <img className='h-10 w-auto' src={logo} alt='React Jobs' />
            <span className='hidden md:block text-white text-2xl font-bold ml-2'>
              RoleCall
            </span>
          </NavLink>

          <div className="hidden justify-center md:flex">
            <SearchBar
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              onSubmit={handleSearch}
            />
          </div>

          <div className="hidden md:flex items-center gap-5">
            <div className="flex items-center gap-5">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={linkClass}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            <NavLink
              to="/add-job"
              className="rounded-md border border-white px-3 py-2 text-white hover:bg-white hover:text-mist-700"
            >
              Post a Job
            </NavLink>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="flex h-9 w-9 items-center justify-center rounded-full text-white hover:bg-mist-600"
            >
              {theme === 'dark' ? <FaSun /> : <FaMoon />}
            </button>
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-md border border-white px-3 py-2 text-white hover:bg-white hover:text-mist-700"
              >
                Logout
              </button>
            ) : (
              <>
                <NavLink to="/login" className="text-white hover:underline">
                  Login
                </NavLink>
                <NavLink
                  to="/signup"
                  className="rounded-md bg-white px-3 py-2 font-medium text-mist-700 hover:bg-mist-50"
                >
                  Sign Up
                </NavLink>
              </>
            )}
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="col-start-3 flex md:hidden h-8 w-8 flex-col justify-center gap-[5px] border-0 bg-transparent p-0 cursor-pointer justify-self-end"
          >
            <span
              className={`block h-0.5 w-full rounded-full bg-white transition ${
                isMenuOpen ? 'translate-y-[7px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-full rounded-full bg-white transition ${
                isMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-full rounded-full bg-white transition ${
                isMenuOpen ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>

        {isMenuOpen && (
          <div className="flex flex-col gap-3 pb-4 md:hidden">
            <SearchBar
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              onSubmit={handleSearch}
            />

            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setIsMenuOpen(false)}
                  className={linkClass}
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/add-job"
                onClick={() => setIsMenuOpen(false)}
                className={linkClass}
              >
                Post a Job
              </NavLink>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex items-center gap-2 text-left text-white hover:bg-gray-900 rounded-md px-3 py-2"
              >
                {theme === 'dark' ? <FaSun /> : <FaMoon />}
                {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </button>
              {user ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="text-left text-white hover:bg-gray-900 rounded-md px-3 py-2"
                >
                  Logout
                </button>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className={linkClass}
                  >
                    Login
                  </NavLink>
                  <NavLink
                    to="/signup"
                    onClick={() => setIsMenuOpen(false)}
                    className={linkClass}
                  >
                    Sign Up
                  </NavLink>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
