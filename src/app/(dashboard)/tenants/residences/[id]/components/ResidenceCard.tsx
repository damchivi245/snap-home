"use client";

import {
  MapPin,
  User,
  Download,
  Calendar,
  DollarSign,
  CheckCircle2,
} from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import type { Lease, Property } from "@/types/prismaTypes";
import { useState } from "react";

const ResidenceCard = ({
  property,
  currentLease,
}: {
  property: Property;
  currentLease: Lease;
}) => {
  const [imgSrc, setImgSrc] = useState(
    property.photoUrls?.[0] || "/placeholder.svg?height=128&width=128"
  );
  console.log("currentLease", currentLease);
  console.log("property", property);

  return (
    <div className="flex flex-col justify-between flex-1 p-6 overflow-hidden border shadow-md bg-card border-border rounded-xl">
      {/* Header */}
      <div className="flex flex-col gap-5 mb-6 sm:flex-row">
        <div className="relative flex-shrink-0">
          <Image
            src={imgSrc || "/placeholder.svg"}
            alt={property.name}
            width={128}
            height={128}
            className="object-cover w-32 h-32 border rounded-xl border-border"
            onError={() => setImgSrc("/placeholder.svg?height=128&width=128")}
          />
          <Badge className="absolute px-3 py-1 text-xs font-semibold text-white bg-green-500 rounded-full shadow-sm top-2 left-2">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Đang thuê
          </Badge>
        </div>
        <div className="flex flex-col justify-between flex-1">
          <div>
            <h2 className="mb-2 text-2xl font-bold text-foreground">
              {property.name}
            </h2>
            <div className="flex items-center text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 mr-2 text-primary" />
              <span>
                {property.location.city}, {property.location.country}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4">
            <DollarSign className="w-5 h-5 text-primary" />
            <span className="text-2xl font-bold text-foreground">
              {property.pricePerMonth.toLocaleString("vi-VN")}₫
            </span>
            <span className="text-sm text-muted-foreground">/tháng</span>
          </div>
        </div>
      </div>

      {/* Dates */}
      <div>
        <Separator className="my-4 bg-border" />
        <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground">
          <div className="flex flex-col items-start justify-center gap-2">
            <div className="flex gap-1">
              <Calendar className="w-4 h-4 text-primary" />
              <p>Ngày bắt đầu:</p>
            </div>

            <p className="font-semibold text-foreground">
              {new Date(currentLease.startDate).toLocaleDateString("vi-VN")}
            </p>
          </div>
          <div className="flex flex-col items-start justify-center gap-2">
            <div className="flex gap-1">
              <Calendar className="w-4 h-4 text-primary" />{" "}
              <span>Ngày kết thúc:</span>
            </div>

            <span className="font-semibold text-foreground">
              {new Date(currentLease.endDate).toLocaleDateString("vi-VN")}
            </span>
          </div>
          <div className="flex flex-col items-start justify-center gap-2">
            <div className="flex gap-1">
              {" "}
              <Calendar className="w-4 h-4 text-primary" />
              <span>Thanh toán tiếp theo:</span>
            </div>

            <p className="font-semibold text-foreground">
              {new Date(
                new Date(currentLease.startDate).setMonth(
                  new Date(currentLease.startDate).getMonth() + 1
                )
              ).toLocaleDateString("vi-VN")}
            </p>
          </div>
        </div>
        <Separator className="my-4 bg-border" />
      </div>

      {/* Buttons */}
      <div className="flex flex-col justify-end w-full gap-3 sm:flex-row">
        <Button
          variant="outline"
          className="flex items-center gap-2 bg-transparent border-border text-foreground hover:bg-accent hover:text-foreground"
        >
          <User className="w-4 h-4" />
          <span>Liên hệ Quản lý</span>
        </Button>
        <Button
          variant="default"
          className="flex items-center gap-2 bg-primary hover:bg-primary-500 text-primary-foreground"
        >
          <Download className="w-4 h-4" />
          <span>Tải hợp đồng</span>
        </Button>
      </div>
    </div>
  );
};

export default ResidenceCard;
