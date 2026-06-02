"use client";

import { useRef, useState } from "react";
import { User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

export const EditProfile = () => {
  const [preview, setPreview] = useState<string | null>(null);
  const [form, setForm] = useState({
    firstName: "Sarah",
    lastName: "Mitchell",
    email: "sarah.mitchell@school.edu",
    institution: "Westbrook Academy",
    location: "New York, USA",
  });
  const fileRef = useRef<HTMLInputElement>(null);

  const fullName = `${form.firstName} ${form.lastName}`;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  const handleChange =
    (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <Card className="w-full">
      <CardContent className="p-6 space-y-6">
        {/* Avatar + Info */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div
              className="cursor-pointer"
              onClick={() => fileRef.current?.click()}
              title="Click to upload photo"
            >
              <Avatar className="h-16 w-16 bg-primary">
                {preview ? (
                  <AvatarImage src={preview} alt={fullName} />
                ) : (
                  <AvatarFallback className="bg-primary text-white font-semibold text-lg">
                    {getInitials(fullName)}
                  </AvatarFallback>
                )}
              </Avatar>
            </div>
            {/* Upload icon overlay */}
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-white border border-gray-200 shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <User className="h-3 w-3 text-gray-600" />
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </div>
          <div>
            <p className="font-semibold text-base">{fullName}</p>
            <p className="text-sm text-muted-foreground">Teacher</p>
          </div>
        </div>

        <Separator />

        {/* Form Fields */}
        <div className="space-y-4">
          {/* First + Last Name */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                value={form.firstName}
                onChange={handleChange("firstName")}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                value={form.lastName}
                onChange={handleChange("lastName")}
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={form.email}
              onChange={handleChange("email")}
            />
          </div>

          {/* Institution */}
          <div className="space-y-1.5">
            <Label htmlFor="institution">Institution / School</Label>
            <Input
              id="institution"
              value={form.institution}
              onChange={handleChange("institution")}
            />
          </div>

          {/* Location */}
          <div className="space-y-1.5">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={form.location}
              onChange={handleChange("location")}
            />
          </div>
        </div>

        <div className="pt-2">
          <Separator className="mb-4" />
          <div className="flex justify-end gap-3">
            <Button variant="ghost">Cancel</Button>
            <Button>Save Changes</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
