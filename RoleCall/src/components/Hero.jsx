import { NavLink } from 'react-router-dom'

function Hero() {
  return (
    <section className="animate-fade-in flex h-full flex-col items-center justify-center gap-6 rounded-2xl bg-indigo-600 px-6 py-16 text-center shadow-xl md:py-24">
      <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
        Find your next role, faster.
      </h1>
      <p className="max-w-xl text-lg text-indigo-100">
        RoleCall is a job board that connects hiring teams with candidates.
        Browse open roles and apply in a few clicks, or post a job in
        minutes if you're the one hiring.
      </p>
      <div className="flex gap-4">
        <NavLink
          to="/jobs"
          className="rounded-md bg-white px-5 py-2.5 font-medium text-indigo-600 no-underline transition-transform hover:scale-105"
        >
          Browse Jobs
        </NavLink>
        <NavLink
          to="/add-job"
          className="rounded-md border border-white/40 px-5 py-2.5 font-medium text-white no-underline transition-transform hover:scale-105"
        >
          Post a Job
        </NavLink>
      </div>
    </section>
  )
}

export default Hero
