import Image from "next/image";
export function Header() {
  return (
    <header className=" py-6 bg-white shadow-md">
      <div className="flex w-1/2 justify-between px-20">
        <Image src="/kaspi-logo.svg" alt="logo" width={120} height={60} />

        <ul className="flex gap-5 text-lg text-gray-400">
          <li>Клиентам</li>
          <li>Бизнесу</li>
          <li>Kaspi Гид</li>
        </ul>
      </div>
    </header>
  );
}
