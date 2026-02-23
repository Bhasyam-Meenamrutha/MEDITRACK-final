import { useState } from 'react';
import { motion } from 'framer-motion';
import './PharmacyDashboard.css';
import { MediTrack_backend } from '../../declarations/MediTrack_backend';
import { getGlobalPrincipal } from './Global';
import { Principal } from '@dfinity/principal';

const PharmacyDashboard = () => {
  const [prescription, setPrescription] = useState([]);
  const [principall, setPrincipall] = useState("");

  const getPrescriptionfun = async (event) => {
    event.preventDefault();
    try {
      const answer = await MediTrack_backend.getPresecriptions(
        Principal.fromText(principall)
      );
      console.log("answer", answer);

      if (!answer || answer.length === 0) {
        alert("You have no prescriptions");
        console.log("answer, if:", answer);
      } else {
        // Transform the answer to exclude unnecessary fields
        const transformedAnswer = answer.map((prescription) => ({
          additional_notes: prescription.additional_notes || "",
          date: prescription.date || "",
          diagnosis: prescription.diagnosis || "",
          doc_nm: prescription.doc_nm || "",
          medicines: prescription.medicines || "",
        }));

        console.log("answer, else (transformed):", transformedAnswer);
        setPrescription(transformedAnswer);
      }
    } catch (error) {
      console.log("error:", error);
    }
  };

  return (
    <div className="pharmacy-dashboard container">
      <motion.h1
        className="neon-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Pharmacy Dashboard
      </motion.h1>
      
      <motion.div 
        className="search-section"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <form onSubmit={getPrescriptionfun}>
          <input
            type="text"
            placeholder="Enter Patient ID"
            value={principall}
            id="principal"
            onChange={(e) => setPrincipall(e.target.value)}
          />
          <motion.button 
            type="submit"
            className="btn"
            whileHover={{ translateY: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Search Prescription
          </motion.button>
        </form>
      </motion.div>

      <motion.div 
        className="prescriptions-list"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {prescription && prescription.length > 0 ? (
          prescription.map((item, index) => (
            <motion.div
              className="prescription-details"
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="prescription-card">
                <h2>Prescription Details</h2>
                <p>
                  <strong>Notes:</strong> {item.additional_notes}
                </p>
                <p>
                  <strong>Date:</strong> {item.date}
                </p>
                <p>
                  <strong>Diagnosis:</strong> {item.diagnosis}
                </p>
                <p>
                  <strong>Doctor:</strong> {item.doc_nm}
                </p>
                <div className="medicines-list">
                  <h3>Medicines</h3>
                  <ul>
                    {item.medicines.split("\n").map((medicine, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + idx * 0.05 }}
                        whileHover={{ x: 4 }}
                      >
                        {medicine}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: 'center', color: 'var(--text-secondary)' }}
          >
            No prescriptions available.
          </motion.p>
        )}
      </motion.div>
    </div>
  );
};

export default PharmacyDashboard;
