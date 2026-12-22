"use client";

import Link from "next/link";
import { Button } from "@heroui/react";
import { Person, Bars, ArrowUpRightFromSquare } from "@gravity-ui/icons";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import Image from "next/image";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const handleLogout = async () => {
    const { error } = await authClient.signOut();

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Logged out successfully!");
    }
  };

  const routes = (
    <>
      <Link
        href="/"
        className={`btn btn-ghost ${pathname === "/" ? "text-primary font-bold" : ""}`}
      >
        Home
      </Link>
      <Link
        href="/all-facilities"
        className={`btn btn-ghost ${
          pathname === "/all-facilities" ? "text-primary font-bold" : ""
        }`}
      >
        All Facilities
      </Link>
      {user && (
        <>
          <Link
            href="/my-bookings"
            className={`btn btn-ghost ${pathname === "/my-bookings" ? "text-primary font-bold" : ""}`}
          >
            My Bookings
          </Link>
          <Link
            href="/add-facilities"
            className={`btn btn-ghost ${pathname === "/add-facilities" ? "text-primary font-bold" : ""}`}
          >
            Add Facility
          </Link>
          <Link
            href="/manage-facilities"
            className={`btn btn-ghost ${pathname === "/manage-facilities" ? "text-primary font-bold" : ""}`}
          >
            Manage Facility
          </Link>
        </>
      )}
    </>
  );

  const accountLinks = (
    <>
      {user ? (
        <>
          <li>
            <div className="flex items-center gap-3">
              <span>{user.name}</span>

              {user.image && (
                <Image
                  src={user.image}
                  alt={user.name || "User profile"}
                  width={40}
                  height={40}
                  className="rounded-full object-cover"
                />
              )}
            </div>
          </li>

          <li>
            <button onClick={handleLogout} className="text-red-500">
              <ArrowUpRightFromSquare /> Log Out
            </button>
          </li>
        </>
      ) : (
        <>
          <li>
            <Link href="/login">Login</Link>
          </li>
          <li>
            <Link href="/signUp">Register</Link>
          </li>
        </>
      )}
    </>
  );

  return (
    <nav className="bg-base-100 shadow-sm">
      <div className="container mx-auto px-4 md:px-8">
        <div className="navbar min-h-16 justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">
            PlayZone
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">{routes}</div>

          {/* Desktop Account */}
          <div className="hidden md:block dropdown dropdown-end">
            <Button tabIndex={0} className="btn btn-ghost gap-2">
              <Person size={22} />
              <span>{user?.name || "Account"}</span>
            </Button>

            <ul
              tabIndex={0}
              className="menu dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow-lg"
            >
              {accountLinks}
            </ul>
          </div>

          {/* Mobile Menu */}
          <div className="dropdown dropdown-end md:hidden">
            <Button tabIndex={0} className="btn btn-ghost">
              <Bars size={24} />
            </Button>

            <ul
              tabIndex={0}
              className="menu dropdown-content bg-base-100 rounded-box z-50 mt-3 w-56 p-2 shadow-lg"
            >
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/all-facilities">All Facilities</Link>
              </li>
              {user && (
                <>
                  <li>
                    <Link href="/my-bookings">My Bookings</Link>
                  </li>
                  <li>
                    <Link href="/add-facilities">Add Facility</Link>
                  </li>
                  <li>
                    <Link href="/manage-facilities">Manage Facility</Link>
                  </li>
                </>
              )}
              <div className="divider my-1" />
              {accountLinks}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
