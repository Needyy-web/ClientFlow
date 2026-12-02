import type { User } from "@/types/user";

type HeaderProps = {
  user: User;
};

export default function Header({ user }: HeaderProps) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-6">
      <h2 className="text-base font-semibold text-slate-900">
        Рабочее пространство
      </h2>

      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
          {user.name.charAt(0).toUpperCase()}
        </div>

        <div className="flex flex-col">
          <span className="text-sm font-semibold text-slate-900">
            {user.name}
          </span>
          <span className="text-xs text-slate-500">{user.role}</span>
        </div>
      </div>
    </header>
  );
}
