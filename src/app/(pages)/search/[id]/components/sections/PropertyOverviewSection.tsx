"use client";

import {
  MapPin,
  Star,
  CheckCircle2,
  BedIcon,
  BathIcon,
  CoinsIcon,
  LandPlot,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Loading from "@/components/Loading";

const PropertyOverviewSection = ({
  property,
  isLoading,
  isError,
}: PropertySectionProps) => {
  if (isLoading)
    return (
      <div>
        <Loading />
      </div>
    );
  if (isError || !property) {
    return (
      <div className="py-8 text-center text-destructive">
        Không tìm thấy bất động sản hoặc có lỗi xảy ra.
      </div>
    );
  }

  return (
    <div className="p-6 border shadow-md bg-card border-border rounded-xl">
      {/* Header */}
      <div className="mb-6">
        <div className="mb-1 text-sm text-muted-foreground">
          {property.location?.country} / {property.location?.state} /{" "}
          <span className="font-semibold text-foreground">
            {property.location?.city}
          </span>
        </div>
        <h1 className="my-4 text-3xl font-bold sm:text-4xl text-foreground">
          {property.name}
        </h1>

        <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
          <span className="flex items-center text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 mr-2 text-primary" />
            {property.location?.address}, {property.location?.city},{" "}
            {property.location?.state}, {property.location?.country}
          </span>
          <div className="flex flex-col items-center gap-4">
            <span className="flex items-center text-primary">
              <Star className="w-4 h-4 mr-1 fill-current" />
              <span className="font-semibold">
                {property.averageRating.toFixed(1)}
              </span>{" "}
              <span className="ml-1 text-muted-foreground">
                ({property.numberOfReviews} đánh giá)
              </span>
            </span>
            <Badge className="text-green-800 bg-green-100 border border-green-200">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              Đã xác minh
            </Badge>
          </div>
        </div>
      </div>

      <Separator className="my-6 bg-border" />

      {/* Details */}
      <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
        <div className="flex flex-col items-center">
          <CoinsIcon className="text-primary size-6" />
          <div className="mb-1 text-sm text-muted-foreground">
            Thuê hàng tháng
          </div>
          <div className="text-lg font-bold text-foreground">
            {property.pricePerMonth.toLocaleString("vi-VN")}₫
          </div>
        </div>
        <div className="flex flex-col items-center">
          <BedIcon className="text-primary size-6" />
          <div className="mb-1 text-sm text-muted-foreground">Phòng ngủ</div>
          <div className="text-lg font-bold text-foreground">
            {property.beds}
          </div>
        </div>
        <div className="flex flex-col items-center">
          <BathIcon className="text-primary size-6" />
          <div className="mb-1 text-sm text-muted-foreground">Phòng tắm</div>
          <div className="text-lg font-bold text-foreground">
            {property.baths}
          </div>
        </div>
        <div className="flex flex-col items-center">
          <LandPlot className="text-primary size-6" />
          <div className="mb-1 text-sm text-muted-foreground">Diện tích</div>
          <div className="text-lg font-bold text-foreground">
            {property.squareFeet.toLocaleString("vi-VN")} m²
          </div>
        </div>
      </div>

      <Separator className="my-6 bg-border" />

      {/* Summary */}
      <div className="mt-8">
        <h2 className="mb-4 text-xl font-bold text-foreground">
          Giới thiệu về {property.name}
        </h2>
        <p className="leading-relaxed text-muted-foreground whitespace-pre-line">
          {property.description}
        </p>
      </div>
    </div>
  );
};

export default PropertyOverviewSection;
