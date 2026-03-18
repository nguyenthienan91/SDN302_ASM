import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

const subjects = [
  {
    name: 'ELA',
    color: 'bg-[#FFF5E6]',
    textColor: 'text-gray-900',
    items: [
      'Discuss the themes',
      'Shakespeare & Literature',
      'Reading Comprehension',
    ],
  },
  {
    name: 'Math',
    color: 'bg-[#E8E4A0]',
    textColor: 'text-gray-900',
    items: ['15 x 24 = ?', 'x² + 2xy + y²', 'Algebra & Calculus'],
  },
  {
    name: 'Science',
    color: 'bg-[#FECCAA]',
    textColor: 'text-gray-900',
    items: [
      'Waves Intro',
      'Particles of an Atom',
      'Label the parts of the leaf',
    ],
  },
  {
    name: 'Social Studies',
    color: 'bg-[#C5E8E0]',
    textColor: 'text-gray-900',
    items: [
      'Label the US state on the map',
      'Ancient Civilizations',
      'Who invented the telephone?',
    ],
  },
  {
    name: 'Elementary',
    color: 'bg-[#5BA5A5]',
    textColor: 'text-white',
    items: ['Diagraphs & Sounds', 'What is a soft c?', '20 + 14'],
  },
]

const badges = [
  { name: 'TrustEd Apps Certified', icon: '🛡️' },
  { name: 'ISTE SEAL 2025-2027', icon: '🔺' },
  { name: 'Instructure Level 3 ESSA', icon: '🏅' },
  { name: 'Common Sense Selection', icon: '🌿' },
  { name: 'Common Sense Privacy Verified', icon: '✅' },
  { name: 'Sensiba ISO/IEC 27001', icon: '🔒' },
]

