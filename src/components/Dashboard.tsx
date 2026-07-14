import { apiFunctions } from "../api/apiFunctions";
import type { IDashboard } from "../types/type";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import Loader from "./Loaders/Loader";

function Dashboard() {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<IDashboard>({
    fullname: "",
    email: "",
    image: {
      url: "",
      imageId: "",
    },
  });

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      try {
        const res = await apiFunctions.dashboard();
        setUser(res);
      } catch (error: any) {
        toast.error(error?.message || "Something went wrong !!");
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div
        className="bg-zinc-900 rounded-3xl
      overflow-hidden border border-zinc-800
      shadow-2xl"
      >
        {/* Cover */}
        <div
          className="h-44 bg-linear-to-r
        from-cyan-500 to-blue-700"
        />

        {/* Content */}
        <div className="px-8 pb-8 relative">
          {/* Profile image */}
          <div
            className="absolute -top-16
          left-8"
          >
            <img
              src={user.image?.url}
              alt={user.fullname}
              className="w-32 h-32 rounded-full
            object-cover border-4
            border-zinc-900 shadow-lg"
            />
          </div>

          {/* User Info */}
          <div className="pt-20 flex flex-col md:flex-row md:justify-between">
            <div>
              <h1
                className="text-3xl font-bold
              text-white"
              >
                {user.fullname}
              </h1>

              <p className="text-zinc-400 mt-2">{user.email}</p>

              <span
                className="inline-block mt-4
              px-4 py-2 rounded-full
              bg-cyan-500/10 text-cyan-400
              text-sm"
              >
                Blogger
              </span>
            </div>

            <button
              className="mt-6 md:mt-0 bg-cyan-600 hover:bg-cyan-700 text-white px-5 py-2
              rounded-xl transition cursor-pointer"
            >
              Edit Profile
            </button>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-1
          md:grid-cols-3 gap-5 mt-10"
          >
            <div
              className="bg-zinc-950 p-6
            rounded-2xl border
            border-zinc-800 text-center"
            >
              <h2
                className="text-3xl
              font-bold text-cyan-400"
              >
                12
              </h2>

              <p className="text-zinc-400 mt-2">Blogs</p>
            </div>

            <div
              className="bg-zinc-950 p-6
            rounded-2xl border
            border-zinc-800 text-center"
            >
              <h2
                className="text-3xl
              font-bold text-cyan-400"
              >
                200
              </h2>

              <p className="text-zinc-400 mt-2">Likes</p>
            </div>

            <div
              className="bg-zinc-950 p-6
            rounded-2xl border
            border-zinc-800 text-center"
            >
              <h2
                className="text-3xl
              font-bold text-cyan-400"
              >
                56
              </h2>

              <p className="text-zinc-400 mt-2">Comments</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // return (
  //   <div
  //     className="max-w-7xl min-h-screen w-full mx-auto
  //   px-4 py-10"
  //   >
  //     <div
  //       className="max-w-3xl mx-auto
  //     bg-zinc-900 border border-zinc-800
  //     rounded-3xl shadow-2xl
  //     p-8"
  //     >
  //       {/* Header */}
  //       <div
  //         className="flex flex-col md:flex-row
  //       items-center gap-6
  //       border-b border-zinc-800
  //       pb-8"
  //       >
  //         {/* Profile Image */}
  //         <img
  //           src={user.image?.url}
  //           alt={user.fullname}
  //           className="w-32 h-32
  //         rounded-full object-cover
  //         border-4 border-cyan-500"
  //         />

  //         {/* User Details */}
  //         <div className="text-center md:text-left">
  //           <h1
  //             className="text-3xl font-bold
  //           text-white"
  //           >
  //             {user.fullname}
  //           </h1>

  //           <p
  //             className="text-zinc-400
  //           mt-2"
  //           >
  //             {user.email}
  //           </p>

  //           <span
  //             className="inline-block mt-4
  //           px-4 py-2 rounded-full
  //           bg-cyan-500/10
  //           text-cyan-400 text-sm"
  //           >
  //             Active User
  //           </span>
  //         </div>
  //       </div>

  //       {/* Extra Details */}
  //       <div
  //         className="grid md:grid-cols-2
  //       gap-5 mt-8"
  //       >
  //         <div
  //           className="bg-zinc-950
  //         border border-zinc-800
  //         p-5 rounded-2xl"
  //         >
  //           <p className="text-zinc-500 text-sm">Full Name</p>

  //           <h3
  //             className="text-white
  //           mt-2 font-medium"
  //           >
  //             {user.fullname}
  //           </h3>
  //         </div>

  //         <div
  //           className="bg-zinc-950
  //         border border-zinc-800
  //         p-5 rounded-2xl"
  //         >
  //           <p className="text-zinc-500 text-sm">Email</p>

  //           <h3
  //             className="text-white
  //           mt-2 font-medium"
  //           >
  //             {user.email}
  //           </h3>
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );
}

export default Dashboard;
