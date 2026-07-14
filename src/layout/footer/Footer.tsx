import { FaBlog } from "react-icons/fa6";
import { FiGithub, FiTwitter, FiLinkedin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer
      className="bg-gray-900 border-t border-gray-800 
      mt-auto"
    >
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Logo + Description */}
          <div>
            <div className="flex items-center gap-3 text-2xl font-bold">
              <span className="text-cyan-400 text-3xl">
                <FaBlog />
              </span>

              <div>
                <span className="text-white">Write</span>
                <span className="text-cyan-400">Hub</span>
              </div>
            </div>

            <p className="text-gray-400 mt-4 text-sm leading-6">
              Explore ideas, technology, coding and stories with a modern
              blogging experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>

            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="/" className="hover:text-cyan-400 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="/dashboard" className="hover:text-cyan-400 transition">
                  Dashboard
                </a>
              </li>

              <li>
                <a
                  href="/create/blog"
                  className="hover:text-cyan-400 transition"
                >
                  Create Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-4">Follow Us</h3>

            <div className="flex gap-4 text-xl">
              <a
                href="#"
                className="text-gray-400 hover:text-cyan-400 transition"
              >
                <FiGithub />
              </a>

              <a
                href="#"
                className="text-gray-400 hover:text-cyan-400 transition"
              >
                <FiTwitter />
              </a>

              <a
                href="#"
                className="text-gray-400 hover:text-cyan-400 transition"
              >
                <FiLinkedin />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="border-t border-gray-800 mt-8 pt-6 
          text-center text-gray-500 text-sm"
        >
          © 2026 WriteHub. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
