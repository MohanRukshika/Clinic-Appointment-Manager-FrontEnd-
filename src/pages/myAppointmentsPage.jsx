import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api";

const patientFields = [
    { name: "firstName", label: "First name" },
    { name: "lastName", label: "Last name" },
    { name: "email", label: "Email", type: "email" },
    { name: "age", label: "Age", type: "number", min: 0 },
    { name: "phoneNumber", label: "Phone number", type: "tel" },
];

export default function MyAppointments() {
    const token = localStorage.getItem("token");
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(Boolean(token));
    const [loadError, setLoadError] = useState("");
    const [editing, setEditing] = useState(null);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState("");
    const [notice, setNotice] = useState("");

    useEffect(() => {
        if (!token) return;

        const controller = new AbortController();
        async function loadAppointments() {
            try {
                const { data } = await api.get("/appointments/mine", {
                    headers: { Authorization: `Bearer ${token}` },
                    signal: controller.signal,
                });
                if (!controller.signal.aborted) setAppointments(data);
            } catch (error) {
                if (controller.signal.aborted) return;
                setLoadError(error.response?.status === 401
                    ? "Your session has expired. Please log in again."
                    : "Unable to load your appointments. Please refresh to try again.");
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }

        loadAppointments();
        return () => controller.abort();
    }, [token]);

    async function saveAppointment(event, appointmentID) {
        event.preventDefault();
        if (saving) return;

        const details = Object.fromEntries(new FormData(event.currentTarget));
        setSaving(true);
        setSaveError("");

        try {
            const { data } = await api.patch(
                `/appointments/mine/${encodeURIComponent(appointmentID)}`,
                { ...details, age: Number(details.age) },
                { headers: { Authorization: `Bearer ${token}` } },
            );
            setAppointments(current => current.map(appointment =>
                appointment.appointmentID === appointmentID ? data.appointment : appointment
            ));
            setEditing(null);
            setNotice(`${appointmentID} updated.`);
        } catch (error) {
            setSaveError(error.response?.data?.message ?? "Unable to save your changes. Please try again.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
            <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-3xl font-bold text-[#0C2A4E]">My Appointments</h1>
                <Link to="/search-appointments" className="rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white hover:bg-teal-800">
                    Find a doctor
                </Link>
            </header>

            {!token && <p>Please <Link to="/login" className="font-medium text-teal-700 underline">log in</Link> to view your appointments.</p>}
            {loading && <p role="status">Loading appointments…</p>}
            {loadError && <p role="alert" className="text-rose-800">{loadError} <Link to="/login" className="underline">Log in</Link></p>}
            {notice && <p role="status" className="mb-4 rounded-lg bg-green-50 p-3 text-green-800">{notice}</p>}
            {token && !loading && !loadError && appointments.length === 0 && (
                <p className="rounded-xl border border-gray-200 bg-white p-6 text-gray-700">You have no appointments to display.</p>
            )}

            <ul className="space-y-4">
                {appointments.map(appointment => {
                    const { appointmentID, doctorName, appointmentDate, appointmentTime, appointmentStatus } = appointment;
                    const date = appointmentDate?.slice(0, 10);

                    return (
                        <li key={appointmentID} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div>
                                    <p className="text-sm text-gray-600">{appointmentID}</p>
                                    <h2 className="text-xl font-semibold text-[#0C2A4E]">{doctorName}</h2>
                                </div>
                                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">{appointmentStatus}</span>
                            </div>
                            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
                                <div><dt className="font-medium">Patient</dt><dd>{appointment.firstName} {appointment.lastName}</dd></div>
                                <div><dt className="font-medium">Date</dt><dd><time dateTime={date}>{date}</time></dd></div>
                                <div><dt className="font-medium">Time</dt><dd>{appointmentTime}</dd></div>
                            </dl>

                            {editing === appointmentID ? (
                                <form className="mt-5 border-t border-gray-200 pt-4" onSubmit={event => saveAppointment(event, appointmentID)}>
                                    <h3 className="mb-3 font-semibold text-[#0C2A4E]">Edit patient details</h3>
                                    <fieldset disabled={saving} className="grid gap-4 sm:grid-cols-2">
                                        {patientFields.map(({ name, label, type = "text", min }) => (
                                            <label key={name} className="block text-sm font-medium">
                                                {label}
                                                <input name={name} type={type} min={min} defaultValue={appointment[name]} required className="mt-1 block w-full rounded-lg border border-gray-300 p-2" />
                                            </label>
                                        ))}
                                    </fieldset>
                                    {saveError && <p role="alert" className="mt-3 text-sm text-rose-800">{saveError}</p>}
                                    <div className="mt-4 flex flex-wrap gap-3">
                                        <button type="submit" disabled={saving} className="rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white hover:bg-teal-800 disabled:opacity-60">
                                            {saving ? "Saving…" : "Save changes"}
                                        </button>
                                        <button type="button" disabled={saving} onClick={() => setEditing(null)} className="rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-50 disabled:opacity-60">
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <button
                                    type="button"
                                    disabled={saving}
                                    aria-label={`Edit ${appointmentID}`}
                                    onClick={() => {
                                        setEditing(appointmentID);
                                        setSaveError("");
                                        setNotice("");
                                    }}
                                    className="mt-4 rounded-lg border border-teal-700 px-4 py-2 font-semibold text-teal-800 hover:bg-teal-50 disabled:opacity-60"
                                >
                                    Edit
                                </button>
                            )}
                        </li>
                    );
                })}
            </ul>
        </main>
    );
}
