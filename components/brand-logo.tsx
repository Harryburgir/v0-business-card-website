import Image from "next/image";

export function BrandLogo() {
  return (
    <span className="relative block h-[56px] w-[190px] shrink-0 overflow-hidden" aria-hidden="true">
      <Image
        src="/images/lidia-salon-logo-source.jpeg"
        alt=""
        fill
        sizes="190px"
        className="scale-[1.2] object-cover object-center"
      />
    </span>
  );
}
