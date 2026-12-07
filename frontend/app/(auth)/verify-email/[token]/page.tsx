import VerifyEmailPage from "@/app/components/auth/VerifyEmailPage";

export default async function Page({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return <VerifyEmailPage token={token} />;
}
