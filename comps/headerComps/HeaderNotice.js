import { useState, useEffect } from "react";
import UnlimitedBundleNotice from "../noticeBaner/UnlimitedBundleNotice";
import BlackFridayNotice from "../noticeBaner/BlackFridayNotice";
import BlackFridayNotice26 from "../noticeBaner/BlackFridayNotice26";
import ChristmasGiftNotice from "../noticeBaner/ChristmasGiftNotice";
import RewardProgramBaner from "../noticeBaner/RewardProgramBaner";

export default function HeaderNotice({
  noticeData,
  locationSlug,
  giftBooking,
}) {
  const [currentNotice, setCurrentNotice] = useState("uer");

  useEffect(() => {
    const expireDate = new Date("2026-11-29T00:11:59");
    const currentTime = new Date();
    const timeRemainingMs = expireDate.getTime() - currentTime.getTime();
    if (timeRemainingMs > 0) {
      setCurrentNotice("bfdy");
    } else {
      setCurrentNotice("default");
    }
  }, []);

  return (
    <div className="header-notice-container">
      {currentNotice == "bfdy" && (
        <>
          <BlackFridayNotice26
            locationSlug={locationSlug ? locationSlug : false}
            giftBooking={giftBooking ? giftBooking : false}
          />
        </>
      )}
      {currentNotice == "default" && (
        <>
          <RewardProgramBaner
            noticeData={noticeData ? noticeData : false}
            locationSlug={locationSlug ? locationSlug : false}
            giftBooking={giftBooking ? giftBooking : false}
          />
        </>
      )}
    </div>
  );
}
