"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, Loader2, ArrowLeft, KeyRound, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  useRequestOtpMutation,
  useVerifyOtpMutation,
  useResetPasswordMutation,
} from "@/api/auth";

type Step = "REQUEST" | "VERIFY" | "RESET" | "SUCCESS";

export const ForgotPassword = () => {
  const router = useRouter();
  const [step, setStep] = useState<Step>("REQUEST");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const requestOtpMutation = useRequestOtpMutation();
  const verifyOtpMutation = useVerifyOtpMutation();
  const resetPasswordMutation = useResetPasswordMutation();

  const handleRequestOtp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await requestOtpMutation.mutateAsync(email);
      toast.success("OTP sent to your email!");
      setStep("VERIFY");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to send OTP. Please check your email.");
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (otp.length !== 6) {
      toast.error("Please enter a 6-digit OTP code.");
      return;
    }
    try {
      await verifyOtpMutation.mutateAsync({ email, otp });
      toast.success("OTP verified successfully!");
      setStep("RESET");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Invalid or expired OTP code.");
    }
  };

  const handleResetPassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    try {
      await resetPasswordMutation.mutateAsync({
        email,
        otp,
        password,
        confirmPassword,
      });
      toast.success("Password reset successful!");
      setStep("SUCCESS");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to reset password.");
    }
  };

  const isPending =
    requestOtpMutation.isPending ||
    verifyOtpMutation.isPending ||
    resetPasswordMutation.isPending;

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
        {step !== "SUCCESS" && (
          <button
            onClick={() => {
              if (step === "REQUEST") router.push("/login");
              if (step === "VERIFY") setStep("REQUEST");
              if (step === "RESET") setStep("VERIFY");
            }}
            className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 text-sm font-medium mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        )}

        {/* ── STAGE 1: Request OTP ────────────────────────────────────────── */}
        {step === "REQUEST" && (
          <div>
            <div className="flex flex-col items-center mb-8 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                <Mail className="text-primary w-6 h-6" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">Forgot Password</h1>
              <p className="text-slate-500 text-sm mt-1">
                Enter your email address to receive a 6-digit OTP code
              </p>
            </div>

            <form onSubmit={handleRequestOtp} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="pl-10 h-11"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <Button type="submit" className="w-full h-11" disabled={isPending}>
                {requestOtpMutation.isPending ? (
                  <Loader2 className="animate-spin mr-2" />
                ) : (
                  "Send Verification Code"
                )}
              </Button>
            </form>
          </div>
        )}

        {/* ── STAGE 2: Verify OTP ─────────────────────────────────────────── */}
        {step === "VERIFY" && (
          <div>
            <div className="flex flex-col items-center mb-8 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                <KeyRound className="text-primary w-6 h-6" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">Enter Verification Code</h1>
              <p className="text-slate-500 text-sm mt-1">
                We sent a 6-digit OTP code to <br />
                <span className="font-semibold text-slate-700">{email}</span>
              </p>
            </div>

            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Verification Code</label>
                <Input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  maxLength={6}
                  className="h-11 text-center font-bold tracking-widest text-lg"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  required
                />
              </div>

              <Button type="submit" className="w-full h-11" disabled={isPending}>
                {verifyOtpMutation.isPending ? (
                  <Loader2 className="animate-spin mr-2" />
                ) : (
                  "Verify Code"
                )}
              </Button>

              <div className="text-center mt-4">
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await requestOtpMutation.mutateAsync(email);
                      toast.success("Verification code resent successfully!");
                    } catch (err: any) {
                      toast.error("Failed to resend code. Please try again.");
                    }
                  }}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Resend Code
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ── STAGE 3: Reset Password ─────────────────────────────────────── */}
        {step === "RESET" && (
          <div>
            <div className="flex flex-col items-center mb-8 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                <Lock className="text-primary w-6 h-6" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">Reset Password</h1>
              <p className="text-slate-500 text-sm mt-1">
                Enter your new password to regain access to your account
              </p>
            </div>

            <form onSubmit={handleResetPassword} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">New Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <Input
                    type="password"
                    placeholder="Enter new password"
                    className="pl-10 h-11"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <Input
                    type="password"
                    placeholder="Confirm new password"
                    className="pl-10 h-11"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <Button type="submit" className="w-full h-11" disabled={isPending}>
                {resetPasswordMutation.isPending ? (
                  <Loader2 className="animate-spin mr-2" />
                ) : (
                  "Reset Password"
                )}
              </Button>
            </form>
          </div>
        )}

        {/* ── STAGE 4: Success ────────────────────────────────────────────── */}
        {step === "SUCCESS" && (
          <div className="flex flex-col items-center text-center py-4">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="text-emerald-500 w-10 h-10" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Password Changed!</h1>
            <p className="text-slate-500 text-sm mt-2 mb-8 max-w-xs">
              Your password has been successfully updated. You can now login with your new password.
            </p>

            <Button onClick={() => router.push("/login")} className="w-full h-11">
              Back to Login
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
