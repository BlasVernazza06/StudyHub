export default function AuthLayout({
    children,
  }: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col min-h-screen">
            <header className="flex justify-between border-b border-[var(--border)] py-4 px-6">
                <div className="flex items-center gap-2">
                    <img src="" alt="" />
                    <span className="text-2xl font-bold">StudyHub</span>
                </div>
            </header>

            <div className="flex-1 flex justify-center items-center">
                {children}
            </div>
        </div>
    );
}