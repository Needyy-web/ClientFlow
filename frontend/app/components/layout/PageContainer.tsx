import type { ReactNode } from "react";

type PageContainerProps = {
  children: ReactNode;
};

export default function PageContainer({ children }: PageContainerProps) {
  return (
    <div className="p-8 w-full max-w-[1100px] mx-auto">{children}</div>
  );
}
