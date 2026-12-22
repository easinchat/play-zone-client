"use client";

import Image from "next/image";

import { Button } from "@heroui/react";
import { TrashBin } from "@gravity-ui/icons";
import { UpdateFacility } from "./UpdateFacility";
import toast from "react-hot-toast";

const ManageFacilityCard = ({ facility }) => {
  const {
    _id,
    name,
    facility_type,
    image,
    location,
    price_per_hour,
    capacity,
    booking_count = 0,
  } = facility;

  const handleDelete = async () => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/facilities/${facility._id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    const data = await res.json();

    console.log(data);
    if (data.deletedCount > 0) {
      toast.success("Data updated successfully");
      window.location.reload();
    } else {
      toast.error("Facility not deleted");
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition">
      {/* Facility Image */}
      <div className="relative w-20 h-20 shrink-0 rounded-xl overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>

      {/* Facility Information */}
      <div className="flex-1 w-full space-y-2">
        <div className="flex items-center gap-3 flex-wrap">
          <h2 className="font-bold text-gray-800 text-base">{name}</h2>

          <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded-full uppercase">
            {facility_type}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-gray-500">
          <span>📍 {location}</span>

          <span className="text-green-600 font-medium">
            $ {price_per_hour}/hr
          </span>

          <span>👥 {capacity} players</span>

          <span className="text-green-700 font-semibold bg-green-50 px-2 py-1 rounded">
            {booking_count} Bookings
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
        <UpdateFacility facility={facility}></UpdateFacility>

        <Button onClick={handleDelete} color="danger" variant="ghost" size="sm">
          <TrashBin />
          Delete
        </Button>
      </div>
    </div>
  );
};

export default ManageFacilityCard;
