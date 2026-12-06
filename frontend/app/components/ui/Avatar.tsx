import Image from "next/image";

import { avatarUrl } from "@/lib/avatar";

type AvatarProps = {
  name: string;
  hasAvatar?: boolean;
  updatedAt?: string | null;
  size?: number;
  className?: string;
};

export default function Avatar({
  name,
  hasAvatar = false,
  updatedAt,
  size = 40,
  className = "",
}: AvatarProps) {
  if (hasAvatar) {
    return (
      <Image
        src={avatarUrl(updatedAt)}
        alt={name}
        width={size}
        height={size}
        unoptimized
        className={`shrink-0 rounded-full object-cover ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-500/15 font-semibold text-indigo-700 dark:text-indigo-300 ${className}`}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(12, Math.round(size * 0.4)),
      }}
    >
      {name.charAt(0).toUpperCase()}
    </span>
  );
}
