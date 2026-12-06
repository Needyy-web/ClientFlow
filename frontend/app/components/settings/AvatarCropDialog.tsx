"use client";

import { useState } from "react";
import Cropper from "react-easy-crop";
import type { Area } from "react-easy-crop";
import "react-easy-crop/react-easy-crop.css";

import FormError from "@/app/components/ui/FormError";
import { useI18n } from "@/app/components/i18n/I18nProvider";
import {
  buttonPrimaryClass,
  buttonSecondaryClass,
} from "@/app/config/ui";
import { renderCroppedAvatar } from "@/lib/avatar-crop";

type AvatarCropDialogProps = {
  imageUrl: string;
  isPending: boolean;
  error: string | null;
  onCancel: () => void;
  onConfirm: (file: File) => Promise<void>;
};

export default function AvatarCropDialog({
  imageUrl,
  isPending,
  error,
  onCancel,
  onConfirm,
}: AvatarCropDialogProps) {
  const { t } = useI18n();
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  async function handleConfirm() {
    if (!area) {
      return;
    }

    setLocalError(null);
    try {
      const blob = await renderCroppedAvatar(imageUrl, area);
      const file = new File([blob], "avatar.jpg", { type: "image/jpeg" });
      await onConfirm(file);
    } catch {
      setLocalError(t("errors.avatarInvalid"));
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-2xl dark:bg-slate-900">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          {t("settings.avatarCropTitle")}
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t("settings.avatarCropHint")}
        </p>

        <div className="relative mt-4 h-72 overflow-hidden rounded-lg bg-slate-950">
          <Cropper
            image={imageUrl}
            crop={crop}
            zoom={zoom}
            aspect={1}
            cropShape="round"
            showGrid={false}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={(_, pixels) => setArea(pixels)}
          />
        </div>

        <label
          htmlFor="avatar-zoom"
          className="mt-4 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          {t("settings.avatarZoom")}
        </label>
        <input
          id="avatar-zoom"
          type="range"
          min={1}
          max={3}
          step={0.01}
          value={zoom}
          onChange={(event) => setZoom(Number(event.target.value))}
          className="mt-2 w-full accent-indigo-600"
        />

        <FormError message={localError ?? error} />

        <div className="mt-5 flex justify-end gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
          <button
            type="button"
            onClick={onCancel}
            disabled={isPending}
            className={buttonSecondaryClass}
          >
            {t("common.cancel")}
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isPending || !area}
            className={buttonPrimaryClass}
          >
            {isPending ? t("common.saving") : t("settings.avatarApply")}
          </button>
        </div>
      </div>
    </div>
  );
}
