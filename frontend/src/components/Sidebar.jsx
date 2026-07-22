import { Link, useLocation } from "react-router";
import useAuthUser from "../hooks/useAuthUser";
import {
  BellIcon,
  HomeIcon,
  Blend,
  UsersIcon,
} from "lucide-react";

const menuItems = [
  {
    name: "Home",
    path: "/",
    icon: HomeIcon,
  },
  {
    name: "Friends",
    path: "/friends",
    icon: UsersIcon,
  },
  {
    name: "Notifications",
    path: "/notifications",
    icon: BellIcon,
  },
];

const Sidebar = () => {
  const { authUser } = useAuthUser();
  const { pathname } = useLocation();

  return (
    <aside className="hidden lg:flex flex-col w-72 h-screen sticky top-0 bg-base-100 border-r border-base-300 backdrop-blur-xl">

      {/* LOGO */}
      <div className="p-6 border-b border-base-300">
        <Link
          to="/"
          className="flex items-center gap-4"
        >
          <div className="p-3 rounded-2xl bg-primary/10">
            <Blend className="size-7 text-primary" />
          </div>

          <div>
            <h1 className="text-3xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Heyraa
            </h1>

            <p className="text-xs opacity-60">
              Connect & Chat
            </p>
          </div>
        </Link>
      </div>

      {/* MENU */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`group flex items-center gap-4 rounded-2xl px-4 py-3 transition-all duration-300
              
              ${active
                  ? "bg-primary text-primary-content shadow-lg shadow-primary/20"
                  : "hover:bg-base-200"
                }`}
            >
              <Icon
                className={`size-5 transition-transform group-hover:scale-110 ${active ? "" : "opacity-70"
                  }`}
              />

              <span className="font-medium">
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>


    </aside>
  );
};

export default Sidebar;