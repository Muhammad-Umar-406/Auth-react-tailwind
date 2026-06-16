import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">

      <div className="bg-slate-900 w-[400px] p-8 rounded-3xl border border-slate-700">

        <h1 className="text-white text-4xl font-bold mb-2">
          Welcome Back to our web
        </h1>

        <p className="text-gray-400 mb-8">
          Login to continue
        </p>

        <form className="space-y-5">

          <input
            type="email"
            placeholder="Email"
            className="w-full bg-slate-800 p-4 rounded-xl text-white outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-slate-800 p-4 rounded-xl text-white outline-none"
          />

          <Link
            to="/forgot-password"
            className="text-blue-400 block text-right"
          >
            Forgot Password?
          </Link>

          <button
            className="w-full bg-blue-600 hover:bg-blue-700 p-4 rounded-xl text-white"
          >
            Login
          </button>

        </form>

        <p className="text-center text-gray-400 mt-6">

          Don't have account?

          <Link
            to="/signup"
            className="text-blue-400 ml-2"
          >
            Signup
          </Link>

        </p>

      </div>

    </div>
  );
}