import { useEffect, useState } from "react";
import api from "../../utils/api";
import LoadingAnimation from "../../components/loadingAnimation";

const statusStyles = {
    Scheduled: "bg-amber-50 text-amber-800",
    Completed: "bg-emerald-50 text-emerald-800",
    Cancelled: "bg-rose-50 text-rose-800",
};

export default function ViewAllAppointment() {

    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actionError, setActionError] = useState("");
    const [saving, setSaving] = useState(false);
    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            setError("Sign in as an admin to view appointments.");
            setLoading(false);
            return;
        }

        async function loadAppointments() {
            try {
                const { data } = await api.get("/appointments/getAllAppointments", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setAppointments(data);
            } catch (requestError) {
                setError(requestError.response?.data?.message ?? "Could not load appointments.");
            } finally {
                setLoading(false);
            }
        }

        loadAppointments();
    }, [token]);

    async function updateStatus(event, appointmentID) {
        event.preventDefault();
        const appointmentStatus = new FormData(event.currentTarget).get("status");
        setActionError("");
        setSaving(true);
        try {
            const { data } = await api.put(
                `/appointments/updateAppointmentStatus/${encodeURIComponent(appointmentID)}`,
                { appointmentStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setAppointments(current => current.map(item =>
                item.appointmentID === appointmentID ? data.appointment : item
            ));
        } catch (requestError) {
            setActionError(requestError.response?.data?.message ?? "Could not update the appointment.");
        } finally {
            setSaving(false);
        }
    }

    async function deleteAppointment(appointmentID) {
        if (!window.confirm(`Delete appointment ${appointmentID}?`)) return;

        setActionError("");
        setSaving(true);
        try {
            await api.delete(`/appointments/deleteAppointment/${encodeURIComponent(appointmentID)}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setAppointments(current => current.filter(item => item.appointmentID !== appointmentID));
        } catch (requestError) {
            setActionError(requestError.response?.data?.message ?? "Could not delete the appointment.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <section className="h-full overflow-y-auto bg-slate-50 px-4 py-6 sm:px-8 sm:py-9" aria-labelledby="appointments-title">
            <div className="mx-auto max-w-6xl">
                <header className="mb-6">
                    <h1 id="appointments-title" className="text-3xl font-bold tracking-tight text-primary">All Appointments</h1>
                    <p className="mt-2 text-sm text-slate-600">Review clinic bookings and their current status.</p>
                </header>

                <dl className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    <div className="rounded-xl border border-primary bg-primary p-4 text-white">
                        <dt className="text-sm text-slate-200">Total appointments</dt>
                        <dd className="mt-1 text-3xl font-semibold tabular-nums">{loading || error ? "—" : appointments.length}</dd>
                    </div>
                    {Object.keys(statusStyles).map(status => (
                        <div key={status} className="rounded-xl border border-slate-200 bg-white p-4">
                            <dt className="text-sm font-medium text-slate-600">{status}</dt>
                            <dd className="mt-1 text-3xl font-semibold tabular-nums text-primary">
                                {loading || error ? "—" : appointments.filter(appointment => appointment.appointmentStatus === status).length}
                            </dd>
                        </div>
                    ))}
                </dl>

                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4">
                        <h2 id="appointment-list-title" className="font-semibold text-primary">Appointment list</h2>
                    </div>
                    {actionError && <p role="alert" className="px-5 pb-4 text-sm text-rose-800">{actionError}</p>}
                    {saving && <div className="px-5 pb-4"><LoadingAnimation label="Saving changes..." /></div>}
                    <div className="overflow-x-auto border-t border-slate-200">
                        <table aria-labelledby="appointment-list-title" className="w-full min-w-[40rem] text-left text-sm">
                            <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
                                <tr>
                                    <th scope="col" className="px-5 py-3">Patient</th>
                                    <th scope="col" className="px-5 py-3">Doctor</th>
                                    <th scope="col" className="px-5 py-3">Date and time</th>
                                    <th scope="col" className="px-5 py-3">Status</th>
                                    <th scope="col" className="px-5 py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {(loading || error || appointments.length === 0) && (
                                    <tr>
                                        <td colSpan={5} className="px-5 py-8 text-center text-slate-600">
                                            {loading ? (
                                                <div className="flex justify-center">
                                                    <LoadingAnimation label="Loading appointments..." />
                                                </div>
                                            ) : (
                                                <span role={error ? "alert" : "status"}>
                                                    {error || "No appointments found."}
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                )}
                                {appointments.map((item) => (
                                    <tr key={item.appointmentID} className="align-middle hover:bg-slate-50">
                                        <th scope="row" className="px-5 py-4 font-semibold text-primary">
                                            {item.firstName} {item.lastName}
                                            <span className="mt-1 block font-normal tabular-nums text-slate-700">
                                                Phone: {item.phoneNumber || "Unavailable"}
                                            </span>
                                            <span className="mt-1 block text-xs font-normal tabular-nums text-slate-500">{item.appointmentID}</span>
                                        </th>
                                        <td className="px-5 py-4 text-slate-800">
                                            {item.doctorName}
                                        </td>
                                        <td className="whitespace-nowrap px-5 py-4 tabular-nums text-slate-800">
                                            {item.appointmentDate?.slice(0, 10)}
                                            <span className="mt-1 block text-xs text-slate-500">{item.appointmentTime}</span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[item.appointmentStatus] ?? "bg-slate-100 text-slate-700"}`}>
                                                {item.appointmentStatus}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <form onSubmit={event => updateStatus(event, item.appointmentID)}>
                                                <fieldset disabled={saving} className="flex flex-wrap items-center gap-2">
                                                    <select
                                                        key={item.appointmentStatus}
                                                        name="status"
                                                        aria-label={`Status for ${item.appointmentID}`}
                                                        defaultValue={item.appointmentStatus}
                                                        className="rounded-md border border-slate-300 bg-white px-2 py-1.5"
                                                    >
                                                        {Object.keys(statusStyles).map(status => (
                                                            <option key={status} value={status}>{status}</option>
                                                        ))}
                                                    </select>
                                                    <button type="submit" className="rounded-md bg-primary px-3 py-1.5 text-white disabled:opacity-50">
                                                        Update
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => deleteAppointment(item.appointmentID)}
                                                        className="rounded-md border border-rose-200 px-3 py-1.5 text-rose-800 hover:bg-rose-50 disabled:opacity-50"
                                                    >
                                                        Delete
                                                    </button>
                                                </fieldset>
                                            </form>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>
    );
}
