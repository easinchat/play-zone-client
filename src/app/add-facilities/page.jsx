"use client";

import { useState } from "react";

const AddFacility = () => {
  const [slots, setSlots] = useState([1]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const facilityData = {
      facilityName: formData.get("facilityName"),
      sportType: formData.get("sportType"),
      imageUrl: formData.get("imageUrl"),
      location: formData.get("location"),
      pricePerHour: formData.get("pricePerHour"),
      capacity: formData.get("capacity"),
      availableTimeSlots: formData.getAll("availableTimeSlots"),
      description: formData.get("description"),
    };

    console.log(facilityData);
  };

  return (
    <div className="container mx-auto px-4 md:px-8">
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div>
          <label className="label">FACILITY NAME *</label>
          <input
            name="facilityName"
            type="text"
            placeholder="e.g. Green Turf Football Ground"
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="label">SPORT TYPE *</label>
          <select
            name="sportType"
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
            name="imageUrl"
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
            name="pricePerHour"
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
              name="availableTimeSlots"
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
