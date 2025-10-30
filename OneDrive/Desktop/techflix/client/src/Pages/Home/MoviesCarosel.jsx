import { RiFilmFill } from "react-icons/ri";
import { BiBookmark } from "react-icons/bi";
import image from "../../assets/movie14.png"

const MovieCarousel = () => {
  return (
    <div className="relative overflow-hidden w-full">
      <div className="flex justify-start items-center gap-8 transition-all duration-1000 ease-in-out md:gap-5">
        <div className="relative mt-6">
          <div className="w-[470px] h-[230px] overflow-hidden relative md:w-[240px] md:h-[140px]">
            <img
              src={image}
              className="w-full h-full object-cover rounded-lg filter brightness-[70%]"
              alt="Movie"
            />
            <div className="absolute top-3.5 right-6 text-white cursor-pointer">
              <BiBookmark />
            </div>
          </div>

          <div className="absolute bottom-5 left-6 flex flex-col justify-start items-start">
            <div className="flex justify-start items-center gap-2 text-white text-sm font-normal md:gap-1 md:text-xs">
              <p className="m-0">1996</p>
              <p className="mb-0.5">.</p>
              <span className="flex justify-start items-center gap-1 md:gap-0.5">
                <RiFilmFill />
                <p className="m-0">TV Series</p>
              </span>
              <p className="mb-0.5">.</p>
              <p className="m-0">4.8</p>
            </div>
            <p className="m-0 text-white text-xl font-normal md:text-sm">
              SCOOBYDOO
            </p>
          </div>
        </div>
      </div>
      <button className="prev-button absolute top-1/2 -translate-y-1/2 left-0 bg-black bg-opacity-50 text-white border-0 p-2.5 cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed">
        Prev
      </button>
      <button className="next-button absolute top-1/2 -translate-y-1/2 right-0 bg-black bg-opacity-50 text-white border-0 p-2.5 cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed">
        Next
      </button>
    </div>
  );
};

export default MovieCarousel;
