import React from "react";
import { twMerge } from "tailwind-merge";

export const BentoGrid = ({
  className,
  children,
}) => {
  return (
    <div
      className={twMerge(
        "grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto ",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}) => {
  return (
   <div
  className={twMerge(
    "row-span-1 rounded-xl group/bento hover:shadow-xl transition duration-200 p-4 dark:bg-black dark:border-white/[0.2] bg-white justify-start flex flex-col space-y-4",
    // Replaced shadow-md and border-transparent with this:
    "shadow-sm border border-neutral-200",
    "h-full",
    className
  )}
>
      {header}
  <div className="group-hover/bento:translate-x-2 transition duration-200 space-y-2">
    {icon}
    <div className="font-sans font-bold ...">
      {title}
    </div>
    <div className="font-sans font-normal ...">
      {description}
    </div>
  </div>
    </div>
  );
};