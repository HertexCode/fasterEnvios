import React from "react";
import ImagenBanner from "../../../assets/banner.jpg";
import { IconoFlechaDerecha } from "../../../components/iconos/index";

const Banner = () => {
    return (
        <div id="carouselExample" className="relative flex w-full items-center justify-center overflow-hidden">
            <div className="h-full w-full">
                <div className="h-full w-full">
                    <img className="block h-full w-full object-cover object-bottom" src={ImagenBanner} alt="banner 1" />
                </div>
            </div>
            <button type="button" className="absolute bottom-1/4 left-1/4 z-10 flex max-w-[80%] items-center justify-center gap-2 whitespace-nowrap rounded-[15px] border-0 bg-[#28B463] px-[2%] py-[0.4%] text-center text-[150%] text-[#F2F2F2] transition-colors hover:bg-[#ffb000]">Vamos allá... <IconoFlechaDerecha className="size-[1.4em]" aria-hidden="true" /></button>
        </div>
    )
}
export default Banner;
