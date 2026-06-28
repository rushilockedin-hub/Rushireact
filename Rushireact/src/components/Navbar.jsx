import { FaSearch, FaUser, FaShoppingBag } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="w-full flex justify-between items-center px-6 py-4 border-b border-gray-200 shadow-sm bg-white">
      {/* Left: Logo */}
      <div className="flex items-center space-x-2">
        <img
          src="/images/e06a1c28-7411-4b79-bef4-0d2564224ad6.png"
          alt="Rushilift Logo"
          className="h-12"
        />
      </div>

      {/* Middle: Nav Links */}
      <ul className="hidden md:flex gap-8 text-[#003049] font-semibold text-base">
        <li className="cursor-pointer hover:text-red-500 transition">Men</li>
        <li className="cursor-pointer hover:text-red-500 transition">Women</li>
        <li className="cursor-pointer hover:text-red-500 transition">Compression</li>
        <li className="cursor-pointer hover:text-red-500 flex items-center gap-1 transition">
          New Arrivals <span>🔥</span>
        </li>
        <li className="cursor-pointer hover:text-red-500 transition">Sale</li>
        <li className="cursor-pointer hover:text-red-500 transition">Accessories</li>
      </ul>

      {/* Right: Icons */}
      <div className="flex items-center gap-6 text-[#003049] text-lg">
        <FaSearch className="cursor-pointer text-xl hover:text-red-500 transition" />
        <FaUser className="cursor-pointer hover:text-red-500 transition" />
        <FaShoppingBag className="cursor-pointer hover:text-red-500 transition" />
      </div>
    </nav>
  );
};

export default Navbar;
