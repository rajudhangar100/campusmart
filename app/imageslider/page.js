import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ImageSlider = ({ urls }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const prevImage = () => {
        if (currentIndex > 0) {
            setCurrentIndex((prev) => prev - 1);
        }
    };

    const nextImage = () => {
        if (currentIndex < urls.length - 1) {
            setCurrentIndex((prev) => prev + 1);
        }
    };

    return (
        <div className="relative w-[80%] h-auto py-2 flex justify-center items-center mx-auto ">
            {/* Left Arrow - Disabled if at first image */}
            <button 
                onClick={prevImage} 
                disabled={currentIndex === 0}
                className={`absolute left-2 p-2 rounded-full shadow-md transition-all duration-300 ${
                    currentIndex === 0 
                        ? "bg-gray-400 cursor-not-allowed opacity-50" 
                        : "bg-gray-800 text-white hover:bg-gray-700"
                }`}
            >
                <ChevronLeft size={24} />
            </button>

            {/* Image Display */}
            <div className="relative w-[70%] h-full flex justify-center items-center overflow-hidden">
                <Image
                    src={urls[currentIndex]}
                    width={300}
                    height={450}
                    alt="Post-Image"
                    className="rounded-lg transition-transform duration-500 ease-in-out"
                />
            </div>

            {/* Right Arrow - Disabled if at last image */}
            <button 
                onClick={nextImage} 
                disabled={currentIndex === urls.length - 1}
                className={`absolute right-2 p-2 rounded-full shadow-md transition-all duration-300 ${
                    currentIndex === urls.length - 1 
                        ? "bg-gray-400 cursor-not-allowed opacity-50" 
                        : "bg-gray-800 text-white hover:bg-gray-700"
                }`}
            >
                <ChevronRight size={24} />
            </button>
        </div>
    );
};

export default ImageSlider;
