import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "../schemas/schemas";
import type { ILogin } from "../types/type";
import { toast } from "sonner";
import { useState } from "react";
import { apiFunctions } from "../api/apiFunctions";
import LoaderButton from "./Loaders/LoaderButton";
import { useNavigate } from "react-router-dom";
import { FiLogIn } from "react-icons/fi";

export default function Login() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ILogin>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      rememberMe: false,
    },
  });

  const onFormSubmit = async (data: ILogin) => {
    setIsLoading(true);
    try {
      const formData = {
        email: data.email,
        password: data?.password,
        rememberMe: data?.rememberMe,
      };

      const res = await apiFunctions.login(formData);
      toast.success(res?.message || "Login successfully");
      localStorage.setItem("token", res?.token);
      localStorage.setItem("userId", res?.data?._id);
      navigate("/");
    } catch (error: any) {
      toast.error(error?.message || "Something went wrong !!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex justify-center items-center 
      bg-black px-4"
    >
      <div
        className="w-full max-w-md bg-zinc-900 border border-zinc-800
        rounded-2xl shadow-2xl p-8"
      >
        <h2 className="text-3xl font-bold text-center mb-8 text-white flex items-center justify-center gap-3">
          <span className="text-cyan-400 text-4xl">
            <FiLogIn />
          </span>

          <span>Login</span>
        </h2>

        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-5">
          {/* EMAIL */}
          <div>
            <label className="block text-sm text-zinc-300 mb-2">Email</label>

            <input
              type="email"
              placeholder="Enter your email"
              {...register("email")}
              className="w-full bg-zinc-950 border border-zinc-700 
              text-white rounded-xl px-4 py-3 outline-none
              focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20
              transition"
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-sm text-zinc-300 mb-2">Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              {...register("password")}
              className="w-full bg-zinc-950 border border-zinc-700 
              text-white rounded-xl px-4 py-3 outline-none
              focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20
              transition"
            />

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* rememberMe */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-3 text-sm text-zinc-300 cursor-pointer">
              <input
                type="checkbox"
                {...register("rememberMe")}
                className="w-4 h-4 accent-cyan-500 cursor-pointer"
              />

              <span>Remember me</span>
            </label>

            <button
              type="button"
              className="text-sm text-cyan-400 hover:text-cyan-300 transition cursor-pointer"
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-cyan-600 hover:bg-cyan-700 
            text-white font-semibold py-3 rounded-xl
            transition-all duration-300
            hover:scale-[1.02] active:scale-95
            cursor-pointer"
          >
            {isLoading ? <LoaderButton /> : "Login"}
          </button>
          <div className="text-center mt-5">
            <p className="text-zinc-400 text-sm">
              Don't have an account?{" "}
              <span
                onClick={() => navigate("/register")}
                className="text-cyan-400 hover:text-cyan-300 cursor-pointer font-medium"
              >
                Sign Up
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
