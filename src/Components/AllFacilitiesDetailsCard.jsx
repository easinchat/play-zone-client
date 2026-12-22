"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Users, Clock, DollarSign, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";

const AllFacilitiesDetailsCard = ({ facility }) => {
  const [bookingDate, setBookingDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [duration, setDuration] = useState(1);

  const { data: session } = authClient.useSession();
  const user = session?.user;
  // console.log(user?.email);

  const totalPrice = facility?.price_per_hour * duration;

  const handleBooking = async (e) => {
    e.preventDefault();

    const bookingData = {
      facilityId: facility?._id,
      facilityName: facility?.name,
      bookingDate,
      email: user?.email,
      timeSlot,
      duration: Number(duration),
      totalPrice,
      image: facility?.image,
      status: "pending",
    };

    // console.log(bookingData);

    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/booking`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(bookingData),
    });
    const result = await res.json();
    if (result.acknowledged) {
      toast.success("Booking confirmed");
    } else {
      toast.error("Faild booking process");
    }
    redirect("/all-facilities");
  };

  return (
    <div className="min-h-screen bg-white py-10">
      <div className="max-w-6xl mx-auto px-4">
        {/* Back Button */}
        <Link
          href="/facilities"
          className="flex items-center gap-2 text-gray-500 hover:text-green-600 mb-7"
        >
          <ArrowLeft size={18} />
          Back to Facilities
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Facility Information */}
          <div>
            <div className="relative h-72 w-full overflow-hidden rounded-2xl">
              {facility?.image ? (
                <Image
                  src={facility.image}
                  alt={facility?.name || "Facility image"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gray-100">
                  <p className="text-gray-500">No Image Available</p>
                </div>
              )}

              <span className="absolute top-4 left-4 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                {facility?.facility_type}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mt-6">
              {facility?.name}
            </h1>

            {/* Facility Stats */}
            <div className="grid grid-cols-2 gap-4 mt-5">
              <div className="bg-gray-50 border rounded-xl p-4">
                <MapPin className="text-green-600 mb-2" />
                <p className="text-gray-400 text-sm">Location</p>
                <h3 className="font-semibold">{facility?.location}</h3>
              </div>

              <div className="bg-gray-50 border rounded-xl p-4">
                <Users className="text-green-600 mb-2" />
                <p className="text-gray-400 text-sm">Capacity</p>
                <h3 className="font-semibold">
                  Up to {facility?.capacity} players
                </h3>
              </div>

              <div className="bg-gray-50 border rounded-xl p-4">
                <DollarSign className="text-green-600 mb-2" />
                <p className="text-gray-400 text-sm">Price</p>
                <h3 className="font-semibold">
                  ৳{facility?.price_per_hour}/hour
                </h3>
              </div>

              <div className="bg-gray-50 border rounded-xl p-4">
                <Clock className="text-green-600 mb-2" />
                <p className="text-gray-400 text-sm">Available Slots</p>
                <h3 className="font-semibold">
                  {facility?.available_slots} available
                </h3>
              </div>
            </div>

            {/* Description */}
            <div className="bg-gray-50 border rounded-xl p-5 mt-5">
              <h3 className="font-bold text-lg mb-3">About this facility</h3>
              <p className="text-gray-500 leading-7">{facility?.description}</p>
            </div>
          </div>

          {/* Booking Form */}
          <div>
            <div className="border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900">
                Book This Facility
              </h2>

              <p className="text-gray-400 mt-1 mb-7">
                Fill in your details to reserve this spot
              </p>

              <form onSubmit={handleBooking} className="space-y-5">
                {/* Facility Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">
                    FACILITY
                  </label>

                  <input
                    type="text"
                    value={facility?.name}
                    readOnly
                    className="input input-bordered w-full bg-gray-50"
                  />
                </div>

                {/* Booking Date */}
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">
                    BOOKING DATE
                  </label>

                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split("T")[0]}
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="input input-bordered w-full"
                  />
                </div>

                {/* Time Slot */}
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">
                    TIME SLOT
                  </label>

                  <select
                    required
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="select select-bordered w-full"
                  >
                    <option value="">Select a time slot</option>
                    <option value="08:00 AM - 09:00 AM">
                      08:00 AM - 09:00 AM
                    </option>
                    <option value="09:00 AM - 10:00 AM">
                      09:00 AM - 10:00 AM
                    </option>
                    <option value="10:00 AM - 11:00 AM">
                      10:00 AM - 11:00 AM
                    </option>
                  </select>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">
                    DURATION (HOURS)
                  </label>

                  <input
                    type="number"
                    min="1"
                    max="5"
                    required
                    value={duration}
                    onChange={(e) =>
                      setDuration(Math.max(1, Number(e.target.value)))
                    }
                    className="input input-bordered w-full"
                  />
                </div>

                {/* Price Summary */}
                <div className="bg-green-50 border border-green-100 rounded-xl p-5">
                  <div className="flex justify-between text-gray-500">
                    <span>
                      ৳{facility?.price_per_hour}/hr × {duration} hr
                    </span>
                    <span>৳{totalPrice}</span>
                  </div>

                  <div className="flex justify-between items-center mt-3">
                    <span className="font-bold text-gray-900">Total Price</span>

                    <span className="text-xl font-bold text-green-700">
                      ৳{totalPrice}
                    </span>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn bg-green-600 hover:bg-green-700 text-white border-none w-full h-13 text-base"
                >
                  Confirm Booking
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllFacilitiesDetailsCard;
