"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, UserPlus, ArrowRight, Home, MapPin, Star } from "lucide-react";

const ActionSection = () => {
  return (
    <div className="relative py-24 overflow-hidden">
      {/* Background Image */}
      <Image
        src={"/images/discover.jpg"}
        alt="Tìm kiếm bất động sản"
        fill
        className="object-cover object-center"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/50"></div>

      {/* Content */}
      <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-medium text-white border rounded-full bg-white/10 backdrop-blur-sm border-white/20">
              <Home className="w-4 h-4" />
              <span>Hơn 10,000+ căn hộ </span>
            </div>

            {/* Main Heading */}
            <h2 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Tìm kiếm căn hộ
              <span className="block text-transparent bg-gradient-to-r from-primary-300 to-primary bg-clip-text">
                mơ ước của bạn
              </span>
            </h2>

            {/* Description */}
            <p className="max-w-2xl mx-auto mb-8 text-lg leading-relaxed text-gray-200 sm:text-xl lg:mx-0">
              Khám phá hàng nghìn bất động sản cho thuê chất lượng cao tại các
              vị trí đắc địa, phù hợp với mọi nhu cầu và ngân sách của bạn.
            </p>

            {/* Stats */}
            <div className="grid max-w-md grid-cols-3 gap-6 mx-auto mb-8 lg:mx-0">
              <div className="text-center">
                <div className="mb-1 text-2xl font-bold text-white sm:text-3xl">
                  10K+
                </div>
                <div className="text-sm text-gray-300">Căn hộ</div>
              </div>
              <div className="text-center">
                <div className="mb-1 text-2xl font-bold text-white sm:text-3xl">
                  50+
                </div>
                <div className="text-sm text-gray-300">Thành phố</div>
              </div>
              <div className="text-center">
                <div className="mb-1 text-2xl font-bold text-white sm:text-3xl">
                  4.9
                </div>
                <div className="flex items-center justify-center gap-1 text-sm text-gray-300">
                  <Star className="w-3 h-3 fill-current" />
                  Đánh giá
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - CTA Card */}
          <div className="lg:ml-auto">
            <div className="max-w-md p-8 mx-auto shadow-2xl bg-white/95 backdrop-blur-sm rounded-2xl">
              <div className="mb-6 text-center">
                <h3 className="mb-2 text-2xl font-bold text-foreground">
                  Bắt đầu ngay hôm nay
                </h3>
                <p className="text-muted-foreground">
                  Tìm kiếm và thuê nhà chỉ trong vài phút
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                  className="flex items-center justify-center w-full gap-3 px-6 py-4 font-semibold transition-all duration-200 shadow-lg bg-primary text-primary-foreground rounded-xl hover:bg-primary-500 hover:shadow-xl group"
                >
                  <Search className="w-5 h-5" />
                  <span>Tìm kiếm ngay</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>

                <Link
                  href={"/signup"}
                  className="flex items-center justify-center w-full gap-3 px-6 py-4 font-semibold transition-all duration-200 border bg-accent text-accent-foreground rounded-xl hover:bg-accent/80 border-border group"
                  scroll={false}
                >
                  <UserPlus className="w-5 h-5" />
                  <span>Đăng ký miễn phí</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

              {/* Features List */}
              <div className="pt-6 mt-6 border-t border-border">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span>Tìm kiếm thông minh với AI</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span>Xem nhà ảo 360°</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span>Hỗ trợ 24/7</span>
                  </div>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 mt-6 text-center border-t border-border">
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>Có mặt tại 63 tỉnh thành</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActionSection;
