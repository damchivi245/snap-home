"use client";

import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "./ui/sidebar";
import {
  BuildingIcon,
  FileText,
  HeartIcon,
  HomeIcon,
  Menu,
  Settings,
  XIcon,
  User,
  ChevronRight,
} from "lucide-react";
import { NAVBAR_HEIGHT } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Link from "next/link";

const AppSidebar = ({ userType }: { userType: string }) => {
  const pathname = usePathname();
  const { toggleSidebar, open } = useSidebar();

  const navLinks =
    userType === "manager"
      ? [
          {
            icon: BuildingIcon,
            label: "Căn hộ cho thuê",
            href: "/managers/properties",
            description: "Quản lý danh sách căn hộ",
          },
          {
            icon: FileText,
            label: "Đơn thuê nhà",
            href: "/managers/applications",
            description: "Xem đơn thuê nhà",
          },
          {
            icon: Settings,
            label: "Cài đặt",
            href: "/managers/settings",
            description: "Cấu hình tài khoản",
          },
        ]
      : [
          {
            icon: HeartIcon,
            label: "Yêu thích",
            href: "/tenants/favorites",
            description: "Danh sách nhà yêu thích",
          },
          {
            icon: FileText,
            label: "Đơn ứng tuyển",
            href: "/tenants/applications",
            description: "Theo dõi đơn thuê",
          },
          {
            icon: HomeIcon,
            label: "Nơi ở hiện tại",
            href: "/tenants/residences",
            description: "Quản lý nơi ở",
          },
          {
            icon: Settings,
            label: "Cài đặt",
            href: "/tenants/settings",
            description: "Cấu hình tài khoản",
          },
        ];

  return (
    <Sidebar
      collapsible="icon"
      className={cn(
        "fixed left-0 bg-sidebar border-r border-sidebar-border shadow-lg transition-all duration-300",
        open ? "w-64" : "w-96"
      )}
      style={{
        top: `${NAVBAR_HEIGHT}px`,
        height: `calc(100vh - ${NAVBAR_HEIGHT}px)`,
      }}
    >
      <SidebarHeader className="border-b border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <div
              className={cn(
                "flex min-h-[64px] w-full items-center py-4",
                open ? "justify-between px-6" : "justify-center"
              )}
            >
              {open ? (
                <>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-sidebar-primary rounded-xl flex items-center justify-center">
                      <User className="w-5 h-5 text-sidebar-primary-foreground" />
                    </div>
                    <div>
                      <h1 className="text-lg font-bold text-sidebar-foreground">
                        {userType === "manager" ? "Quản lý" : "Khách thuê"}
                      </h1>
                      <p className="text-xs text-muted-foreground">
                        {userType === "manager"
                          ? "Bảng điều khiển"
                          : "Trang cá nhân"}
                      </p>
                    </div>
                  </div>
                  <button
                    className="hover:bg-sidebar-accent p-2 rounded-lg transition-colors"
                    onClick={() => toggleSidebar()}
                  >
                    <XIcon className="size-5 text-sidebar-foreground" />
                  </button>
                </>
              ) : (
                <button
                  className="hover:bg-sidebar-accent p-2 rounded-lg transition-colors"
                  onClick={() => toggleSidebar()}
                >
                  <Menu className="size-5 text-sidebar-foreground" />
                </button>
              )}
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="py-4">
        <SidebarMenu className="space-y-2 px-3">
          {navLinks.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <SidebarMenuItem key={link.href}>
                <SidebarMenuButton
                  asChild
                  className={cn(
                    "flex items-center p-0 h-auto rounded-xl transition-all duration-200 group",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md"
                      : "text-sidebar-foreground hover:bg-primary/30"
                  )}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "w-full transition-all duration-200",
                      open ? "p-4" : "p-2 justify-center"
                    )}
                    scroll={false}
                  >
                    <div className="flex items-center gap-4 w-full">
                      <div
                        className={cn(
                          "p-2 rounded-lg flex items-center justify-center",
                          isActive
                            ? "bg-sidebar-primary-foreground/20"
                            : "bg-sidebar-accent group-hover:bg-sidebar-primary/10"
                        )}
                      >
                        <link.icon
                          className={cn(
                            "size-5 transition-colors",
                            isActive
                              ? "text-sidebar-primary-foreground"
                              : "text-sidebar-primary"
                          )}
                        />
                      </div>

                      {open && (
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <div>
                              <p
                                className={cn(
                                  "font-semibold text-sm truncate",
                                  isActive
                                    ? "text-sidebar-primary-foreground"
                                    : "text-sidebar-foreground"
                                )}
                              >
                                {link.label}
                              </p>
                              <p
                                className={cn(
                                  "text-xs truncate mt-0.5",
                                  isActive
                                    ? "text-sidebar-primary-foreground/70"
                                    : "text-muted-foreground group-hover:text-sidebar-foreground/70"
                                )}
                              >
                                {link.description}
                              </p>
                            </div>
                            <ChevronRight
                              className={cn(
                                "size-4 transition-all duration-200 opacity-0 group-hover:opacity-100 group-hover:translate-x-1",
                                isActive
                                  ? "text-sidebar-primary-foreground/70"
                                  : "text-muted-foreground"
                              )}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>

        {/* User Info Section */}
        {open && (
          <div className="mt-auto px-6 py-4 border-t border-sidebar-border">
            <div className="flex items-center gap-3 p-3 bg-sidebar-accent rounded-xl">
              <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
                <User className="w-4 h-4 text-sidebar-primary-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate">
                  {userType === "manager"
                    ? "Tài khoản quản lý"
                    : "Tài khoản khách thuê"}
                </p>
                <p className="text-xs text-muted-foreground">Đang hoạt động</p>
              </div>
            </div>
          </div>
        )}
      </SidebarContent>
    </Sidebar>
  );
};

export default AppSidebar;
