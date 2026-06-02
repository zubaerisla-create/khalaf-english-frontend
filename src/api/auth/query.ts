import {
  CompleteProfileDtoRequestDto,
  SignUpDtoRequestDto,
} from "@/types/auth";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  checkUsername,
  completeProfile,
  forgetPassword,
  myProfile,
  refreshToken,
  resetPassword,
  signIn,
  signOut,
  signUp,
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

export const useForgetPasswordMutation = () => {
  return useMutation({
    mutationKey: ["auth", "forget-password"],
    mutationFn: async (email: string) => forgetPassword(email),
  });
};

export const useResetPasswordMutation = () => {
  return useMutation({
    mutationKey: ["auth", "reset-password"],
    mutationFn: async ({
      password,
      confirmPassword,
      token,
    }: {
      password: string;
      confirmPassword: string;
      token: string;
    }) => resetPassword(password, confirmPassword, token),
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
  })
}