import { useState } from "react";

export default function MakeAppointments() {
    const [specialization, setSpecialization] = useState("");

    const specializations = [
        "General Medicine",
        "Cardiology",
        "Dermatology",
        "Neurology",
        "Pediatrics",
        "Gynecology & Obstetrics",
        "Orthopedics",
        "Ophthalmology",
        "ENT (Ear, Nose & Throat)",
        "Dental",
        "Psychiatry",
        "Urology",
        "Gastroenterology",
        "Pulmonology",
        "Endocrinology",
        "Nephrology",
        "Oncology",
        "Physiotherapy"
    ];

    const [doctor,setDoctor]=useState("");
    const [date,setDate]=useState("");

    async function findAppointments(event){
        try{
           // const data = 
        }catch(error){
            
        }
    }

    return (
        <div className="max-w-3xl mx-auto p-6">

            <h1 className="text-3xl font-bold mb-6">
                Find your Doctor
            </h1>

            <form onSubmit={findAppointments} className="space-y-3">

                <label htmlFor="specialization" className="block font-medium">
                    Specialization
                </label>

                <select
                    id="specialization"
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-teal-500"
                >
                    <option value="">Choose a specialization</option>

                    {specializations.map((spec, index) => (
                        <option key={index} value={spec}>
                            {spec}
                        </option>
                    ))}
                </select>

                <label htmlFor="preferredDoctor" className="block font-medium">Preferred doctor(Optional)</label>
                <input id="preferredDoctor" 
                value={doctor}
                onChange={(e)=>{
                    setDoctor(e.target.doctor)
                }}
                type="text" className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-teal-500" placeholder="Enter Doctor's Name"/>

                <label htmlFor="date" className="block font-medium">Appointment date</label>
                <input 
                id="date"
                value={date}
                onChange={
                    (e)=>{
                        setDate(e.target.value)
                    }
                }
                type="date" className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-teal-500"/>

                <button type="submit" className="w-full text-white font-bold border-none rounded-lg p-3 outline-none hover:bg-teal-600 bg-teal-500">Find Available Appointments</button>
            </form>

        </div>
    );
}
