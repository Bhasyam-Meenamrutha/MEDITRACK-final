import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './Navbar';
import Home from './Home';
import DoctorDashboard from './DoctorDashboard';
import PatientDashboard from './PatientDashboard';
import PharmacyDashboard from './PharmacyDashboard';
import DoctorRegistration from './DoctorRegistration';
import PatientRegistration from './PatientRegistration';
import PharmacistRegistration from './PharmacistRegistration';
import Profile from './Profile';
import './App.css';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const pageTransition = {
  type: 'tween',
  ease: 'easeInOut',
  duration: 0.3,
};

function PageWrapper({ children }) {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      {children}
    </motion.div>
  );
}

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/doctor" element={<PageWrapper><DoctorDashboard /></PageWrapper>} />
        <Route path="/patient" element={<PageWrapper><PatientDashboard /></PageWrapper>} />
        <Route path="/pharmacy" element={<PageWrapper><PharmacyDashboard /></PageWrapper>} />
        <Route path="/register/doctor" element={<PageWrapper><DoctorRegistration /></PageWrapper>} />
        <Route path="/register/patient" element={<PageWrapper><PatientRegistration /></PageWrapper>} />
        <Route path="/register/pharmacist" element={<PageWrapper><PharmacistRegistration /></PageWrapper>} />
        <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main style={{ flex: 1 }}>
          <AppRoutes />
        </main>
      </div>
    </Router>
  );
}

export default App;