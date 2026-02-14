import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Instagram,
  Youtube,
  Facebook,
  Twitter,
} from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full relative">

      {/* TOP BAR */}
      <div className="hidden md:flex bg-[#252B42] text-white text-sm">
        <div className="max-w-[1200px] mx-auto w-full px-4 md:px-6 py-2 flex justify-between items-center">

          {/* LEFT */}
          <div className="flex items-center gap-6">
            <span>📞 (225) 555-0118</span>
            <span>✉️ michelle.rivera@example.com</span>
          </div>

          {/* CENTER TEXT */}
          <div className="hidden lg:block">
            <span>Follow Us and get a chance to win 80% off</span>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">
            <span className="mr-2">Follow Us :</span>
            <Instagram size={16} />
            <Youtube size={16} />
            <Facebook size={16} />
            <Twitter size={16} />
          </div>

        </div>
      </div>

      {/* NAVBAR */}
      <div className="bg-white border-b">
        <div className="max-w-[1200px] mx-auto w-full px-4 md:px-6 h-[58px] flex items-center justify-between">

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

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>
        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {isOpen && (
        <div className="md:hidden absolute top-[58px] left-0 w-full bg-white shadow-md z-40">
          <div className="flex flex-col items-center gap-6 py-8 text-lg font-medium">
            <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/shop" onClick={() => setIsOpen(false)}>Shop</Link>
            <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
          </div>
        </div>
      )}

    </header>
  );
};

export default Header;