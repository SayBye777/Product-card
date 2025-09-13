import Button from "./Button";

export default function ContentContainer() {
  return (
    <div className="flex flex-col justify-between md:w-[300px] w-[375px] bg-white p-6">
      <p className="uppercase tracking-[0.3em] text-graytext text-sm">Perfume</p>
      <h1 className="font-fraunces text-3xl md:text-4xl mt-3 mb-4">
        Gabrielle Essence Eau De Parfum
      </h1>
      <p className="text-graytext mb-6">
        A floral, solar and voluptuous interpretation composed by Olivier Polge,
        Perfumer-Creator for the House of CHANEL.
      </p>
      <div className="flex items-center gap-8 mb-6">
        <p className="font-fraunces font-bold text-3xl text-button">
          $149.99
        </p>
        <p className="line-through text-gray-400">$169.99</p>
      </div>
      <Button
       label="Add to Cart"
     />
    </div>
  );
}