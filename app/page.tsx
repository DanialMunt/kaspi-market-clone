import Image from "next/image";
import { ProductListPage } from "./(buyer)/page";
import { Header } from "./shared/components/layout/Header";

export default function Home() {
  return (
    <main className="">

      
      <Header />
      <ProductListPage />
    </main>
  );
}
