import heroImg from "../assets/heroImage.png";

export default function HomePage() {
    return (
        <img src={heroImg} alt="Hero" className="w-full h-full object-cover" />
    );
}
