import Link from "next/link";
import { Button } from "@heroui/react";
import { ArrowRight } from "@gravity-ui/icons";
import Image from "next/image";

const AllFacilitesCardPage = ({ facilitie }) => {
  const {
    _id,
    name,
    facility_type,
    location,
    price_per_hour,
    capacity,
    available_slots,
    description,
    image,
  } = facilitie;

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      {/* Image */}
      <div className="relative h-48">
        <Image
          src={image}
          alt={name}
          width={1200}
          height={800}
          className="h-48 w-full object-cover"
        ></Image>

        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-green-700">
          {facility_type}
        </span>

        <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-sm font-bold text-green-700">
          ৳{price_per_hour}/hr
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <h2 className="mb-3 text-lg font-bold text-gray-800">{name}</h2>

        <div className="space-y-2 text-sm text-gray-500">
          <p>📍 {location}</p>
          <p>👥 Up to {capacity} players</p>
          <p>◷ {available_slots} slots available</p>
        </div>

        <p className="mt-3 line-clamp-2 text-sm text-gray-500">{description}</p>

        <Link href={`/all-facilities/${_id}`} className="mt-4 block">
          <Button className="w-full bg-green-600 font-semibold text-white hover:bg-green-700">
            Book Now <ArrowRight />
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default AllFacilitesCardPage;
