import { useState, useEffect } from "react";
import { FiExternalLink, FiX } from "react-icons/fi";
import { getCookies, getCookie, setCookie, deleteCookie } from "cookies-next";
import { escapeGameBundleBookingList } from "../../lib/v2/data/escapeGameBundleBookingList";

import { useSiteData } from "../../contexts/SiteDataContext";
import { TbCopy } from "react-icons/tb";
import NoticeTimer from "./NoticeTimer";
export default function BlackFridayNotice26({
  noticeData,
  locationSlug,
  giftBooking,
}) {
  const { openModalMenu, closeModalMenu, setModalMenuType, setModalGame } =
    useSiteData();
  const [showNotice, setShownotice] = useState(false);
  const closeNotice = () => {
    setCookie("close-h-notice", true, {
      path: "/",
      maxAge: 1000, // Expires after 10 hours
      sameSite: true,
    });
    setShownotice(false);
    setModalMenuType(null);
    setModalGame(null);
    closeModalMenu();
  };
  useEffect(() => {
    // const winSize = screen.width;
    //console.log(winSize);
    //  const noticeExp = getCookie("close-h-notice");
    const noticeClose = getCookie("close-h-notice");
    if (!noticeClose) {
      setShownotice(true);
    }
  }, []);
  const showLocModal = () => {
    const body = document.getElementsByTagName("body")[0];
    body.classList.remove("overflow-hidden");
    setModalMenuType("gift-card");
    openModalMenu();
  };
  const bookBundle = (locationSlug) => {
    const bookingData = escapeGameBundleBookingList[locationSlug];
    console.log(bookingData);
    FH.open({
      shortname: bookingData.shortName,
      fallback: "simple",
      fullItems: "yes",
      flow: bookingData.flow,
    });
  };

  const bookGiftCard = (bookingData) => {
    FH.open({
      shortname: bookingData.shortName,
      fallback: "simple",
      fullItems: "yes",
      flow: bookingData.flow,
      view: { item: bookingData.itemNo },
    });
  };
  const copyToClipboard = async (textToCopy) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      alert("Coupon Code copied to clipboard!");
    } catch (err) {
      alert("Failed to Coupon Code. Please try again.");
    }
  };
  return (
    showNotice && (
      <div className="header-notice-bfdy  bg-[#140200] relative border-b md:border-b-1.5 border-red-700 overflow-hidden">
        {/*==============================bg-img*/}
        <div className="bfdy-notice-bg w-full h-full absolute top-0 left-0">
          <img
            className="object-cover object-center w-full h-full hidden md:block"
            src={"/assets/notice/black-friday-gift-card-bg.jpg"}
          ></img>
          <img
            className="object-cover object-center w-full h-full md:hidden"
            src={"/assets/notice/black-friday-gift-card-bg-m.jpg"}
          ></img>
        </div>
        {/*=========================================bfdy notice bar */}
        <div className="notice-content relative z-20">
          <div className="w-full md:w-[760px] lg:w-[1000px] xl:w-[1190px] 2xl:w-[1230px] lg:mx-auto ">
            <div className="bfdy-notice-container flex justify-center flex-wrap md:justify-center items-start  md:items-center md:space-x-4 lg:space-x-5 xl:space-x-8 2xl:space-x-10 px-2 py-[.37rem] lg:py-1.5 2xl:py-2">
              {/*=========================================Ext Offer
              <div className="rotate-[-17deg] md:rotate-[-24deg] -skew-x-12 ">
                <p className="ext-offer text-red-stroke-sm  text-[#e8e8e8] animate-slide-in-left  text-[.6rem] rm:text-[.66rem] sm:text-[.7rem] md:text-[.72rem] xl:text-[.85rem] 2xl:text-[.9rem]   text-center  leading-[1]">
                  Offer Extended!
                </p>
              </div>
            =========================================bfdy notice ribbon  Ext Offer*/}
              {/*=========================================bfdy notice ribbon */}
              <div className="order-1 bfdy-notice-ribb max-w-[66px] md:max-w-[72px] lg:max-w-[82px] xl:max-w-[96px]  flex items-end md:block mx-2 rm:mx-3 md:mx-0 ">
                <img
                  className="max-w-[52px] rm:max-w-[60px] sm:max-w-[64px] md:max-w-[75px] lg:max-w-[84px] xl:max-w-[112px]  4xl:max-w-[116px] "
                  src={"/assets/notice/gift-card-notice-baner.png"}
                  alt="black friday gift card"
                ></img>
              </div>
              {/*=========================================bfdy notice links and text*/}
              <div className="w-full mt-1.5 md:mt-0 order-3 md:order-2 md:w-auto bfdy-content-box text-[#E8E8E8]  text-[.64rem] rm:text-[.72rem] sm:text-[.76rem] md:text-[.85rem] xl:text-[1.07rem] 2xl:text-[1.15rem]   text-center  leading-[1]">
                <div className="bfdy-content-container flex items-center justify-center space-x-1 md:space-x-1 lg:space-x-2 xl:space-x-3">
                  <div className="bfdy-n-item-1">25% Off</div>
                  <div className="bfdy-n-item-2">|</div>
                  <div className="bfdy-n-item-3 bg-[#0D542B]/10 cursor-pointer hover:bg-red-700 flex items-center  space-x-1 md:space-x-2 px-1.5 py-1.5 lg:px-3 md:py-2 rounded border border-dashed border-[#d9d9d9] hover:border-red-700 hover:text-white text-[#98FFBF]  transition-all duration-500 ">
              
                    <button
                      onClick={() => copyToClipboard("GIFT25")}
                      className=" hover:text-white text-[#98FFBF] flex items-center space-x-1 justify-center  copy-btn font-semibold text-[.65rem] rm:text-[.75rem] sm:text-[.85rem] xl:text-[1rem] leading-[1]"
                    >
                      <span className="text-[.66rem] rm:text-[.77rem] sm:text-[.87rem] xl:text-[1rem] text-[#ebebeb]">
                        code: 
                      </span>
                      <span>GIFT25</span>
                      <span className="text-[.74rem] sm:text-[1rem] md:text-[1.1rem]">
                        <TbCopy />
                      </span>
                    </button>
                  </div>
                  <div className="bfdy-n-item-4">
                    {locationSlug && (
                      <button
                        onClick={() => bookGiftCard(giftBooking)}
                        className="ml-1 md:ml-1.5 px-2 py-1.5 lg:px-3 md:py-2  rounded border border-[#e8e8e8] hover:border-red-700 bg-transparent hover:bg-red-700 text-red-600 hover:text-white font-bold  text-[.66rem] rm:text-[.77rem] sm:text-[.87rem] xl:text-[1rem] leading-[1] transition-all duration-500 "
                      >
                        BUY GIFT CARD
                      </button>
                    )}
                    {!locationSlug && (
                      <button
                        onClick={showLocModal}
                        className="ml-1 md:ml-1.5 px-2 py-1.5 lg:px-3 md:py-2 rounded border border-[#e8e8e8] hover:border-red-700 bg-transparent hover:bg-red-700 text-red-600 hover:text-white font-bold  text-[.66rem] rm:text-[.77rem] sm:text-[.72rem] xl:text-[1rem] leading-[1] transition-all duration-500 "
                      >
                        BUY GIFT CARD
                      </button>
                    )}
                  </div>
                  <div className="bfdy-n-item-5 pl-1 md:pl-2">
                    <a className="hover:text-red-700" href={"/gift-cards"}>
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
              {/*=========================================bfdy notice timer*/}
              <div className=" order-2 md:order-3 bfdy-timer-container">
                <NoticeTimer />
                 <div className="offer ends mt-1">
                <p className="ext-offer  text-[#E0BF62] animate-slide-in-left  text-[.64rem] rm:text-[.66rem] sm:text-[.67rem] md:text-[.7rem] xl:text-[.75rem] 2xl:text-[.8rem]    leading-[1]">
                  Ends sun 11/29
                </p>
              </div>
              </div>
              {/*=========================================Ext Offer
              <div className="rotate-[-24deg] -skew-x-12 hidden lg:block order-5">
                <p className="ext-offer text-red-stroke-sm  text-[#e8e8e8] animate-slide-in-left  text-[.64rem] rm:text-[.72rem] sm:text-[.76rem] md:text-[.75rem] xl:text-[.85rem] 2xl:text-[.9rem]   text-center  leading-[1]">
                  Ends sun 11/29
                </p>
              </div>
             =========================================bfdy notice ribbon  Ext Offer*/}
            </div>
          </div>
        </div>
        {/*=========================================bfdy notice bar */}
        {/*=========================================bfdy notice close */}
        <div className="header-notice-close absolute top-0 right-1 rm:right-2 sm:right-2.5 md:right-1 lg:right-6 bottom-4 md:bottom-0 my-auto z-30 w-[20px] h-[20px] md:w-[28px] md:h-[28px] ">
          <button
            onClick={() => closeNotice()}
            className="text-[#e8e8e8] hover:text-[#ffffff] text-[1.5rem] md:text-[1.65rem]  lg:text-[2rem] bg-[rgba(0,0,0,0.5)]"
          >
            <FiX />
          </button>
        </div>
      </div>
    )
  );
}
