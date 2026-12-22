"use client";
import MyBookingCard from "@/Components/MyBookingCards";
import { authClient } from "@/lib/auth-client";
import React, { useEffect, useState } from "react";

const MyBookingPage = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  console.log(user?.email);

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!user) return;
    const fetchBookings = async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/booking?email=${user?.email}`,
      );
      const data = await res.json();
      setBookings(data);
    };
    fetchBookings();
  }, [user?.email]);

  // console.log(bookings);

  return (
    <div className="container mx-auto px-4 md:px-8 mb-10">
      <div className="py-5">
        <h2 className="font-bold text-4xl ">My Bookings</h2>
        <p>View and manage all your facility bookings</p>
      </div>
      {bookings.length === 0 ? (
        <div className="mx-auto text-center border border-gray-300 p-10">
          <h2 className="text-2xl font-bold">No Bookings Found!</h2>

          <p className="mt-2 text-gray-500">
            You haven't booked any facilities yet. Start exploring and book your
            favorite facility.
          </p>
        </div>
      ) : (
        <div className="flex sm:flex-col sm:gap-5">
          {bookings.map((booking) => (
            <MyBookingCard key={booking._id} booking={booking}></MyBookingCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookingPage;
