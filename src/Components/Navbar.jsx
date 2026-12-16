import Link from "next/link";
import { Button } from "@heroui/react";
import { Person, Bars } from "@gravity-ui/icons";

const Navbar = () => {
  const links = (
    <>
      <li>
        <Link href="/profile">My Profile</Link>
      </li>
      <li>
        <Link href="/my-bookings">My Bookings</Link>
      </li>
      <li>
        <Link href="/login">Login</Link>
      </li>
      <li>
        <Link href="/signUp">Register</Link>
      </li>
    </>
  );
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
          <div className="hidden md:flex items-center gap-3">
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
          </div>

          {/* Profile Dropdown */}
          <div className="hidden md:block dropdown dropdown-end">
            <Button tabIndex={0} className="btn btn-ghost gap-2">
              <Person size={22} />
              <span>Account</span>
            </Button>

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
