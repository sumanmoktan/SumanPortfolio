"use client";

import Image from "next/image";
import Link from "next/link";

import HeroImg from "@/public/hero(1).png";
import Herolmg1 from "@/public/Hero-elm1.svg";
import Herolmg2 from "@/public/Hero-elm2.svg";
import Herolmg3 from "@/public/Hero-elm3.svg";
import Herolmg4 from "@/public/Hero-elm4.svg";

// import Herolmg4 from '@/public/Hero-elmg4.svg';

import HotTopic1 from "@/public/hot-topic1.webp";
import HotTopic2 from "@/public/hot-topic2.webp";
import HotTopic3 from "@/public/hot-topic3.webp";
import HotTopic4 from "@/public/hot-topic4.webp";
import HotTopic5 from "@/public/hot-topic5.webp";
import HotTopic6 from "@/public/hot-topic6.webp";
import HotTopic7 from "@/public/hot-topic7.webp";
import HotTopic8 from "@/public/hot-topic8.webp";
import HotTopic9 from "@/public/hot-topic9.webp";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const HotTopicData = [
  { id: "1", title: "Travel", subtitle: "36 Articles", image: HotTopic1 },
  { id: "2", title: "Travel1", subtitle: "36 Articles 2", image: HotTopic2 },
  { id: "3", title: "Travel2", subtitle: "36 Articles 3", image: HotTopic3 },
  { id: "4", title: "Travel3", subtitle: "36 Articles 4", image: HotTopic4 },
  { id: "3", title: "Travel2", subtitle: "36 Articles 3", image: HotTopic3 },
];

export default function Hero() {
  return (
    <>
      <div className="hero hero-header px-[8%] lg:px-[16%] pt-10 text-(--white)">
        {/* hero section */}
        <div className="w-full flex flex-col lg:flex-row gap-5 justify-between items-center">
          <div className="w-full z-10 lg:w-1/2">
            <span className="text-(--text-light) font-bold text-[13px]">
              Hey There!
            </span>
            <h1 className="text-(--text) Notoserif text-7xl font-bold my-5">
              I'm Suman Moktan
            </h1>
            <p className="text-[15px] font-light text-(--text-light)">
              I’m a BSc CSIT student at Tribhuvan University and a Backend
              Developer at Yottabytesjet. I build scalable and efficient
              server-side applications using modern technologies like Node.js,
              Express, and MongoDB. I also have experience with Python and Data
              Science, which I studied at Code IT Institute. I’m passionate
              about clean code, problem-solving, and continuously improving my
              skills.
            </p>
            <div className="flex gap-2 items-center justify-between p-1 mt-10">
              <div className="hero-input border border-(--prim-color) rounded p-1 w-full max-w-xl  flex gap-5 justify-between">
                <input
                  type="text"
                  placeholder="Type your email address"
                  className="w-full outline-none ps-3 text-black"
                />
                <button className="btn nav-bt font-medium px-4 py-2 rounded-md hover:opacity-90 transition">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          {/* Hero Image Section */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <div className="hero-image relative z-1">
              <Image src={HeroImg} alt="HeroImage" />
              <Image
                src={Herolmg1}
                alt="Herolmg1"
                className="hero-elm hero-elm-1"
              />
              <Image
                src={Herolmg2}
                alt="Herolmg2"
                className="hero-elm hero-elm-2"
              />
              <Image
                src={Herolmg3}
                alt="Herolmg3"
                className="hero-elm hero-elm-3"
              />
              <Image
                src={Herolmg4}
                alt="Herolmg4"
                className="hero-elm hero-elm-4"
              />
            </div>
          </div>
        </div>
        {/* Hot Topics Section */}
        <div className="flex flex-col lg:flex-row justify-between gap-5 z-10 p-5 -mt-8 rounded-md border border-(--prim-light) bg-(--bg-color) relative">
          <div className="w-full lg:w-1/1 relative">
            <h2 className="text-(--text) Notoserif text-2xl font-bold">
              Hot Topic
            </h2>
            <p className="text-(--text-light)">
              Do not miss out on the latest news about Travel tips, Hotels
              review, Good guide....
            </p>
            <div className="gap-2">
              <div className="swiper-button-next hero-swiper-next swiper-btn w-8 h-8 bg-(--prim-light) hover:bg-(--prim-color) rounded-full flex items-center cursor-pointer text-white">
                <i className="bi bi-arrow-right"></i>
              </div>
              <div className="swiper-button-prev hero-swiper-prev swiper-btn w-8 h-8 bg-(--prim-light) hover:bg-(--prim-color) rounded-full flex items-center cursor-pointer text-white">
                <i className="bi bi-arrow-left"></i>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-[80%] hero-swiper">
            <Swiper
              modules={[Autoplay, Navigation]}
              navigation={{
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
              }}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              slidesPerView={4}
              spaceBetween={20}
              loop={true}
              breakpoints={{
                1200: { slidesPerView: 4 },
                991: { slidesPerView: 3 },
                575: { slidesPerView: 2 },
                0: { slidesPerView: 2 },
              }}
              className="mt-5"
            >
              {HotTopicData.map((topic, index) => (
                <SwiperSlide key={index}>
                  <Link href="/UI-Components/Blogs/Blog">
                    <div className="relative hot-topic-card cursor-pointer">
                      <Image
                        src={topic.image}
                        alt={topic.title}
                        className="w-full h-full rounded object-contain"
                      />
                      <div className="hot-topic-info absolute bottom-2 left-2">
                        <h2 className="Notoserif text-white">{topic.title}</h2>
                        <p className="text-gray-400">{topic.subtitle}</p>
                      </div>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </>
  );
}
