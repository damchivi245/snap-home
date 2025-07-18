import Image from "next/image";
import Link from "next/link";
import {
  Shield,
  Search,
  Zap,
  ArrowRight,
  Star,
  CheckCircle,
  Users,
} from "lucide-react";

const FeaturesSection = () => {
  return (
    <div className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-medium text-primary bg-primary/10 rounded-full border border-primary/20">
            <Star className="w-4 h-4" />
            <span>Tính năng nổi bật</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 leading-tight max-w-4xl mx-auto">
            Tìm kiếm ngôi nhà mơ ước
            <span className="block text-transparent bg-gradient-to-r from-primary to-primary-300 bg-clip-text">
              nhanh chóng và hiệu quả
            </span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Sử dụng bộ lọc tìm kiếm thông minh và các tính năng tiên tiến để tìm
            thấy bất động sản hoàn hảo chỉ trong vài phút!
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {[
            {
              icon: Shield,
              imageSrc: "/images/landing-search3.png",
              title: "Tin cậy và đã xác minh",
              description:
                "Khám phá những lựa chọn thuê nhà tốt nhất với đánh giá và xếp hạng từ người dùng thực tế.",
              features: [
                "Xác minh danh tính",
                "Đánh giá 5 sao",
                "Bảo hiểm an toàn",
              ],
              linkHref: "/explore",
              linkText: "Khám phá ngay",
              color: "from-green-500 to-emerald-600",
            },
            {
              icon: Search,
              imageSrc: "/images/landing-search2.png",
              title: "Duyệt tin đăng dễ dàng",
              description:
                "Truy cập đánh giá và xếp hạng từ người dùng để hiểu rõ hơn về các lựa chọn thuê nhà chất lượng.",
              features: [
                "Giao diện thân thiện",
                "Tìm kiếm nhanh",
                "Lọc thông minh",
              ],
              linkHref: "/search",
              linkText: "Tìm kiếm ngay",
              color: "from-blue-500 to-cyan-600",
            },
            {
              icon: Zap,
              imageSrc: "/images/landing-search1.png",
              title: "Công nghệ AI tiên tiến",
              description:
                "Tìm kiếm danh sách cho thuê đáng tin cậy và đã được xác minh để đảm bảo trải nghiệm không rắc rối.",
              features: ["AI thông minh", "Gợi ý cá nhân", "Tự động hóa"],
              linkHref: "/discover",
              linkText: "Trải nghiệm AI",
              color: "from-purple-500 to-pink-600",
            },
          ].map((feature, index) => (
            <div key={index} className="group">
              <FeaturesCard {...feature} />
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">100K+</div>
            <div className="text-muted-foreground">Người dùng tin tưởng</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">99.9%</div>
            <div className="text-muted-foreground">Độ chính xác</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">4.9/5</div>
            <div className="text-muted-foreground">Đánh giá trung bình</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const FeaturesCard = ({
  icon: Icon,
  imageSrc,
  title,
  description,
  features,
  linkText,
  linkHref,
  color,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: any;
  imageSrc: string;
  title: string;
  description: string;
  features: string[];
  linkText: string;
  linkHref: string;
  color: string;
}) => {
  return (
    <div className="bg-card border border-border rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2 h-full">
      {/* Icon Header */}
      <div className="flex items-center gap-4 mb-6">
        <div
          className={`w-12 h-12 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center shadow-lg`}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="w-8 h-1 bg-gradient-to-r from-primary/50 to-transparent rounded-full"></div>
      </div>

      {/* Image */}
      <div className="relative mb-6 bg-accent/30 rounded-xl p-4 h-48 flex items-center justify-center overflow-hidden">
        <Image
          src={imageSrc || "/placeholder.svg"}
          width={300}
          height={200}
          className="object-contain max-w-full max-h-full group-hover:scale-105 transition-transform duration-300"
          alt={title}
        />
        {/* Decorative elements */}
        <div className="absolute top-4 right-4 w-2 h-2 bg-primary rounded-full opacity-60"></div>
        <div className="absolute bottom-4 left-4 w-1 h-1 bg-primary rounded-full opacity-40"></div>
      </div>

      {/* Content */}
      <div className="mb-6">
        <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
        <p className="text-muted-foreground leading-relaxed mb-4">
          {description}
        </p>

        {/* Features List */}
        <div className="space-y-2 mb-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-3 text-sm text-muted-foreground"
            >
              <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Button */}
      <Link
        href={linkHref}
        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary-500 transition-all duration-200 shadow-md hover:shadow-lg group/btn w-full justify-center"
        scroll={false}
      >
        <span>{linkText}</span>
        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
      </Link>

      {/* Hover effect overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );
};

export default FeaturesSection;
