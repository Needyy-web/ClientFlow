import ConfirmEmailPage from "@/app/components/auth/ConfirmEmailPage";

export default async function Page({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return <ConfirmEmailPage token={token} />;
}
