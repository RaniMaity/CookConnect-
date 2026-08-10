"use client";

import Image from "next/image";
import { useRef } from "react";
import { Loader2, RotateCcw, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DEFAULT_LOGO_PATH, resolveBrandLogoUrl } from "@/lib/site.config";
import { logoData } from "@/services/json/settinginput";
import { cn } from "@/lib/utils";

interface LogoUploaderProps {
  logoUrl: string;
  isUploading?: boolean;
  isResetting?: boolean;
  onUpload: (file: File) => Promise<void>;
  onResetToDefault?: () => Promise<void>;
}

export default function LogoUploader({
  logoUrl,
  isUploading = false,
  isResetting = false,
  onUpload,
  onResetToDefault,
}: LogoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const previewLogo = resolveBrandLogoUrl(logoUrl);
  const isCustomLogo =
    Boolean(logoUrl?.trim()) && logoUrl.trim() !== DEFAULT_LOGO_PATH;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    await onUpload(file);
    e.target.value = "";
  };

  const isBusy = isUploading || isResetting;

  return (
    <div
      className={cn(
        "rounded-2xl border border-dashed border-border bg-muted/20 px-6 py-6",
        "dark:bg-muted/10"
      )}
    >
      <div className="flex min-h-[120px] flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-5">
          <div className="relative flex h-[78px] w-[78px] items-center justify-center overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <Image
              src={previewLogo}
              alt="Platform Logo"
              fill
              unoptimized={previewLogo.startsWith("http")}
              className="object-contain p-1.5"
              sizes="78px"
            />
          </div>

          <div>
            <h4 className="text-[15px] font-semibold text-foreground">{logoData.title}</h4>
            <p className="mt-1 text-sm text-muted-foreground">{logoData.formats}</p>
            <p className="mt-1 text-xs text-muted-foreground/80">{logoData.size}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              Default file:{" "}
              <code className="rounded-md border border-border bg-muted/50 px-1.5 py-0.5 text-foreground">
                public/logo.png
              </code>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            disabled={isBusy}
            onChange={handleFileChange}
          />

          {isCustomLogo && onResetToDefault && (
            <Button
              type="button"
              variant="outline"
              onClick={() => onResetToDefault()}
              disabled={isBusy}
              className="h-11 cursor-pointer rounded-xl"
            >
              {isResetting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Resetting...
                </>
              ) : (
                <>
                  <RotateCcw size={16} />
                  Use Default Logo
                </>
              )}
            </Button>
          )}

          <Button
            type="button"
            variant="outline"
            onClick={() => inputRef.current?.click()}
            disabled={isBusy}
            className="h-11 cursor-pointer rounded-xl"
          >
            {isUploading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload size={16} />
                Upload Custom Logo
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
