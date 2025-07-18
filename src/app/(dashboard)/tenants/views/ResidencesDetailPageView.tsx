"use client";

import Loading from "@/components/Loading";
import Header from "@/components/Header";

import {
  useGetAuthUserQuery,
  useGetLeasesQuery,
  useGetPaymentsQuery,
  useGetPropertyQuery,
} from "@/state/api";
import { useParams } from "next/navigation";
import { AlertCircle } from "lucide-react";
import ResidenceCard from "../residences/[id]/components/ResidenceCard";
import PaymentMethod from "../residences/[id]/components/PaymentMethod";
import BillingHistory from "../residences/[id]/components/BillingHistory";

const ResidencesDetailPageView = () => {
  const { id } = useParams();
  const { data: authUser } = useGetAuthUserQuery();

  const {
    data: property,
    isLoading: propertyLoading,
    error: propertyError,
  } = useGetPropertyQuery(Number(id), { skip: !id });

  const { data: leases, isLoading: leasesLoading } = useGetLeasesQuery(
    Number.parseInt(authUser?.cognitoInfo?.userId || "0"),
    {
      skip: !authUser?.cognitoInfo?.userId,
    }
  );

  const currentLease = leases?.find(
    (lease) => lease.propertyId === property?.id
  );

  const { data: payments, isLoading: paymentsLoading } = useGetPaymentsQuery(
    currentLease?.id || 0,
    {
      skip: !currentLease?.id,
    }
  );

  if (propertyLoading || leasesLoading || paymentsLoading) return <Loading />;

  if (!property || propertyError)
    return (
      <div className="dashboard-container">
        <div className="flex flex-col items-center justify-center py-12 bg-card border border-border rounded-xl shadow-md">
          <AlertCircle className="w-12 h-12 text-destructive mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Lỗi khi tải thông tin nơi ở
          </h3>
          <p className="text-muted-foreground text-center">
            Không thể tải chi tiết bất động sản. Vui lòng thử lại sau.
          </p>
        </div>
      </div>
    );

  return (
    <div className="dashboard-container">
      <Header
        title="Chi tiết nơi ở"
        subtitle="Xem thông tin chi tiết về bất động sản bạn đang thuê"
      />
      <div className="w-full mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {currentLease && (
            <ResidenceCard property={property} currentLease={currentLease} />
          )}
          <PaymentMethod />
        </div>
        <BillingHistory payments={payments || []} />
      </div>
    </div>
  );
};

export default ResidencesDetailPageView;
