import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import api from "../utils/api";

const patientFields = [
    { name: "firstName", label: "First name", autoComplete: "given-name" },
    { name: "lastName", label: "Last name", autoComplete: "family-name" },
    { name: "email", label: "Email", type: "email", autoComplete: "email" },
    { name: "age", label: "Age", type: "number", min: 0 },
    { name: "phoneNumber", label: "Phone number", type: "tel", autoComplete: "tel" },
];

export default function MakeAppointment() {
    const { state } = useLocation();
    const { doctorName, specialization, appointmentDate, appointmentTime } = state ?? {};
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [appointment, setAppointment] = useState(null);

    async function createAppointment(event) {
        event.preventDefault();
        if (saving) return;

        const token = localStorage.getItem("token");
        if (!token) {
            setError("Please log in to book your appointment.");
            return;
        }

        const patient = Object.fromEntries(new FormData(event.currentTarget));
        setError("");
        setSaving(true);

        try {
            const { data } = await api.post("/appointments/bookAppointment", {
                ...patient,
                age: Number(patient.age),
                doctorName,
                appointmentDate,
                appointmentTime,
            }, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setAppointment(data.appointment);
        } catch (error) {
            setError(error.response?.data?.message ?? "Unable to book your appointment. Please try again.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <main className="mx-auto max-w-2xl p-6">
            <Link to="/search-appointments" className="text-sm font-medium text-teal-700 hover:underline">
                Back to doctor search
            </Link>
            <h1 className="mb-6 mt-3 text-3xl font-bold text-[#0C2A4E]">Make Appointment</h1>

            {doctorName && appointmentDate && appointmentTime ? (
                <>
                    <section aria-label="Appointment details" className="mb-6 rounded-xl border border-gray-200 bg-white p-5">
                        <h2 className="text-lg font-semibold text-[#0C2A4E]">{doctorName}</h2>
                        <p className="text-sm text-gray-600">{specialization}</p>
                        <dl className="mt-3 grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <dt className="font-medium">Date</dt>
                                <dd><time dateTime={appointmentDate}>{appointmentDate}</time></dd>
                            </div>
                            <div>
                                <dt className="font-medium">Time</dt>
                                <dd>{appointmentTime}</dd>
                            </div>
                        </dl>
                    </section>

                    {appointment ? (
                        <p role="status" className="rounded-lg bg-green-50 p-4 text-green-800">
                            Appointment booked. Your reference is <strong>{appointment.appointmentID}</strong>.{" "}
                            <Link to="/my-appointments" className="font-medium underline">View my appointments</Link>
                        </p>
                    ) : (
                        <form onSubmit={createAppointment} className="space-y-4">
                            {patientFields.map(({ name, label, type = "text", ...attributes }) => (
                                <label key={name} className="block text-sm font-medium">
                                    {label}
                                    <input
                                        {...attributes}
                                        name={name}
                                        type={type}
                                        required
                                        className="mt-1 block w-full rounded-lg border border-gray-300 p-3"
                                    />
                                </label>
                            ))}
                            {error && <p role="alert" className="text-sm text-rose-800">{error}</p>}
                            <button
                                type="submit"
                                disabled={saving}
                                className="w-full rounded-lg bg-teal-600 p-3 font-semibold text-white hover:bg-teal-700 disabled:opacity-60"
                            >
                                {saving ? "Booking…" : "Book appointment"}
                            </button>
                        </form>
                    )}
                </>
            ) : (
                <p>Select a doctor with an available date and time to continue.</p>
            )}
        </main>
    );
}
