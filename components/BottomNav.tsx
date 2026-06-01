import Link from "next/link";
import { LayoutGrid, Music, Plus } from "lucide-react";

type Tab = "FEED" | "PRODUCERS" | "SUBMIT";

const TABS: { id: Tab; label: string; href: string; Icon: typeof LayoutGrid }[] =
  [
    { id: "FEED", label: "FEED", href: "/feed", Icon: LayoutGrid },
    { id: "PRODUCERS", label: "PRODUCERS", href: "/producers", Icon: Music },
    { id: "SUBMIT", label: "SUBMIT", href: "/submit", Icon: Plus },
  ];

type BottomNavProps = {
  active?: Tab;
};

export default function BottomNav({ active = "FEED" }: BottomNavProps) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-[#1e1e1e] bg-black">
      <div className="mx-auto flex max-w-md items-center justify-around px-4 py-3">
        {TABS.map(({ id, label, href, Icon }) => {
          const isActive = id === active;
          return (
            <Link
              key={id}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`flex flex-col items-center gap-1 font-spaceMono text-xs tracking-wider transition-colors duration-200 ${
                isActive ? "text-white" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <Icon size={20} />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
