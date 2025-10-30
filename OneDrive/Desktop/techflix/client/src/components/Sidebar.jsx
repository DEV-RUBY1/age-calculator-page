import { PiTelevisionFill } from "react-icons/pi";
import { MdWindow } from "react-icons/md";
import { RiFilmFill } from "react-icons/ri";
import { FaBookmark } from "react-icons/fa";
import logo from "../assets/logo.png";
import oval from "../assets/Oval.png";
import { Link } from "react-router-dom";
// import "./SideBar.css";

const Sidebar = () => {
  return (
    <div className="md:mt-[23px] md:mx-[25px] ">
      <div className="w-full relative bg-[#161d2f] py-[18px] px-[16px] flex items-center justify-between md:rounded-[10px] md:py-[24px] md:px-[24px] lg:absolute lg:flex-col lg:justify-center lg:items-center lg:top-[32px] lg:left-[32px] lg:max-w-[96px] lg:rounded-[20px] lg:py-[35.41px] lg:px-[31.86px]">
        <Link className="redmovie" to="/">
          <img
            src={logo}
            alt=""
            className="w-[25px] h-[20px] md:w-[32px] md:h-[25.6px]"
          />
        </Link>

        <div className="w-[133.54px] flex items-center justify-between md:w-[172.92px] lg:flex-col lg:justify-center lg:items-center lg:gap-[40px] lg:mt-[74.99px]">
          <Link to="/">
            <MdWindow size={30} className="text-[16px] md:text-[20px] text-white" />
          </Link>
          <Link to="/movies">
            <RiFilmFill size={30} className="text-[16px] md:text-[20px] text-white" />
          </Link>
          <Link to="/tvseries">
            <PiTelevisionFill size={30} className="text-[16px] md:text-[20px] text-white" />
          </Link>
          <Link to="/bookmark">
            <FaBookmark size={30} className="w-[13.54px] h-[16px] md:w-[16.92px] md:h-[20px]  text-white" />
          </Link>
        </div>

        <div className="lg:mt-[552px]">
          <img
            src={oval}
            alt="applogo"
            className="w-[24px] md:w-[32px] lg:w-[40px] cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
