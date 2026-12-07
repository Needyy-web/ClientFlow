import ResetPasswordPage from "@/app/components/auth/ResetPasswordPage";

export default async function Page({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return <ResetPasswordPage token={token} />;
}
