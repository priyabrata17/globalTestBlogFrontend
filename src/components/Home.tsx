import { useMemo, useEffect, useState } from "react";
import type { IAllBlogs, ICategory } from "../types/type";
import { apiFunctions } from "../api/apiFunctions";
import { toast } from "sonner";
import Loader from "./Loaders/Loader";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

function Home() {
  const [loading, setLoading] = useState(false);
  const [blogs, setBlogs] = useState<IAllBlogs[]>([]);
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [category, setCategory] = useState("");
  const [visibleBlogs, setVisibleBlogs] = useState(6);
  const [query, setQuery] = useState("");
  const location = useLocation();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const data = await apiFunctions.viewBlog();
        const categoryData = await apiFunctions.viewCategory();

        setBlogs(data);
        setCategories(categoryData);
      } catch (error: any) {
        toast.error(error?.message || "Something went wrong !!");
        console.error(error?.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [location.pathname]);

  console.log("blogs:", blogs);
  console.log("Is array?", Array.isArray(blogs));

  const filteredBlogs = useMemo(
    () =>
      blogs.filter((blog) => {
        let categoryMatch =
          category === "" || blog?.category?.title === category;
        let queryMatch =
          query.trim() === "" ||
          blog?.title?.toLowerCase().includes(query.toLowerCase());

        return categoryMatch && queryMatch;
      }),
    [blogs, category, query],
  );

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-black">
        <Loader />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-10 px-4">
      <div
        className="mb-10 max-w-7xl w-full h-full mx-auto bg-gray-900 border border-zinc-800 rounded-3xl 
        overflow-hidden shadow-md shadow-gray-900 hover:bg-zinc-800"
      >
        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          className="pb-0"
        >
          {blogs.slice(0, 4).map((blog) => (
            <SwiperSlide key={blog._id} className="bg-transparent">
              <Link
                to={`/details/${blog?._id}`}
                className="block w-full transition-all duration-300 p-10"
              >
                {/* Title */}
                <h2 className="text-4xl font-bold text-white mb-5 capitalize leading-tight">
                  {blog.title}
                </h2>

                {/* Description */}
                <p className="text-zinc-400 text-lg leading-8 mb-8 line-clamp-3">
                  {blog.description}
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <img
                    src={blog?.author?.image?.url}
                    alt="author"
                    className="w-12 h-12 rounded-full object-cover border border-cyan-500"
                  />

                  <div>
                    <p className="text-white font-medium">
                      {blog?.author?.fullname}
                    </p>

                    <p className="text-zinc-500 text-sm">Blog Author</p>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="max-w-7xl w-full mx-auto grid">
        {/* CATEGORY + SEARCH */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <div>
            <label htmlFor="category" className="text-white mr-2 font-semibold">
              Select Category:
            </label>

            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-zinc-900 border border-zinc-700 text-white px-4 py-3 rounded-xl outline-none"
            >
              <option value="">All Categories</option>

              {categories?.map((category) => (
                <option
                  key={category._id}
                  value={category?.title}
                  className="capitalize"
                >
                  {category?.title}
                </option>
              ))}
            </select>
          </div>

          {/* SEARCH */}
          <div className="flex-1 lg:ms-6">
            <label className="text-white font-semibold me-3">
              Search Blog:
            </label>

            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title..."
              className="w-[60%] bg-zinc-900 border border-zinc-700 text-white px-4 py-3 rounded-xl 
              outline-none focus:border-cyan-500"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.length > 0 ? (
            filteredBlogs.slice(0, visibleBlogs).map((blog) => (
              <Link
                to={`/details/${blog?._id}`}
                key={blog?._id}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-lg hover:border-cyan-500/40
                transition-all duration-300 hover:scale-105 hover:cursor-pointer"
              >
                {/* CATEGORY */}
                <span
                  className="inline-block bg-cyan-600/20 text-yellow-400
              text-xs font-medium px-3 py-1 rounded-full mb-4 capitalize"
                >
                  {blog?.category?.title}
                </span>

                {/* TITLE */}
                <h2
                  className="text-2xl font-bold text-white 
              mb-3 line-clamp-2 capitalize"
                >
                  {blog?.title}
                </h2>

                {/* DESCRIPTION */}
                <p
                  className="text-zinc-400 text-sm leading-relaxed
              line-clamp-3 mb-6"
                >
                  {blog?.description}
                </p>

                {/* AUTHOR */}
                <div className="flex items-center gap-3">
                  <img
                    src={blog?.author?.image?.url}
                    alt="author-image"
                    className="w-10 h-10 rounded-full object-cover
                border border-zinc-700"
                  />

                  <div>
                    <p className="text-white font-medium text-sm">
                      {blog?.author?.fullname}
                    </p>

                    <p className="text-zinc-500 text-xs">Blog Author</p>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <p className="text-xl text-red-400 text-center col-span-full font-semibold">
              No Blog Found In This Category.
            </p>
          )}
        </div>
      </div>
      {/* {category === "" && filteredBlogs.length > visibleBlogs && ( */}
      {filteredBlogs.length > visibleBlogs && (
        <div className="flex justify-center mt-12">
          <button
            onClick={() => setVisibleBlogs((prev) => prev + 6)}
            className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold px-6 py-3 rounded-xl 
          transition-all duration-300 delay-100 cursor-pointer hover:scale-105"
          >
            Show More
          </button>
        </div>
      )}
    </div>
  );
}

export default Home;
