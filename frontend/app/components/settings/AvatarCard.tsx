"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { Trash2, Upload } from "lucide-react";

import Avatar from "@/app/components/ui/Avatar";
import AvatarCropDialog from "@/app/components/settings/AvatarCropDialog";
import FormError from "@/app/components/ui/FormError";
import { useI18n } from "@/app/components/i18n/I18nProvider";
import {
  buttonSecondaryClass,
  formLabelClass,
} from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { deleteAvatar, uploadAvatar } from "@/lib/mutations/profile";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 2 * 1024 * 1024;

type AvatarCardProps = {
  name: string;
  hasAvatar: boolean;
  avatarUpdatedAt: string | null;
};

type CropSource = {
  url: string;
};

export default function AvatarCard({
  name,
  hasAvatar,
  avatarUpdatedAt,
}: AvatarCardProps) {
  const { t } = useI18n();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { execute, isPending, error } = useApiAction();
  const [localError, setLocalError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [cropSource, setCropSource] = useState<CropSource | null>(null);

  useEffect(() => {
    return () => {
      if (cropSource) {
        URL.revokeObjectURL(cropSource.url);
      }
    };
  }, [cropSource]);

  function closeCrop() {
    setCropSource(null);
    setLocalError(null);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) {
      return;
    }

    setLocalError(null);
    setMessage(null);

    if (!ALLOWED_TYPES.includes(file.type)) {
      setLocalError(t("errors.avatarType"));
      return;
    }

    if (file.size > MAX_SIZE) {
      setLocalError(t("errors.avatarSize"));
      return;
    }

    setCropSource({ url: URL.createObjectURL(file) });
  }

  async function handleCropConfirm(file: File) {
    await execute(() => uploadAvatar(file), {
      onSuccess: () => {
        closeCrop();
        setMessage(t("settings.avatarUpdated"));
      },
    });
  }

  async function handleRemove() {
    setLocalError(null);
    setMessage(null);

    await execute(() => deleteAvatar(), {
      onSuccess: () => setMessage(t("settings.avatarRemoved")),
    });
  }

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <Avatar
        name={name}
        hasAvatar={hasAvatar}
        updatedAt={avatarUpdatedAt}
        size={96}
      />

      <div className="min-w-0">
        <p className={formLabelClass}>{t("settings.avatar")}</p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {t("settings.avatarHint")}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            className={buttonSecondaryClass}
            disabled={isPending}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={16} />
            {isPending ? t("common.loading") : t("settings.avatarUpload")}
          </button>

          {hasAvatar ? (
            <button
              type="button"
              className={buttonSecondaryClass}
              disabled={isPending}
              onClick={handleRemove}
            >
              <Trash2 size={16} />
              {t("settings.avatarRemove")}
            </button>
          ) : null}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept={ALLOWED_TYPES.join(",")}
          className="hidden"
          onChange={handleFileChange}
        />

        <FormError message={localError ?? error} />
        {message ? (
          <p
            className="mt-2 text-sm text-emerald-700 dark:text-emerald-400"
            role="status"
          >
            {message}
          </p>
        ) : null}
      </div>

      {cropSource ? (
        <AvatarCropDialog
          imageUrl={cropSource.url}
          isPending={isPending}
          error={error}
          onCancel={closeCrop}
          onConfirm={handleCropConfirm}
        />
      ) : null}
    </div>
  );
}
