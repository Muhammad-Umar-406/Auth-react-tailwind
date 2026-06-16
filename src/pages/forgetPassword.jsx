import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {

const navigate = useNavigate();

return (

<div className="min-h-screen bg-slate-950 flex justify-center items-center">

<div className="bg-slate-900 p-8 rounded-3xl w-[420px]">

<h1 className="text-white text-3xl font-bold mb-4">

Forgot Password

</h1>

<p className="text-gray-400 mb-6">

Enter email to receive OTP

</p>

<input
placeholder="Email"
className="w-full p-4 rounded-xl bg-slate-800 text-white mb-5"
/>

<button
onClick={()=>navigate("/verify-otp")}
className="w-full bg-blue-600 p-4 rounded-xl text-white"
>

Send OTP

</button>

</div>

</div>

);
}