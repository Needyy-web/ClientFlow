import Link from "next/link";

import JoinInvitationButton from "@/app/components/employees/JoinInvitationButton";
import { getCurrentUserOptional } from "@/lib/data/auth";
import AcceptInvitationForm from "@/app/components/employees/AcceptInvitationForm";
import { buttonSecondaryClass } from "@/app/config/ui";
import { ApiError } from "@/lib/api/errors";
import { ROUTES } from "@/lib/constants";
import { getInvitationByToken } from "@/lib/data/invitations";
import { getPublicLanguage } from "@/lib/language/server";
import { getDictionary, translate } from "@/lib/i18n";
import type { InvitationDetails } from "@/types/invitation";

export const instant = false;

export default async function RegisterPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const [{ token }, language, user] = await Promise.all([params, getPublicLanguage(), getCurrentUserOptional()]);
  const labels = getDictionary(language);
  let available = true;
  let invitation: InvitationDetails | null = null;

  try {
    invitation = await getInvitationByToken(token);
  } catch (error) {
    available = error instanceof ApiError && error.status === 404;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 dark:bg-slate-950">
      <div className="bg-white w-full max-w-md rounded-xl p-8 shadow-xl dark:bg-slate-900">
        {invitation ? (
          <>
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {labels["auth.invitationTitle"]}
              </h1>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {translate(labels, "auth.invitedTo", { organization: invitation.organization_name })}
              </p>
            </div>
            {user?.email.toLowerCase() === invitation.email.toLowerCase() && user.organization_id === null
              ? <JoinInvitationButton token={token} />
              : <AcceptInvitationForm token={token} email={invitation.email} />}
            <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
              {labels["auth.haveAccount"]}{" "}
              <Link
                href={ROUTES.login}
                className="font-medium text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
              >
                {labels["auth.goLogin"]}
              </Link>
            </p>
          </>
        ) : (
          <div className="text-center">
            <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
              {labels["auth.invitationInvalid"]}
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
              {labels[available ? "auth.invitationInvalidHelp" : "error.network"]}
            </p>
            <Link
              href={ROUTES.login}
              className={`${buttonSecondaryClass} mt-6`}
            >
              {labels["auth.goLogin"]}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
