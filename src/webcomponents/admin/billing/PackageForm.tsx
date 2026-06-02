import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Plus, Save, X } from "lucide-react";
import { useState } from "react";

export type PackageForm = {
  id?: string;
  name: string;
  monthlyPrice: string | number;
  annualPrice: string | number;
  color: string;
  features: string[];
  active: boolean;
  subscriberCount?: number;
};

export type Package = {
  id: string;
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  color: string;
  features: string[];
  subscriberCount: number;
  active: boolean;
};


export const PackageDialog = ({
  pkg,
  open,
  onClose,
  onSave,
}: {
  pkg: Package | null;
  open: boolean;
  onClose: () => void;
  onSave: (form: PackageForm) => void;
}) => {
  const isNew = !pkg?.id;
  const [form, setForm] = useState<PackageForm>(
    pkg
      ? { ...pkg, monthlyPrice: String(pkg.monthlyPrice), annualPrice: String(pkg.annualPrice) }
      : { name: "", monthlyPrice: "", annualPrice: "", color: "#6366f1", features: [""], active: true }
  );

  const setField = <K extends keyof PackageForm>(k: K, v: PackageForm[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const setFeature = (i: number, v: string) =>
    setField("features", form.features.map((f, idx) => (idx === i ? v : f)));

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{isNew ? "New Package" : `Edit · ${pkg?.name}`}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2 max-h-[60vh] overflow-y-auto pr-1">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Plan Name</Label>
              <Input
                value={form.name}
                onChange={(e) => setField("name", e.target.value)}
                placeholder="e.g. Pro"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Accent Color</Label>
              <div className="flex items-center gap-2 border rounded-md px-3 py-2 h-9">
                <input
                  type="color"
                  value={form.color}
                  onChange={(e) => setField("color", e.target.value)}
                  className="h-4 w-4 rounded cursor-pointer border-0 bg-transparent p-0"
                />
                <span className=" text-muted-foreground font-mono text-xs">{form.color}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Monthly Price ($)</Label>
              <Input
                type="number"
                value={form.monthlyPrice}
                onChange={(e) => setField("monthlyPrice", e.target.value)}
                placeholder="19.99"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Annual Price ($)</Label>
              <Input
                type="number"
                value={form.annualPrice}
                onChange={(e) => setField("annualPrice", e.target.value)}
                placeholder="199.99"
              />
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Features</Label>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs"
                onClick={() => setField("features", [...form.features, ""])}
              >
                <Plus className="h-3 w-3 mr-1" /> Add
              </Button>
            </div>
            <div className="space-y-2">
              {form.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Input
                    value={feat}
                    onChange={(e) => setFeature(i, e.target.value)}
                    placeholder="Feature description"
                    className="text-sm"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive"
                    onClick={() => setField("features", form.features.filter((_, idx) => idx !== i))}
                  >
                    <X className="h-3.5 w-3.5" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <Switch
              checked={form.active}
              onCheckedChange={(v) => setField("active", v)}
            />
            <Label className="cursor-pointer">{form.active ? "Active" : "Inactive"}</Label>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={() => onSave(form)} className="gap-2">
            <Save className="h-4 w-4" />
            {isNew ? "Create Package" : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
