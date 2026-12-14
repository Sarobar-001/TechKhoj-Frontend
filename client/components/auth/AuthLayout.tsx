import Image from "next/image";
import type { ReactNode } from "react";

type AuthLayoutProps = {
  description: string;
  footnote: string;
  children: ReactNode;
};

export default function AuthLayout({ description, footnote, children }: AuthLayoutProps) {
  return (
    <main className="grid min-h-screen bg-[#f8faf9] text-[#0b1630] lg:grid-cols-[5fr_7fr]">
      <aside className="flex flex-col justify-between gap-8 border-r border-[#d5e5e2] bg-[#e6f4f1] p-6 lg:p-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#005e54] text-xl text-white" aria-hidden="true">
              ⚙
            </span>
            <span className="text-xl font-semibold">TechKhoj</span>
          </div>
          <h1 className="mt-6 text-3xl font-bold">Discover. Compare. Choose Smarter.</h1>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">{description}</p>
        </div>

        {/* Put your illustration at public/auth-illustration.png */}
        <Image
          src="/auth-illustration.png"
          alt="Laptop showing IT hardware price comparison"
          width={620}
          height={466}
          priority
          className="mx-auto hidden h-auto w-full max-w-md rounded-xl border border-[#d5e5e2] lg:block"
        />

        <p className="text-xs text-slate-600">{footnote}</p>
      </aside>

      <section className="flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          {children}
        </div>
      </section>
    </main>
  );
}