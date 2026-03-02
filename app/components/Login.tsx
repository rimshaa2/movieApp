"use client";
import { useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../lib/firebase/config";
import toast from "react-hot-toast";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      toast.error("Invalid credentials", err);
    }
  };

  const handdleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      toast.success("Account created successfully");
    } catch (err: any) {
      toast.error("Signup error:", err);
    }
  };
  return (
    <div className="flex items-center justify-center min-h-18.5 p-4">
      <div className="w-full max-w-sm bg-gray-500 rounded-[2.5rem] p-10 shadow-2xl flex flex-col items-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2"> Welcome Back</h2>
        <p className="text-sm mb-10 text-gray-600">
          Please enter your credentials to log in
        </p>
        <form
          onSubmit={isLogin ? handleLogin : handdleSignUp}
          className="w-full space-y-6"
        >
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-900 ml-1">
              Email address
            </label>
            <input
              type="email"
              placeholder="Enter your email..."
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-900 ml-1">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                placeholder="Enter your password..."
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white font-bold py-4 rounded-2xl mt-4 hover:bg-gray-800 transition-all active:scale-95"
          >
            {isLogin ? "Login" : "Create Account"}
          </button>
        </form>
        <p className="mt-8 text-sm text-gray-400">
          Don't have an account?{" "}
          <span
            className="text-gray-900 font-bold cursor-pointer hover:underline"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Create now" : "Login here"}
          </span>
        </p>
      </div>
    </div>
  );
}
