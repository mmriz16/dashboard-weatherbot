import Image from "next/image";
import Navbar from "@/components/layout/navbar";
import Overview from "./(overview)/page";

export default function Home() {
  return (
    <div className="w-full h-screen p-2.5">
      <Image
        src="/img/bg-gracie.jpg"
        alt="Logo"
        width={1920}
        height={1080}
        className="w-full h-full object-cover absolute top-0 left-0 z-0"
      />
      <div className="flex flex-col gap-2.5 relative z-10 h-full">
        <Navbar />
        <Overview />
      </div>
    </div>
  );
}
