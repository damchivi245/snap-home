/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { NAVBAR_HEIGHT } from "@/lib/constants";
import { useAppDispatch } from "@/state/redux";
import { useSearchParams } from "next/navigation";
import React, { useEffect } from "react";
import { cleanParams } from "@/lib/utils";
import { setFilters } from "@/state";
// import FiltersFull from "../components/FiltersFull";
import FiltersBar from "../components/FiltersBar";
import Map from "../components/Map";
import Listings from "../components/Listings";

const SearchPageView = () => {
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  // const isFiltersFullOpen = useAppSelector(
  //   (state) => state.global.isFiltersFullOpen
  // );

  useEffect(() => {
    const initialFilters = Array.from(searchParams.entries()).reduce(
      (acc: any, [key, value]) => {
        if (key === "priceRange" || key === "squareFeet") {
          acc[key] = value.split(",").map((v) => (v === "" ? null : Number(v)));
        } else if (key === "coordinates") {
          acc[key] = value.split(",").map(Number);
        } else {
          acc[key] = value === "any" ? null : value;
        }

        return acc;
      },
      {}
    );

    const cleanedFilters = cleanParams(initialFilters);
    dispatch(setFilters(cleanedFilters));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      className="w-full h-full mx-auto px-5 flex flex-col"
      style={{
        height: `calc(100vh - ${NAVBAR_HEIGHT}px)`,
      }}
    >
      <FiltersBar />
      <div className="flex flex-col md:flex-row justify-between flex-1 overflow-hidden gap-3 mb-5">
        {/* <div
          className={`h-full overflow-auto transition-all duration-300 ease-in-out ${
            isFiltersFullOpen
              ? "w-3/12 opacity-100 visible"
              : "w-0 opacity-0 invisible"
          }`}
        > */}
        {/* <FiltersFull /> */}
        {/* </div> */}
        <Map />
        <div className="basis-7xl md:basis-lg overflow-y-auto">
          <Listings />
        </div>
      </div>
    </div>
  );
};

export default SearchPageView;
