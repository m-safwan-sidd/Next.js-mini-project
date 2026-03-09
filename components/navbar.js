import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex">
            <Link href="/" className="text-2xl font-bold text-blue-400 hover:text-blue-300 transition">
              My App
            </Link>
          </div>
          <ul className="flex space-x-8">
            <li>
              <Link href="/" className="hover:text-blue-400 transition duration-300">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-blue-400 transition duration-300">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-blue-400 transition duration-300">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/todo" className="hover:text-blue-400 transition duration-300">
                Todo
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
