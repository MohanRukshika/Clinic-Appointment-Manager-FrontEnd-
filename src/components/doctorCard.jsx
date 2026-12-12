import {Link} from 'react-router-dom';
import { doctorPhotoUrl } from '../utils/api';

export default function DoctorCard(props) {

    return (
        <div className="flex flex-col bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition duration-300">

            {/* Doctor Image */}
            <div className="relative aspect-[4/3] bg-gray-100">
                <img
                    src={doctorPhotoUrl(props.doctorImage)}
                    loading="lazy"
                    decoding="async"
                    alt={props.name + "'s image"}
                    className="w-full h-full object-contain"
                />

                {/* Availability Status */}
                <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium ${
                    props.availability
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}>
                    {props.availability ? "Available" : "Unavailable"}
                </span>
            </div>

            {/* Doctor Information */}
            <div className="flex flex-1 flex-col p-4">

                <h2 className="text-lg font-semibold text-[#0C2A4E]">
                   {props.name}
                </h2>

                <p className="text-sm text-[#1C546C] mt-1">
                    {props.specialization}
                </p>

                <div className="border-t border-gray-100 my-3"></div>

                <div className="mb-4 space-y-2 text-sm text-gray-600">

                    <p>
                        <span className="font-medium text-gray-800">
                            Available Days:
                        </span>
                        {" "}{props.availableDays.join(", ")}
                    </p>

                    <p>
                        <span className="font-medium text-gray-800">
                            Available Time:
                        </span>
                        {" "}{props.availabilityTime}
                    </p>

                </div>

                {/* Appointment Button */}
                {props.availability ? (
                    <Link
                        to="/makeAppointment"
                        state={{
                            doctorId: props.doctorId,
                            doctorName: props.name,
                            specialization: props.specialization,
                            appointmentDate: props.appointmentDate,
                            appointmentTime: props.availabilityTime,
                        }}
                        className="mt-auto rounded-lg bg-[#0C2A4E] py-2 text-center text-sm font-medium text-white transition hover:bg-[#1A3D63]"
                    >
                        Make Appointment
                    </Link>
                ) : (
                    <button type="button" disabled className="mt-auto cursor-not-allowed rounded-lg bg-gray-300 py-2 text-sm font-medium text-white">
                        Make Appointment
                    </button>
                )}
            </div>
        </div>
    );
}


