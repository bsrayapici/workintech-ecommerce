import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full">

      {/* TOP BAR */}
      <div className="hidden md:flex bg-[#252B42] text-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-2 flex justify-between">
          <div className="flex gap-4">
            <span>📞 (225) 555-0118</span>
            <span>✉️ michelle.rivera@example.com</span>
          </div>
          <div className="hidden md:flex gap-4">
            <span>Follow Us :</span>
            <span>Instagram</span>
            <span>Youtube</span>
            <span>Facebook</span>
            <span>Twitter</span>
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <div className="bg-white border-b">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between">

          {/* LOGO */}
          <Link to="/" className="text-xl font-bold">
            Bandage
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </nav>

          {/* RIGHT ICONS */}
          <div className="flex items-center gap-4">
            <Search size={20} className="hidden md:block cursor-pointer" />
            <ShoppingCart size={20} className="cursor-pointer" />
            <User size={20} className="hidden md:block cursor-pointer" />

            {/* HAMBURGER (mobile only) */}
            <button
              onClick={() => setIsOpen(true)}
              className="md:hidden"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      {isOpen && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center gap-8 text-lg">
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6"
          >
            <X size={28} />
          </button>

          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/shop" onClick={() => setIsOpen(false)}>Shop</Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
      )}
    </header>
  );
};

export default Header;