import {Link} from 'react-router-dom';

export default function DoctorCard(props) {

    return (
        <div className="flex flex-col bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition duration-300">

            {/* Doctor Image */}
            <div className="relative h-32 bg-gray-100">
                <img
                    src={props.doctorImage}
                    alt={props.name + "'s image"}
                    className="w-full h-full object-cover object-top"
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
                <Link to="/makeAppointment">
                <button
                    disabled={!props.availability}
                    className="w-full mt-auto py-2 rounded-lg bg-[#0C2A4E] text-sm text-white font-medium hover:bg-[#1A3D63] transition disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                    Make Appointment
                </button>
                </Link>
            </div>
        </div>
    );
}


