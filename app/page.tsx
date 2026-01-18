import Image from "next/image";
import { ProductListPage } from "./(buyer)/page";
import { Header } from "./shared/components/layout/Header";
import Searchbar from "./shared/components/layout/Searchbar";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col  ">
      <Header />
      <div className="flex flex-col gap-3 mx-auto w-full max-w-250">
       
          <Searchbar city="Астана" />

      </div>
      {/* <ProductListPage /> */}
    </main>
  );
}
