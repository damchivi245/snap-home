"use client";

import type React from "react";

import {
  Mail,
  MapPin,
  PhoneCall,
  Calendar,
  DollarSign,
  User,
  Clock,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Application } from "@/types/prismaTypes";

interface ApplicationCardProps {
  application: Application;
  userType: "manager" | "renter";
  children?: React.ReactNode;
}

const ApplicationCard = ({
  application,
  userType,
  children,
}: ApplicationCardProps) => {
  const [imgSrc, setImgSrc] = useState(
    application.property.photoUrls?.[0] ||
      "/placeholder.svg?height=150&width=200"
  );

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "Approved":
        return {
          label: "Đã duyệt",
          bgColor: "bg-green-100",
          textColor: "text-green-800",
          borderColor: "border-green-200",
          iconColor: "text-green-600",
        };
      case "Denied":
        return {
          label: "Từ chối",
          bgColor: "bg-red-100",
          textColor: "text-red-800",
          borderColor: "border-red-200",
          iconColor: "text-red-600",
        };
      default:
        return {
          label: "Chờ duyệt",
          bgColor: "bg-yellow-100",
          textColor: "text-yellow-800",
          borderColor: "border-yellow-200",
          iconColor: "text-yellow-600",
        };
    }
  };

  const statusConfig = getStatusConfig(application.status);
  const contactPerson =
    userType === "manager" ? application.tenant : application.manager;

  return (
    <div className="mb-6 overflow-hidden transition-all duration-300 border shadow-md bg-card border-border rounded-2xl hover:shadow-lg">
      <div className="p-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Property Info Section */}
          <div className="lg:col-span-5">
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={imgSrc || "/placeholder.svg"}
                  alt={application.property.name}
                  width={200}
                  height={150}
                  className="object-cover w-full sm:w-[200px] h-[150px] hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 200px"
                  onError={() =>
                    setImgSrc("/placeholder.svg?height=150&width=200")
                  }
                />
                {/* Property type badge */}
                <div className="absolute px-2 py-1 text-xs font-medium rounded-lg top-3 left-3 bg-primary text-primary-foreground">
                  {application.property.propertyType}
                </div>
              </div>

              <div className="flex flex-col justify-between flex-1">
                <div>
                  <h2 className="mb-3 text-xl font-bold text-foreground line-clamp-2">
                    {application.property.name}
                  </h2>
                  <div className="flex items-center mb-4 text-muted-foreground">
                    <MapPin className="w-4 h-4 mr-2 text-primary" />
                    <span className="text-sm">
                      {application.property.location.city},{" "}
                      {application.property.location.country}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-primary" />
                  <span className="text-2xl font-bold text-foreground">
                    {application.property.pricePerMonth.toLocaleString("vi-VN")}
                    ₫
                  </span>
                  <span className="text-sm text-muted-foreground">/tháng</span>
                </div>
              </div>
            </div>
          </div>

          {/* Status & Dates Section */}
          <div className="lg:col-span-4">
            <div className="h-full p-4 bg-accent/30 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-muted-foreground">
                  Trạng thái đơn
                </span>
                <div
                  className={`px-3 py-1.5 rounded-full text-sm font-semibold ${statusConfig.bgColor} ${statusConfig.textColor} ${statusConfig.borderColor} border`}
                >
                  {statusConfig.label}
                </div>
              </div>

              <div className="space-y-3">
                {application.lease && (
                  <>
                    <div className="flex items-center justify-between py-2 border-b border-border">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="text-sm text-muted-foreground">
                          Ngày bắt đầu
                        </span>
                      </div>
                      <span className="text-sm font-medium text-foreground">
                        {new Date(
                          application.lease.startDate
                        ).toLocaleDateString("vi-VN")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-border">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="text-sm text-muted-foreground">
                          Ngày kết thúc
                        </span>
                      </div>
                      <span className="text-sm font-medium text-foreground">
                        {new Date(application.lease.endDate).toLocaleDateString(
                          "vi-VN"
                        )}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary" />
                        <span className="text-sm text-muted-foreground">
                          Thanh toán tiếp theo
                        </span>
                      </div>
                      <span className="text-sm font-medium text-foreground">
                        {new Date(
                          new Date(application.applicationDate).setMonth(
                            new Date(application.applicationDate).getMonth() + 1
                          )
                        ).toLocaleDateString("vi-VN")}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Contact Person Section */}
          <div className="lg:col-span-3">
            <div className="h-full p-4 bg-accent/20 rounded-xl">
              <div className="flex items-center gap-2 mb-4">
                <User className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-foreground">
                  {userType === "manager" ? "Khách thuê" : "Quản lý"}
                </h3>
              </div>

              <div className="flex items-start gap-3">
                <div className="relative">
                  <User />
                  <div className="absolute w-4 h-4 bg-green-500 border-2 rounded-full -bottom-1 -right-1 border-background"></div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="mb-3 font-semibold truncate text-foreground">
                    {contactPerson.name}
                  </div>
                  <div className="space-y-2">
                    <a
                      href={`tel:${
                        application.phoneNumber || contactPerson.phoneNumber
                      }`}
                      className="flex items-center gap-2 text-sm transition-colors text-primary hover:text-primary-500 group"
                    >
                      <PhoneCall className="w-4 h-4 transition-transform group-hover:scale-110" />
                      <span className="truncate">
                        {application.phoneNumber || contactPerson.phoneNumber}
                      </span>
                    </a>
                    <a
                      href={`mailto:${contactPerson.email}`}
                      className="flex items-center gap-2 text-sm transition-colors text-primary hover:text-primary-500 group"
                    >
                      <Mail className="w-4 h-4 transition-transform group-hover:scale-110" />
                      <span className="truncate">{contactPerson.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Children Section */}
      {children && <div className="border-t border-border">{children}</div>}
    </div>
  );
};

export default ApplicationCard;
