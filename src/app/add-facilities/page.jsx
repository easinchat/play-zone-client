"use client";

import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

const AddFacility = () => {
  const [slots, setSlots] = useState([1]);
  const { data: session } = authClient.useSession();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const facilityData = Object.fromEntries(formData.entries());
    facilityData.owner_email = session?.user?.email;

    facilityData.availableTimeSlots = formData.getAll("availableTimeSlots");

    console.log(facilityData);

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/facilities`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },

        body: JSON.stringify(facilityData),
      },
    );
    const result = await res.json();

    if (result.acknowledged) {
      toast.success("Facility added successfully!");
    } else {
      toast.error("Failed to add facility!");
    }

    window.location.reload();
  };

  return (
    <div className="container mx-auto px-4 mb-10 sm:10">
      <div className="my-8">
        <h2 className="font-bold text-4xl ">My Bookings</h2>
        <p>View and manage all your facility bookings</p>
      </div>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div>
          <label className="label">FACILITY NAME *</label>
          <input
            name="name"
            type="text"
            placeholder="e.g. Green Turf Football Ground"
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="label">SPORT TYPE *</label>
          <select
            name="facility_type"
            className="select select-bordered w-full"
            required
          >
            <option value="">Select Sport Type</option>
            <option>Football</option>
            <option>Cricket</option>
            <option>Badminton</option>
            <option>Basketball</option>
            <option>Tennis</option>
          </select>
        </div>

        <div>
          <label className="label">IMAGE URL *</label>
          <input
            name="image"
            type="url"
            placeholder="https://example.com/image.jpg"
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="label">LOCATION *</label>
          <input
            name="location"
            type="text"
            placeholder="e.g. Gulshan, Dhaka"
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="label">PRICE PER HOUR ($) *</label>
          <input
            name="price_per_hour"
            type="number"
            placeholder="50"
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="label">CAPACITY (PLAYERS) *</label>
          <input
            name="capacity"
            type="number"
            placeholder="22"
            className="input input-bordered w-full"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="label">AVAILABLE TIME SLOTS *</label>

          {slots.map((slot, index) => (
            <input
              key={slot}
              name="available_slots"
              type="text"
              placeholder="e.g. 08:00 AM - 09:00 AM"
              className="input input-bordered w-full mb-2"
              required
            />
          ))}

          <button
            type="button"
            onClick={() => setSlots([...slots, slots.length + 1])}
            className="btn btn-success btn-sm"
          >
            +
          </button>
        </div>

        <div className="md:col-span-2">
          <label className="label">DESCRIPTION *</label>
          <textarea
            name="description"
            placeholder="Describe your facility..."
            className="textarea textarea-bordered w-full h-24"
            required
          />
        </div>

        <button type="submit" className="btn btn-success md:col-span-2">
          Add Facility
        </button>
      </form>
    </div>
  );
};

export default AddFacility;
