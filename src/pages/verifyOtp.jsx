export default function VerifyOtp() {

return (

<div className="min-h-screen bg-slate-950 flex justify-center items-center">

<div className="bg-slate-900 p-8 rounded-3xl w-[420px]">

<h1 className="text-white text-3xl font-bold mb-2">

Verify OTP

</h1>

<p className="text-gray-400 mb-8">

Enter 6 digit code

</p>

<div className="flex justify-between mb-6">

{
[1,2,3,4,5,6].map((i)=>(

<input
key={i}
maxLength="1"
className="w-12 h-12 bg-slate-800 rounded-xl text-center text-white"
/>

))
}

</div>

<button
className="w-full bg-green-600 p-4 rounded-xl text-white"
>

Verify

</button>

</div>

</div>

);

}