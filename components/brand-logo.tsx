import Image from "next/image";

export function BrandLogo() {
  return (
    <Image
      src="/images/lidia-logo.png"
      alt=""
      width={2180}
      height={720}
      sizes="190px"
      className="h-auto w-[190px] shrink-0 mix-blend-screen"
    />
  );
}
