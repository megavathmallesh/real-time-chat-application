import { Link, useLocation } from "react-router";
import useAuthUser from "../hooks/useAuthUser";
import useLogout from "../hooks/useLogout";
import ThemeSelector from "./ThemeSelector";
import { useSearchStore } from "../store/useSearchStore";

import {
  Blend,
  LogOut,
  UserCircle2,
  ChevronDown,
  Search,
} from "lucide-react";

const Navbar = () => {
  const { authUser } = useAuthUser();
  const { pathname } = useLocation();
  const { searchQuery, setSearchQuery } = useSearchStore();

  const isChatPage = pathname.startsWith("/chat");

  const { logoutMutation } = useLogout();

  return (
    <nav className="sticky top-0 z-50 h-16 border-b border-base-300 bg-base-100/80 backdrop-blur-xl">

      <div className="mx-auto flex h-full items-center justify-between px-6">

        {/* Logo */}
        {isChatPage ? (
          <Link
            to="/"
            className="flex items-center gap-4 group"
          >
            <div className="rounded-2xl bg-primary/10 p-3 transition group-hover:rotate-6">
              <Blend className="size-6 text-primary" />
            </div>

            <div>
              <h1 className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-3xl font-black text-transparent">
                Heyraa
              </h1>

              <p className="text-xs opacity-60">
                Connect & Chat
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {/* Right */}
        <div className="flex items-center gap-3">

          <div className="hidden sm:flex items-center gap-2 rounded-xl bg-base-200 px-3 py-2">
            <Search className="size-4 opacity-60" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none text-sm w-32 focus:w-48 transition-all duration-300"
            />
          </div>

          <div className="rounded-xl bg-base-200 p-1">
            <ThemeSelector />
          </div>

          {/* Profile */}
          <div className="dropdown dropdown-end">

            <label
              tabIndex={0}
              className="cursor-pointer"
            >
              <div className="flex items-center gap-3 rounded-2xl px-3 py-2 hover:bg-base-200 transition">

                <div className="relative">

                  <img
                    src={authUser?.profilePic}
                    alt=""
                    className="h-10 w-10 rounded-full object-cover ring ring-primary ring-offset-2 ring-offset-base-100"
                  />

                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-base-100 bg-success"></span>

                </div>

                <div className="hidden lg:block text-left">

                  <h2 className="font-semibold leading-none">
                    {authUser?.fullName}
                  </h2>

                  <p className="text-xs text-success">
                    Online
                  </p>

                </div>

                <ChevronDown className="size-4 opacity-60" />

              </div>
            </label>

            <ul
              tabIndex={0}
              className="menu dropdown-content mt-4 w-64 rounded-2xl border border-base-300 bg-base-100 p-3 shadow-2xl"
            >

              <div className="mb-3 border-b border-base-300 pb-3">

                <div className="flex items-center gap-3">

                  <img
                    src={authUser?.profilePic}
                    className="h-12 w-12 rounded-full"
                  />

                  <div>

                    <h3 className="font-bold">
                      {authUser?.fullName}
                    </h3>

                    <p className="text-sm opacity-70">
                      Welcome back 👋
                    </p>

                  </div>

                </div>

              </div>

              <li>
                <Link
                  to="/profile"
                  className="rounded-xl"
                >
                  <UserCircle2 className="size-5" />
                  Profile
                </Link>
              </li>

              <li className="mt-2">
                <button
                  onClick={logoutMutation}
                  className="rounded-xl text-error"
                >
                  <LogOut className="size-5" />
                  Logout
                </button>
              </li>

            </ul>

          </div>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;