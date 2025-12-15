"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react@0.487.0";
import { DayPicker } from "react-day-picker@8.10.1";

import { cn } from "./utils";
import { buttonVariants } from "./button";

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("", className)}
      classNames={{
        months: "flex flex-col sm:flex-row gap-0",
        month: "flex flex-col gap-3",
        caption: "flex justify-center pt-0 pb-3 relative items-center w-full",
        caption_label: "text-base font-semibold text-slate-900",
        nav: "flex items-center gap-1",
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "size-8 bg-transparent p-0 opacity-50 hover:opacity-100 border-slate-300 hover:bg-slate-50",
        ),
        nav_button_previous: "absolute left-0",
        nav_button_next: "absolute right-0",
        table: "w-full border-collapse",
        head_row: "flex justify-between mb-1",
        head_cell:
          "text-slate-600 rounded-md w-11 font-semibold text-xs uppercase",
        row: "flex w-full mt-1 justify-between",
        cell: cn(
          "relative p-0 text-center text-sm focus-within:relative focus-within:z-20",
          props.mode === "range"
            ? "[&:has(>.day-range-end)]:rounded-r-md [&:has(>.day-range-start)]:rounded-l-md first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md"
            : "[&:has([aria-selected])]:rounded-md",
        ),
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "size-11 p-0 font-normal aria-selected:opacity-100 hover:bg-amber-50 text-slate-700 transition-colors text-base",
        ),
        day_range_start:
          "day-range-start aria-selected:bg-amber-500 aria-selected:text-white",
        day_range_end:
          "day-range-end aria-selected:bg-amber-500 aria-selected:text-white",
        day_selected:
          "bg-amber-500 text-white hover:bg-amber-600 hover:text-white focus:bg-amber-600 focus:text-white font-semibold",
        day_today: "bg-amber-100 text-amber-900 font-bold ring-1 ring-amber-400",
        day_outside:
          "day-outside text-slate-400 aria-selected:text-slate-400 opacity-50",
        day_disabled: "text-slate-300 opacity-40 cursor-not-allowed line-through",
        day_range_middle:
          "aria-selected:bg-amber-50 aria-selected:text-amber-900",
        day_hidden: "invisible",
        ...classNames,
      }}
      components={{
        IconLeft: ({ className, ...props }) => (
          <ChevronLeft className={cn("size-4", className)} {...props} />
        ),
        IconRight: ({ className, ...props }) => (
          <ChevronRight className={cn("size-4", className)} {...props} />
        ),
      }}
      {...props}
    />
  );
}

export { Calendar };