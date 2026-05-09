import type { ReactNode } from "react";

export default function Shell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className="grid w-full grid-cols-12">
      <div
        className={[
          "col-span-12 px-4 sm:px-6",
          "md:col-start-3 md:col-span-8 md:px-0",
          className,
        ].join(" ")}
      >
        {children}
      </div>
    </div>
  );
}
