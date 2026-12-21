"use client";
import Link from "next/link";
import { Button } from "@heroui/react";
import {
  Person,
  Bars,
  ArrowRightFromSquare,
  ArrowUpRightFromSquare,
} from "@gravity-ui/icons";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

const Navbar = () => {
  const routes = (
    <>
      <Link href="/" className="btn btn-ghost">
        Home
      </Link>

      <Link href="/all-facilities" className="btn btn-ghost">
        All Facilities
      </Link>

      <Link href="/my-bookings" className="btn btn-ghost">
        My Bookings
      </Link>

      <Link href="/add-facilities" className="btn btn-ghost">
        Add Facility
      </Link>

      <Link href="/manage-facilities" className="btn btn-ghost">
        Manage Facility
      </Link>
    </>
  );
  const links = (
    <>
      <li>
        <Link href="/my-bookings">My Bookings</Link>
      </li>
      <li>
        <Link href="/login">Login</Link>
      </li>
      <li>
        <Link href="/signUp">Register</Link>
      </li>
      <li>
        <button
          onClick={async () => {
            const { error } = await authClient.signOut();

            if (error) {
              toast.error(error.message);
            } else {
              toast.success("Logged out successfully!");
            }
          }}
          className="text-red-500"
        >
          <ArrowUpRightFromSquare />
          Log Out
        </button>
      </li>
    </>
  );

  const { data: session } = authClient.useSession();
  const user = session?.user;
  // console.log(user);
  return (
    <nav className="bg-base-100 shadow-sm">
      <div className="container mx-auto px-4 md:px-8">
        <div className="navbar min-h-16 justify-between">
          {/* Logo */}
          <div>
            <Link href="/" className="text-2xl font-bold text-primary">
              PlayZone
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-3">{routes}</div>

          {/* Profile Dropdown */}
          <div className="hidden md:block dropdown dropdown-end">
            {user ? (
              <Button tabIndex={0} className="btn btn-ghost gap-2">
                <Person size={22} />
                <span>{user?.name}</span>
              </Button>
            ) : (
              <Button tabIndex={0} className="btn btn-ghost gap-2">
                <Person size={22} />
                <span>Account</span>
              </Button>
            )}

            <ul
              tabIndex={0}
              className="menu dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow-lg"
            >
              {links}
            </ul>
          </div>

          {/* Mobile Menu */}
          <div className="dropdown dropdown-end md:hidden">
            <Button tabIndex={0} className="btn btn-ghost">
              <Bars size={24} />
            </Button>

            <ul
              tabIndex={0}
              className="menu dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow-lg"
            >
              {links}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
