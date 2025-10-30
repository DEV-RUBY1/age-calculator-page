import React from "react";

const Bookmarked = () => {
  return (
    <div
      className={`
        /* mobile (default) */
        mt-[12px]

        /* tablet-ish */
        sm:mt-[15px] 

        /* desktop */
        lg:mt-[20px] 
      `}
    >
      <h2
        className={`
          m-0 text-start text-[#ffffff]
          /* font size: mobile -> 20px, tablet/desktop -> 32px */
          text-[20px] sm:text-[32px] lg:text-[32px] font-normal
        `}
      >
        Bookmarked Shows
      </h2>

      <div
        className={`
          mt-[8px]
          grid gap-[5px]
          /* columns: mobile 2, tablet 3, desktop 4 */
          grid-cols-2 sm:grid-cols-3 lg:grid-cols-4
        `}
      >
        <p className="text-white text-start m-0">No bookmarked shows found.</p>
      </div>
    </div>
  );
};

export default Bookmarked;
