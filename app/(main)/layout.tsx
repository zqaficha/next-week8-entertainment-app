"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

const nav = [
  ["/", "home", "Home"],
  ["/movies", "movies", "Movies"],
  ["/tv", "tv-series", "TV series"],
  ["/bookmarked", "bookmark", "Bookmarked"],
];

export default function MainLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { status } = useSession({
    required: true,
    onUnauthenticated: () => router.replace("/login"),
  });

  if (status !== "authenticated") return <p className="p-8">Loading...</p>;

  return (
    <div className="md:p-6 lg:flex lg:gap-8">
      <header className="flex items-center justify-between bg-[#161D2F] p-4 md:rounded-xl lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)] lg:w-24 lg:flex-col lg:py-8">
        <img src="/assets/logo.svg" alt="Logo" className="w-7" />
        <nav className="flex gap-6 lg:mb-auto lg:mt-16 lg:flex-col lg:gap-9">
          {nav.map(([href, icon, label]) => (
            <Link key={href} href={href} aria-label={label} title={label}>
              <img
                src={`/assets/icon-nav-${icon}.svg`}
                alt=""
                className={pathname === href ? "brightness-0 invert" : ""}
              />
            </Link>
          ))}
        </nav>
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          title="Log out"
          aria-label="Log out"
        >
          <img
            src="/assets/image-avatar.png"
            alt=""
            className="size-8 rounded-full border border-white lg:size-10"
          />
        </button>
      </header>
      <main className="min-w-0 flex-1 space-y-8 p-4 md:px-0">{children}</main>
    </div>
  );
}
