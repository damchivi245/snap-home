import Link from "next/link";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import Image from "next/image";

const FooterSection = () => {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <Link href={"/"} className="inline-block mb-4" scroll={false}>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary rounded-xl shadow-lg">
                    <Image
                      src="/images/logo.svg"
                      alt="SnapHome Logo"
                      width={20}
                      height={20}
                      className="size-5 filter brightness-0 invert"
                    />
                  </div>
                  <div className="text-2xl font-bold text-foreground">
                    SNAP
                    <span className="font-light text-primary">HOME</span>
                  </div>
                </div>
              </Link>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Nền tảng tìm kiếm bất động sản hàng đầu Việt Nam, kết nối chủ
                nhà và người thuê một cách dễ dàng và tin cậy.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Phone className="size-4 text-primary" />
                  <span>+84 123 456 789</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Mail className="size-4 text-primary" />
                  <span>support@snaphome.vn</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <MapPin className="size-4 text-primary" />
                  <span>Hà Nội, Việt Nam</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">
                Liên kết nhanh
              </h3>
              <nav>
                <ul className="space-y-3">
                  <li>
                    <Link
                      href={"/about"}
                      className="text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      Về chúng tôi
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={"/contact"}
                      className="text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      Liên hệ
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={"/faq"}
                      className="text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      Câu hỏi thường gặp
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={"/blog"}
                      className="text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      Blog
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Dịch vụ</h3>
              <nav>
                <ul className="space-y-3">
                  <li>
                    <Link
                      href={"/search"}
                      className="text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      Tìm kiếm nhà
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={"/managers/new-property"}
                      className="text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      Đăng tin cho thuê
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={"/valuation"}
                      className="text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      Định giá bất động sản
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={"/consultation"}
                      className="text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      Tư vấn chuyên nghiệp
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>

            {/* Social & Newsletter */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">
                Kết nối với chúng tôi
              </h3>

              {/* Social Links */}
              <div className="flex gap-3 mb-6">
                <a
                  href="#"
                  aria-label="Facebook"
                  className="p-2 bg-accent hover:bg-primary hover:text-primary-foreground rounded-lg transition-all duration-200 group"
                >
                  <Facebook className="size-5 text-muted-foreground group-hover:text-primary-foreground" />
                </a>
                <a
                  href="#"
                  aria-label="Instagram"
                  className="p-2 bg-accent hover:bg-primary hover:text-primary-foreground rounded-lg transition-all duration-200 group"
                >
                  <Instagram className="size-5 text-muted-foreground group-hover:text-primary-foreground" />
                </a>
                <a
                  href="#"
                  aria-label="Twitter"
                  className="p-2 bg-accent hover:bg-primary hover:text-primary-foreground rounded-lg transition-all duration-200 group"
                >
                  <Twitter className="size-5 text-muted-foreground group-hover:text-primary-foreground" />
                </a>
                <a
                  href="#"
                  aria-label="Youtube"
                  className="p-2 bg-accent hover:bg-primary hover:text-primary-foreground rounded-lg transition-all duration-200 group"
                >
                  <Youtube className="size-5 text-muted-foreground group-hover:text-primary-foreground" />
                </a>
              </div>

              {/* Newsletter */}
              <div>
                <p className="text-sm text-muted-foreground mb-3">
                  Đăng ký nhận thông tin mới nhất về bất động sản
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Email của bạn"
                    className="flex-1 px-3 py-2 text-sm bg-accent border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                  <button className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary-500 transition-colors duration-200">
                    Đăng ký
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-muted-foreground">
              © 2024{" "}
              <span className="font-semibold text-foreground">SNAPHOME</span>.
              Bảo lưu mọi quyền.
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <Link
                href={"/privacy"}
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                Chính sách bảo mật
              </Link>
              <Link
                href={"/terms"}
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                Điều khoản dịch vụ
              </Link>
              <Link
                href={"/cookies"}
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                Chính sách Cookie
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
