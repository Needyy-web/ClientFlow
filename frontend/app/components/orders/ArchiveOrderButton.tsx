"use client";

import { Archive, ArchiveRestore } from "lucide-react";

import {
  buttonSecondaryClass,
  tableErrorClass,
} from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { setOrderArchived } from "@/lib/mutations/orders";

type ArchiveOrderButtonProps = {
  orderId: number;
  isArchived: boolean;
};

export default function ArchiveOrderButton({
  orderId,
  isArchived,
}: ArchiveOrderButtonProps) {
  const { execute, isPending, error } = useApiAction();
  const Icon = isArchived ? ArchiveRestore : Archive;
  const label = isArchived ? "Восстановить" : "В архив";

  async function handleClick() {
    await execute(() => setOrderArchived(orderId, !isArchived));
  }

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        className={buttonSecondaryClass}
      >
        <Icon size={16} strokeWidth={1.8} />
        {isPending ? "Обработка..." : label}
      </button>
      {error ? <span className={tableErrorClass}>{error}</span> : null}
    </div>
  );
}
