import {
  CompleteProfileDtoRequestDto,
  SignUpDtoRequestDto,
} from "@/types/auth";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  changePassword,
  checkUsername,
  completeProfile,
  myProfile,
  refreshToken,
  requestOtp,
  resetPassword,
  signIn,
  signOut,
  signUp,
  updateProfile,
  verifyOtp,
} from "./api";

export const useSignUpMutation = () => {
  return useMutation({
    mutationKey: ["auth", "signup"],
    mutationFn: async (signUpData: SignUpDtoRequestDto) => signUp(signUpData),
  });
};

export const useSignInMutation = () => {
  return useMutation({
    mutationKey: ["auth", "signin"],
    mutationFn: async ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => signIn(email, password),
  });
};

export const useRefreshTokenMutation = () => {
  return useMutation({
    mutationKey: ["auth", "refresh-token"],
    mutationFn: async () => refreshToken(),
  });
};

export const useSignOutMutation = () => {
  return useMutation({
    mutationKey: ["auth", "signout"],
    mutationFn: async () => signOut(),
  });
};

export const useCheckUsernameQuery = () => {
  return useMutation({
    mutationKey: ["auth", "check-username"],
    mutationFn: async (username: string) => checkUsername(username),
  });
};

export const useCompleteProfileMutation = () => {
  return useMutation({
    mutationKey: ["auth", "complete-profile"],
    mutationFn: async (payload: CompleteProfileDtoRequestDto) =>
      completeProfile(payload),
  });
};

export const useGetMyProfileQuery = () => {
  return useQuery({
    queryKey: ["auth", "my-profile"],
    queryFn: async () => {
      const data = await myProfile();
      return data;
    },
  });
};

export const useUpdateProfileMutation = () => {
  return useMutation({
    mutationKey: ["auth", "update-profile"],
    mutationFn: async (payload: any) => updateProfile(payload),
  });
};

export const useChangePasswordMutation = () => {
  return useMutation({
    mutationKey: ["auth", "change-password"],
    mutationFn: async (payload: any) => changePassword(payload),
  });
};

// ── Forgot Password / OTP Flow ────────────────────────────────────────────────

export const useRequestOtpMutation = () => {
  return useMutation({
    mutationKey: ["auth", "request-otp"],
    mutationFn: async (email: string) => requestOtp(email),
  });
};

export const useVerifyOtpMutation = () => {
  return useMutation({
    mutationKey: ["auth", "verify-otp"],
    mutationFn: async ({ email, otp }: { email: string; otp: string }) =>
      verifyOtp(email, otp),
  });
};

export const useResetPasswordMutation = () => {
  return useMutation({
    mutationKey: ["auth", "reset-password"],
    mutationFn: async (payload: {
      email: string;
      otp: string;
      password: string;
      confirmPassword: string;
    }) => resetPassword(payload),
  });
};