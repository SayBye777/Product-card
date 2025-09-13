import Image from "next/image";

export default function Button({label}){
    return (
        <button className="p-4 flex justify-center gap-4 bg-button hover:bg-buttonhover cursor-pointer text-white rounded-xl">
            <Image
                src={"/icon-cart.svg"}
                width={20}
                height={15}
                alt="cart"
            />
            <p className="font-bold">{label}</p>
        </button>
    )
}