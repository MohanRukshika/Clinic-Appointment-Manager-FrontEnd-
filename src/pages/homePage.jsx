import heroImg from "../assets/heroImage.png";
import { Link } from "react-router-dom";

export default function HomePage() {
    return (
        <main className="relative isolate flex flex-1 items-center bg-primary">
            <img src={heroImg} alt="" width={1774} height={887} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-right" />
            <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary/90 via-primary/70 to-primary/20 sm:to-transparent" />
            <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-10 lg:px-16">
                <h1 className="max-w-lg text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                    Your care, on your schedule.
                </h1>
                <Link to="/search-appointments" className="group mt-7 inline-flex min-h-12 items-center gap-3 rounded-xl bg-teal-200 px-6 py-3.5 text-base font-bold text-primary shadow-lg transition-colors hover:bg-teal-100 active:bg-teal-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                    Book an appointment
                    <span aria-hidden="true" className="text-xl leading-none motion-safe:transition-transform motion-safe:group-hover:translate-x-1">&rarr;</span>
                </Link>
            </div>
        </main>
    );
}
