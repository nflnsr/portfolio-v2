import { SetThemeBtn } from "./ui/set-theme-btn";

export function Header() {
  return (
    <header className="sticky top-0 left-0 z-10 h-(--header-height) w-full border-b border-black bg-white dark:border-white dark:bg-neutral-950">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-2 sm:px-4">
        <h1 className="font-sans text-xl font-bold">nflnsr</h1>
        <SetThemeBtn />
      </div>
    </header>
  );
}
