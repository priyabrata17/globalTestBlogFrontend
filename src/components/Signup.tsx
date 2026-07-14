import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { signupSchema } from "../schemas/schemas";
import type { ISignupForm } from "../types/type";
import { toast } from "sonner";
import { useState } from "react";
import { apiFunctions } from "../api/apiFunctions";
import LoaderButton from "./Loaders/LoaderButton";
import { useNavigate } from "react-router-dom";
import { FiUserPlus } from "react-icons/fi";

export default function Signup() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ISignupForm>({
    resolver: yupResolver(signupSchema),
  });

  const onFormSubmit = async (data: ISignupForm) => {
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("fullname", data.fullname);
      formData.append("email", data.email);
      formData.append("password", data.password);
      formData.append("image", data.image);
      formData.append("role", data.role);

      const res = await apiFunctions.signup(formData);
      toast.success(
        res?.message || "Signup successfully. Please login to continue",
      );
      navigate("/login");
      console.log(data);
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
            <FiUserPlus />
          </span>

          <span>Create Account</span>
        </h2>

        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-5">
          {/* FULLNAME */}
          <div>
            <label className="block text-sm text-zinc-300 mb-2">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your fullname"
              {...register("fullname")}
              className="w-full bg-zinc-950 border border-zinc-700 
              text-white rounded-xl px-4 py-3 outline-none
              focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20
              transition"
            />

            {errors.fullname && (
              <p className="text-red-500 text-sm mt-1">
                {errors.fullname.message}
              </p>
            )}
          </div>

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

          {/* ROLE */}
          <div>
            <label className="block text-sm text-zinc-300 mb-2">Role</label>

            <select
              {...register("role")}
              className="w-full bg-zinc-950 border border-zinc-700
    text-white rounded-xl px-4 py-3 outline-none
    focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20
    transition"
            >
              <option value="USER">User</option>
              <option value="WRITTER">Writer</option>
              <option value="ADMIN">Admin</option>
            </select>

            {errors.role && (
              <p className="text-red-500 text-sm mt-1">{errors.role.message}</p>
            )}
          </div>

          {/* IMAGE */}
          <div>
            <label className="block text-sm text-zinc-300 mb-2">
              Profile Image
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];

                if (file) {
                  setValue("image", file);
                }
              }}
              className="w-full bg-zinc-950 border border-zinc-700 
              text-zinc-300 rounded-xl px-4 py-3
              file:bg-cyan-600 file:border-0 file:text-white
              file:px-4 file:py-2 file:rounded-lg
              file:mr-4 hover:file:bg-cyan-700 transition"
            />

            {errors.image && (
              <p className="text-red-500 text-sm mt-1">
                {errors?.image?.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-cyan-600 hover:bg-cyan-700 
            text-white font-semibold py-3 rounded-xl
            transition-all duration-300
            hover:scale-[1.02] active:scale-95
            cursor-pointer"
          >
            {isLoading ? <LoaderButton /> : "Create Account"}
          </button>
          <div className="text-center mt-5">
            <p className="text-zinc-400 text-sm">
              Already have an account?{" "}
              <span
                onClick={() => navigate("/login")}
                className="text-cyan-400 hover:text-cyan-300 
      cursor-pointer font-medium"
              >
                Sign In
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
