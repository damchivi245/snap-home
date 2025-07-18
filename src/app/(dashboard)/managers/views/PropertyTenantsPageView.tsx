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
import { Card, CardContent } from "@/components/ui/card";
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
  Download,
  Phone,
  Mail,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Lease } from "@/types/prismaTypes";

const PropertyTenantsPageView = () => {
  const { id } = useParams();
  const propertyId = Number(id);

  const { data: property, isLoading: propertyLoading } =
    useGetPropertyQuery(propertyId);
  const { data: leases, isLoading: leasesLoading } =
    useGetPropertyLeasesQuery(propertyId);
  const { data: payments, isLoading: paymentsLoading } =
    useGetPaymentsQuery(propertyId);

  if (propertyLoading || leasesLoading || paymentsLoading) return <Loading />;

  const getCurrentMonthPaymentStatus = (leaseId: number) => {
    const currentDate = new Date();
    const currentMonthPayment = payments?.find(
      (payment) =>
        payment.leaseId === leaseId &&
        new Date(payment.dueDate).getMonth() === currentDate.getMonth() &&
        new Date(payment.dueDate).getFullYear() === currentDate.getFullYear()
    );
    return currentMonthPayment?.paymentStatus || "Not Paid";
  };

  // Mobile card component for tenant information
  const TenantCard = ({ lease }: { lease: Lease }) => (
    <Card className="mb-4">
      <CardContent className="p-4 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="space-y-1">
            <h3 className="font-semibold text-lg">{lease.tenant.name}</h3>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Mail className="w-4 h-4" />
              <span>{lease.tenant.email}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Phone className="w-4 h-4" />
              <span>{lease.tenant.phoneNumber}</span>
            </div>
          </div>
          <div className="flex flex-col items-start sm:items-end gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1 ${
                getCurrentMonthPaymentStatus(lease.id) === "Paid"
                  ? "bg-green-100 text-green-800 border border-green-300"
                  : "bg-red-100 text-red-800 border border-red-300"
              }`}
            >
              {getCurrentMonthPaymentStatus(lease.id) === "Paid" && (
                <Check className="w-3 h-3" />
              )}
              {getCurrentMonthPaymentStatus(lease.id)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t">
          <div>
            <p className="text-sm text-gray-500 mb-1">Lease Period</p>
            <p className="text-sm font-medium">
              {new Date(lease.startDate).toLocaleDateString()} -{" "}
              {new Date(lease.endDate).toLocaleDateString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Monthly Rent</p>
            <p className="text-sm font-medium">${lease.rent.toFixed(2)}</p>
          </div>
        </div>

        <Button
          variant="outline"
          className="w-full sm:w-auto bg-transparent"
          size="sm"
        >
          <ArrowDownToLine className="w-4 h-4 mr-2" />
          Download Agreement
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50 ">
      <div className="dashboard-container px-4 sm:px-6 lg:px-8 py-4">
        {/* Back to properties page */}
        <Link
          href="/managers/properties"
          className="inline-flex items-center mb-6 text-gray-600 hover:text-primary-600 transition-colors"
          scroll={false}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          <span className="text-sm sm:text-base">Back to Properties</span>
        </Link>
        {/* Image Previews - Responsive */}
        <div className="mb-8">
          <ImagePreviewsSection images={property.photoUrls} />
        </div>

        {/* Property Details - Responsive Layout */}
        <div className="flex flex-col gap-8 mb-12">
          <div className="w-full max-w-4xl mx-auto px-4">
            <PropertyOverviewSection propertyId={propertyId} />
            <PropertyDetailsSection propertyId={propertyId} />
          </div>

          <div className="w-full px-4">
            <PropertyLocationSection propertyId={propertyId} />
          </div>
        </div>

        {/* Tenants Section */}
        <div className="w-full max-w-7xl mx-auto">
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            {/* Header */}
            <div className="p-4 sm:p-6 border-b bg-gray-50/50">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-2">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Tenants Overview
                  </h2>
                  <p className="text-sm text-gray-600">
                    Manage and view all tenants for this property.
                  </p>
                </div>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto bg-transparent"
                >
                  <Download className="w-4 h-4 mr-2" />
                  <span>Download All</span>
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6">
              {!leases || leases.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500">
                    No tenants found for this property.
                  </p>
                </div>
              ) : (
                <>
                  {/* Mobile View - Cards */}
                  <div className="block lg:hidden space-y-4">
                    {leases.map((lease) => (
                      <TenantCard key={lease.id} lease={lease} />
                    ))}
                  </div>

                  {/* Desktop View - Table */}
                  <div className="hidden lg:block overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-gray-50/50">
                          <TableHead className="font-semibold">
                            Tenant
                          </TableHead>
                          <TableHead className="font-semibold">
                            Lease Period
                          </TableHead>
                          <TableHead className="font-semibold">
                            Monthly Rent
                          </TableHead>
                          <TableHead className="font-semibold">
                            Current Month Status
                          </TableHead>
                          <TableHead className="font-semibold">
                            Contact
                          </TableHead>
                          <TableHead className="font-semibold">
                            Action
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {leases.map((lease) => (
                          <TableRow
                            key={lease.id}
                            className="hover:bg-gray-50/50"
                          >
                            <TableCell className="py-4">
                              <div className="space-y-1">
                                <div className="font-semibold text-gray-900">
                                  {lease.tenant.name}
                                </div>
                                <div className="text-sm text-gray-500">
                                  {lease.tenant.email}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="py-4">
                              <div className="space-y-1">
                                <div className="text-sm">
                                  {new Date(
                                    lease.startDate
                                  ).toLocaleDateString()}
                                </div>
                                <div className="text-sm text-gray-500">
                                  to{" "}
                                  {new Date(lease.endDate).toLocaleDateString()}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="py-4 font-semibold">
                              ${lease.rent.toFixed(2)}
                            </TableCell>
                            <TableCell className="py-4">
                              <span
                                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                                  getCurrentMonthPaymentStatus(lease.id) ===
                                  "Paid"
                                    ? "bg-green-100 text-green-800 border border-green-300"
                                    : "bg-red-100 text-red-800 border border-red-300"
                                }`}
                              >
                                {getCurrentMonthPaymentStatus(lease.id) ===
                                  "Paid" && <Check className="w-3 h-3" />}
                                {getCurrentMonthPaymentStatus(lease.id)}
                              </span>
                            </TableCell>
                            <TableCell className="py-4 text-sm">
                              {lease.tenant.phoneNumber}
                            </TableCell>
                            <TableCell className="py-4">
                              <Button
                                variant="outline"
                                size="sm"
                                className="whitespace-nowrap bg-transparent"
                              >
                                <ArrowDownToLine className="w-4 h-4 mr-1" />
                                Download Agreement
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
