import Image from "next/image";
import Link from "next/link";
export function Header() {
  return (
    <header className="flex w-full items-center justify-start py-5 bg-white drop-shadow-lg/7">
      <div className=" max-w-250 w-full mx-auto">
        <div className="flex items-center gap-50">
          <Image src="/kaspi-logo.svg" alt="logo" width={150} height={60} />

          <nav className="flex gap-15 text-lg text-gray-400">
            <Link href={"#clients"}>Клиентам</Link>
            <Link href={"#buisness"}>Бизнесу</Link>
            <Link href={"#kaspi-guide"}>Kaspi Гид</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
