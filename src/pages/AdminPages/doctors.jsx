import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { doctorPhotoUrl } from "../../utils/api";
import LoadingAnimation from "../../components/loadingAnimation";

export default function DoctorsPage() {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        async function loadDoctors() {
            try {
                const { data } = await api.get("/doctors", { signal: controller.signal, timeout: 12000 });
                if (!controller.signal.aborted) setDoctors(data);
            } catch {
                if (!controller.signal.aborted) setError("Could not load doctors. Refresh to try again.");
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }

        loadDoctors();
        return () => controller.abort();
    }, []);

    async function removeDoctor(doctor) {
        const token = localStorage.getItem("token");
        if (!token) {
            setError("Sign in as an admin to delete a doctor.");
            return;
        }
        if (!window.confirm(`Delete ${doctor.name} from the doctor directory?`)) return;

        setError("");
        setDeleting(true);
        try {
            await api.delete(`/admin/doctors/${doctor._id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setDoctors(current => current.filter(item => item._id !== doctor._id));
        } catch (requestError) {
            setError(requestError.response?.data?.message ?? "Could not delete the doctor.");
        } finally {
            setDeleting(false);
        }
    }

    return (
        <section className="h-full overflow-y-auto bg-slate-50 px-4 py-6 sm:px-8 sm:py-9">
            <div className="mx-auto max-w-6xl">
                <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-primary">Doctors</h1>
                        <p className="mt-2 text-sm text-slate-600">View doctor profiles and availability.</p>
                    </div>
                    <Link to="/admin/editDoctors" className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-secondary">
                        <span aria-hidden="true" className="text-xl leading-none">+</span> Add doctor
                    </Link>
                </header>

                {loading && <LoadingAnimation label="Loading doctors..." />}
                {deleting && <LoadingAnimation label="Deleting doctor..." />}
                {error && <p role="alert" className="text-sm text-rose-800">{error}</p>}
                {!loading && !error && doctors.length === 0 && (
                    <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">No doctors have been added yet.</p>
                )}

                <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-3">
                    {doctors.map(doctor => (
                        <article key={doctor._id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                            <div className="flex flex-wrap items-center gap-4">
                                {doctor.doctorImage && <img src={doctorPhotoUrl(doctor.doctorImage)} loading="lazy" decoding="async" alt="" className="h-16 w-16 rounded-lg bg-slate-100 object-cover" />}
                                <div>
                                    <h2 className="text-lg font-semibold text-primary">{doctor.name}</h2>
                                    <p className="text-sm text-slate-600">{doctor.specialization}</p>
                                </div>
                            </div>
                            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t border-slate-200 pt-4 text-sm">
                                <dt className="text-slate-500">Status</dt>
                                <dd className={doctor.availability ? "font-medium text-emerald-800" : "font-medium text-slate-600"}>
                                    {doctor.availability ? "Available" : "Unavailable"}
                                </dd>
                                <dt className="text-slate-500">Days</dt>
                                <dd>{doctor.AvailableDays?.join(", ") || "—"}</dd>
                                <dt className="text-slate-500">Date</dt>
                                <dd>{doctor.AvailableDate?.slice(0, 10) || "—"}</dd>
                                <dt className="text-slate-500">Time</dt>
                                <dd>{doctor.availabilityTime || "—"}</dd>
                            </dl>
                            <div className="mt-4 flex gap-2 border-t border-slate-200 pt-4">
                                <Link to={`/admin/editDoctors?id=${doctor._id}`} state={{ doctor }} className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-primary hover:bg-slate-50">
                                    Edit
                                </Link>
                                <button type="button" disabled={deleting} onClick={() => removeDoctor(doctor)} className="rounded-md border border-rose-200 px-3 py-1.5 text-sm font-medium text-rose-800 hover:bg-rose-50 disabled:opacity-50">
                                    Delete
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
