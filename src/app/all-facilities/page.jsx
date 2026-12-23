"use client";

import AllFacilitesCardPage from "@/Components/AllFacilitesCard";
import { useEffect, useState } from "react";
import { Search, ListFilter, ArrowUp, ArrowDown } from "lucide-react";
const AllFacilities = () => {
  const [facilities, setFacilities] = useState([]);
  const [page, setPage] = useState(1);
  const [totalFacilities, setTotalFacilities] = useState(0);
  const limit = 9;

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/all-facilities?page=${page}&search=${search}`,
    )
      .then((res) => res.json())
      .then((data) => {
        setFacilities(data.result);
        setTotalFacilities(data.totalFacilities);
      });
  }, [page, search]);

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

      {/* Search and Filter Section */}
      <div className="my-6 bg-white border border-gray-300 rounded-2xl p-4 shadow-sm">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Input */}
          <div className="flex items-center border border-gray-300 rounded-xl px-3 flex-1">
            <Search size={18} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search by facility name..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2.5 outline-none text-sm"
            />
          </div>
          {search && (
            <button
              onClick={() => {
                setSearch("");
                setPage(1);
              }}
              className="btn border-none"
            >
              Clear Search
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {facilities.length > 0 ? (
          facilities.map((facilite) => (
            <AllFacilitesCardPage key={facilite._id} facilitie={facilite} />
          ))
        ) : (
          <div className="col-span-full text-center py-16">
            <h2 className="text-2xl font-bold">No Facilities Found!</h2>
            <p className="text-gray-500 mt-2">
              No facility matches your search. Try another name.
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalFacilities > 0 && (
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
      )}
    </div>
  );
};

export default AllFacilities;
