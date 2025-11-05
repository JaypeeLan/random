import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="w-full">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-1">
          <img src="/logo.png" alt="Buntu" className="h-8" />
          <p className="text-3xl text-black">Buntu</p>
        </Link>
        <div className="flex items-center gap-8">
          <a
            href="#about"
            className="text-gray-700 hover:text-gray-900 transition"
          >
            About Us
          </a>
          <a
            href="#blog"
            className="text-gray-700 hover:text-gray-900 transition"
          >
            Blog
          </a>
          <a
            href="#contact"
            className="text-gray-700 hover:text-gray-900 transition"
          >
            Get in touch
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
