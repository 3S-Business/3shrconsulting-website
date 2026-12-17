import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Blobs } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-mist">
      <Blobs />
      <div className="container-x hero-in relative flex flex-col items-center py-28 text-center">
        <Image src="/logo-mark.png" alt="" width={600} height={600} className="animate-float w-56" />
        <p className="mt-6 font-display text-7xl font-extrabold text-gradient">404</p>
        <h1 className="mt-2 text-3xl font-bold">This page couldn&apos;t be found</h1>
        <p className="mt-3 max-w-md">The page you&apos;re looking for may have moved. Let&apos;s get you back on track.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            Back to home <Icon name="arrow" className="size-4" />
          </Link>
          <Link href="/services" className="btn btn-outline">
            Our services
          </Link>
        </div>
      </div>
    </section>
  );
}
