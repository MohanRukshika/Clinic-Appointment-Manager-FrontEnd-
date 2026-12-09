import {Link , useNavigate} from "react-router-dom";
import Navbar from "../components/navbar";
import { useState } from "react";
import api from "../utils/api";
import toast from "react-hot-toast";

export default function register(){
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [confirmPassword,setconfirmPassword] = useState("");

    const navigate = useNavigate();

    async function handleRegister(event) {
        event.preventDefault();

        if(password!==confirmPassword){
            toast.error("Password do not match")
            return
        }

        try{
            const data = await api.post("/users/createUser",{name,email,password});
            const role = data.user;

            toast.success("Registered successfully")
            navigate("/login")

        }catch(error){
            toast.error("Failed to register, Please try again");
            console.log(error);
        }
    }
    
   return (

       <>
         <Navbar />
         <div className="relative w-full min-h-[calc(100vh-4rem)] bg-[url('/loginImg.png')] bg-cover bg-center flex items-center justify-center lg:justify-start px-4 sm:px-8 lg:px-16 py-10">
           {/* Subtle overlay so the background image stays legible without fighting the card */}
           <div className="absolute inset-0  pointer-events-none" />
   
           <div className="relative z-10 w-full max-w-md bg-primary/95 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6 sm:p-10 flex flex-col">
             <div className="text-center mb-7 sm:mb-8">
               <h1 className="text-2xl sm:text-3xl text-white font-bold tracking-tight">
                 Welcome Back
               </h1>
               <p className="text-white/70 text-xs sm:text-sm mt-1.5">
                 Please enter your details to Register
               </p>
             </div>
   
             <form onSubmit={handleRegister} className="flex flex-col space-y-5">

                <div className="flex flex-col space-y-1.5">
                 <label
                   htmlFor="name"
                   className="text-white/90 text-sm font-medium"
                 >
                   Name
                 </label>
                 <input

                    onChange={(e)=>{
                        setName(e.target.value)
                    }}
   
                   id="name"
                   type="name"
                   className="w-full h-11 sm:h-12 rounded-xl px-4 bg-background text-gray-900 placeholder:text-gray-400 border border-transparent focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/40 transition-all"
                   placeholder="yourname"
                 />
               </div>

               <div className="flex flex-col space-y-1.5">
                 <label
                   htmlFor="email"
                   className="text-white/90 text-sm font-medium"
                 >
                   Email
                 </label>
                 <input
   
                    onChange={(e)=>{
                        setEmail(e.target.value)
                    }}
                    
                   id="email"
                   type="email"
                   className="w-full h-11 sm:h-12 rounded-xl px-4 bg-background text-gray-900 placeholder:text-gray-400 border border-transparent focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/40 transition-all"
                   placeholder="youremail@gmail.com"
                 />
               </div>
   
               <div className="flex flex-col space-y-1.5">
                 <div className="flex items-center justify-between gap-2">
                   <label
                     htmlFor="password"
                     className="text-white/90 text-sm font-medium"
                   >
                     Password
                   </label>
                
                 </div>
                 <input

                    onChange={(e)=>{
                        setPassword(e.target.value)
                    }}                    

                   id="password"
                   type="password"
                   className="w-full h-11 sm:h-12 rounded-xl px-4 bg-background text-gray-900 placeholder:text-gray-400 border border-transparent focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/40 transition-all"
                   placeholder="••••••••"
                 />
               </div>

               <div className="flex flex-col space-y-1.5">
                 <div className="flex items-center justify-between gap-2">
                   <label
                     htmlFor="confirmpassword"
                     className="text-white/90 text-sm font-medium"
                   >
                     Confirm Password
                   </label>
                
                 </div>
                 <input

                    onChange={(e)=>{
                        setconfirmPassword(e.target.value)
                    }}

                   id="confirmpassword"
                   type="password"
                   className="w-full h-11 sm:h-12 rounded-xl px-4 bg-background text-gray-900 placeholder:text-gray-400 border border-transparent focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/40 transition-all"
                   placeholder="••••••••"
                 />
               </div>
   
               <button
                 type="submit"
                 className="w-full h-11 sm:h-12 rounded-xl bg-secondary hover:bg-secondary/90 active:scale-[0.99] text-white font-semibold shadow-md transition-all cursor-pointer mt-2"
               >
                 Register
               </button>
             </form>
   
             <p className="text-white/80 text-xs sm:text-sm text-center mt-7 sm:mt-8">
               Already have an account?{" "}
               <Link
                 to="/login"
                 className="text-[#7CD5C7] font-semibold hover:underline transition-all"
               >
                 Login
               </Link>
             </p>
           </div>
         </div>
       </>
     );
}