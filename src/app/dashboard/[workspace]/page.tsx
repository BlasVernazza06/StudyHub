import NavLinksPages from "@/components/nav-links-pages"
import NotesTabs from "./components/notes-tab"

export default function WorkspacePage({ 
  params 
}: { 
  params: { workspace: string } 
}) {
  const { workspace } = params

  return (
    <div>
      <header>
        <NavLinksPages workspace={workspace} />
      </header>
      <main>
        <div className="flex flex-col">
            <header>
                <NotesTabs />
            </header>
        </div>
      </main>
    </div>
  )
}
