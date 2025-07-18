"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Check, ArrowDownToLine } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Lease } from "@/types/prismaTypes";

interface TenantCardProps {
  lease: Lease;
  getCurrentMonthPaymentStatus: (
    leaseId: number
  ) => "Đã thanh toán" | "Chưa thanh toán";
}

const TenantCard = ({
  lease,
  getCurrentMonthPaymentStatus,
}: TenantCardProps) => {
  const paymentStatus = getCurrentMonthPaymentStatus(lease.id);

  return (
    <Card className="bg-card border border-border rounded-xl shadow-md">
      <CardContent className="p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-semibold text-xl text-foreground">
              {lease.tenant.name}
            </h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="w-4 h-4 text-primary" />
              <span>{lease.tenant.email}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Phone className="w-4 h-4 text-primary" />
              <span>{lease.tenant.phoneNumber}</span>
            </div>
          </div>
          <Badge
            className={`px-3 py-1.5 rounded-full text-sm font-semibold inline-flex items-center gap-1 ${
              paymentStatus === "Đã thanh toán"
                ? "bg-green-100 text-green-800 border border-green-200"
                : "bg-red-100 text-red-800 border border-red-200"
            }`}
          >
            {paymentStatus === "Đã thanh toán" && <Check className="w-3 h-3" />}
            {paymentStatus}
          </Badge>
        </div>

        <Separator className="my-4 bg-border" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Thời gian thuê</p>
            <p className="text-sm font-medium text-foreground">
              {new Date(lease.startDate).toLocaleDateString("vi-VN")} -{" "}
              {new Date(lease.endDate).toLocaleDateString("vi-VN")}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">
              Tiền thuê hàng tháng
            </p>
            <p className="text-sm font-medium text-foreground">
              {lease.rent.toLocaleString("vi-VN")}₫
            </p>
          </div>
        </div>

        <div className="pt-4">
          <Button
            variant="outline"
            className="w-full sm:w-auto border-border text-foreground hover:bg-accent hover:text-foreground flex items-center gap-2 bg-transparent"
            size="sm"
          >
            <ArrowDownToLine className="w-4 h-4" />
            <span>Tải xuống hợp đồng</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default TenantCard;
