import {
  Facebook,
  Instagram,
  Twitter
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white border-t mt-20">

      {/* TOP BAR */}
      <div className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <h3 className="text-xl font-semibold">Bandage</h3>

        <div className="flex gap-4 text-gray-500">
          <Facebook size={18} className="hover:text-black cursor-pointer" />
          <Instagram size={18} className="hover:text-black cursor-pointer" />
          <Twitter size={18} className="hover:text-black cursor-pointer" />
        </div>
      </div>

      <div className="border-t" />

      {/* MAIN GRID */}
      <div className="max-w-[1200px] mx-auto px-6 py-12 grid gap-8 md:grid-cols-5">

        {/* Company */}
        <div>
          <h4 className="font-semibold mb-4">Company Info</h4>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li>About Us</li>
            <li>Carrier</li>
            <li>We are hiring</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="font-semibold mb-4">Legal</h4>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li>About Us</li>
            <li>Carrier</li>
            <li>We are hiring</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* Features */}
        <div>
          <h4 className="font-semibold mb-4">Features</h4>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li>Business Marketing</li>
            <li>User Analytic</li>
            <li>Live Chat</li>
            <li>Unlimited Support</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="font-semibold mb-4">Resources</h4>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li>IOS & Android</li>
            <li>Watch a Demo</li>
            <li>Customers</li>
            <li>API</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-semibold mb-4">Get In Touch</h4>

          <div className="flex">
            <input
              type="email"
              placeholder="Your Email"
              className="w-full border px-4 py-2 text-sm outline-none"
            />
            <button className="bg-blue-500 text-white px-1 text-sm">
              Subscribe
            </button>
          </div>

          <p className="text-xs text-gray-400 mt-2">
            Lorem ipsum dolor Amit
          </p>
        </div>

      </div>

      <div className="border-t" />

      {/* BOTTOM */}
      <div className="max-w-[1200px] mx-auto px-6 py-6 text-sm text-gray-500">
        Made With Love By Finland All Right Reserved
      </div>

    </footer>
  );
};

export default Footer;