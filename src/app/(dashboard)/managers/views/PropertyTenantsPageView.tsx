"use client";

import ImagePreviewsSection from "@/app/(pages)/search/[id]/components/sections/ImagePreviewsSection";
import PropertyDetailsSection from "@/app/(pages)/search/[id]/components/sections/PropertyDetailsSection";
import PropertyLocationSection from "@/app/(pages)/search/[id]/components/sections/PropertyLocationSection";
import PropertyOverviewSection from "@/app/(pages)/search/[id]/components/sections/PropertyOverviewSection";
import Loading from "@/components/Loading";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  useGetPaymentsQuery,
  useGetPropertyLeasesQuery,
  useGetPropertyQuery,
} from "@/state/api";
import {
  ArrowDownToLine,
  ArrowLeft,
  Check,
  Dot,
  Download,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import type { Lease, Payment } from "@/types/prismaTypes";
import { AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import TenantCard from "@/components/TenantCard";

const PropertyTenantsPageView = () => {
  const { id } = useParams();
  const propertyId = Number(id);

  const {
    data: property,
    isLoading: propertyLoading,
    error: propertyError,
  } = useGetPropertyQuery(propertyId);
  const {
    data: leases,
    isLoading: leasesLoading,
    error: leasesError,
  } = useGetPropertyLeasesQuery(propertyId);
  const {
    data: payments,
    isLoading: paymentsLoading,
    error: paymentsError,
  } = useGetPaymentsQuery(propertyId);

  if (propertyLoading || leasesLoading || paymentsLoading) return <Loading />;

  if (propertyError || leasesError || paymentsError || !property)
    return (
      <div className="dashboard-container">
        <div className="flex flex-col items-center justify-center py-12 bg-card border border-border rounded-xl shadow-md">
          <AlertCircle className="w-12 h-12 text-destructive mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Lỗi khi tải thông tin bất động sản
          </h3>
          <p className="text-muted-foreground text-center">
            Không thể tải chi tiết bất động sản hoặc danh sách người thuê. Vui
            lòng thử lại sau.
          </p>
        </div>
      </div>
    );

  const getCurrentMonthPaymentStatus = (
    leaseId: number
  ): "Đã thanh toán" | "Chưa thanh toán" => {
    const currentDate = new Date();
    const currentMonthPayment = payments?.find(
      (payment: Payment) =>
        payment.leaseId === leaseId &&
        new Date(payment.dueDate).getMonth() === currentDate.getMonth() &&
        new Date(payment.dueDate).getFullYear() === currentDate.getFullYear()
    );
    return currentMonthPayment?.paymentStatus === "Paid"
      ? "Đã thanh toán"
      : "Chưa thanh toán";
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="dashboard-container px-4 sm:px-6 lg:px-8 py-8">
        {/* Back to properties page */}
        <Link
          href="/managers/properties"
          className="inline-flex items-center mb-6 text-muted-foreground hover:text-primary transition-colors group"
          scroll={false}
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm sm:text-base">
            Quay lại danh sách căn hộ
          </span>
        </Link>

        {/* Property Details Sections */}
        <div className="mb-8 space-y-8">
          <ImagePreviewsSection images={property.photoUrls} />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <PropertyOverviewSection
                isError={propertyError}
                isLoading={propertyLoading}
                property={property}
              />
            </div>
            <div>
              <PropertyDetailsSection
                isError={propertyError}
                isLoading={propertyLoading}
                property={property}
              />
            </div>
          </div>
          <PropertyLocationSection
            isError={propertyError}
            isLoading={propertyLoading}
            property={property}
          />
        </div>

        {/* Tenants Section */}
        <div className="w-full max-w-7xl mx-auto">
          <div className="bg-card border border-border rounded-xl shadow-md overflow-hidden">
            {/* Header */}
            <div className="p-4 sm:p-6 border-b border-border bg-accent/30">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Users className="w-6 h-6 text-primary" />
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                    Tổng quan về người thuê
                  </h2>
                </div>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto border-border text-foreground hover:bg-accent hover:text-foreground flex items-center gap-2 bg-transparent"
                >
                  <Download className="w-4 h-4" />
                  <span>Tải xuống tất cả</span>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Quản lý và xem tất cả người thuê cho bất động sản này.
              </p>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6">
              {!leases || leases.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Users className="w-12 h-12 mx-auto mb-4" />
                  <p>Không tìm thấy người thuê nào cho bất động sản này.</p>
                </div>
              ) : (
                <>
                  {/* Mobile View - Cards */}
                  <div className="block lg:hidden space-y-4">
                    {leases.map((lease: Lease) => (
                      <TenantCard
                        key={lease.id}
                        lease={lease}
                        getCurrentMonthPaymentStatus={
                          getCurrentMonthPaymentStatus
                        }
                      />
                    ))}
                  </div>
                  {/* Desktop View - Table */}
                  <div className="hidden lg:block overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-accent/30">
                          <TableHead className="font-semibold text-foreground">
                            Người thuê
                          </TableHead>
                          <TableHead className="font-semibold text-foreground">
                            Thời gian thuê
                          </TableHead>
                          <TableHead className="font-semibold text-foreground">
                            Tiền thuê hàng tháng
                          </TableHead>
                          <TableHead className="font-semibold text-foreground">
                            Trạng thái tháng hiện tại
                          </TableHead>
                          <TableHead className="font-semibold text-foreground">
                            Liên hệ
                          </TableHead>
                          <TableHead className="font-semibold text-foreground">
                            <Dot />
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {leases.map((lease: Lease) => (
                          <TableRow
                            key={lease.id}
                            className="border-b border-border hover:bg-accent/20"
                          >
                            <TableCell className="py-4">
                              <div className="space-y-1">
                                <div className="font-semibold text-foreground">
                                  {lease.tenant.name}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {lease.tenant.email}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="py-4 text-muted-foreground">
                              <div className="space-y-1">
                                <div className="text-sm">
                                  {new Date(lease.startDate).toLocaleDateString(
                                    "vi-VN"
                                  )}
                                </div>
                                <div className="text-sm">
                                  đến{" "}
                                  {new Date(lease.endDate).toLocaleDateString(
                                    "vi-VN"
                                  )}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="py-4 font-semibold text-foreground">
                              {lease.rent.toLocaleString("vi-VN")}₫
                            </TableCell>
                            <TableCell className="py-4">
                              <Badge
                                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                                  getCurrentMonthPaymentStatus(lease.id) ===
                                  "Đã thanh toán"
                                    ? "bg-green-100 text-green-800 border border-green-200"
                                    : "bg-red-100 text-red-800 border border-red-200"
                                }`}
                              >
                                {getCurrentMonthPaymentStatus(lease.id) ===
                                  "Đã thanh toán" && (
                                  <Check className="w-3 h-3" />
                                )}
                                {getCurrentMonthPaymentStatus(lease.id)}
                              </Badge>
                            </TableCell>
                            <TableCell className="py-4 text-sm text-muted-foreground">
                              {lease.tenant.phoneNumber}
                            </TableCell>
                            <TableCell className="py-4">
                              <Button
                                variant="outline"
                                size="sm"
                                className="whitespace-nowrap border-border text-foreground hover:bg-accent hover:text-foreground flex items-center gap-2 bg-transparent"
                              >
                                <ArrowDownToLine className="w-4 h-4" />
                                Tải xuống hợp đồng
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyTenantsPageView;
