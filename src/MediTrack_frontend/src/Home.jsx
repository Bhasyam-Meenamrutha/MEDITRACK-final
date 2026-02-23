import { motion } from 'framer-motion';
import './Home.css';
import { getGlobalPrincipal } from './Global';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Principal } from '@dfinity/principal';
import { MediTrack_backend } from '../../declarations/MediTrack_backend';
import Footer from './Footer';
import {  FaUserMd, FaUser, FaPills, FaShieldAlt, FaLightbulb, FaRocket, FaCheckCircle, FaArrowRight } from 'react-icons/fa';


function Home() {
  const principall = getGlobalPrincipal();
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(()=>{
    console.log("principal",principall);
    navigate("/");
  },[])

  async function DocCheckConnect(){
    try {
      console.log("principall",principall)
      if (principall != null && principall !== ""){
        var roleRevise = await MediTrack_backend.getUserRole(Principal.fromText(principall));
        console.log("roleRevise",roleRevise);
        if(roleRevise == 1 || roleRevise == 0){
          navigate('/register/doctor')
        }else{
          alert("you are not a doctor")
        }
      }else{
        alert("connect to internet identity");
      }
    } catch (error) {
      console.log("error",error);
    }
  }

  async function PatientCheck(){
    try {
      console.log(principall);
      if (principall != null && principall !== ""){
        var roleRevise = await MediTrack_backend.getUserRole(Principal.fromText(principall));
        console.log("roleRevise",roleRevise);
        if(roleRevise == 2 || roleRevise == 0){
          navigate('/register/patient');
        }else{
          alert("you are not patient")
        }
      }else{
        alert("connect to internet identity");
      }
    } catch (error) {
      console.log("error",error);
    }
  }

  async function PharmaConnect(){
    try {
      console.log(principall);
      if (principall != null && principall !== ""){
        var roleRevise = await MediTrack_backend.getUserRole(Principal.fromText(principall));
        console.log("roleRevise",roleRevise);
        if(BigInt(roleRevise) == 3 || roleRevise == 0){
          navigate('/register/pharmacist');
        }else{
          alert("your a not Pharmacist");
        }
      }else{
        alert("connect to internet identity");
      }
    } catch (error) {
      console.log("error",error);
    }
  }

  // ==================== ANIMATIONS ====================
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <div className={`home ${isDarkMode ? 'dark-mode' : ''}`}>
      {/* ==================== DARK MODE TOGGLE ==================== */}
      <motion.button
        className="dark-mode-toggle"
        onClick={() => setIsDarkMode(!isDarkMode)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle dark mode"
      >
        {isDarkMode ? '☀️' : '🌙'}
      </motion.button>

      {/* ==================== HERO SECTION ==================== */}
      <section className="hero">
        <div className="hero-background">
          <motion.div
            className="gradient-blob blob-1"
            animate={{
              x: [0, 50, 0],
              y: [0, 30, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="gradient-blob blob-2"
            animate={{
              x: [0, -50, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        <div className="hero-content container">
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="hero-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Healthcare,{' '}
              <span className="gradient-text">Reimagined</span>
            </motion.h1>
            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Connect doctors, patients, and pharmacies on a secure, transparent blockchain platform. Your medical records, always in your control.
            </motion.p>

            <motion.div
              className="hero-cta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <motion.button
                className="btn btn-primary btn-lg"
                whileHover={{ translateY: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started Now <FaArrowRight />
              </motion.button>
              <motion.button
                className="btn btn-secondary btn-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
              </motion.button>
            </motion.div>

            <motion.div
              className="hero-stats"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div className="stat" variants={itemVariants}>
                <h4>1000+</h4>
                <p>Active Users</p>
              </motion.div>
              <motion.div className="stat" variants={itemVariants}>
                <h4>99.9%</h4>
                <p>Uptime</p>
              </motion.div>
              <motion.div className="stat" variants={itemVariants}>
                <h4>256-bit</h4>
                <p>Encryption</p>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual"
            variants={floatingVariants}
            animate="animate"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="dashboard-preview">
              <div className="preview-screen">
                <div className="preview-header">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <div className="preview-content">
                  <motion.div
                    className="preview-item"
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="preview-bar"></div>
                  </motion.div>
                  <motion.div
                    className="preview-item"
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: 0.2 }}
                  >
                    <div className="preview-bar"></div>
                  </motion.div>
                  <motion.div
                    className="preview-item"
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 0.4 }}
                  >
                    <div className="preview-bar"></div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== FEATURES SECTION ==================== */}
      <section className="features-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Powerful Features for Every Role</h2>
            <p>Designed for doctors, patients, and pharmacies</p>
          </motion.div>

          <motion.div
            className="features-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Doctor Feature */}
            <motion.div
              className="feature-card"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <motion.div
                className="feature-icon"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <FaUserMd />
              </motion.div>
              <h3>For Doctors</h3>
              <p className="feature-title">Manage with Confidence</p>
              <p className="feature-desc">
                Securely create and manage patient prescriptions with complete audit trails.
              </p>
              <ul className="feature-benefits">
                <li><FaCheckCircle /> Instant access to patient history</li>
                <li><FaCheckCircle /> Prescription verification</li>
                <li><FaCheckCircle /> Audit logs</li>
              </ul>
              <motion.button
                className="btn btn-outline"
                onClick={DocCheckConnect}
                whileHover={{ translateX: 4 }}
                whileTap={{ scale: 0.95 }}
              >
                Register as Doctor <FaArrowRight />
              </motion.button>
            </motion.div>

            {/* Patient Feature */}
            <motion.div
              className="feature-card"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <motion.div
                className="feature-icon"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <FaUser />
              </motion.div>
              <h3>For Patients</h3>
              <p className="feature-title">Control Your Health</p>
              <p className="feature-desc">
                Access your complete medical history anytime, anywhere with total privacy.
              </p>
              <ul className="feature-benefits">
                <li><FaCheckCircle /> View all prescriptions</li>
                <li><FaCheckCircle /> Medical history timeline</li>
                <li><FaCheckCircle /> Share permissions</li>
              </ul>
              <motion.button
                className="btn btn-outline"
                onClick={PatientCheck}
                whileHover={{ translateX: 4 }}
                whileTap={{ scale: 0.95 }}
              >
                Register as Patient <FaArrowRight />
              </motion.button>
            </motion.div>

            {/* Pharmacist Feature */}
            <motion.div
              className="feature-card"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <motion.div
                className="feature-icon"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <FaPills />
              </motion.div>
              <h3>For Pharmacies</h3>
              <p className="feature-title">Verify & Serve</p>
              <p className="feature-desc">
                Verify prescriptions instantly and serve patients with complete confidence.
              </p>
              <ul className="feature-benefits">
                <li><FaCheckCircle /> Instant verification</li>
                <li><FaCheckCircle /> Fraud prevention</li>
                <li><FaCheckCircle /> Inventory tracking</li>
              </ul>
              <motion.button
                className="btn btn-outline"
                onClick={PharmaConnect}
                whileHover={{ translateX: 4 }}
                whileTap={{ scale: 0.95 }}
              >
                Register as Pharmacist <FaArrowRight />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ==================== HOW IT WORKS SECTION ==================== */}
      <section className="how-it-works">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>How It Works</h2>
            <p>Three simple steps to secure healthcare</p>
          </motion.div>

          <motion.div
            className="steps-container"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="step" variants={itemVariants}>
              <div className="step-indicator">
                <motion.span
                  className="step-number"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  1
                </motion.span>
              </div>
              <h3>Connect with Internet Identity</h3>
              <p>Securely authenticate using Internet Computer's decentralized identity system.</p>
            </motion.div>

            <motion.div className="step-connector" />

            <motion.div className="step" variants={itemVariants}>
              <div className="step-indicator">
                <motion.span
                  className="step-number"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  2
                </motion.span>
              </div>
              <h3>Choose Your Role</h3>
              <p>Register as a doctor, patient, or pharmacist and create your profile.</p>
            </motion.div>

            <motion.div className="step-connector" />

            <motion.div className="step" variants={itemVariants}>
              <div className="step-indicator">
                <motion.span
                  className="step-number"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  3
                </motion.span>
              </div>
              <h3>Start Managing Records</h3>
              <p>Instantly access, share, and manage medical records on the blockchain.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ==================== WHY CHOOSE US SECTION ==================== */}
      <section className="why-choose-us">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Why Choose MediTrack?</h2>
            <p>What sets us apart from traditional healthcare systems</p>
          </motion.div>

          <motion.div
            className="advantages-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="advantage-card" variants={itemVariants}>
              <motion.div
                className="advantage-icon"
                whileHover={{ scale: 1.1 }}
              >
                <FaShieldAlt />
              </motion.div>
              <h3>Bank-Grade Security</h3>
              <p>256-bit encryption and blockchain-backed security ensures your medical data is protected.</p>
            </motion.div>

            <motion.div className="advantage-card" variants={itemVariants}>
              <motion.div
                className="advantage-icon"
                whileHover={{ scale: 1.1 }}
              >
                <FaLightbulb />
              </motion.div>
              <h3>Complete Transparency</h3>
              <p>See exactly who accesses your records and when. Full audit trail on every transaction.</p>
            </motion.div>

            <motion.div className="advantage-card" variants={itemVariants}>
              <motion.div
                className="advantage-icon"
                whileHover={{ scale: 1.1 }}
              >
                <FaRocket />
              </motion.div>
              <h3>Lightning Fast</h3>
              <p>Built on the Internet Computer for instant record access, verification, and sharing.</p>
            </motion.div>

            <motion.div className="advantage-card" variants={itemVariants}>
              <motion.div
                className="advantage-icon"
                whileHover={{ scale: 1.1 }}
              >
                <FaCheckCircle />
              </motion.div>
              <h3>Always Available</h3>
              <p>99.9% uptime guaranteed. Your medical records are always accessible when you need them.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ==================== CTA SECTION ==================== */}
      <section className="cta-section">
        <div className="cta-background">
          <motion.div
            className="cta-blob"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          />
        </div>

        <div className="container cta-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Ready to Transform Healthcare?</h2>
            <p>Join thousands of doctors, patients, and pharmacies already using MediTrack</p>

            <motion.div
              className="cta-buttons"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.button
                className="btn btn-primary btn-lg"
                variants={itemVariants}
                whileHover={{ translateY: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started Now <FaRocket />
              </motion.button>
              <motion.button
                className="btn btn-secondary btn-lg"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Sales
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;

