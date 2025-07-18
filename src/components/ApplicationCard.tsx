"use client";

import type React from "react";

import {
  Mail,
  MapPin,
  PhoneCall,
  Calendar,
  DollarSign,
  User,
  Building,
  Clock,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface ApplicationCardProps {
  application: {
    property: {
      name: string;
      photoUrls?: string[];
      location: {
        city: string;
        country: string;
      };
      pricePerMonth: number;
    };
    status: "Approved" | "Denied" | "Pending";
    lease?: {
      startDate: string;
      endDate: string;
      nextPaymentDate: string;
    };
    tenant: {
      name: string;
      phoneNumber: string;
      email: string;
    };
    manager: {
      name: string;
      phoneNumber: string;
      email: string;
    };
  };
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
    <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 mb-6">
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Property Info Section */}
          <div className="lg:col-span-5">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative overflow-hidden rounded-xl flex-shrink-0">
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
                <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-2 py-1 rounded-lg text-xs font-medium">
                  <Building className="w-3 h-3 inline mr-1" />
                  Bất động sản
                </div>
              </div>

              <div className="flex flex-col justify-between flex-1">
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
                    {application.property.name}
                  </h2>
                  <div className="flex items-center text-muted-foreground mb-4">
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
                  <span className="text-muted-foreground text-sm">/tháng</span>
                </div>
              </div>
            </div>
          </div>

          {/* Status & Dates Section */}
          <div className="lg:col-span-4">
            <div className="bg-accent/30 rounded-xl p-4 h-full">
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
                          application.lease.nextPaymentDate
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
            <div className="bg-accent/20 rounded-xl p-4 h-full">
              <div className="flex items-center gap-2 mb-4">
                <User className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-foreground">
                  {userType === "manager" ? "Khách thuê" : "Quản lý"}
                </h3>
              </div>

              <div className="flex items-start gap-3">
                <div className="relative">
                  <User />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background"></div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-foreground mb-3 truncate">
                    {contactPerson.name}
                  </div>
                  <div className="space-y-2">
                    <a
                      href={`tel:${contactPerson.phoneNumber}`}
                      className="flex items-center gap-2 text-sm text-primary hover:text-primary-500 transition-colors group"
                    >
                      <PhoneCall className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span className="truncate">
                        {contactPerson.phoneNumber}
                      </span>
                    </a>
                    <a
                      href={`mailto:${contactPerson.email}`}
                      className="flex items-center gap-2 text-sm text-primary hover:text-primary-500 transition-colors group"
                    >
                      <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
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
