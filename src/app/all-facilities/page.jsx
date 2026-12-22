"use client";

import AllFacilitesCardPage from "@/Components/AllFacilitesCard";
import { useEffect, useState } from "react";

const AllFacilities = () => {
  const [facilities, setFacilities] = useState([]);
  const [page, setPage] = useState(1);
  const [totalFacilities, setTotalFacilities] = useState(0);
  const limit = 9;

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/all-facilities?page=${page}`)
      .then((res) => res.json())
      .then((data) => {
        setFacilities(data.result);
        setTotalFacilities(data.totalFacilities);
      });
  }, [page]);
  const totalPages = Math.ceil(totalFacilities / limit);

  return (
    <div className="container mx-auto px-4 md:px-8">
      <div className="py-5">
        <h2 className="font-bold text-4xl ">All Facilities</h2>
        <p>
          Browse <span className="font-bold">{facilities.length}</span> sports
          venues available for booking
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {facilities.map((facilite) => (
          <AllFacilitesCardPage
            key={facilite._id}
            facilitie={facilite}
          ></AllFacilitesCardPage>
        ))}
      </div>
      {/* Pagination */}
      <div className="flex justify-center gap-2 my-8">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => setPage(index + 1)}
            className={`px-4 py-2 rounded border ${
              page === index + 1
                ? "bg-blue-600 text-white"
                : "bg-white text-black"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AllFacilities;
