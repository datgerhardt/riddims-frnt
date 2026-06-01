import Link from "next/link";

// Shared sticky header for the main dark-app pages (feed / producers / submit).
export default function AppHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-[#1e1e1e] bg-black/90 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <Link href="/feed" className="flex items-center gap-1.5">
          <span className="font-oswald text-xl font-black uppercase tracking-wider">
            Riddims
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
        </Link>
        <div className="flex items-center gap-1.5 text-sm text-green-400">
          <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
          <span aria-hidden="true">🇯🇲</span>
          <span>Jamaica</span>
        </div>
      </div>
    </header>
  );
}
