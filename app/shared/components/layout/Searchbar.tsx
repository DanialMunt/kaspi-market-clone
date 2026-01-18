import { EllipsisVertical, Search } from "lucide-react";
import Link from "next/link";

type Props = {
  city: string;
};

export default function Searchbar({ city = "Астана" }: Props) {
  return (
    <div className="flex border-collapse py-5">
      <div className="grid grid-cols-[1fr_6fr_1fr] grid-flow-row">
        <Link
          href={"/"}
          className="border bg-gray-100/50 border-border border-r-0 px-5 flex items-center "
        >
          <h2 className="font-bold text-sm text-secondary">Магазин</h2>
        </Link>

        <div className="flex w-full">
          <input
            className="px-5 w-full text-sm text-gray-500 focus:outline-none focus:ring-0 focus:border-secondary hover:border-secondary bg-white border border-border "
            placeholder="Поиск товаров"
          />

          <div className="flex items-center justify-center bg-secondary px-3">
            <Search color="white" width={20} />
          </div>
        </div>

        <div className="flex flex-col text-sm pl-5">
          <span>Мой город:</span>
          <span className="text-secondary underline underline-offset-3 decoration-dashed cursor-pointer">
            {city}
          </span>
        </div>
      </div>
    </div>
  );
}
