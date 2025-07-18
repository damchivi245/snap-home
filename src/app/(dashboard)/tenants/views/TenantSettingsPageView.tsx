"use client";

import SettingsForm from "@/components/SettingsForm";
import {
  useGetAuthUserQuery,
  useUpdateTenantSettingsMutation,
} from "@/state/api";
import { useState } from "react";
import {
  User,
  Settings,
  Bell,
  Shield,
  Heart,
  MapPin,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const TenantSettingsPageView = () => {
  const { data: authUser, isLoading, error } = useGetAuthUserQuery();
  const [updateTenant] = useUpdateTenantSettingsMutation();
  const [activeTab, setActiveTab] = useState("profile");
  const [updateStatus, setUpdateStatus] = useState<"success" | "error" | null>(
    null
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-card border border-border rounded-2xl p-8">
            <div className="flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-primary animate-spin mr-3" />
              <span className="text-lg text-muted-foreground">
                Đang tải thông tin cài đặt...
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !authUser) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-card border border-border rounded-2xl p-8 text-center">
            <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Lỗi tải thông tin
            </h3>
            <p className="text-muted-foreground">
              Không thể tải thông tin cài đặt. Vui lòng thử lại sau.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const initialData = {
    name: authUser?.userInfo.name || "Chưa cập nhật",
    email: authUser?.userInfo.email || "Chưa cập nhật",
    phoneNumber: authUser?.userInfo.phoneNumber || "",
  };

  const handleSubmit = async (data: typeof initialData) => {
    try {
      setUpdateStatus(null);
      await updateTenant({
        cognitoId: authUser?.cognitoInfo.userId,
        ...data,
      }).unwrap();
      setUpdateStatus("success");
      setTimeout(() => setUpdateStatus(null), 3000);
    } catch (error) {
      console.log(error);
      setUpdateStatus("error");
      setTimeout(() => setUpdateStatus(null), 3000);
    }
  };

  const tabs = [
    {
      id: "profile",
      label: "Thông tin cá nhân",
      icon: User,
      description: "Cập nhật thông tin cơ bản",
    },
    {
      id: "preferences",
      label: "Tùy chọn",
      icon: Settings,
      description: "Cài đặt tùy chọn cá nhân",
    },
    {
      id: "notifications",
      label: "Thông báo",
      icon: Bell,
      description: "Quản lý thông báo",
    },
    {
      id: "security",
      label: "Bảo mật",
      icon: Shield,
      description: "Cài đặt bảo mật tài khoản",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Settings className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Cài đặt tài khoản
              </h1>
              <p className="text-muted-foreground">
                Quản lý thông tin cá nhân và tùy chọn của bạn
              </p>
            </div>
          </div>

          {/* User Info Card */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
                <User className="w-8 h-8 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-foreground">
                  {authUser.userInfo.name}
                </h2>
                <p className="text-muted-foreground">
                  {authUser.userInfo.email}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-muted-foreground">
                    Tài khoản khách thuê đang hoạt động
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Status Messages */}
        {updateStatus && (
          <div className="mb-6">
            {updateStatus === "success" ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-green-800 font-medium">
                  Cập nhật thông tin thành công!
                </span>
              </div>
            ) : (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <span className="text-red-800 font-medium">
                  Có lỗi xảy ra khi cập nhật. Vui lòng thử lại.
                </span>
              </div>
            )}
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-2xl p-4 sticky top-8">
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left p-3 rounded-xl transition-all duration-200 ${
                      activeTab === tab.id
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "hover:bg-accent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <tab.icon className="w-5 h-5" />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{tab.label}</div>
                        <div
                          className={`text-xs truncate ${
                            activeTab === tab.id
                              ? "text-primary-foreground/70"
                              : "text-muted-foreground"
                          }`}
                        >
                          {tab.description}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              {activeTab === "profile" && (
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <User className="w-6 h-6 text-primary" />
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        Thông tin cá nhân
                      </h3>
                      <p className="text-muted-foreground">
                        Cập nhật thông tin cơ bản của bạn
                      </p>
                    </div>
                  </div>
                  <SettingsForm
                    userType="tenant"
                    onSubmit={handleSubmit}
                    initialData={initialData}
                  />
                </div>
              )}

              {activeTab === "preferences" && (
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Settings className="w-6 h-6 text-primary" />
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        Tùy chọn cá nhân
                      </h3>
                      <p className="text-muted-foreground">
                        Cài đặt tùy chọn theo sở thích của bạn
                      </p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="bg-accent/30 rounded-xl p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Heart className="w-5 h-5 text-primary" />
                          <div>
                            <div className="font-medium text-foreground">
                              Lưu tìm kiếm tự động
                            </div>
                            <div className="text-sm text-muted-foreground">
                              Tự động lưu các tìm kiếm của bạn để sử dụng sau
                            </div>
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          className="w-5 h-5 text-primary"
                          defaultChecked
                        />
                      </div>
                    </div>
                    <div className="bg-accent/30 rounded-xl p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <MapPin className="w-5 h-5 text-primary" />
                          <div>
                            <div className="font-medium text-foreground">
                              Chia sẻ vị trí
                            </div>
                            <div className="text-sm text-muted-foreground">
                              Cho phép hiển thị bất động sản gần vị trí của bạn
                            </div>
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          className="w-5 h-5 text-primary"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "notifications" && (
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Bell className="w-6 h-6 text-primary" />
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        Cài đặt thông báo
                      </h3>
                      <p className="text-muted-foreground">
                        Quản lý các loại thông báo bạn muốn nhận
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {[
                      {
                        label: "Bất động sản mới",
                        desc: "Thông báo khi có bất động sản phù hợp",
                      },
                      {
                        label: "Cập nhật đơn ứng tuyển",
                        desc: "Thông báo về trạng thái đơn ứng tuyển",
                      },
                      {
                        label: "Nhắc nhở thanh toán",
                        desc: "Nhắc nhở trước ngày thanh toán",
                      },
                      {
                        label: "Tin tức & cập nhật",
                        desc: "Thông tin mới từ SnapHome",
                      },
                    ].map((item, index) => (
                      <div key={index} className="bg-accent/30 rounded-xl p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-foreground">
                              {item.label}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {item.desc}
                            </div>
                          </div>
                          <input
                            type="checkbox"
                            className="w-5 h-5 text-primary"
                            defaultChecked
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "security" && (
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Shield className="w-6 h-6 text-primary" />
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        Bảo mật tài khoản
                      </h3>
                      <p className="text-muted-foreground">
                        Cài đặt bảo mật và quyền riêng tư
                      </p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="bg-accent/30 rounded-xl p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-foreground">
                            Xác thực hai yếu tố
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Tăng cường bảo mật tài khoản
                          </div>
                        </div>
                        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-500 transition-colors">
                          Kích hoạt
                        </button>
                      </div>
                    </div>
                    <div className="bg-accent/30 rounded-xl p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-foreground">
                            Đổi mật khẩu
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Cập nhật mật khẩu định kỳ
                          </div>
                        </div>
                        <button className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/80 transition-colors">
                          Thay đổi
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TenantSettingsPageView;
