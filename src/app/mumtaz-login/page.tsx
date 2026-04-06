"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { loginSchema } from "@/schema/authSchema";
import { useRouter } from "next/navigation";
import axios from "axios";
import { zodResolver } from "@hookform/resolvers/zod";

type LoginFormValues = z.infer<typeof loginSchema>;

export default function AdminLogin() {
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    setErrorMsg("");

    try {
      const response = await axios.post("/api/login", data);
      router.push("/admin");
    } catch (error: any) {
      if (error.response?.data?.message) {
        setErrorMsg(error.response.data.message);
      } else {
        setErrorMsg("Failed to login. Please check your credentials.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 to-zinc-800 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="container max-w-md">
        <div className="bg-zinc-800/60 backdrop-blur-md rounded-2xl border border-zinc-400 p-8 shadow-xl">
          <h2 className="text-3xl font-semibold text-center mb-8">Login</h2>

          {errorMsg && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-500 text-sm text-center">
              {errorMsg}
            </div>
          )}

          {/* Form Login */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                {...register("email")}
                className={`w-full px-4 py-3 bg-zinc-700/60 border ${
                  errors.email ? "border-red-500" : "border-zinc-400"
                } rounded-xl focus:outline-none focus:border-sky-500 transition-colors text-white placeholder-zinc-400`}
                placeholder="john@example.com"
              />
              {errors.email && (
                <p className="mt-2 text-sm text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium mb-2"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                {...register("password")}
                className={`w-full px-4 py-3 bg-zinc-700/60 border ${
                  errors.password ? "border-red-500" : "border-zinc-400"
                } rounded-xl focus:outline-none focus:border-sky-500 transition-colors text-white placeholder-zinc-400`}
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="mt-2 text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Tombol Login dengan desain seperti di homepage */}
            <button
              type="submit"
              disabled={isLoading}
              className={`relative w-full bg-primary text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform ${
                isLoading
                  ? "opacity-70 cursor-not-allowed"
                  : "hover:scale-[1.02] active:scale-[0.98]"
              } overflow-hidden group`}
            >
              <span className="relative z-10">
                {isLoading ? "Logging in..." : "Login"}
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
