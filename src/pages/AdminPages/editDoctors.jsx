import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import api from "../../utils/api";
import LoadingAnimation from "../../components/loadingAnimation";

const fields = [
    { name: "name", label: "Doctor name", type: "text" },
    { name: "specialization", label: "Specialization", type: "text" },
    { name: "AvailableDays", label: "Available days (comma-separated)", type: "text", placeholder: "Monday, Wednesday" },
    { name: "AvailableDate", label: "Available date", type: "date" },
    { name: "availabilityTime", label: "Available time", type: "text", placeholder: "9:00 AM – 12:00 PM" },
];

function readPhoto(photo) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("Could not read the profile photo."));
        reader.readAsDataURL(photo);
    });
}

export default function EditDoctors() {
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const id = params.get("id");
    const { state } = useLocation();
    const listedDoctor = state?.doctor?._id === id ? state.doctor : null;

    const [loadedDoctor, setLoadedDoctor] = useState(null);
    const [loadError, setLoadError] = useState(null);
    const [saveError, setError] = useState("");
    const [saving, setSaving] = useState(false);

    const existingDoctor = listedDoctor ?? (loadedDoctor?._id === id ? loadedDoctor : null);
    const error = saveError || (loadError?.id === id ? loadError.message : "");

    useEffect(() => {
        if (!id || listedDoctor) return;
        const controller = new AbortController();

        async function loadDoctor() {
            try {
                const { data } = await api.get(`/doctors/${encodeURIComponent(id)}`, {
                    signal: controller.signal,
                    timeout: 12000,
                });
                if (!controller.signal.aborted) {
                    setLoadedDoctor(data);
                    setLoadError(null);
                }
            } catch (requestError) {
                if (!controller.signal.aborted) {
                    setLoadError({ id, message: requestError.response?.data?.message ?? "Could not load the doctor. Refresh to try again." });
                }
            }
        }

        loadDoctor();
        return () => controller.abort();
    }, [id, listedDoctor]);

    async function saveDoctor(event) {
        event.preventDefault();

        const token = localStorage.getItem("token");

        if (!token) {
            setError("Sign in as an admin to save a doctor.");
            return;
        }

        const form = new FormData(event.currentTarget);
        const photo = form.get("doctorImage");

        if (photo.size && !["image/jpeg", "image/png", "image/webp"].includes(photo.type)) {
            setError("Choose a JPG, PNG, or WebP photo.");
            return;
        }

        if (photo.size > 2 * 1024 * 1024) {
            setError("Choose a photo that is 2 MB or smaller.");
            return;
        }

        fields.forEach(({ name }) => {
            form.set(name, form.get(name).trim());
        });

        const days = form.get("AvailableDays")
            .split(",")
            .map(day => day.trim())
            .filter(Boolean);

        if (days.length === 0) {
            setError("Enter at least one available day.");
            return;
        }

        setError("");
        setSaving(true);

        try {
            form.delete("doctorImage");
            const doctor = Object.fromEntries(form);
            doctor.AvailableDays = days;
            if (photo.size) doctor.doctorImage = await readPhoto(photo);

            const options = {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            };

            if (id) {
                await api.put(`/admin/doctors/${id}`, doctor, options);
            } else {
                await api.post("/admin/createDoctor", doctor, options);
            }

            navigate("/admin/doctors");

        } catch (requestError) {
            setError(
                requestError.response?.data?.message ??
                requestError.message ??
                "Could not save the doctor."
            );
        } finally {
            setSaving(false);
        }
    }

    const currentSpecialization = id ? existingDoctor?.specialization ?? "" : "";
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

    return (
        <section className="h-full overflow-y-auto bg-slate-50 px-4 py-6 sm:px-8 sm:py-9">
            <div className="mx-auto max-w-6xl">
                <Link
                    to="/admin/doctors"
                    className="text-sm font-semibold text-accent underline"
                >
                    Back to doctors
                </Link>

                <h1 className="mb-6 mt-3 text-3xl font-bold tracking-tight text-primary">
                    {id ? "Edit doctor" : "Add doctor"}
                </h1>

                {error && (
                    <p role="alert" className="mb-4 text-sm text-rose-800">
                        {error}
                    </p>
                )}

                {id && existingDoctor?._id !== id && !error && (
                    <LoadingAnimation label="Loading doctor..." />
                )}

                {(!id || existingDoctor?._id === id) && (
                    <form
                        key={id || "new"}
                        onSubmit={saveDoctor}
                        className="max-w-2xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                    >
                        <fieldset
                            disabled={saving}
                            className="grid gap-4 sm:grid-cols-2"
                        >
                            {fields.map(({ name, label, type, placeholder }) => (
                                <label
                                    key={name}
                                    className="block text-sm font-medium text-primary"
                                >
                                    {label}

                                    {name === "specialization" ? (
                                        <select
                                            name={name}
                                            defaultValue={currentSpecialization}
                                            required
                                            className="mt-1.5 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-normal"
                                        >
                                            <option value="" disabled>Choose a specialization</option>
                                            {currentSpecialization && !specializations.includes(currentSpecialization) && (
                                                <option value={currentSpecialization}>{currentSpecialization}</option>
                                            )}
                                            {specializations.map(specialization => (
                                                <option key={specialization} value={specialization}>{specialization}</option>
                                            ))}
                                        </select>
                                    ) : (
                                        <input
                                            name={name}
                                            type={type}
                                            placeholder={placeholder}
                                            defaultValue={name === "AvailableDate" ? existingDoctor?.AvailableDate?.slice(0, 10)
                                                : name === "AvailableDays" ? existingDoctor?.AvailableDays?.join(", ")
                                                : existingDoctor?.[name]}
                                            required
                                            className="mt-1.5 block w-full rounded-md border border-slate-300 px-3 py-2 font-normal"
                                        />
                                    )}
                                </label>
                            ))}

                            <label className="block text-sm font-medium text-primary">
                                Profile photo

                                <input
                                    name="doctorImage"
                                    type="file"
                                    accept="image/*"
                                    required={!id}
                                    className="mt-1.5 block w-full rounded-md border border-slate-300 px-3 py-2 font-normal"
                                />

                                <span className="mt-1 block text-xs text-slate-600">
                                    JPG, PNG, or WebP up to 2 MB.
                                    {id && " Leave empty to keep the current photo."}
                                </span>
                            </label>

                            <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
                                <button
                                    type="submit"
                                    className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-secondary disabled:opacity-50"
                                >
                                    {id ? "Save changes" : "Add doctor"}
                                </button>
                                {saving && <LoadingAnimation label="Saving doctor..." />}
                            </div>
                        </fieldset>
                    </form>
                )}
            </div>
        </section>
    );
}
