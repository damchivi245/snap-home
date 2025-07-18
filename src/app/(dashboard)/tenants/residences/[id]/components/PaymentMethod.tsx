"use client";

import { CreditCard, Edit, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const PaymentMethod = () => {
  return (
    <div className="bg-card border border-border rounded-xl shadow-md overflow-hidden p-6 flex-1">
      <h2 className="text-2xl font-bold text-foreground mb-2">
        Phương thức thanh toán
      </h2>
      <p className="text-muted-foreground mb-6">
        Thay đổi cách bạn thanh toán cho gói dịch vụ của mình.
      </p>

      <div className="border border-border rounded-lg p-6 bg-accent/20">
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
          {/* Card Info */}
          <div className="w-36 h-20 bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center rounded-md shadow-lg flex-shrink-0">
            <span className="text-white text-2xl font-bold">VISA</span>
          </div>
          <div className="flex flex-col justify-between flex-1 w-full">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-lg font-semibold text-foreground">
                  Visa kết thúc vào 2024
                </h3>
                <Badge
                  variant="secondary"
                  className="bg-primary/10 text-primary border border-primary/20"
                >
                  Mặc định
                </Badge>
              </div>
              <div className="text-sm text-muted-foreground flex items-center">
                <CreditCard className="w-4 h-4 mr-2 text-primary" />
                <span>Hết hạn • 26/06/2024</span>
              </div>
            </div>
            <div className="text-sm text-muted-foreground flex items-center">
              <Mail className="w-4 h-4 mr-2 text-primary" />
              <span>billing@snaphome.vn</span>
            </div>
          </div>
        </div>
        <Separator className="my-6 bg-border" />
        <div className="flex justify-end">
          <Button
            variant="outline"
            className="border-border text-foreground hover:bg-accent hover:text-foreground flex items-center gap-2 bg-transparent"
          >
            <Edit className="w-4 h-4" />
            <span>Chỉnh sửa</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethod;
