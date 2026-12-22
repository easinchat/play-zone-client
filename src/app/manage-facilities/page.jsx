import ManageFacilityCard from "@/Components/ManageFacilityCard";
import { auth } from "@/lib/auth";
import { Button } from "@heroui/react";

import { headers } from "next/headers";
import React from "react";

const ManageFacilitiesPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const user = session?.user;
  console.log(user);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/facilities?email=${user?.email}`,
  );
  const facilities = await res.json();
  console.log(facilities);
  return (
    <div className="container mx-auto px-4 md:px-8">
      <div className="my-8">
        <h2 className="font-bold text-4xl ">Manage Facilities</h2>
        <p>View and manage all your facility bookings</p>
      </div>
      {facilities.length === 0 ? (
        <div className="mx-auto text-center border border-gray-300 p-10">
          <div>
            <h2 className="text-2xl font-bold">No Facilities Found!</h2>

            <p className="mt-2 text-gray-500">
              You haven't added any facilities yet. Start by adding your first
              facility.
            </p>
          </div>

          <a href="/add-facilities" className="mt-5 inline-block">
            <Button>Go to Add Facility</Button>
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 ">
          {facilities.map((facility) => (
            <ManageFacilityCard
              key={facility._id}
              facility={facility}
            ></ManageFacilityCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageFacilitiesPage;
