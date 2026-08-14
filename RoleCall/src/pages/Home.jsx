import Hero from '../components/Hero'
import ProfileCard from '../components/ProfileCard'
import TechNews from '../components/TechNews'
import HomeCards from '../components/HomeCards'
import JobCarousel from '../components/JobCarousel'

function Home() {
  return (
    <>
      <section className="grid grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-10">
        <div className="lg:col-span-2">
          <ProfileCard />
        </div>
        <div className="lg:col-span-6">
          <Hero />
        </div>
        <div className="lg:col-span-2">
          <TechNews />
        </div>
      </section>
      <HomeCards />
      <JobCarousel />
    </>
  )
}

export default Home
