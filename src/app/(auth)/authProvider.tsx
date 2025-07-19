"use client";

import React, { ReactNode, useEffect } from "react";
import { Amplify } from "aws-amplify";

import {
  Authenticator,
  Heading,
  Radio,
  RadioGroupField,
  useAuthenticator,
  View,
} from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { I18n } from "aws-amplify/utils";

I18n.putVocabularies({
  vi: {
    "Sign in": "Đăng nhập",
    "Sign up": "Đăng ký",
    "Forgot your password?": "Quên mật khẩu?",
    Username: "Tên đăng nhập",
    Password: "Mật khẩu",
    Email: "Email",
    "Confirm Password": "Xác nhận mật khẩu",
    "Reset your password": "Đặt lại mật khẩu",
    "Send Code": "Gửi mã",
    "Back to Sign In": "Quay lại đăng nhập",
    "Create Account": "Tạo tài khoản",
  },
});

I18n.setLanguage("vi");
Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: process.env.NEXT_PUBLIC_AWS_COGNITO_USER_POOL_ID!,
      userPoolClientId:
        process.env.NEXT_PUBLIC_AWS_COGNITO_USER_POOL_CLIENT_ID!,
    },
  },
});

const formFields = {
  signIn: {
    username: {
      placeholder: "Nhập tên đăng nhập...",
      label: "Tên đăng nhập",
      isRequired: true,
    },
    password: {
      placeholder: "Nhập mật khẩu...",
      label: "Mật khẩu",
      isRequired: true,
    },
  },
  signUp: {
    username: {
      order: 1,
      placeholder: "Nhập tên đăng nhâp...",
      label: "Tên đăng nhập",
      isRequired: true,
    },
    email: {
      order: 2,
      placeholder: "Nhập Email...",
      label: "Email",
      isRequired: true,
    },
    password: {
      order: 3,
      placeholder: "Nhập mật khẩu...",
      label: "Mật khẩu",
      isRequired: true,
    },
    confirm_password: {
      order: 4,
      placeholder: "Xác nhận mật khẩu...",
      label: "Xác nhận mật khẩu",
      isRequired: true,
    },
  },
};

const components = {
  Header() {
    return (
      <View className="mt-4 mb-7">
        <Heading level={3} className="!text-2xl !font-bold !text-center">
          <Link href={"/home"}>
            SNAP<span className="text-primary font-light ">HOME</span>
          </Link>
          <p className="text-lg text-gray-600">
            {" "}
            Nền tảng cho thuê căn hộ trực tuyến
          </p>
        </Heading>
        <div className="flex flex-col gap-1 mt-2">
          <p className="text-sm ">
            Demo User Account:{" "}
            <span className="font-medium">user | User@123</span>
          </p>
          <p className="text-sm ">
            Demo Manager Account:{" "}
            <span className="font-medium">manager | Manager@123</span>
          </p>
        </div>
      </View>
    );
  },
  SignIn: {
    Footer() {
      const { toSignUp } = useAuthenticator();
      return (
        <View className="text-center mt-4">
          <p className="text-muted-foreground">Chưa có tài khoản? </p>
          <button
            onClick={toSignUp}
            className="text-primary hover:underline bg-transparent border-none p-0"
          >
            Đăng ký tại đây
          </button>
        </View>
      );
    },
  },
  SignUp: {
    FormFields() {
      const { validationErrors } = useAuthenticator();

      return (
        <>
          {/* Re-use default `Authenticator.SignUp.FormFields` */}
          <Authenticator.SignUp.FormFields />

          <RadioGroupField
            legend="Vai trò"
            name="custom:role"
            errorMessage={validationErrors?.["custom:role"]}
            hasError={!!validationErrors?.["custom:role"]}
            isRequired
          >
            <Radio value="tenant">Khách thuê</Radio>
            <Radio value="manager">Người cho thuê</Radio>
          </RadioGroupField>
        </>
      );
    },
    Footer() {
      const { toSignIn } = useAuthenticator();
      return (
        <View className="text-center mt-4">
          <button
            onClick={toSignIn}
            className="text-primary hover:underline bg-transparent border-none p-0"
          >
            Bạn đã có tài khoản?
          </button>
        </View>
      );
    },
  },
};

const Auth = ({ children }: { children: ReactNode }) => {
  const { user } = useAuthenticator((context) => [context.user]);
  const router = useRouter();
  const pathname = usePathname();

  const isAuthPage = pathname.match(/^\/(signin|signup)$/);
  const isDashboardPage =
    pathname.startsWith("/managers") || pathname.startsWith("/tenants");

  useEffect(() => {
    if (user && isAuthPage) {
      router.push("/home");
    }
  }, [user, isAuthPage, router]);

  if (!isAuthPage && !isDashboardPage) {
    return <>{children}</>;
  }
  return (
    <div className="size-full">
      <Authenticator
        initialState={pathname.includes("signup") ? "signUp" : "signIn"}
        formFields={formFields}
        components={components}
      >
        {() => <>{children}</>}
      </Authenticator>
    </div>
  );
};

export default Auth;
