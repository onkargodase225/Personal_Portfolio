import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import leetcodeLogo from "../../assets/tech_logo/leetcode (2) (1).png";
import gfgLogo from "../../assets/tech_logo/gfg (1) (1).png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect scroll and change navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll function
  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);

    const section = document.getElementById(sectionId);
    if (section && sectionId === "about") {
      const yOffset = -100; // Adjust this based on your navbar height
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
    else if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    

  };

  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "work", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },

  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition duration-300 px-[7vw] md:px-[7vw] lg:px-[20vw] ${
        isScrolled ? "bg-[#050414] bg-opacity-50 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="text-white py-5 flex justify-between items-center">
        {/* Logo */}
        <div className="text-lg font-semibold cursor-pointer">
          <span className="text-[#8245ec]">&lt;</span>
          <span className="text-white">Onkar</span>
          <span className="text-[#8245ec]">/</span>
          <span className="text-white">Godase</span>
          <span className="text-[#8245ec]">&gt;</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-300">
          {menuItems.map((item) => (
            <li
              key={item.id}
              className={`cursor-pointer hover:text-[#8245ec] ${
                activeSection === item.id ? "text-[#8245ec]" : ""
              }`}
            >
              <button onClick={() => handleMenuItemClick(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Social Icons */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com/onkargodase225/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center text-gray-300 hover:text-[#8245ec]"
          >
            <FaGithub size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/onkar-godase-7428b5252/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center text-gray-300 hover:text-[#8245ec]"
          >
            <FaLinkedin size={22} />
          </a>
          <a
            href="https://leetcode.com/u/onkarlgodase225/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode profile"
            title="LeetCode"
            className="flex h-9 w-9 items-center justify-center text-gray-300 hover:text-[#8245ec]"
          >
            <img src={leetcodeLogo} alt="" className="h-8 w-8 object-contain" />
          </a>
          <a
            href="https://www.geeksforgeeks.org/profile/onkarlgoe3kf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GeeksforGeeks profile"
            title="GeeksforGeeks"
            className="flex h-9 w-9 items-center justify-center text-gray-300 hover:text-[#8245ec]"
          >
            <img src={gfgLogo} alt="" className="h-5 w-8 object-contain" />
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          {isOpen ? (
            <FiX
              className="text-3xl text-[#8245ec] cursor-pointer"
              onClick={() => setIsOpen(false)}
            />
          ) : (
            <FiMenu
              className="text-3xl text-[#8245ec] cursor-pointer"
              onClick={() => setIsOpen(true)}
            />
          )}
        </div>
      </div>

      {/* Mobile Menu Items */}
      {isOpen && (
        <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-4/5 bg-[#050414] bg-opacity-50 backdrop-filter backdrop-blur-lg z-50 rounded-lg shadow-lg md:hidden">
          <ul className="flex flex-col items-center space-y-4 py-4 text-gray-300">
            {menuItems.map((item) => (
              <li
                key={item.id}
                className={`cursor-pointer hover:text-white ${
                  activeSection === item.id ? "text-[#8245ec]" : ""
                }`}
              >
                <button onClick={() => handleMenuItemClick(item.id)}>
                  {item.label}
                </button>
              </li>
            ))}
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/onkargodase225/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center text-gray-300 hover:text-white"
              >
                <FaGithub size={22} />
              </a>
              <a
                href="https://www.linkedin.com/in/onkar-godase-7428b5252/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center text-gray-300 hover:text-white"
              >
                <FaLinkedin size={22} />
              </a>
              <a
                href="https://leetcode.com/u/onkarlgodase225/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode profile"
                title="LeetCode"
                className="flex h-9 w-9 items-center justify-center text-gray-300 hover:text-white"
              >
                <img src={leetcodeLogo} alt="" className="h-8 w-8 object-contain" />
              </a>
              <a
                href="https://www.geeksforgeeks.org/profile/onkarlgoe3kf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GeeksforGeeks profile"
                title="GeeksforGeeks"
                className="flex h-9 w-9 items-center justify-center text-gray-300 hover:text-white"
              >
                <img src={gfgLogo} alt="" className="h-5 w-8 object-contain" />
              </a>
            </div>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
