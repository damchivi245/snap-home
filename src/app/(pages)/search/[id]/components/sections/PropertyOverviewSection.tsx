"use client";

import {
  MapPin,
  Star,
  CheckCircle2,
  BedIcon,
  BathIcon,
  CoinsIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const PropertyOverviewSection = ({
  property,
  isLoading,
  isError,
}: PropertySectionProps) => {
  if (isLoading)
    return (
      <div className="text-center py-8 text-muted-foreground">Đang tải...</div>
    );
  if (isError || !property) {
    return (
      <div className="text-center py-8 text-destructive">
        Không tìm thấy bất động sản hoặc có lỗi xảy ra.
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-xl shadow-md p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="text-sm text-muted-foreground mb-1">
          {property.location?.country} / {property.location?.state} /{" "}
          <span className="font-semibold text-foreground">
            {property.location?.city}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground my-4">
          {property.name}
        </h1>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <span className="flex items-center text-muted-foreground text-sm">
            <MapPin className="w-4 h-4 mr-2 text-primary" />
            {property.location?.address}, {property.location?.city},{" "}
            {property.location?.state}, {property.location?.country}
          </span>
          <div className="flex items-center gap-4">
            <span className="flex items-center text-primary">
              <Star className="w-4 h-4 mr-1 fill-current" />
              <span className="font-semibold">
                {property.averageRating.toFixed(1)}
              </span>{" "}
              <span className="text-muted-foreground ml-1">
                ({property.numberOfReviews} đánh giá)
              </span>
            </span>
            <Badge className="bg-green-100 text-green-800 border border-green-200">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              Đã xác minh
            </Badge>
          </div>
        </div>
      </div>

      <Separator className="my-6 bg-border" />

      {/* Details */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div className="flex flex-col items-center">
          <CoinsIcon />
          <div className="text-sm text-muted-foreground mb-1">
            Tiền thuê hàng tháng
          </div>
          <div className="font-bold text-lg text-foreground">
            {property.pricePerMonth.toLocaleString("vi-VN")}₫
          </div>
        </div>
        <div className="flex flex-col items-center">
          <BedIcon />
          <div className="text-sm text-muted-foreground mb-1">Phòng ngủ</div>
          <div className="font-bold text-lg text-foreground">
            {property.beds}
          </div>
        </div>
        <div className="flex flex-col items-center">
          <BathIcon />
          <div className="text-sm text-muted-foreground mb-1">Phòng tắm</div>
          <div className="font-bold text-lg text-foreground">
            {property.baths}
          </div>
        </div>
        <div>
          <div className="text-sm text-muted-foreground mb-1">Diện tích</div>
          <div className="font-bold text-lg text-foreground">
            {property.squareFeet.toLocaleString("vi-VN")} m²
          </div>
        </div>
      </div>

      <Separator className="my-6 bg-border" />

      {/* Summary */}
      <div className="mt-8">
        <h2 className="text-xl font-bold text-foreground mb-4">
          Giới thiệu về {property.name}
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          {property.description}
        </p>
      </div>
    </div>
  );
};

export default PropertyOverviewSection;
