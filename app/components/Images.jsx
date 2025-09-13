import Image from "next/image";

export default function Images() {
  return (
    <>
      <Image
        src="/image-product-desktop.jpg"
        width={300}
        height={450}
        className="hidden md:block object-cover"
        alt="Perfume"
      />
      <Image
        src="/image-product-mobile.jpg"
        width={375}
        height={240}
        className="md:hidden object-cover"
        alt="Perfume"
      />
    </>
  );
}