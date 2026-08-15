import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Jobs from './pages/Jobs'
import JobDetail from './pages/JobDetail'
import About from './pages/About'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import AddJob from './pages/AddJob'
import PaymentCallback from './pages/PaymentCallback'
import Profile from './pages/Profile'
import Transactions from './pages/Transactions'
import JobApplicants from './pages/JobApplicants'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="jobs" element={<Jobs />} />
        <Route path="jobs/:jobId" element={<JobDetail />} />
        <Route path="jobs/:jobId/applicants" element={<JobApplicants />} />
        <Route path="about" element={<About />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="add-job" element={<AddJob />} />
        <Route path="payments/callback" element={<PaymentCallback />} />
        <Route path="profile" element={<Profile />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
