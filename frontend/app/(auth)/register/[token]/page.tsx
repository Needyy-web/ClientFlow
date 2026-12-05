import Link from "next/link";

import AcceptInvitationForm from "@/app/components/employees/AcceptInvitationForm";
import { buttonSecondaryClass } from "@/app/config/ui";
import { ApiError } from "@/lib/api/errors";
import { ROUTES } from "@/lib/constants";
import { getInvitationByToken } from "@/lib/data/invitations";
import type { InvitationDetails } from "@/types/invitation";

export const instant = false;

export default async function RegisterPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  let invitation: InvitationDetails | null = null;

  try {
    invitation = await getInvitationByToken(token);
  } catch (error) {
    if (!(error instanceof ApiError && error.status === 404)) {
      throw error;
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-xl p-8 shadow-xl">
        {invitation ? (
          <>
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-semibold text-slate-900">
                Регистрация в ClientFlow
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Приглашение в организацию «{invitation.organization_name}»
              </p>
            </div>
            <AcceptInvitationForm token={token} email={invitation.email} />
            <p className="mt-6 text-center text-sm text-slate-500">
              Уже есть аккаунт?{" "}
              <Link
                href={ROUTES.login}
                className="font-medium text-indigo-600 transition-colors hover:text-indigo-700"
              >
                Войти
              </Link>
            </p>
          </>
        ) : (
          <div className="text-center">
            <h1 className="text-2xl font-semibold text-slate-900">
              Приглашение недоступно
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Ссылка недействительна, срок её действия истёк или приглашение было
              отозвано. Попросите администратора создать новую ссылку.
            </p>
            <Link
              href={ROUTES.login}
              className={`${buttonSecondaryClass} mt-6`}
            >
              Перейти ко входу
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