function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const carouselRef = useRef<HTMLDivElement>(null)

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = 320
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  return (
    <>
      <Header />
      <div className="bg-[#461A42]">
        {/* ===== HERO SECTION ===== */}
        <section className="relative overflow-hidden min-h-150 flex items-center justify-center">
          {/* Decorative geometric shapes */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Large circle left */}
            <div className="absolute -left-20 top-1/4 w-72 h-72 rounded-full border border-[#6B3065] opacity-50" />
            {/* Arc top-left */}
            <div className="absolute left-10 top-10 w-40 h-40 border-t-2 border-l-2 border-[#6B3065] rounded-tl-full opacity-40" />
            {/* Rectangle right */}
            <div className="absolute right-10 top-20 w-48 h-64 border border-[#6B3065] rounded-2xl opacity-40" />
            {/* Large arc right */}
            <div className="absolute -right-24 top-1/3 w-80 h-80 rounded-full border border-[#6B3065] opacity-40" />
            {/* Small circle bottom-left */}
            <div className="absolute left-1/4 bottom-20 w-24 h-24 rounded-full border border-[#6B3065] opacity-30" />
            {/* Line bottom-right */}
            <div className="absolute right-1/4 bottom-10 w-32 h-px bg-[#6B3065] opacity-50 rotate-45" />
          </div>

          <div className="relative z-10 text-center px-6 py-20 max-w-3xl mx-auto">
            <h1 className="text-white text-5xl md:text-7xl font-light leading-tight mb-2">
              Quizizz is now
            </h1>
            <h2 className="text-white text-5xl md:text-7xl font-extrabold italic tracking-wide mb-8">
              WAYGROUND
            </h2>
            <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
              Bridge classroom realities and curriculum expectations with the
              platform that's AI-supported, but teacher-first.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/signup"
                className="bg-[#FF2D7B] hover:bg-[#e0256b] text-white rounded-lg px-8 py-4 transition-colors text-center min-w-50"
              >
                <span className="block text-xs font-bold tracking-widest uppercase mb-1">
                  Teachers
                </span>
                <span className="block text-lg font-semibold">
                  Sign up for free
                </span>
              </Link>
              <Link
                to="/contact"
                className="bg-[#F5F0E1] hover:bg-[#EBE4D0] text-gray-900 rounded-lg px-8 py-4 transition-colors text-center min-w-50"
              >
                <span className="block text-xs font-bold tracking-widest uppercase mb-1">
                  Administrators
                </span>
                <span className="block text-lg font-semibold">
                  Get in touch
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* ===== SUBJECT CATEGORIES CAROUSEL ===== */}
        <section className="relative px-4 py-12">
          <div className="max-w-360 mx-auto relative">
            {/* Left arrow */}
            <button
              onClick={() => scrollCarousel('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
            >
              <svg
                className="w-5 h-5 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            {/* Carousel */}
            <div
              ref={carouselRef}
              className="flex gap-4 overflow-x-auto scrollbar-hide px-14 snap-x snap-mandatory"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {subjects.map((subject) => (
                <div
                  key={subject.name}
                  className={`${subject.color} rounded-2xl min-w-70 max-w-75 shrink-0 p-5 snap-start relative group cursor-pointer`}
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <h3 className={`text-2xl font-bold ${subject.textColor}`}>
                      {subject.name}
                    </h3>
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${subject.textColor} opacity-60`}
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Content cards */}
                  <div className="space-y-2">
                    {subject.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-white/80 backdrop-blur rounded-lg p-3 shadow-sm"
                      >
                        <p className="text-sm text-gray-700 font-medium truncate">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Decorative overlay gradient */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/5 to-transparent rounded-2xl pointer-events-none" />
                </div>
              ))}
            </div>

            {/* Right arrow */}
            <button
              onClick={() => scrollCarousel('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
            >
              <svg
                className="w-5 h-5 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>

          {/* Search bar */}
          <div className="max-w-2xl mx-auto mt-10">
            <div className="bg-white rounded-full flex items-center shadow-lg overflow-hidden">
              <div className="pl-5 text-gray-400">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Find anything you need to teach"
                className="flex-1 px-4 py-4 text-gray-700 text-lg outline-none bg-transparent"
              />
              <button className="bg-[#FF2D7B] hover:bg-[#e0256b] text-white w-12 h-12 rounded-full flex items-center justify-center m-1.5 transition-colors shrink-0">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            </div>
          </div>
        </section>

        {/* ===== TRUST BADGES SECTION ===== */}
        <section className="py-16 px-6">
          <div className="max-w-300 mx-auto">
            {/* Badges grid */}
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mb-10">
              {badges.map((badge) => (
                <div
                  key={badge.name}
                  className="bg-white/10 backdrop-blur rounded-2xl p-6 flex items-center justify-center aspect-square"
                >
                  <div className="text-center">
                    <span className="text-4xl block mb-2">{badge.icon}</span>
                    <p className="text-[10px] text-gray-300 leading-tight">
                      {badge.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust text */}
            <p className="text-center text-white text-2xl md:text-3xl font-light italic">
              Trusted by teachers in{' '}
              <span className="text-[#FF2D7B] font-bold not-italic">
                90% of U.S. schools
              </span>{' '}
              and <span className="font-bold not-italic">150+ countries</span>.
            </p>
          </div>
        </section>

        {/* ===== PRIVACY / DATA PROTECTION SECTION ===== */}
        <section className="py-16 px-6">
          <div className="max-w-300 mx-auto flex flex-col md:flex-row items-center gap-12">
            {/* Left: Text */}
            <div className="flex-1">
              {/* Shield icon */}
              <div className="mb-6">
                <svg
                  className="w-12 h-12 text-[#FF2D7B]"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
                </svg>
              </div>
              <h2 className="text-white text-3xl md:text-4xl font-bold leading-tight mb-5">
                Get verified student data protection
              </h2>
              <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8 max-w-lg">
                We're committed to responsible technology that puts educator and
                student privacy first. With enterprise-grade security,
                comprehensive data protection, and signed agreements that ensure
                your information remains yours.
              </p>
              <Link
                to="/privacy"
                className="inline-block bg-[#FF2D7B] hover:bg-[#e0256b] text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                Learn more
              </Link>
            </div>

            {/* Right: Privacy card */}
            <div className="flex-1 flex justify-center">
              <div className="relative">
                {/* Card */}
                <div className="bg-[#F5F0E1] rounded-2xl p-10 text-center shadow-2xl max-w-xs">
                  <p className="text-8xl font-extrabold text-[#461A42] leading-none mb-1">
                    90%
                  </p>
                  <p className="text-2xl font-bold text-[#461A42] mb-6">
                    Privacy
                    <br />
                    Rating
                  </p>
                  <p className="text-sm text-gray-600">
                    Ranked by
                    <br />
                    <span className="font-semibold">Common Sense</span>
                  </p>
                </div>

                {/* Verification badge overlapping card */}
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-linear-to-br from-gray-100 to-gray-300 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
                  <div className="text-center">
                    <svg
                      className="w-8 h-8 mx-auto text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <p className="text-[8px] font-bold text-green-700 mt-0.5">
                      VERIFIED
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ===== SEAMLESS INTEGRATION SECTION ===== */}
      <section className="bg-[#F5F0E1] py-20 px-6 relative overflow-hidden">
        <div className="max-w-360 mx-auto flex flex-col md:flex-row items-center gap-16">
          {/* Left: Floating UI Cards */}
          <div className="flex-1 relative min-h-125">
            {/* Floating brand icons */}
            {/* Clever logo - bottom left */}
            <div className="absolute left-0 bottom-24 bg-white rounded-xl shadow-lg p-3 z-10">
              <span className="text-blue-500 font-bold text-lg">Clever</span>
            </div>

            {/* Dotted circle icon - top left */}
            <div className="absolute left-20 top-0 w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center z-10">
              <svg
                className="w-8 h-8 text-blue-600"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="12" cy="5" r="1.5" />
                <circle cx="17" cy="8" r="1.5" />
                <circle cx="17" cy="14" r="1.5" />
                <circle cx="12" cy="19" r="1.5" />
                <circle cx="7" cy="14" r="1.5" />
                <circle cx="7" cy="8" r="1.5" />
              </svg>
            </div>

            {/* Red dotted circle - top center */}
            <div className="absolute left-60 top-2 w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center z-10">
              <svg className="w-8 h-8" viewBox="0 0 24 24">
                <circle cx="12" cy="4" r="1.8" fill="#E53935" />
                <circle cx="16.5" cy="6" r="1.8" fill="#E53935" />
                <circle cx="19" cy="10" r="1.8" fill="#E53935" />
                <circle cx="19" cy="14.5" r="1.8" fill="#E53935" />
                <circle cx="16.5" cy="18" r="1.8" fill="#E53935" />
                <circle cx="12" cy="20" r="1.8" fill="#E53935" />
                <circle cx="7.5" cy="18" r="1.8" fill="#E53935" />
                <circle cx="5" cy="14.5" r="1.8" fill="#E53935" />
                <circle cx="5" cy="10" r="1.8" fill="#E53935" />
                <circle cx="7.5" cy="6" r="1.8" fill="#E53935" />
              </svg>
            </div>

            {/* S icon - right area */}
            <div className="absolute right-20 top-16 w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center z-10">
              <span className="text-2xl font-bold text-blue-500">S</span>
            </div>

            {/* Google Classroom icon - bottom center */}
            <div className="absolute left-40 bottom-10 w-14 h-14 bg-green-600 rounded-2xl shadow-lg flex items-center justify-center z-10">
              <svg
                className="w-8 h-8 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>

            {/* Microsoft Teams icon - bottom right */}
            <div className="absolute right-10 bottom-4 w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center z-10">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
                <rect
                  x="2"
                  y="6"
                  width="13"
                  height="13"
                  rx="2"
                  fill="#5059C9"
                />
                <text x="5" y="16" fill="white" fontSize="9" fontWeight="bold">
                  T
                </text>
                <circle cx="19" cy="7" r="3.5" fill="#7B83EB" />
                <path
                  d="M16 11h6a1 1 0 011 1v5a1 1 0 01-1 1h-3"
                  fill="#7B83EB"
                />
              </svg>
            </div>

            {/* Sign up card */}
            <div className="absolute left-10 top-14 bg-white rounded-2xl shadow-xl p-6 w-64 z-20">
              <div className="flex items-center gap-2 mb-5">
                <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
                  <rect width="32" height="32" rx="6" fill="#FF2D7B" />
                  <path d="M8 24L12 8H16L12 24H8Z" fill="white" />
                  <path d="M16 24L20 8H24L20 24H16Z" fill="white" />
                </svg>
                <span className="font-bold text-gray-900 text-sm">
                  Sign up to Wayground
                </span>
              </div>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-3 px-3 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <span className="text-lg">🔵</span>
                  <span className="text-sm text-gray-700">
                    Continue with Google
                  </span>
                  <svg
                    className="w-4 h-4 ml-auto text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <span className="text-lg">📘</span>
                  <span className="text-sm text-gray-700">
                    Continue with Clever
                  </span>
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <span className="text-lg">🔗</span>
                  <span className="text-sm text-gray-700">
                    Continue with Classlink
                  </span>
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <span className="text-lg">✉️</span>
                  <span className="text-sm text-gray-700">
                    Continue with Email
                  </span>
                </button>
              </div>
            </div>

            {/* Select a Class card */}
            <div className="absolute left-44 top-32 bg-white rounded-2xl shadow-xl p-5 w-60 z-30">
              <h4 className="font-bold text-gray-900 text-base mb-0.5">
                Select a Class
              </h4>
              <p className="text-xs text-gray-500 mb-4">4 classes</p>
              <div className="space-y-2.5">
                <div className="flex items-center gap-3 p-2.5 border-l-4 border-red-400 bg-red-50 rounded-r-lg">
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-800">
                      Mrs Elder's – Grade 5
                    </p>
                    <p className="text-xs text-gray-500">25 Students</p>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center">
                    <span className="text-xs">⚙️</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2.5 border-l-4 border-orange-400 bg-orange-50 rounded-r-lg">
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-800">
                      Mrs Elder's – Grade 6
                    </p>
                    <p className="text-xs text-gray-500">25 Students</p>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center">
                    <span className="text-xs font-bold text-blue-500">S</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2.5 border-l-4 border-cyan-400 bg-cyan-50 rounded-r-lg">
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-800">
                      Mrs Elder's – Grade 8
                    </p>
                    <p className="text-xs text-gray-500">25 Students</p>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center">
                    <span className="text-xs">👤</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2.5 border-l-4 border-gray-300 bg-gray-50 rounded-r-lg opacity-60">
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-800">
                      Mrs Elder's – Grade 7
                    </p>
                    <p className="text-xs text-gray-500">25 Students</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Text content */}
          <div className="flex-1">
            <h2 className="text-[#461A42] text-4xl md:text-5xl font-extrabold leading-tight mb-6">
              No more password
              <br />
              juggling or missing
              <br />
              assignments
            </h2>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-lg">
              Wayground connects seamlessly to your school's existing
              ecosystems.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default HomePage
