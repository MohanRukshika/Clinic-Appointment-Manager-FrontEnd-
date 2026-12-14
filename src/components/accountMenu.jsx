import { useNavigate } from "react-router-dom";

function accountEmail(token) {
    try {
        const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
        const bytes = Uint8Array.from(atob(payload), character => character.charCodeAt(0));
        const { email } = JSON.parse(new TextDecoder().decode(bytes));
        return typeof email === "string" ? email.trim() : "";
    } catch {
        return "";
    }
}

export default function AccountMenu({ token }) {
    const navigate = useNavigate();
    const email = accountEmail(token);
    const initial = Array.from(email)[0]?.toUpperCase() ?? "?";

    function logOut() {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/login", { replace: true });
    }

    return (
        <details name="header-menus"
            className="relative"
            onKeyDown={event => {
                if (event.key === "Escape" && event.currentTarget.open) {
                    event.currentTarget.open = false;
                    event.currentTarget.querySelector("summary").focus();
                }
            }}
        >
            <summary aria-label="Account options" className="grid size-11 cursor-pointer list-none place-items-center rounded-full bg-secondary font-semibold text-white hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true">{initial}</span>
            </summary>
            <div className="absolute right-0 z-30 mt-2 w-60 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                {email && <p className="break-all px-3 pb-2 pt-1 text-sm text-slate-600">{email}</p>}
                <button type="button" onClick={logOut} className="w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm font-semibold text-primary hover:bg-slate-100">
                    Log out
                </button>
            </div>
        </details>
    );
}
