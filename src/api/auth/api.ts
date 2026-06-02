import { axios } from "@/lib/axios";
import { CompleteProfileDtoRequestDto, SignUpDtoRequestDto } from "@/types/auth";

export const signUp = async (signUpData: SignUpDtoRequestDto) => {
  const { data } = await axios.post("/auth/signup", signUpData);
  return data;
};

export const signIn = async (email: string, password: string) => {
  const { data } = await axios.post("/auth/signin", { email, password });
  return data;
};

export const refreshToken = async () => {
  const { data } = await axios.post("/auth/refresh_token");
  return data;
};

export const signOut = async () => {
  const { data } = await axios.post("/auth/logout");
  return data;
};

export const getMe = async () => {
  const { data } = await axios.get("/auth/me");
  return data;
};

export const checkUsername = async (username: string) => {
  const { data } = await axios.get("/auth/check-username", {
    params: { username },
  });
  return data;
};

export const completeProfile = async (payload: CompleteProfileDtoRequestDto) => {
  const { data } = await axios.post("/auth/complete-profile", payload);
  return data;
};

export const myProfile = async () => {
  const { data } = await axios.get("/auth/my-profile");
  return data;
};

export const updateProfile = async (payload: any) => {
  const { data } = await axios.patch("/auth/update-profile", payload);
  return data;
};

export const changePassword = async (payload: any) => {
  const { data } = await axios.patch("/auth/change-password", payload);
  return data;
};

// ── Forgot Password / OTP Flow ────────────────────────────────────────────────

export const requestOtp = async (email: string) => {
  const { data } = await axios.post("/auth/forget-password", { email });
  return data;
};

export const verifyOtp = async (email: string, otp: string) => {
  const { data } = await axios.post("/auth/verify-otp", { email, otp });
  return data;
};

export const resetPassword = async (payload: {
  email: string;
  otp: string;
  password: string;
  confirmPassword: string;
}) => {
  const { data } = await axios.post("/auth/reset-password", payload);
  return data;
};