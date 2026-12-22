"use client";

import Image from "next/image";
import Link from "next/link";
import { Button, Card } from "@heroui/react";

const ManageFacilityCard = ({ facility }) => {
  const {
    _id,
    name,
    facility_type,
    image,
    location,
    price_per_hour,
    capacity,
    available_slots,
  } = facility;

  return (
    <Card className="overflow-hidden border border-default-200">
      <div className="relative h-48 w-full">
        <Image src={image} alt={name} fill className="object-cover" />
      </div>

      <Card.Content className="p-4 space-y-3">
        <div className="flex justify-between items-start gap-2">
          <div>
            <h2 className="text-lg font-bold">{name}</h2>
            <p className="text-sm text-default-500">{facility_type}</p>
          </div>

          <span className="text-sm font-semibold text-primary">
            ${price_per_hour}/hr
          </span>
        </div>

        <p className="text-sm text-default-500">Location: {location}</p>

        <div className="flex justify-between text-sm">
          <span>Capacity: {capacity}</span>
          <span>Available Slots: {available_slots}</span>
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            as={Link}
            href={`/manage-facilities/${_id}`}
            variant="bordered"
            className="flex-1"
          >
            Update
          </Button>
        </div>
      </Card.Content>
    </Card>
  );
};

export default ManageFacilityCard;
