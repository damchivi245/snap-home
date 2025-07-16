"use client";

import { useGetAuthUserQuery } from "@/state/api";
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

  return (
    <div>
      <ImagePreviewsSection
        images={["/images/singlelisting-2.jpg", "/images/singlelisting-3.jpg"]}
      />
      <div className="flex flex-col md:flex-row justify-center gap-10 mx-10 md:w-2/3 md:mx-auto mt-16 mb-8">
        <div className="order-2 md:order-1">
          <PropertyOverviewSection propertyId={propertyId} />
          <PropertyDetailsSection propertyId={propertyId} />
        </div>

        <div className="order-1 md:order-2">
          <ContactSection onOpenModal={() => setIsModalOpen(true)} />
        </div>
      </div>
      <div className="flex flex-col gap-2 px-10 w-full">
        <PropertyLocationSection propertyId={propertyId} />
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
