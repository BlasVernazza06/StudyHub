import Workspaces from "./components/workspaces"

export default function HomePage() {
  return (
    <div className="w-full flex justify-center">
      <div className="max-w-7xl w-full mt-10 px-4">
        <header className="mb-7 animate-in fade-in-0 slide-in-from-top-4 duration-500">
          <h1 className="text-2xl font-medium bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
            Mis Workspaces
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Organiza y colabora en tus proyectos</p>
        </header>

        {/* Grid responsive en lugar de flex */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <Workspaces />
        </div>
      </div>
    </div>
  )
}
