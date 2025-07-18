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
  property: Property,
  currentLease: Lease,
}) => {
  const [imgSrc, setImgSrc] = useState(
    property.photoUrls?.[0] || "/placeholder.svg?height=128&width=128"
  );

  return (
    <div className="bg-card border border-border rounded-xl shadow-md overflow-hidden p-6 flex-1 flex flex-col justify-between">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-5 mb-6">
        <div className="relative flex-shrink-0">
          <Image
            src={imgSrc || "/placeholder.svg"}
            alt={property.name}
            width={128}
            height={128}
            className="w-32 h-32 object-cover rounded-xl border border-border"
            onError={() => setImgSrc("/placeholder.svg?height=128&width=128")}
          />
          <Badge className="absolute top-2 left-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Đang thuê
          </Badge>
        </div>
        <div className="flex flex-col justify-between flex-1">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              {property.name}
            </h2>
            <div className="flex items-center text-muted-foreground text-sm">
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
            <span className="text-muted-foreground text-sm">/tháng</span>
          </div>
        </div>
      </div>

      {/* Dates */}
      <div>
        <Separator className="my-4 bg-border" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            <span>Ngày bắt đầu:</span>
            <span className="font-semibold text-foreground">
              {new Date(currentLease.startDate).toLocaleDateString("vi-VN")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            <span>Ngày kết thúc:</span>
            <span className="font-semibold text-foreground">
              {new Date(currentLease.endDate).toLocaleDateString("vi-VN")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            <span>Thanh toán tiếp theo:</span>
            <span className="font-semibold text-foreground">
              {new Date(currentLease.nextPaymentDate).toLocaleDateString(
                "vi-VN"
              )}
            </span>
          </div>
        </div>
        <Separator className="my-4 bg-border" />
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-end gap-3 w-full">
        <Button
          variant="outline"
          className="border-border text-foreground hover:bg-accent hover:text-foreground flex items-center gap-2 bg-transparent"
        >
          <User className="w-4 h-4" />
          <span>Liên hệ Quản lý</span>
        </Button>
        <Button
          variant="default"
          className="bg-primary hover:bg-primary-500 text-primary-foreground flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          <span>Tải hợp đồng</span>
        </Button>
      </div>
    </div>
  );
};

export default ResidenceCard;
