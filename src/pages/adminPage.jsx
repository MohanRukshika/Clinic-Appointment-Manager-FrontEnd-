import { Link, Navigate, Route, Routes } from "react-router-dom";
import EditAppointmentPage from "./AdminPages/editAppointments";
import EditDoctors from "./AdminPages/editDoctors";
import ViewAllAppointment from "./AdminPages/viewAllAppointments";
import DoctorsPage from "./AdminPages/doctors";
import logo from "../assets/logo.webp";
import AccountMenu from "../components/accountMenu";

export default function AdminPage() {
    const token = localStorage.getItem("token");
    if (!token || localStorage.getItem("role") !== "admin") return <Navigate to="/login" replace />;

    return (
        <div className="w-full h-screen flex border-[10px] border-primary overflow-hidden">

            {/* SIDEBAR */}
            <div className="w-[300px] h-full bg-primary text-primary flex-shrink-0 overflow-y-auto">

                <img
                    src={logo}
                    className="w-[200px] object-cover mx-auto my-5"
                    alt="logo"
                />

                <div className="flex justify-end px-6 pb-4">
                    <AccountMenu token={token} />
                </div>

                <Link
                    to="/admin"
                    className="block py-3 px-6 hover:bg-accent font-medium text-white"
                >
                    Appointments
                </Link>

                <Link
                    to="/admin/doctors"
                    className="block py-3 px-6 hover:bg-accent font-medium text-white"
                >
                    Doctors
                </Link>

            </div>


            {/* MAIN CONTENT */}
            <div className="flex-1 h-full min-w-0 min-h-0 bg-background overflow-hidden">

                <Routes>

                    <Route
                        path="/"
                        element={<ViewAllAppointment />}
                    />

                    <Route
                        path="/editDoctors"
                        element={<EditDoctors />}
                    />

                    <Route
                        path="/doctors"
                        element={<DoctorsPage />}
                    />

                    <Route
                        path="/editAppointments"
                        element={<EditAppointmentPage/>}
                    />

                </Routes>

            </div>

        </div>
    );
}
