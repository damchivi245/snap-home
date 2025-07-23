"use client";

import { Button } from "@/components/ui/button";
import { useGetAuthUserQuery } from "@/state/api";
import { Phone } from "lucide-react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card"; // Import Card and CardContent
import { Separator } from "@/components/ui/separator"; // Import Separator

interface ContactWidgetProps {
  onOpenModal: () => void;
}

const ContactSection = ({ onOpenModal }: ContactWidgetProps) => {
  const { data: authUser } = useGetAuthUserQuery();
  const router = useRouter();

  const handleButtonClick = () => {
    if (authUser) {
      onOpenModal();
    } else {
      router.push("/signin");
    }
  };

  return (
    <Card className="bg-card border border-border rounded-2xl p-6 shadow-lg h-fit min-w-[300px]">
      <CardContent className="p-0">
        {/* Contact Property */}
        <div className="flex items-center gap-5 p-4 mb-6 border bg-accent/30 rounded-xl border-border">
          <div className="flex items-center p-3 rounded-full bg-primary/10">
            <Phone className="text-primary" size={20} />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Thông tin lin hệ</p>
            <div className="text-xl font-bold text-foreground">
              (+84) 123 456 7892
            </div>
          </div>
        </div>

        <Button
          className="w-full py-6 text-lg font-semibold transition-all duration-200 shadow-md bg-primary hover:bg-primary-500 text-primary-foreground rounded-xl hover:shadow-lg"
          onClick={handleButtonClick}
        >
          {authUser ? "Thuê căn hộ" : "Đăng nhập để thuê"}
        </Button>

        <Separator className="my-6 bg-border" />
        <div className="space-y-2 text-sm">
          <div className="text-muted-foreground">
            Ngôn ngữ: Tiếng Anh, Tiếng Việt.
          </div>
          <div className="text-muted-foreground">
            Mở cửa theo lịch hẹn từ Thứ Hai - Thứ Bảy
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ContactSection;
