import { useEffect, useState } from "react";
import api from "../utils/api"
import DoctorCard from "../components/doctorCard";
import toast from "react-hot-toast";

export default function SearchAppointments() {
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
    const [doctors, setDoctors] = useState([]);
    const [filters, setFilters] = useState({});

    useEffect(() => {
        const controller = new AbortController();

        async function loadDoctors() {
            try {
                const { data } = await api.get("/appointments/search", {
                    params: filters,
                    signal: controller.signal,
                });
                if (!controller.signal.aborted) setDoctors(data);
            } catch (error) {
                if (!controller.signal.aborted) {
                    toast.error(error.response?.data?.message ?? "Unable to load doctors. Please try again.");
                }
            }
        }

        loadDoctors();
        return () => controller.abort();
    }, [filters]);

    function findAppointments(event) {
        event.preventDefault();
        setFilters({
            specialization,
            doctorName: doctor.trim(),
            appointmentDate: date,
        });
    }

    function clearFilters() {
        setSpecialization("");
        setDoctor("");
        setDate("");
        setFilters({});
    }

    return (
        <div className="max-w-5xl mx-auto p-6">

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
                    setDoctor(e.target.value)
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

                <div className="flex flex-wrap gap-3">
                    <button type="submit" className="flex-1 rounded-lg bg-teal-500 p-3 font-bold text-white hover:bg-teal-600">Search doctors</button>
                    <button type="button" onClick={clearFilters} className="rounded-lg border border-gray-300 px-4 py-3 font-medium">All</button>
                </div>
            </form>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {doctors.map((doctor) => (
                    <DoctorCard
                        key={doctor._id}
                        name={doctor.name}
                        specialization={doctor.specialization}
                        doctorImage={doctor.doctorImage}
                        availability={doctor.availability}
                        availableDays={doctor.AvailableDays ?? []}
                        availabilityTime={doctor.availabilityTime}
                    />
                ))}
            </div>

        </div>
    );
}
