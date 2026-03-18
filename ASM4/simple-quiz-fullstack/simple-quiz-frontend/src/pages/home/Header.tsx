import { Link, useNavigate } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from '~/redux/hooks'
import { selectCurrentUser, logoutUserAPI } from '~/redux/user/userSlice'

function Header() {
  const currentUser = useAppSelector(selectCurrentUser)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await dispatch(logoutUserAPI())
    navigate('/')
  }

  return (
    <header className="bg-[#461A42] text-white">
      <div className="max-w-360 mx-auto flex items-center justify-between px-6 py-3">
        {/* Left: Logo + Nav */}
        <div className="flex items-center gap-8">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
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

          {/* User navigation - visible when logged in */}
          {currentUser && (
            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
              <Link
                to="/quiz"
                className="hover:text-[#FF2D7B] transition-colors whitespace-nowrap"
              >
                Quizz
              </Link>
              <Link
                to="/article"
                className="hover:text-[#FF2D7B] transition-colors"
              >
                Article
              </Link>
            </nav>
          )}

          {/* Admin navigation - visible only for admin users */}
          {currentUser?.admin && (
            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
              <Link
                to="/manage-questions"
                className="hover:text-[#FF2D7B] transition-colors whitespace-nowrap"
              >
                Manage Questions
              </Link>
              <Link
                to="/manage-articles"
                className="hover:text-[#FF2D7B] transition-colors"
              >
                Manage Articles
              </Link>
            </nav>
          )}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4 text-sm font-medium">
          {currentUser ? (
            <>
              <span className="text-gray-300">
                Hi,{' '}
                <span className="text-[#FF2D7B] font-semibold">
                  {currentUser.username}
                </span>
                {currentUser.admin && (
                  <span className="ml-1 text-xs bg-[#FF2D7B] text-white px-2 py-0.5 rounded-full">
                    Admin
                  </span>
                )}
              </span>
              <button
                onClick={handleLogout}
                className="hover:text-[#FF2D7B] transition-colors whitespace-nowrap cursor-pointer"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hover:text-[#FF2D7B] transition-colors whitespace-nowrap"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="bg-[#FF2D7B] text-white px-5 py-1.5 rounded-full hover:bg-[#e0256b] transition-colors whitespace-nowrap"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
