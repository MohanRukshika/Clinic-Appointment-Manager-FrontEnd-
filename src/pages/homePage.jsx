import Navbar from "../components/navbar";
import heroImg from "../assets/heroImage.png";

export default function HomePage() {
    return (
        <div>
            <Navbar />
            <img src={heroImg} alt="Hero" className="w-full h-full object-cover" />
        </div>
    );
}
