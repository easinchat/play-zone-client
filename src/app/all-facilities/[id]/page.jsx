import AllFacilitiesDetailsCard from "@/Components/AllFacilitiesDetailsCard";
import { notFound } from "next/navigation";
import React from "react";

const allFacilitiesDetailsPage = async ({ params }) => {
  const { id } = await params;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/all-facilities`,
  );
  const facilites = await res.json();
  console.log(facilites);

  const facility = facilites.find((fac) => fac._id === id);

  console.log("params", facility);

  if (!facility) {
    notFound();
  }
  return (
    <div className="container mx-auto px-4 md:px-8">
      <AllFacilitiesDetailsCard facility={facility}></AllFacilitiesDetailsCard>
    </div>
  );
};

export default allFacilitiesDetailsPage;
