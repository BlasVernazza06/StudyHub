import type React from "react"

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="h-full">
      <main className="h-full">
        <div className="flex flex-col h-full">{children}</div>
      </main>
    </div>
  )
}
