"use client";

import { useGetAuthUserQuery, useGetPropertyQuery } from "@/state/api";
import { useParams } from "next/navigation";
import React, { useState } from "react";
import ApplicationModal from "../[id]/components/ApplicationModal";
import ContactSection from "../[id]/components/sections/ContactSection";
import PropertyOverviewSection from "../[id]/components/sections/PropertyOverviewSection";
import PropertyDetailsSection from "../[id]/components/sections/PropertyDetailsSection";
import PropertyLocationSection from "../[id]/components/sections/PropertyLocationSection";
import ImagePreviewsSection from "../[id]/components/sections/ImagePreviewsSection";



const SearchDetailPageView = () => {
  const { id } = useParams();
  const propertyId = Number(id);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: authUser } = useGetAuthUserQuery();
  const {
    data: property,
    isLoading,
    isError,
  } = useGetPropertyQuery(propertyId);
  return (
    <div>
      <ImagePreviewsSection images={property?.photoUrls || []} />
      <div className="flex flex-col md:flex-row justify-center gap-10 mx-10 md:w-2/3 md:mx-auto mt-16 mb-8">
        <div className="order-2 md:order-1">
          <PropertyOverviewSection
            property={property}
            isLoading={isLoading}
            isError={isError}
          />
          <PropertyDetailsSection
            isLoading={isLoading}
            isError={isError}
            property={property}
          />
        </div>

        <div className="order-1 md:order-2">
          <ContactSection onOpenModal={() => setIsModalOpen(true)} />
        </div>
      </div>
      <div className="flex flex-col gap-2 px-10 w-full">
        <PropertyLocationSection
          property={property}
          isLoading={isLoading}
          isError={isError}
        />
      </div>

      {authUser && (
        <ApplicationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          propertyId={propertyId}
        />
      )}
    </div>
  );
};

export default SearchDetailPageView;
