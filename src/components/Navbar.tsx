import { NAVBAR_HEIGHT } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";
import { useGetAuthUserQuery } from "@/state/api";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "aws-amplify/auth";

const Navbar = () => {
  const { data: authUser } = useGetAuthUserQuery();
  const router = useRouter();
  const pathName = usePathname();
  const idDashboard =
    pathName.includes("/managers") || pathName.includes("/tenants");

  const handleSignOut = async () => {
    await signOut();
    window.location.href = "/";
  };
  return (
    <div
      className={`fixed top-0 left-0 z-50 w-full shadow-xl h-[${NAVBAR_HEIGHT}px]`}
    >
      <div className="flex items-center justify-between w-full px-8 py-3 bg-foreground text-muted">
        <div className="flex items-center gap-4 md:gap-6">
          <Link href={"/"} className="cursor-pointer " scroll={false}>
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.svg"
                alt="SnapHome Logo"
                width={24}
                height={24}
                className="size-6"
              />
              <div className="text-xl font-bold">
                SNAP
                <span className="font-light text-primary">HOME</span>
              </div>
            </div>
          </Link>
        </div>
        <p className="hidden text-primary-200 md:block">
          Discover your rental apartment with our advanced search
        </p>
        <div className="flex items-center gap-5">
          <Link href={"/signin"}>
            <Button
              className="flex items-center justify-between"
              variant={"outline"}
            >
              Sign In
            </Button>
          </Link>
          <Link href={"/signup"}>
            <Button className="flex items-center justify-between">
              Sign Up
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
