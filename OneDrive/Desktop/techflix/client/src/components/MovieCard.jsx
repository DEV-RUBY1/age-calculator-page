import { RiFilmFill } from "react-icons/ri";
import movie9 from "../assets/movie9.png";
import { IoBookmark, IoBookmarkOutline } from "react-icons/io5";
import useAuth from "../hooks/useAuth"

const MovieCard = ({movie, updateUI}) => {
  const [user, token] = useAuth()

  const {_id, image, title, year, type, rated,bookmarkedBy} = movie

  const bookmarkedIcon = bookmarkedBy.includes(user?.id) ? (
   <IoBookmark
      onclick={()=>{
       updateUi("remove", _id, token, user?.id)
      }}
   />
  ) : (
    <IoBookmarkOutline
      onClick={()=>{
         updateUI("add", _id, token, user?.id);
      }}
    />
  )


  return (
    <div className="movie-card flex flex-col justify-start items-start gap-[10px]">
      <div className="maincards relative w-[164px] h-[110px] mt-6 sm:w-[220px] sm:h-[140px] sm:mt-6 lg:w-[280px] lg:h-[174px] lg:mt-8">
        <img src={movie9} className="w-full h-full object-cover rounded-lg" />

        <div className="bkmak absolute top-[10px] right-[20px] text-white cursor-pointer" >
          {bookmarkedIcon}
        </div>

        <div className="empty" > </div>
      </div>

      <div className="movie-details flex flex-col justify-start items-start">
        <div className="cardico flex items-center justify-start gap-[3px] sm:gap-[5px] lg:gap-[7px]">
          <p className="m-0 text-[8px] sm:text-[12px] lg:text-[13px] font-normal text-white">
            2025
          </p>

          <p className="dott mb-1 text-[3px] font-semibold leading-none">.</p>

          <span className="doicon flex items-center justify-start gap-[3px] sm:gap-[5px] text-white">
            <RiFilmFill />
            <p className="m-0 tvvvm text-[8px] sm:text-[12px] lg:text-[13px] font-normal">
              TV Series
            </p>
          </span>

          <p className="dott mb-1 text-[3px] font-semibold leading-none">.</p>

          <p className="m-0 text-[8px] sm:text-[12px] lg:text-[13px] font-normal">
            4.3
          </p>
        </div>

        <div className="cardtits">
          <p className="m-0 text-[12px] sm:text-[16px] lg:text-[18px] font-normal text-white">
            Fantastic 4
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
