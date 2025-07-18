import Image from "next/image";
import { Search, Calendar, Heart, ArrowRight, CheckCircle } from "lucide-react";

const DiscoverSection = () => {
  return (
    <div className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-medium text-primary bg-primary/10 rounded-full border border-primary/20">
            <CheckCircle className="w-4 h-4" />
            <span>Quy trình đơn giản</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 leading-tight">
            Khám phá cách thức
            <span className="block text-transparent bg-gradient-to-r from-primary to-primary-300 bg-clip-text">
              thuê nhà dễ dàng
            </span>
          </h2>

          <p className="text-xl text-muted-foreground mb-4 max-w-3xl mx-auto leading-relaxed">
            Tìm kiếm bất động sản mơ ước chưa bao giờ dễ dàng đến thế!
          </p>

          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Với công cụ tìm kiếm thông minh và giao diện thân thiện, bạn có thể
            nhanh chóng tìm thấy ngôi nhà hoàn hảo đáp ứng mọi nhu cầu của mình.
            Bắt đầu hành trình tìm kiếm ngay hôm nay!
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {[
            {
              step: "01",
              icon: Search,
              imageSrc: "/images/landing-icon-wand.png",
              title: "Tìm kiếm bất động sản",
              description:
                "Duyệt qua hàng nghìn bất động sản cho thuê chất lượng cao tại vị trí bạn mong muốn với bộ lọc thông minh.",
              features: [
                "Tìm kiếm theo vị trí",
                "Lọc theo giá",
                "Xem ảnh 360°",
              ],
            },
            {
              step: "02",
              icon: Calendar,
              imageSrc: "/images/landing-icon-calendar.png",
              title: "Đặt lịch xem nhà",
              description:
                "Khi đã tìm thấy bất động sản ưng ý, dễ dàng đặt lịch xem nhà trực tuyến chỉ với vài cú nhấp chuột.",
              features: [
                "Đặt lịch online",
                "Xác nhận tức thì",
                "Linh hoạt thời gian",
              ],
            },
            {
              step: "03",
              icon: Heart,
              imageSrc: "/images/landing-icon-heart.png",
              title: "Tận hưởng ngôi nhà mới",
              description:
                "Chuyển vào bất động sản mới và bắt đầu tận hưởng cuộc sống tại ngôi nhà hoàn hảo của bạn.",
              features: [
                "Hỗ trợ chuyển nhà",
                "Dịch vụ hậu mãi",
                "Cộng đồng thân thiện",
              ],
            },
          ].map((card, index) => (
            <div key={index} className="relative">
              <DiscoverCard {...card} />
              {/* Arrow connector for desktop */}
              {index < 2 && (
                <div className="hidden md:block absolute top-1/2 -right-6 lg:-right-8 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-6 h-6 text-primary/40" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-primary/5 rounded-2xl border border-primary/20">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 bg-primary rounded-full border-2 border-background"
                ></div>
              ))}
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-foreground">
                Hơn 50,000+ khách hàng hài lòng
              </p>
              <p className="text-xs text-muted-foreground">
                đã tìm thấy ngôi nhà mơ ước
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const DiscoverCard = ({
  step,
  imageSrc,
  title,
  description,
  features,
}: {
  step: string;
  imageSrc: string;
  title: string;
  description: string;
  features: string[];
}) => {
  return (
    <div className="relative group">
      {/* Step number */}
      <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg shadow-lg z-10">
        {step}
      </div>

      {/* Main card */}
      <div className="bg-card border border-border rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2 h-full">
        {/* Icon container */}
        <div className="relative mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-300 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
            <Image
              src={imageSrc || "/placeholder.svg"}
              width={32}
              height={32}
              className="w-8 h-8"
              alt={title}
            />
          </div>
          {/* Background decoration */}
          <div className="absolute inset-0 bg-primary/10 rounded-2xl blur-xl scale-150 opacity-50"></div>
        </div>

        {/* Content */}
        <div className="text-center mb-6">
          <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
          <p className="text-muted-foreground leading-relaxed">{description}</p>
        </div>

        {/* Features list */}
        <div className="space-y-2">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-3 text-sm text-muted-foreground"
            >
              <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></div>
              <span>{feature}</span>
            </div>
          ))}
        </div>

        {/* Hover effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      </div>
    </div>
  );
};

export default DiscoverSection;
