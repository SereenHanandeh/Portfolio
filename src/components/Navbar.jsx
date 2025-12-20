import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { FaLaptopCode } from "react-icons/fa";

const sections = ["home", "about", "projects", "skills", "certificates", "contact"];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // تحديد القسم النشط
      const scrollPos = window.scrollY + window.innerHeight / 3;
      for (let section of sections) {
        const el = document.getElementById(section);
        if (el) {
          if (scrollPos >= el.offsetTop) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      document.getElementById(id).scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }, 400);
  };

  return (
    <>
      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-pink-500"></div>
        </div>
      )}

      {/* Navbar */}
      <motion.nav
        initial={{ y: -120 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 backdrop-blur-md ${
          isScrolled
            ? "bg-black/60 shadow-2xl"
            : "bg-gray-900/30 shadow-md"
        }`}
      >
        <div className="container mx-auto flex justify-between items-center p-4">
          {/* Logo */}
          <motion.div
            whileHover={{
              scale: 1.15,
              rotate: 5,
              textShadow: "0px 0px 15px #ff2fcf, 0px 0px 20px #8b5cf6",
            }}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <FaLaptopCode className="text-pink-500 text-4xl drop-shadow-lg" />
            <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-600">
              Sereen
            </h1>
          </motion.div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-6 font-medium text-white">
            {sections.map((link) => (
              <li key={link} className="relative group">
                <a
                  href={`#${link}`}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`transition-all duration-300 ${
                    activeSection === link
                      ? "text-pink-400 scale-105 drop-shadow-[0_0_12px_rgba(255,0,255,0.6)]"
                      : "hover:text-pink-400"
                  }`}
                >
                  {link.charAt(0).toUpperCase() + link.slice(1)}
                </a>
                <span
                  className={`absolute left-0 -bottom-1 w-0 h-0.5 bg-pink-400 transition-all duration-300 ${
                    activeSection === link ? "w-full" : "group-hover:w-full"
                  }`}
                ></span>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white focus:outline-none"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-8 h-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 5.25h16.5m-16.5 6h16.5m-16.5 6h16.5"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{
            height: isMenuOpen ? "auto" : 0,
            opacity: isMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="md:hidden overflow-hidden bg-gray-800"
        >
          <ul className="flex flex-col space-y-4 p-4 text-white font-medium">
            {sections.map((link, idx) => (
              <motion.li
                key={link}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: isMenuOpen ? 1 : 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
              >
                <a
                  href={`#${link}`}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`block transition-transform transform ${
                    activeSection === link
                      ? "text-pink-400 scale-105 drop-shadow-[0_0_12px_rgba(255,0,255,0.6)]"
                      : "hover:text-pink-400 hover:scale-105"
                  }`}
                >
                  {link.charAt(0).toUpperCase() + link.slice(1)}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Animated Gradient Overlay */}
        <motion.div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-500 opacity-20 blur-3xl"
          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </motion.nav>
    </>
  );
};

export default Navbar;
