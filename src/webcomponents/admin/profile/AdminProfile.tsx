"use client";
import { PasswordStrengthBar, SectionHeading } from "@/webcomponents/reusable";
import { PasswordInput } from "./PasswordInput";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect } from "react";
import { useGetMyProfileQuery, useUpdateProfileMutation, useChangePasswordMutation } from "@/api/auth";
import { toast } from "sonner";

export const AdminProfile = () => {
  const { data: myProfile, refetch: refetchProfile } = useGetMyProfileQuery();
  const updateProfileMutation = useUpdateProfileMutation();
  const changePasswordMutation = useChangePasswordMutation();

  // Profile state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [avatar, setAvatar] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  // Security state
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");

  useEffect(() => {
    if (myProfile) {
      setFirstName(myProfile.firstName || "");
      setLastName(myProfile.lastName || "");
      setEmail(myProfile.email || "");
      setBio(myProfile.bio || "");
      if (myProfile.avatarUrl) {
        setAvatar(myProfile.avatarUrl);
      }
    }
  }, [myProfile]);

  const initials = `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase();

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    const url = URL.createObjectURL(file);
    setAvatar(url);
  };

  const handleProfileSave = async () => {
    try {
      const formData = new FormData();
      formData.append("firstName", firstName);
      formData.append("lastName", lastName);
      formData.append("email", email);
      formData.append("bio", bio);
      if (avatarFile) {
        formData.append("avatar", avatarFile);
      }

      await updateProfileMutation.mutateAsync(formData);
      toast.success("Profile updated successfully!");
      setAvatarFile(null);
      refetchProfile();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to update profile");
    }
  };

  const handlePasswordUpdate = async () => {
    if (newPw !== confirmPw) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      await changePasswordMutation.mutateAsync({
        currentPassword: currentPw,
        newPassword: newPw,
      });
      toast.success("Password changed successfully!");
      setCurrentPw("");
      setNewPw("");
      setConfirmPw("");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to change password");
    }
  };

  return (
    <div className="flex flex-col gap-6 py-16">
      <SectionHeading heading="Profile and Security" />
      {/* ── Profile Information ─────────────────────────────────────────── */}
      <Card className="rounded-2xl border border-gray-100 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-gray-800">
            Profile Information
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-6">
          {/* Avatar row */}
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 shrink-0">
              {avatar && <AvatarImage src={avatar} alt="Profile" />}
              <AvatarFallback className="text-lg font-semibold bg-primary/10 text-primary">
                {initials}
              </AvatarFallback>
            </Avatar>

            <label htmlFor="avatar-upload">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 border border-gray-300 hover:bg-gray-50 transition-colors px-4 py-2 rounded-lg cursor-pointer">
                Change Avatar
              </span>
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />
            </label>
          </div>

          {/* First + Last Name */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="firstName"
                className="text-sm font-medium text-gray-700"
              >
                First Name
              </Label>
              <Input
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="lastName"
                className="text-sm font-medium text-gray-700"
              >
                Last Name
              </Label>
              <Input
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last name"
              />
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="email"
              className="text-sm font-medium text-gray-700"
            >
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
            />
          </div>

          {/* Bio */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="bio" className="text-sm font-medium text-gray-700">
              Bio
            </Label>
            <Textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Write a short bio..."
              rows={4}
              className="resize-none"
            />
          </div>

          {/* Save button */}
          <div className="flex justify-end">
            <Button onClick={handleProfileSave} disabled={updateProfileMutation.isPending} className="px-6">
              {updateProfileMutation.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* ── Security ────────────────────────────────────────────────────── */}
      <Card className="rounded-2xl border border-gray-100 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-gray-800">
            Security
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-5">
          {/* Current Password */}
          <PasswordInput
            id="currentPw"
            label="Current Password"
            value={currentPw}
            onChange={setCurrentPw}
            placeholder="Enter current password"
          />

          {/* New Password + strength bar */}
          <div className="flex flex-col gap-2">
            <PasswordInput
              id="newPw"
              label="New Password"
              value={newPw}
              onChange={setNewPw}
              placeholder="Enter new password"
            />
            {newPw && <PasswordStrengthBar password={newPw} />}
          </div>

          {/* Confirm New Password */}
          <PasswordInput
            id="confirmPw"
            label="Confirm New Password"
            value={confirmPw}
            onChange={setConfirmPw}
            placeholder="Confirm new password"
          />

          {/* Save button */}
          <div className="flex justify-end">
            <Button onClick={handlePasswordUpdate} disabled={changePasswordMutation.isPending} className="px-6">
              {changePasswordMutation.isPending ? "Updating..." : "Update Password"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
