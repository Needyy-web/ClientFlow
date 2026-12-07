import InvitationsPanel from "@/app/components/employees/InvitationsPanel";
import InviteEmployeeButton from "@/app/components/employees/InviteEmployeeButton";
import UsersTable from "@/app/components/employees/UsersTable";
import PageContainer from "@/app/components/layout/PageContainer";
import PageHeader from "@/app/components/layout/PageHeader";
import { getCurrentUser } from "@/lib/data/auth";
import { getInvitations } from "@/lib/data/invitations";
import { isDemoMode } from "@/lib/demo-mode";
import { getDictionary } from "@/lib/i18n";
import { getUsers } from "@/lib/data/users";

export default async function EmployeesPage() {
  const currentUser = await getCurrentUser();
  const labels = getDictionary(currentUser.language);
  const canManage =
    !isDemoMode() && (currentUser.role === "Owner" || currentUser.role === "Admin");

  const [users, invitations] = await Promise.all([
    getUsers(),
    canManage ? getInvitations() : Promise.resolve([]),
  ]);

  return (
    <PageContainer>
      <PageHeader
        title={labels["nav.employees"]}
        description={labels["employee.description"]}
        actions={canManage ? <InviteEmployeeButton dateFormat={currentUser.date_format} /> : null}
      />
      <UsersTable
        users={users}
        currentUserId={currentUser.id}
        currentUserRole={currentUser.role}
        dateFormat={currentUser.date_format}
      />
      {canManage ? <InvitationsPanel invitations={invitations} dateFormat={currentUser.date_format} /> : null}
    </PageContainer>
  );
}
