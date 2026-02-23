import { useState } from 'react';
import { motion } from 'framer-motion';
import './DoctorDashboard.css';
import { MediTrack_backend } from '../../declarations/MediTrack_backend';
import { getGlobalPrincipal } from './Global';
import { Principal } from '@dfinity/principal';
import { useNavigate } from 'react-router-dom';

function DoctorDashboard() {
  var navigate = useNavigate();
  const principall = getGlobalPrincipal();
  const [prescription, setPrescription] = useState({
    patientId: '',
    diagnosis: '',
    medicines: '',
    notes: ''
  });

  async function handleSubmit(){
    event.preventDefault();
    // console.log(prescription);
    try {
      if(principall == null || principall == ""){
        alert('connect to internet identity');
      }else{
        var PrescriptionDetails = {
          doctor_id:Principal.fromText(principall),
          patient_id:Principal.fromText(prescription.patientId),
          pharmacist_id:Principal.fromText("2vxsx-fae"),
          diagnosis:prescription.diagnosis,
          medicines:prescription.medicines,
          additional_notes:prescription.notes,
          date:new Date().toISOString(),
          doc_nm:await MediTrack_backend.getDoctorNm(Principal.fromText(principall))
        };
        console.log("before pushing",PrescriptionDetails);
        var answer = await MediTrack_backend.Prescription(PrescriptionDetails);
        console.log("answer:",answer);
        if(answer == "OK"){
          alert("successfully submitted");
        }
      }
    } catch (error) {
      console.log("error",error);
    };

  };

  return (
    <div className="doctor-dashboard container">
      <motion.h1 
        className="neon-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Doctor's Dashboard
      </motion.h1>

      <motion.form 
        className="prescription-form"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        onSubmit={handleSubmit}
      >
        <motion.div 
          className="form-group"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <label>Patient ID</label>
          <input
            type="text"
            value={prescription.patientId}
            onChange={(e) => setPrescription({...prescription, patientId: e.target.value})}
            required
          />
        </motion.div>

        <motion.div 
          className="form-group"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <label>Diagnosis</label>
          <textarea
            value={prescription.diagnosis}
            onChange={(e) => setPrescription({...prescription, diagnosis: e.target.value})}
            required
          />
        </motion.div>

        <motion.div 
          className="form-group"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <label>Medicines</label>
          <textarea
            value={prescription.medicines}
            onChange={(e) => setPrescription({...prescription, medicines: e.target.value})}
            required
          />
        </motion.div>

        <motion.div 
          className="form-group"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <label>Additional Notes</label>
          <textarea
            value={prescription.notes}
            onChange={(e) => setPrescription({...prescription, notes: e.target.value})}
          />
        </motion.div>

        <motion.button 
          type="submit" 
          className="btn"
          whileHover={{ translateY: -2 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          Submit Prescription
        </motion.button>
      </motion.form>
    </div>
  );
}

export default DoctorDashboard;