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

export const forgetPassword = async (email: string) => {
  const { data } = await axios.post("/auth/forget-password", { email });
  return data;
};

export const resetPassword = async (
  password: string,
  confirmPassword: string,
  token: string,
) => {
  const { data } = await axios.post("/auth/reset-password", {
    password,
    confirmPassword,
    token,
  });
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

export const completeProfile = async (payload:CompleteProfileDtoRequestDto) => {
  const { data } = await axios.post("/auth/complete-profile", payload);
  return data;
}

export const myProfile = async () => {
  const { data } = await axios.get("/auth/my-profile");
  return data;
};