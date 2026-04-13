export function Main({ children }: { children: React.ReactNode }) {
  return (
    <main
      id="main-content"
      className="relative z-0 min-h-0 w-full min-w-0 flex-1 overflow-x-clip"
    >
      {children}
    </main>
  );
}
