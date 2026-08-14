import { NavLink } from 'react-router-dom'

function SignUp() {
  return (
    <section className="flex flex-col items-center px-6 py-16">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <h1 className="text-center text-3xl font-bold text-gray-800">
          Create Account
        </h1>
        <p className="mt-2 text-center text-gray-600">
          Join RoleCall to apply for jobs or start hiring.
        </p>

        <form
          onSubmit={(event) => event.preventDefault()}
          className="mt-8 flex flex-col gap-4"
        >
          <div>
            <label
              htmlFor="name"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Full Name
            </label>
            <input
              id="name"
              type="text"
              required
              placeholder="Jane Doe"
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-mist-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-mist-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              placeholder="••••••••"
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-mist-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-2 rounded-md bg-mist-500 px-4 py-2.5 font-medium text-white hover:bg-mist-600"
          >
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <NavLink to="/login" className="font-medium text-mist-600">
            Log in
          </NavLink>
        </p>
      </div>
    </section>
  )
}

export default SignUp
