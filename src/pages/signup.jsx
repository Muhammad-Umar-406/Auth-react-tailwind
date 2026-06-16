import { Link } from "react-router-dom";

export default function Signup() {
  return (

<div className="min-h-screen bg-slate-950 flex justify-center items-center">

<div className="bg-slate-900 p-8 rounded-3xl w-[430px]">

<h1 className="text-4xl text-white font-bold mb-8">
Create Account
</h1>

<form className="space-y-4">

<input
placeholder="Full Name"
className="w-full p-4 rounded-xl bg-slate-800 text-white"
/>

<input
placeholder="Email"
className="w-full p-4 rounded-xl bg-slate-800 text-white"
/>

<input
type="password"
placeholder="Password"
className="w-full p-4 rounded-xl bg-slate-800 text-white"
/>

<button
className="w-full bg-blue-600 p-4 rounded-xl text-white"
>
Signup
</button>

</form>

<p className="text-center mt-6 text-gray-400">

Already have account?

<Link
to="/"
className="text-blue-400 ml-2"
>
Login
</Link>

</p>

</div>

</div>

  );
}