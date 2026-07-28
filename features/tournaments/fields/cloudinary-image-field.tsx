"use client";

import { useId } from "react";
import { ImagePlus, X } from "lucide-react";
import { CldUploadWidget } from "next-cloudinary";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";

type Props = {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder: string;
  description?: string;
};

export function CloudinaryImageField({
  label,
  value,
  onChange,
  folder,
  description,
}: Props) {
  const id = useId();

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="flex items-center gap-3">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={value}
            alt=""
            className="h-16 w-24 shrink-0 rounded-md border border-border object-cover"
          />
        ) : (
          <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-md border border-dashed border-border text-muted-foreground">
            <ImagePlus className="size-5" />
          </div>
        )}

        <CldUploadWidget
          signatureEndpoint="/api/sign-cloudinary-params"
          options={{ folder, sources: ["local", "url", "camera"], multiple: false }}
          onSuccess={(result) => {
            const info = result.info;
            if (info && typeof info === "object" && info.secure_url) {
              onChange(info.secure_url);
            }
          }}
        >
          {({ open }) => (
            <Button
              id={id}
              type="button"
              variant="outline"
              size="sm"
              onClick={() => open()}
            >
              {value ? "Replace" : "Upload"}
            </Button>
          )}
        </CldUploadWidget>

        {value && (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => onChange("")}
            aria-label="Remove image"
          >
            <X />
          </Button>
        )}
      </div>
      {description && <FieldDescription>{description}</FieldDescription>}
    </Field>
  );
}
