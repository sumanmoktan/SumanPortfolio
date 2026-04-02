"use client";

import Image from "next/image";

import tag1 from "@/public/tag1.webp";
import tag2 from "@/public/tag2.webp";
import tag3 from "@/public/tag3.webp";
import tag4 from "@/public/tag4.webp";
import tag5 from "@/public/tag5.webp";
import tag6 from "@/public/tag6.webp";
import tag7 from "@/public/tag7.webp";
import tag8 from "@/public/tag8.webp";
import tag9 from "@/public/tag9.webp";
import tag10 from "@/public/tag10.webp";
import tag11 from "@/public/tag11.webp";
import tag12 from "@/public/tag12.webp";

const TagsData = [
    {
        "id": "1",
        "title": "Travel",
        "image": tag1
    },
      {
        "id": "2",
        "title": "Travel2",
        "image": tag2
    },
      {
        "id": "3",
        "title": "Travel3",
        "image": tag3
    },
      {
        "id": "4",
        "title": "Travel4",
        "image": tag4
    },
      {
        "id": "5",
        "title": "Travel5",
        "image": tag5
    },
      {
        "id": "6",
        "title": "Travel6",
        "image": tag6
    },
      {
        "id": "7",
        "title": "Travel7",
        "image": tag7
    },
      {
        "id": "8",
        "title": "Travel8",
        "image": tag8
    },
      {
        "id": "9",
        "title": "Travel9",
        "image": tag9
    },
      {
        "id": "10",
        "title": "Travel10",
        "image": tag10
    },
      {
        "id": "11",
        "title": "Travel11",
        "image": tag11
    },
      {
        "id": "12",
        "title": "Travel12",
        "image": tag12
    },
]

export default function PopularTags() {
  return (
   <>
   <div className="px-[8%] lg:px-[16%] py-10 text-(--text)">
        <div className="title">
            <h2 className="Notoserif font-bold text-6xl leading-25 md:text-7xl">Popular Tags</h2>
            <p className='text-(--text-light) text-lg mt-2 Notoserif'>Most search key</p>
        </div>
        <div className="mt-10">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5">
                {
                    TagsData.map((tag, index)=>(
                        <div key={index} className="tag-card flex items-center gap-3 p-5 rounded-2xl bg-(--bg-color) border border-(--light-border)">
                            <Image src={tag.image} alt={tag.title} className="w-10 h-10"/>
                            <h2 className="Notoserif text-xl text-(--text-light)">{tag.title}</h2>
                        </div>
                    ))
                }
            </div>
        </div>
   </div>
   </>
  )
}
