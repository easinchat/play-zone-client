import Link from "next/link";
import { MapPin, Envelope, ArrowUpRightFromSquare } from "@gravity-ui/icons";

const Footer = () => {
  return (
    <footer className="bg-base-100 border-t border-base-300 mt-16">
      <div className="container mx-auto px-4 md:px-8 pt-14 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-3xl font-extrabold tracking-tight text-primary"
            >
              PlayZone<span className="text-base-content">.</span>
            </Link>

            <p className="mt-4 text-sm text-base-content/60 leading-7 max-w-xs">
              Your game, your place! Discover and book the best sports
              facilities around you. Stay active and make every game count.
            </p>

            <div className="flex items-center gap-3 mt-6">
              <Link
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-base-300 flex items-center justify-center text-primary font-bold hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                f
              </Link>
              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-base-300 flex items-center justify-center text-primary font-bold text-lg hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                ◎
              </Link>
              <Link
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-base-300 flex items-center justify-center text-primary font-bold hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                𝕏
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-base-content text-lg mb-6">
              Quick Links
            </h3>
            <ul className="space-y-4 text-sm text-base-content/60">
              {[
                { name: "Home", href: "/" },
                { name: "All Facilities", href: "/all-facilities" },
                { name: "My Bookings", href: "/my-bookings" },
                { name: "Login", href: "/login" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-primary hover:translate-x-1 inline-block transition-all"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Facilities */}
          <div>
            <h3 className="font-bold text-base-content text-lg mb-6">
              Our Facilities
            </h3>
            <ul className="space-y-4 text-sm text-base-content/60">
              <li>Football Turf</li>
              <li>Badminton Court</li>
              <li>Cricket Ground</li>
              <li>Basketball Court</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-base-content text-lg mb-6">
              Get In Touch
            </h3>

            <ul className="space-y-5 text-sm text-base-content/60">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-primary shrink-0 mt-0.5" />
                <span>Dhaka, Bangladesh</span>
              </li>

              <li className="flex items-center gap-3">
                <Envelope size={20} className="text-primary shrink-0" />
                <span className="break-all">support@playzone.com</span>
              </li>
            </ul>

            <Link
              href="/all-facilities"
              className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-primary hover:gap-3 transition-all"
            >
              Explore Facilities
              <ArrowUpRightFromSquare size={16} />
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-base-300 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-sm text-base-content/50 text-center">
            © {new Date().getFullYear()} PlayZone. All rights reserved.
          </p>

          <p className="text-sm text-base-content/50">
            Made with ♥ for sports lovers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
