"use client";
import Image from "next/image";
import { CancelBooking } from "./CancelBooking";
import { Button } from "@heroui/react";

const MyBookingCard = ({ booking }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
      <div className="grid grid-cols-1 md:grid-cols-3">
        {/* Facility Image */}
        <div className="relative h-56 md:h-full min-h-56">
          {booking.image && (
            <Image
              src={booking.image}
              alt={booking.facilityName}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          )}
        </div>

        {/* Booking Information */}
        <div className="md:col-span-2 p-5 md:p-6">
          <div className="flex justify-between items-start gap-3">
            <div>
              <p className="text-sm text-green-600 font-semibold">
                {booking.facility_type}
              </p>

              <h2 className="text-xl font-bold text-gray-900 mt-1">
                {booking.facilityName}
              </h2>

              <p className="text-sm text-gray-500 mt-1">{booking.location}</p>
            </div>

            <span
              className={`badge capitalize font-semibold ${
                booking.status === "confirmed"
                  ? "badge-success"
                  : booking.status === "rejected"
                    ? "badge-error"
                    : "badge-warning"
              }`}
            >
              {booking.status}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
            <div>
              <p className="text-xs text-gray-400">BOOKING DATE</p>
              <p className="font-semibold text-gray-800 mt-1">
                {booking.bookingDate}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">TIME SLOT</p>
              <p className="font-semibold text-gray-800 mt-1">
                {booking.timeSlot}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">DURATION</p>
              <p className="font-semibold text-gray-800 mt-1">
                {booking.duration} Hour(s)
              </p>
            </div>
          </div>

          <div className="border-t border-gray-100 mt-5 pt-5 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-400">Total Amount</p>
              <h3 className="text-2xl font-bold text-green-600">
                ৳{booking.totalPrice}
              </h3>
            </div>

            {/* Actions */}
            <div className="flex md:flex-col gap-2 justify-end">
              <CancelBooking bookingId={booking._id}></CancelBooking>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyBookingCard;
