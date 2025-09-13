import Image from "next/image";
import Images from "./components/Images";
import ContentContainer from "./components/ContentContainer";

export default function Home() {
  return (
    <main className="font-montserrat text-[14px] flex justify-center items-center min-h-screen bg-cream">
      <section className="flex flex-col md:flex-row rounded-xl overflow-hidden shadow-lg">
        <Images />
        <ContentContainer />
      </section>
    </main>
  );
}
