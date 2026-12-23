"use client";

import { Button } from "@heroui/react";
import { ArrowRight } from "@gravity-ui/icons";
import { useRouter } from "next/navigation";
import Image from "next/image";

const Banner = () => {
  const router = useRouter();

  return (
    <section className="relative isolate flex min-h-[560px] items-center justify-center overflow-hidden bg-gray-900 px-4 py-16 text-white mb-10">
      <div className="absolute inset-0 -z-10 ">
        {" "}
        <Image
          src="/banner.png"
          alt="Football Banner"
          width={1360}
          height={550}
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-black/65" />

      {/* Left Badge */}
      <div className="absolute left-8 top-20 hidden rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-md lg:block">
        <span className="mr-2 inline-block h-2 w-2 rounded-full bg-green-400" />
        500+ Active Facilities
      </div>

      {/* Right Badge */}
      <div className="absolute bottom-28 right-8 hidden rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-md lg:block">
        <span className="mr-2 text-green-400">↻</span>
        10,000+ Bookings Made
      </div>

      {/* Main Content */}
      <div className="mx-auto w-full max-w-3xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-500/15 px-4 py-2 text-sm font-medium text-green-300 backdrop-blur-md">
          🏆 #1 Sports Booking Platform
        </div>

        <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-7xl">
          Book Your
          <span className="block text-green-400">Perfect Court</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-200 sm:text-lg">
          Discover and reserve premium sports facilities — football turfs,
          badminton courts, swimming lanes, and more. Instant booking, zero
          hassle.
        </p>

        <Button
          size="lg"
          onPress={() => router.push("/all-facilities")}
          className="mt-10 inline-flex h-14 items-center gap-3 rounded-xl bg-green-600 px-8 text-base font-bold text-white shadow-lg shadow-green-900/30 transition hover:bg-green-500"
        >
          Explore Facilities
          <ArrowRight size={20} />
        </Button>

        {/* Statistics */}
        <div className="mx-auto mt-14 grid max-w-md grid-cols-4 gap-4">
          <div>
            <h3 className="text-2xl font-bold sm:text-3xl">500+</h3>
            <p className="mt-1 text-xs text-gray-300 sm:text-sm">Facilities</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold sm:text-3xl">10K+</h3>
            <p className="mt-1 text-xs text-gray-300 sm:text-sm">Bookings</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold sm:text-3xl">6</h3>
            <p className="mt-1 text-xs text-gray-300 sm:text-sm">Sports</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold sm:text-3xl">4.9★</h3>
            <p className="mt-1 text-xs text-gray-300 sm:text-sm">Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
