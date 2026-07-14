import { useEffect, useState } from "react";
import {  FiTrash2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import type { ISingleBlog } from "../types/type";
import { useParams } from "react-router-dom";
import { apiFunctions } from "../api/apiFunctions";
import Loader from "./Loaders/Loader";
import Swal from "sweetalert2";
import "sweetalert2/src/sweetalert2.scss";
import { FiEdit } from "react-icons/fi";

export default function BlogDetails() {
  const navigate = useNavigate();
  const [blog, setBlog] = useState<ISingleBlog | null>(null);
  const [loading, setLoading] = useState(false);
  const { blogId } = useParams<{ blogId: string }>();
  if (!blogId) return;

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      try {
        let res = await apiFunctions.viewSingleBlog(blogId);
        setBlog(res);
      } catch (error: any) {
        toast.error(error?.message || "Failed to load blog !!");
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, [blogId]);

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it!",
    });
    if (result.isConfirmed) {
      try {
        const res = await apiFunctions.deleteBlog(blogId);
        Swal.fire({
          title: "Deleted!",
          text: "Blog deleted successfully",
          icon: "success",
        });
        toast.success(res?.message || "Blog deleted successfully");
        navigate("/");
      } catch (error: any) {
        Swal.fire({
          title: "Error",
          text: "Delete failed",
          icon: "error",
        });
        toast.error(error?.message || "Delete failed");
      }
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div
      className="min-h-screen bg-black
      flex justify-center px-4 py-10"
    >
      <div
        className="w-full max-w-4xl
        bg-zinc-900 border border-zinc-800
        rounded-2xl p-8 shadow-2xl"
      >
        {/* Category */}
        <span className="inline-block px-4 py-2 bg-cyan-500/10 text-cyan-400 rounded-full text-sm mb-5 capitalize">
          {blog?.categoryId.title}
        </span>

        {/* Title */}
        <h1 className="text-4xl font-bold text-white mb-4 capitalize">
          {blog?.title}
        </h1>

        {/* Author + Date */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-6 mb-8">
          <div className="flex items-center gap-4">
            <img
              src={blog?.author?.image.url}
              alt={blog?.author?.fullname}
              className="w-14 h-14 rounded-full object-cover border-2 border-cyan-500"
            />

            <div>
              <h3 className="text-white font-medium">
                {blog?.author?.fullname}
              </h3>

              <p className="text-zinc-500 text-sm">Author</p>
            </div>
          </div>

          <p className="text-zinc-500 text-sm">
            {new Date(blog?.createdAt || "").toLocaleDateString()}
          </p>
        </div>

        {/* Description */}
        <div
          className="text-blue-50 leading-7
          text-lg mb-10 font-semibold text-xl capitalize"
        >
          {blog?.description}
        </div>

        {/* Content */}
        <div
          className="text-zinc-300 leading-8
          text-lg mb-10"
        >
          {blog?.content}
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            onClick={() => navigate(`/edit-blog/${blog?._id}`)}
            className="flex items-center gap-2
            bg-cyan-600 hover:bg-cyan-700
            text-white px-5 py-3
            rounded-xl transition cursor-pointer"
          >
            <FiEdit />
            Edit
          </button>

          <button
            onClick={handleDelete}
            className="flex items-center gap-2
            bg-red-600 hover:bg-red-700
            text-white px-5 py-3
            rounded-xl transition cursor-pointer"
          >
            <FiTrash2 />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
