"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Camera, Pencil, Trash2, Save, Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import Image from "next/image";
import { useGetMyProfileQuery, useUpdateProfileMutation, useChangePasswordMutation } from "@/api/auth";
import { toast } from "sonner";

// --- Schemas ---
const profileSchema = z.object({
  displayName: z.string().min(2, "Display name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
});

const passwordSchema = z
  .object({
    currentPassword: z.string().min(6, "Current password required"),
    newPassword: z
      .string()
      .min(8, "New password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type ProfileValues = z.infer<typeof profileSchema>;
type PasswordValues = z.infer<typeof passwordSchema>;

export const Profile = () => {
  const [editing, setEditing] = React.useState(false);
  const [avatar, setAvatar] = React.useState<string | null>(null);
  const [avatarFile, setAvatarFile] = React.useState<File | null>(null);
  const [showPw, setShowPw] = React.useState({
    current: false,
    new: false,
    confirm: false,
  });
  const fileRef = React.useRef<HTMLInputElement>(null);

  const { data: myProfile, refetch: refetchProfile } = useGetMyProfileQuery();
  const updateProfileMutation = useUpdateProfileMutation();
  const changePasswordMutation = useChangePasswordMutation();

  const profileForm = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      displayName: "",
      email: "",
    },
  });

  const passwordForm = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  React.useEffect(() => {
    if (myProfile) {
      profileForm.reset({
        displayName: `${myProfile.firstName || ""} ${myProfile.lastName || ""}`.trim() || myProfile.username || "",
        email: myProfile.email || "",
      });
      if (myProfile.avatarUrl) {
        setAvatar(myProfile.avatarUrl);
      }
    }
  }, [myProfile, profileForm]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onload = () => setAvatar(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const onProfileSave = async (values: ProfileValues) => {
    try {
      const formData = new FormData();
      formData.append("displayName", values.displayName);
      formData.append("email", values.email);
      if (avatarFile) {
        formData.append("avatar", avatarFile);
      }

      await updateProfileMutation.mutateAsync(formData);
      toast.success("Profile updated successfully!");
      setEditing(false);
      setAvatarFile(null);
      refetchProfile();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to update profile");
    }
  };

  const onPasswordSave = async (values: PasswordValues) => {
    try {
      await changePasswordMutation.mutateAsync({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      });
      toast.success("Password changed successfully!");
      passwordForm.reset();
      setEditing(false);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to change password");
    }
  };

  const togglePw = (field: keyof typeof showPw) =>
    setShowPw((p) => ({ ...p, [field]: !p[field] }));

  const getInitials = (firstName: string, lastName: string) => {
    const first = firstName ? firstName[0] : "";
    const last = lastName ? lastName[0] : "";
    return `${first}${last}`.toUpperCase() || "S";
  };

  const displayName = myProfile 
    ? `${myProfile.firstName || ""} ${myProfile.lastName || ""}`.trim() || myProfile.username 
    : "Loading...";

  return (
    <div className="p-6 space-y-6">
      {/* Heading Section */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Profile</h2>
        <Button
          type="button"
          onClick={() =>
            editing
              ? profileForm.handleSubmit(onProfileSave)()
              : setEditing(true)
          }
          className="gap-2"
        >
          {editing ? (
            <Save className="w-4 h-4" />
          ) : (
            <Pencil className="w-4 h-4" />
          )}
          {editing ? "Save Profile" : "Edit Profile"}
        </Button>
      </div>

      <div className="rounded-2xl border border-border p-6 space-y-6 bg-[#F9FBFF]">
        {/* Avatar Section */}
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-sm bg-muted flex items-center justify-center">
              {avatar ? (
                <Image
                  src={avatar}
                  alt="avatar"
                  width={96}
                  height={96}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-3xl font-bold text-muted-foreground">
                  {myProfile ? getInitials(myProfile.firstName, myProfile.lastName) : "S"}
                </span>
              )}
            </div>
            <button
              onClick={() => fileRef.current?.click()}
              className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-primary flex items-center justify-center shadow border-2 border-white"
            >
              <Camera className="w-3.5 h-3.5 text-white" />
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarChange}
            />
          </div>
          <div>
            <p className="text-xl font-bold text-foreground">{displayName}</p>
            <p className="text-sm text-muted-foreground">
              Student {myProfile?.level ? `— Level ${myProfile.level}` : ""}
            </p>
          </div>
        </div>

        {/* Profile Form (RHF Controller Style) */}
        <form
          id="profile-form"
          onSubmit={profileForm.handleSubmit(onProfileSave)}
        >
          <FieldGroup className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Controller
              name="displayName"
              control={profileForm.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Display Name</FieldLabel>
                  <Input
                    {...field}
                    disabled={!editing}
                    placeholder="Display name"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="email"
              control={profileForm.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Email</FieldLabel>
                  <Input
                    {...field}
                    type="email"
                    disabled={!editing}
                    placeholder="Email address"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>

        <div className="space-y-1">
          <Separator />
          <p className="text-xs font-semibold text-muted-foreground pt-1 uppercase tracking-wider">
            Change Password
          </p>
        </div>

        {/* Password Form (RHF Controller Style) */}
        <form
          id="password-form"
          onSubmit={passwordForm.handleSubmit(onPasswordSave)}
        >
          <FieldGroup className="space-y-4">
            {(
              ["currentPassword", "newPassword", "confirmPassword"] as const
            ).map((fieldName) => {
              const labels: Record<string, string> = {
                currentPassword: "Current Password",
                newPassword: "New Password",
                confirmPassword: "Confirm Password",
              };
              const showKey =
                fieldName === "currentPassword"
                  ? "current"
                  : fieldName === "newPassword"
                    ? "new"
                    : "confirm";

              return (
                <Controller
                  key={fieldName}
                  name={fieldName}
                  control={passwordForm.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>{labels[fieldName]}</FieldLabel>
                      <InputGroup>
                        <Input
                          {...field}
                          disabled={!editing}
                          type={
                            showPw[showKey as keyof typeof showPw]
                              ? "text"
                              : "password"
                          }
                          placeholder="••••••••"
                        />
                        <InputGroupAddon>
                          <button
                            type="button"
                            onClick={() =>
                              togglePw(showKey as keyof typeof showPw)
                            }
                            className="text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {showPw[showKey as keyof typeof showPw] ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                        </InputGroupAddon>
                      </InputGroup>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              );
            })}

            <div className="flex items-center justify-between pt-2">
              <AlertDialog>
                <AlertDialogTrigger>
                  <Button variant="destructive" className="gap-2">
                    <Trash2 className="w-4 h-4" />
                    Delete Account
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      Are you absolutely sure?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently delete your account and all
                      associated data.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction className="bg-destructive text-destructive-foreground">
                      Delete Account
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

              {editing && (
                <Button type="submit" form="password-form" className="gap-2">
                  <Save className="w-4 h-4" />
                  Save Password
                </Button>
              )}
            </div>
          </FieldGroup>
        </form>
      </div>
    </div>
  );
};
