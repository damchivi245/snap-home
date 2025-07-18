"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowDownToLineIcon, Check, FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Payment } from "@/types/prismaTypes";

const BillingHistory = ({ payments }: { payments: Payment[] }) => {
  return (
    <div className="mt-8 bg-card border border-border rounded-xl shadow-md overflow-hidden p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Lịch sử thanh toán
          </h2>
          <p className="text-muted-foreground">
            Tải xuống các hóa đơn và chi tiết sử dụng trước đây của bạn.
          </p>
        </div>
        <Button
          variant="outline"
          className="border-border text-foreground hover:bg-accent hover:text-foreground flex items-center gap-2 mt-4 sm:mt-0 bg-transparent"
        >
          <Download className="w-4 h-4" />
          <span>Tải xuống tất cả</span>
        </Button>
      </div>
      <Separator className="mb-4 bg-border" />
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-accent/30">
              <TableHead className="text-foreground">Hóa đơn</TableHead>
              <TableHead className="text-foreground">Trạng thái</TableHead>
              <TableHead className="text-foreground">Ngày thanh toán</TableHead>
              <TableHead className="text-foreground">Số tiền</TableHead>
              <TableHead className="text-foreground">Hành động</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payments.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-center text-muted-foreground py-8"
                >
                  Không có lịch sử thanh toán nào.
                </TableCell>
              </TableRow>
            ) : (
              payments.map((payment) => (
                <TableRow
                  key={payment.id}
                  className="h-16 border-b border-border"
                >
                  <TableCell className="font-medium text-foreground">
                    <div className="flex items-center">
                      <FileText className="w-4 h-4 mr-2 text-primary" />
                      Hóa đơn #{payment.id} -{" "}
                      {new Date(payment.paymentDate).toLocaleString("vi-VN", {
                        month: "short",
                        year: "numeric",
                      })}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                        payment.paymentStatus === "Paid"
                          ? "bg-green-100 text-green-800 border-green-200"
                          : "bg-yellow-100 text-yellow-800 border-yellow-200"
                      }`}
                    >
                      {payment.paymentStatus === "Paid" ? (
                        <Check className="w-3 h-3 inline-block mr-1" />
                      ) : null}
                      {payment.paymentStatus === "Paid"
                        ? "Đã thanh toán"
                        : "Chờ xử lý"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(payment.paymentDate).toLocaleDateString("vi-VN")}
                  </TableCell>
                  <TableCell className="font-semibold text-foreground">
                    {payment.amountPaid.toLocaleString("vi-VN")}₫
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="outline"
                      className="border-border text-foreground hover:bg-accent hover:text-foreground flex items-center gap-2 bg-transparent"
                    >
                      <ArrowDownToLineIcon className="w-4 h-4" />
                      <span>Tải xuống</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default BillingHistory;
