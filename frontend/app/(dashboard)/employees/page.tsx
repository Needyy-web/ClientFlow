import InvitationsPanel from "@/app/components/employees/InvitationsPanel";
import InviteEmployeeButton from "@/app/components/employees/InviteEmployeeButton";
import UsersTable from "@/app/components/employees/UsersTable";
import PageContainer from "@/app/components/layout/PageContainer";
import PageHeader from "@/app/components/layout/PageHeader";
import { getCurrentUser } from "@/lib/data/auth";
import { getInvitations } from "@/lib/data/invitations";
import { getUsers } from "@/lib/data/users";

export default async function EmployeesPage() {
  const currentUser = await getCurrentUser();
  const canManage =
    currentUser.role === "Owner" || currentUser.role === "Admin";

  const [users, invitations] = await Promise.all([
    getUsers(),
    canManage ? getInvitations() : Promise.resolve([]),
  ]);

  return (
    <PageContainer>
      <PageHeader
        title="Сотрудники"
        description="Управление сотрудниками организации"
        actions={canManage ? <InviteEmployeeButton /> : null}
      />
      <UsersTable
        users={users}
        currentUserId={currentUser.id}
        currentUserRole={currentUser.role}
      />
      {canManage ? <InvitationsPanel invitations={invitations} /> : null}
    </PageContainer>
  );
}
