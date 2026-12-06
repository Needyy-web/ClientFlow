import DeleteUserButton from "@/app/components/employees/DeleteUserButton";
import UserRoleSelect from "@/app/components/employees/UserRoleSelect";
import { userRoleConfig } from "@/app/config/user-role";
import {
  tableCellClass,
  tableHeaderCellClass,
  tableWrapperClass,
} from "@/app/config/ui";
import type { User } from "@/types/user";

type UsersTableProps = {
  users: User[];
  currentUserId: number;
  currentUserRole: User["role"];
};

export default function UsersTable({
  users,
  currentUserId,
  currentUserRole,
}: UsersTableProps) {
  const canManage = currentUserRole !== "Employee";
  const tableHeaders = canManage
    ? ["Имя", "Email", "Роль", "Действия"]
    : ["Имя", "Email", "Роль"];

  return (
    <div className={tableWrapperClass}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px]">
          <thead className="bg-slate-100 dark:bg-slate-800">
            <tr>
              {tableHeaders.map((header) => (
                <th key={header} className={tableHeaderCellClass}>
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user) => {
                const role = user.role ?? "Employee";
                const canDelete =
                  user.id !== currentUserId &&
                  (currentUserRole === "Owner"
                    ? user.role !== "Owner"
                    : currentUserRole === "Admin"
                      ? user.role === "Employee"
                      : false);

                return (
                  <tr
                    key={user.id}
                    className="transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  >
                    <td className={tableCellClass}>
                      <span className="font-medium text-slate-900 dark:text-slate-100">
                        {user.name}
                      </span>
                      {user.id === currentUserId ? (
                        <span className="ml-2 text-xs text-slate-400 dark:text-slate-500">
                          вы
                        </span>
                      ) : null}
                    </td>
                    <td className={tableCellClass}>{user.email}</td>
                    <td className={tableCellClass}>
                      {currentUserRole === "Owner" &&
                      (role === "Admin" || role === "Employee") ? (
                        <UserRoleSelect
                          key={`${user.id}-${user.role}`}
                          userId={user.id}
                          initialRole={role}
                        />
                      ) : (
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${userRoleConfig[role].className}`}
                        >
                          {userRoleConfig[role].label}
                        </span>
                      )}
                    </td>
                    {canManage ? (
                      <td className={tableCellClass}>
                        {canDelete ? (
                          <DeleteUserButton
                            userId={user.id}
                            userName={user.name}
                          />
                        ) : (
                          <span className="text-slate-400 dark:text-slate-500">—</span>
                        )}
                      </td>
                    ) : null}
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={tableHeaders.length}
                  className="p-8 text-center text-sm text-slate-500 dark:text-slate-400"
                >
                  Сотрудников пока нет
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
