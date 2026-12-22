import MyBookingCard from "@/Components/MyBookingCards";
import React from "react";

const MyBookingPage = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/booking`);
  const bookings = await res.json();
  // console.log(bookings);

  return (
    <div className="container mx-auto px-4 md:px-8 mb-10">
      <div className="py-5">
        <h2 className="font-bold text-4xl ">My Bookings</h2>
        <p>View and manage all your facility bookings</p>
      </div>
      <div>
        {bookings.map((booking) => (
          <MyBookingCard key={booking._id} booking={booking}></MyBookingCard>
        ))}
      </div>
    </div>
  );
};

export default MyBookingPage;
