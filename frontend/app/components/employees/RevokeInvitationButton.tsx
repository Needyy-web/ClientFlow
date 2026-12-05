"use client";

import { buttonSecondaryClass, tableErrorClass } from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { revokeInvitation } from "@/lib/mutations/invitations";

type RevokeInvitationButtonProps = {
  invitationId: number;
};

export default function RevokeInvitationButton({
  invitationId,
}: RevokeInvitationButtonProps) {
  const { execute, isPending, error } = useApiAction();

  async function handleClick() {
    await execute(() => revokeInvitation(invitationId));
  }

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        className={buttonSecondaryClass}
      >
        {isPending ? "Отзыв..." : "Отозвать"}
      </button>
      {error ? <span className={tableErrorClass}>{error}</span> : null}
    </div>
  );
}
