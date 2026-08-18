import { FiInstagram, FiTwitter, FiFacebook } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-secondary)] text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 sm:grid-cols-4 gap-8">
        <div className="col-span-2 sm:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🍽️</span>
            <span className="text-lg font-extrabold text-white">
              Tasty<span className="text-[var(--color-primary)]">Go</span>
            </span>
          </div>
          <p className="text-sm text-gray-400">
            Delicious food, delivered fast to your doorstep.
          </p>
          <div className="flex gap-3 mt-4">
            <FiInstagram className="hover:text-white cursor-pointer" />
            <FiTwitter className="hover:text-white cursor-pointer" />
            <FiFacebook className="hover:text-white cursor-pointer" />
          </div>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3 text-sm">Company</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Blog</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3 text-sm">Support</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="hover:text-white cursor-pointer">Help Center</li>
            <li className="hover:text-white cursor-pointer">Safety</li>
            <li className="hover:text-white cursor-pointer">Terms</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3 text-sm">Contact</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>support@tastygo.com</li>
            <li>+1 (555) 123-4567</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} TastyGo. All rights reserved.
      </div>
    </footer>
  );
}
