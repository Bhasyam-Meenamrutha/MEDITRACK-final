import { useEffect, useState } from "react";
import { getGlobalPrincipal } from './Global';
import { Principal } from "@dfinity/principal";
import { MediTrack_backend } from '../../declarations/MediTrack_backend';
import { useNavigate } from "react-router-dom";
import './Profile.css'
import Footer from "./Footer";

export default function Profile(){
    const [prin , setprin] = useState("");
    const [role , setrole] = useState("");
    const [heading , setheading] = useState("");
    const navigate = useNavigate();
    const principall = getGlobalPrincipal();
    const [his_data , sethis_data] = useState([]);
    const [searchId, setSearchId] = useState("");
    const [filteredData, setFilteredData] = useState([]);

    useEffect(()=>{
        get_pricipal(principall);
        getuserRole();
        History();
    }, [principall])

    function get_pricipal(principall){
        if(!principall){
            setprin("connect to internet identity");
        }else{
            setprin(principall);
        };
    };

    async function getuserRole(){
        try {
            var prin = principall;
            if(!prin){
                setrole("--")
            }else{
            var ans = await MediTrack_backend.getUserRole(Principal.fromText(prin))
            console.log("ans:",ans)
            if(Number(ans) == 1){
                setrole("Doctor");
                setheading("DOCTOR PROFILE")
            }else if(Number(ans) == 2){
                setrole("Patient");
                setheading("PATIENT PROFILE");
            }else if(Number(ans) == 3){
                setrole("Pharmacist");
                setheading("PHARMACIST PROFILE");
            }else if(Number(ans) == 0){
                setrole("you are not regitered for any role");
            }
        }
        } catch (error) {
            console.log("role checking;",error)
        }
    }

    async function History() {
        try {
            console.log("Principal", principall);
            const answer = await MediTrack_backend.getPresecriptions(Principal.fromText(principall));
            console.log("prescriptions fetched", answer);
    
            console.log("after filtering", answer);
            sethis_data(answer);
            setFilteredData(answer);
        } catch (error) {
            console.log("error:", error);
        }
    }

    useEffect(() => {
        if (searchId.trim() === '') {
            setFilteredData(his_data);
        } else {
            const filtered = his_data.filter((item) => {
                if (role === "Doctor") {
                    return item.patient_id.toText() === searchId;
                } else if (role === "Patient") {
                    return item.doctor_id.toText() === searchId;
                }
                return false;
            });
            setFilteredData(filtered);
        }
    }, [searchId, his_data, role]);

    return(
        <>
        <div className="profile-container">
            <div className="profile-header">
                <h1>{heading}</h1>
            </div>
            
            <div className="profile-details">
                <h1>Details</h1>
                <p><b>Principal:</b> {prin}</p>
                <p><b>Role:</b> {role}</p>
            </div>

            {(role === "Doctor" || role === "Patient") && (
                <>
                    <div className="search-section">
                        <h2>
                            {role === "Doctor" ? "Search Patient Records" : "Search Doctor Records"}
                        </h2>
                        <input
                            type="text"
                            placeholder={
                                role === "Doctor" 
                                    ? "Enter Patient Principal ID to search" 
                                    : "Enter Doctor Principal ID to search"
                            }
                            value={searchId}
                            onChange={(e) => setSearchId(e.target.value)}
                            className="search-input"
                        />
                        {searchId && filteredData.length === 0 && (
                            <p className="no-results">No records found for this {role === "Doctor" ? "patient" : "doctor"}.</p>
                        )}
                    </div>

                    <div className="history-section">
                        <h1>History {searchId && `for ${searchId}`}</h1>
                        <div>
                            {filteredData.length > 0 ? (
                                filteredData.map((filtered, index) => {
                                    const istDate = new Date(filtered.date).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
                                    return (
                                        <div key={index} id="history_data">
                                            <p><b>Doctor ID:</b> {filtered.doctor_id.toText()}</p>
                                            <p><b>Patient ID:</b> {filtered.patient_id.toText()}</p>
                                            <p><b>Date:</b> {istDate}</p>
                                            <p><b>Diagnosis:</b> {filtered.diagnosis}</p>
                                            <p><b>Medicines:</b> {filtered.medicines}</p>
                                            <p><b>Notes:</b> {filtered.additional_notes}</p>
                                        </div>
                                    );
                                })
                            ) : !searchId ? (
                                <p>No records to display.</p>
                            ) : null}
                        </div>
                    </div>
                </>
            )}
        </div>
        <Footer />
        </>
    );
}