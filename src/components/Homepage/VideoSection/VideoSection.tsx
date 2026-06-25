"use client";

import React from "react";
import styles from "./VideoSection.module.css";
import { CountUpGroup } from "./components/CountUpGroup";
import { DecoImage } from "./components/DecoImage";
import { useResponsive } from "@/hooks/useResponsive";
import { useFetchEcompage } from "@/apis/queryFunctions/ecompagesFunctions";
import { useParams } from "next/navigation";

interface VideoSectionProps {
  isActive?: boolean;
  data?: any;
}

export default function VideoSection({ isActive = false, data }: VideoSectionProps) {
  const params = useParams();
  const locale = (params?.locale as string) || "vi";

  // Lấy dữ liệu các con số thống kê từ trang xuất khẩu (như trong JSON bạn gửi)
  const { data: exportPageData } = useFetchEcompage("trang-xuat-khau-viet-thien", locale);
  const infoXuatkhau = Array.isArray(exportPageData?.add_on_data) ? exportPageData.add_on_data : [];

  // Tìm phần tử có title là "Video" trong mảng add_on_data của dữ liệu chung
  const videoData = Array.isArray(data?.add_on_data)
    ? data.add_on_data.find((item: any) => item.title === "Video")
    : data;

  // Lấy link video và thêm tham số autoplay, tắt tiếng (mute=1) để chạy mượt và ẩn nút
  let linkVideo = videoData?.content_3 || videoData?.summary || "";
  if (linkVideo && !linkVideo.includes("autoplay=1")) {
    linkVideo += (linkVideo.includes("?") ? "&" : "?") + "autoplay=1&mute=0&controls=0&rel=0&modestbranding=1&iv_load_policy=3";
  }

  // Ảnh trang trí từ picture và picture_2
  const decoImage1 = videoData?.picture || "";
  const decoImage2 = videoData?.picture_2 || "";

  const { isDesktop, isTablet, isMobile } = useResponsive();
  const [isVideoLoaded, setIsVideoLoaded] = React.useState(false);

  React.useEffect(() => {
    // Đợi 2 giây để Youtube ẩn hết các nút UI rồi mới hiện video
    const timer = setTimeout(() => {
      setIsVideoLoaded(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles.video_root}>
      {/* Info Section - Hiển thị bên trên ở Mobile */}
      {isMobile && (
        <CountUpGroup
          infoList={infoXuatkhau}
          isActive={isActive}
          isDesktop={isDesktop}
          isTablet={isTablet}
          style={{ marginBottom: "30px" }}
        />
      )}

      {/* Video Wrapper */}
      <div className={styles.video_wrapper}>
        {/* Deco left & right - Chỉ hiện ở Desktop/Tablet */}
        {!isMobile && (
          <>
            <DecoImage
              side="left"
              isActive={isActive}
              isDesktop={isDesktop}
              img_url={decoImage1}
            />
            <DecoImage
              side="right"
              isActive={isActive}
              isDesktop={isDesktop}
              img_url={decoImage2}
            />
          </>
        )}

        {/* Video Frame */}
        <div className={styles.video_container}>
          <iframe
            className={styles.video_iframe}
            style={{
              opacity: isVideoLoaded ? 1 : 0,
              transition: "opacity 1s ease-in-out"
            }}
            src={linkVideo}
            title="Viet Thien Video Player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
          {/* Lớp phủ chặn tương tác để ẩn hoàn toàn nút Youtube */}
          <div className={styles.video_overlay}></div>
        </div>
      </div>

      {/* Info Section - Hiển thị bên dưới ở Desktop/Tablet */}
      {!isMobile && (
        <CountUpGroup
          infoList={infoXuatkhau}
          isActive={isActive}
          isDesktop={isDesktop}
          isTablet={isTablet}
        />
      )}
    </div>
  );
}
