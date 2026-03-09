export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white mt-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-gray-400 mb-4 sm:mb-0">
            &copy; {currentYear} My App. All rights reserved.
          </p>
          <ul className="flex space-x-6">
            <li>
              <a href="#privacy" className="text-gray-400 hover:text-blue-400 transition duration-300">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#terms" className="text-gray-400 hover:text-blue-400 transition duration-300">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#contact" className="text-gray-400 hover:text-blue-400 transition duration-300">
                Contact Us
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
