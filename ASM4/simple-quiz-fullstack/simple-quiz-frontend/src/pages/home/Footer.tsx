import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-[#461A42] text-white border-t border-[#6B3065]">
      <div className="max-w-360 mx-auto px-8 pt-12 pb-6">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo Column */}
          <div className="flex flex-col gap-8">
            <Link to="/" className="flex items-center gap-2">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="6" fill="#FF2D7B" />
                <path d="M8 24L12 8H16L12 24H8Z" fill="white" />
                <path d="M16 24L20 8H24L20 24H16Z" fill="white" />
              </svg>
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-bold tracking-wide text-[#FF2D7B]">
                  WAYGROUND
                </span>
                <span className="text-[10px] text-gray-300 -mt-1">
                  formerly Quizizz
                </span>
              </div>
            </Link>

            {/* Accessibility */}
            <div className="flex items-center gap-3 mt-auto">
              <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="4" r="2" />
                  <path d="M12 7c-1.5 0-5 .5-5 .5L7.5 9l4 .5v3l-2.5 5.5 1.5.7L12 15l1.5 3.7 1.5-.7L12.5 12.5v-3l4-.5.5-1.5S13.5 7 12 7z" />
                </svg>
              </div>
              <span className="text-sm font-medium">Accessibility</span>
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="flex flex-col gap-3 text-sm">
            <Link
              to="/school-district"
              className="hover:text-[#FF2D7B] transition-colors"
            >
              School & District
            </Link>
            <Link to="/blog" className="hover:text-[#FF2D7B] transition-colors">
              Blog
            </Link>
            <Link
              to="/business"
              className="hover:text-[#FF2D7B] transition-colors"
            >
              For Business
            </Link>
            <Link
              to="/about"
              className="hover:text-[#FF2D7B] transition-colors"
            >
              About us
            </Link>
            <Link
              to="/webinars"
              className="hover:text-[#FF2D7B] transition-colors"
            >
              Webinars
            </Link>
            <Link to="/help" className="hover:text-[#FF2D7B] transition-colors">
              Help Center
            </Link>
          </div>

          {/* Links Column 2 */}
          <div className="flex flex-col gap-3 text-sm">
            <Link
              to="/terms"
              className="hover:text-[#FF2D7B] transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              to="/privacy"
              className="hover:text-[#FF2D7B] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/privacy-center"
              className="hover:text-[#FF2D7B] transition-colors"
            >
              Privacy Center
            </Link>
            <Link
              to="/careers"
              className="hover:text-[#FF2D7B] transition-colors"
            >
              Careers
            </Link>
            <Link
              to="/press"
              className="hover:text-[#FF2D7B] transition-colors"
            >
              Press Kit
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-600 mt-10 pt-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-sm text-gray-300">
              2026 Quizizz Inc. <em>(DBA Wayground)</em>
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {/* Pinterest */}
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF2D7B] hover:text-[#e0256b] transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0a12 12 0 0 0-4.37 23.17c-.1-.94-.2-2.4.04-3.44l1.4-5.93s-.36-.72-.36-1.78c0-1.67.97-2.92 2.17-2.92 1.02 0 1.52.77 1.52 1.69 0 1.03-.66 2.57-.99 3.99-.28 1.19.6 2.16 1.77 2.16 2.13 0 3.77-2.25 3.77-5.49 0-2.87-2.06-4.88-5.01-4.88-3.41 0-5.42 2.56-5.42 5.2 0 1.03.4 2.13.89 2.73.1.12.11.22.08.34l-.33 1.36c-.05.22-.18.27-.41.16-1.55-.72-2.51-2.99-2.51-4.81 0-3.92 2.85-7.52 8.2-7.52 4.31 0 7.65 3.07 7.65 7.17 0 4.28-2.7 7.72-6.44 7.72-1.26 0-2.44-.65-2.84-1.43l-.77 2.96c-.28 1.08-1.04 2.43-1.55 3.26A12 12 0 1 0 12 0z" />
                </svg>
              </a>
              {/* X (Twitter) */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF2D7B] hover:text-[#e0256b] transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF2D7B] hover:text-[#e0256b] transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF2D7B] hover:text-[#e0256b] transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
