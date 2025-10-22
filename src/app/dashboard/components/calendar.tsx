"use client"

import * as React from "react"
import { Calendar } from "@/components/ui/calendar"

export function CalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <div className="animate-in fade-in-0 slide-in-from-top-2 duration-500">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-lg border shadow-sm mb-2 transition-all duration-200 hover:shadow-md"
        captionLayout="dropdown"
      />
    </div>
  )
}
