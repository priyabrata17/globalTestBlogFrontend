import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { apiFunctions } from "../api/apiFunctions";
import type { IBlog, ICategory } from "../types/type";
import { yupResolver } from "@hookform/resolvers/yup";
import { blogSchema } from "../schemas/schemas";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import LoaderButton from "./Loaders/LoaderButton";

export default function EditBlog() {
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [loading, setLoading] = useState(false);

  const { blogId } = useParams();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<IBlog>({
    resolver: yupResolver(blogSchema),
  });

  useEffect(() => {
    fetchCategories();
    fetchBlog();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await apiFunctions.viewCategory();
      setCategories(res || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchBlog = async () => {
    try {
      if (!blogId) return;

      const blog = await apiFunctions.viewSingleBlog(blogId);

      reset({
        title: blog.title,
        description: blog.description,
        content: blog.content,
        categoryId: blog.categoryId,
      });
    } catch (error) {
      toast.error("Failed to fetch blog");
    }
  };

  const onFormSubmit = async (data: IBlog) => {
    if (!blogId) return;

    setLoading(true);

    try {
      const res = await apiFunctions.updateBlog(blogId, data);

      toast.success(res?.message || "Blog updated successfully");

      navigate("/");
    } catch (error: any) {
      toast.error(error?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-black px-4 my-8">
      <div className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
        <h2 className="text-3xl text-white font-bold text-center mb-8">
          Edit Blog
        </h2>

        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-5">
          {/* TITLE */}
          <div>
            <label className="block text-sm text-zinc-300 mb-2">
              Title
            </label>

            <input
              {...register("title")}
              className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-4 py-3"
            />

            {errors.title && (
              <p className="text-red-500 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="block text-sm text-zinc-300 mb-2">
              Description
            </label>

            <textarea
              rows={2}
              {...register("description")}
              className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-4 py-3"
            />

            {errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* CONTENT */}
          <div>
            <label className="block text-sm text-zinc-300 mb-2">
              Content
            </label>

            <textarea
              rows={5}
              {...register("content")}
              className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-4 py-3"
            />

            {errors.content && (
              <p className="text-red-500 text-sm mt-1">
                {errors.content.message}
              </p>
            )}
          </div>

          {/* CATEGORY */}
          <div>
            <label className="block text-sm text-zinc-300 mb-2">
              Category
            </label>

            <select
              {...register("categoryId")}
              className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-4 py-3"
            >
              <option value="">Select Category</option>

              {categories.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.title}
                </option>
              ))}
            </select>

            {errors.categoryId && (
              <p className="text-red-500 text-sm mt-1">
                {errors.categoryId.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-600 hover:bg-cyan-700 disabled:opacity-60 disabled:cursor-not-allowed text-white py-3 rounded-xl mt-6"
          >
            {loading ? <LoaderButton /> : "Update Blog"}
          </button>
        </form>
      </div>
    </div>
  );
}