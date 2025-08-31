
import React, { useEffect, useState } from "react";
const ProductImg = [
    {
        id: 1,
        src:" https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        alt: "Product 1",
    },
    {
        id: 2,
        src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D ",
        alt: "Product 2",
    },
    {
        id: 3,
        src: "https://images.unsplash.com/photo-1585155770447-2f66e2a397b5?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        alt: "Product 3",
    },
    {
        id: 4,
        src: "https://plus.unsplash.com/premium_photo-1664202526559-e21e9c0fb46a?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        alt: "Product 4",
    },
];
const HomeBanner = () => {
    const [active, SetActive] = useState(0);
    const handleNext = () => {
        SetActive((pre) => (pre + 1) % ProductImg.length)
    }
    const handlePrev = () => {
        SetActive((pre) => (pre - 1 + ProductImg.length) % ProductImg.length)
    }

    useEffect(() => {
        const interval = setInterval(() => {
            handleNext()
        }, 3000);

        return () => clearInterval(interval);
    }, [])



    return (
        <div className=" relative h-96">
            <div className={`relative h-full w-full `}>
                {ProductImg.map((product, index) => (
                    <img key={product.id} src={product.src} alt={product.alt} className={`h-full absolute w-full  object-cover transition-opacity duration-700 ease-in-out ${index === active ? 'opacity-100' : 'opacity-0'}`} />
                ))}
            </div>

            {/* <img src={ProductImg[active].src} alt="" className="h-full w-full  object-cover" /> */}
            {/* buttons */}
            <div className="absolute top-1/2   w-full  -translate-y-1/2 flex justify-between gap-4">
                <button onClick={handlePrev} className="bg-gray-800 rounded text-white py-2 px-4  hover:bg-gray-700">
                    Prev
                </button>
                <button onClick={handleNext} className="bg-gray-800 rounded text-white py-2 px-4  hover:bg-gray-700">
                    Next
                </button>
            </div>

        </div>
    );
};

export default HomeBanner;
