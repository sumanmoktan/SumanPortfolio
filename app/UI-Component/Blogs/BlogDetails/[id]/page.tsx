"use client";

import Link from "next/link";
import BlogsData from "@/app/JsonData/Blogs.json";
import { useParams } from "next/navigation";
import Image from "next/image";

import portfolio1 from "@/public/portfolio-1.webp";
import portfolio2 from "@/public/portfolio-2.webp";
import portfolio3 from "@/public/portfolio-3.webp";

import Author1 from "@/public/author2.webp";
import Author2 from "@/public/author3.webp";
import Author3 from "@/public/author4.webp";

import gallery1 from "@/public/gallery.webp";
import gallery2 from "@/public/gallery2.webp";
import gallery3 from "@/public/gallery3.webp";
import gallery4 from "@/public/gallery4.webp";
import gallery5 from "@/public/gallery5.webp";
import gallery6 from "@/public/gallery6.webp";
import gallery7 from "@/public/gallery7.webp";
import gallery8 from "@/public/gallery8.webp";
import gallery9 from "@/public/gallery9.webp";


const CommentData = [
  {
    id: "1",
    pere: "Suman Tamang is the best man in the world so manage it and do what you want fucker",
    name: "Suman Tamang",
    date: "21 Aug 2002",
    author: Author1,
  },
  {
    id: "2",
    pere: "Suman Tamang is the best man in the world so manage it and do what you want fucker",
    name: "Suman Tamang",
    date: "21 Aug 2002",
    author: Author2,
  },
];

const GalleryData = [
  gallery1,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
  gallery6,
  gallery7,
  gallery8,
  gallery9,
];

const PopularTags = [
    { id: "1", name: "Healthy" },
    { id: "2", name: "Animal" },
    { id: "3", name: "Technology" },
    { id: "4", name: "Nature" },
    { id: "5", name: "Beatiful" },
    
];

export default function BlogDetails() {
  const { id } = useParams();

  const blog = BlogsData.find((b) => String(b.id) === id);

  if (!blog) {
    return (
      <div className="text-center py-20 text-gray-400 text-2xl">
        Blog not found
      </div>
    );
  }
  return (
    <>
      <div className="px-[8%] lg:px-[16%] py-10">
        <div className="heading border-b border-(--light-border) pb-5 px-5 mb-10">
          <div className="flex">
            <Link href="/" className="text-(--text-light)">
              <i className="bi bi-house text-white me-2 px-2 py-1 rounded-full bg-(--prim-color)"></i>
              Home
            </Link>
            <span className="mx-2">
              <i className="ri-arrow-right-wide-line text-(--text)"></i>
            </span>
            <Link href="/UI-Component/Blogs/Blog">
              <h2 className="text-(--text-light)">Blog</h2>
            </Link>
            <span className="mx-2">
              <i className="ri-arrow-right-wide-line text-(--text)"></i>
            </span>
            <h2 className="text-(--text-light)">{blog.title}</h2>
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row justify-between gap-5">
            <div className="w-full lg:w-1/1">
              <h1 className="Notoserif text-3xl md:text-5xl font-bold text-(--prim-color)">
                {blog.title}
              </h1>
              <div className="flex items-center gap-3 w-auto mt-5">
                <Image
                  src={blog.author}
                  alt={blog.title}
                  width={50}
                  height={50}
                  className="rounded-full"
                />
                <div className="flex flex-col w-ful">
                  <h2 className="text-(--text-light) Notoserif font-bold text-xl">
                    {blog.name}
                  </h2>
                  <div className="felx gap-3">
                    <h2 className="text-(--text-light)">{blog.date}</h2>
                    <h2 className="text-(--text-light)">{blog.tag}</h2>
                  </div>
                </div>
              </div>
              <p className="text-(--text-light) text-xl mt-5">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quibusdam est harum aliquam nulla itaque quidem distinctio
                voluptas velit exercitationem saepe reprehenderit optio aliquid
                dolores nisi minima, ut cupiditate facere rerum!
              </p>
              <div className="mt-5">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  width={500}
                  height={500}
                  className="rounded-2xl object-contain"
                />
              </div>
              <p className="text-(--text-light) text-xl mt-5">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Quaerat voluptatem ratione accusantium libero voluptas, maxime,
                in corporis ex quis, porro placeat autem cupiditate ullam
                numquam ipsa pariatur? Ut, modi officia?
              </p>
              <h2 className="Notoserif text-5xl font-bold text-(--text-light) my-5">
                Use your heading
              </h2>
              <p className="text-(--text-light) text-xl mt-5">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Aliquid quos voluptatem non sapiente autem voluptatibus
                consequuntur cumque ex delectus, nobis dicta fugit harum nostrum
                laudantium quo architecto blanditiis quod. Sunt?
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
                <div>
                  <Image
                    src={portfolio1}
                    alt="portfolio"
                    className="w-full h-full rounded-2xl object"
                  />
                </div>
                <div className="flex flex-col gap-5">
                  <Image
                    src={portfolio2}
                    alt="portfolio"
                    className="w-full h-full rounded-2xl object"
                  />
                  <Image
                    src={portfolio3}
                    alt="portfolio"
                    className="w-full h-full rounded-2xl object"
                  />
                </div>
              </div>
              <h2 className="Notoserif text-5xl font-bold text-(--text-light) my-5">
                Smaller heading
              </h2>
              <p className="text-(--text-light) text-lg mb-3 border-b border-(--light-border) pb-5">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Quibusdam, animi mollitia veniam voluptates neque harum
                distinctio cupiditate quisquam voluptatem reprehenderit nisi
                blanditiis cum obcaecati fuga aliquam corrupti velit, adipisci
                est.
              </p>
              <div className="flex items-center flex-wrap gap-5 mt-6">
                <div className="tag-card flex items-center gap-3 px-4 py-2 rounded-xl bg-(--bg-color) border border-(--light-border)">
                  <h2 className="Notoserif text-xl text-(--text-light)">
                    #Nature
                  </h2>
                </div>
                <div className="tag-card flex items-center gap-3 px-4 py-2 rounded-xl bg-(--bg-color) border border-(--light-border)">
                  <h2 className="Notoserif text-xl text-(--text-light)">
                    #Beautiful
                  </h2>
                </div>
                <div className="tag-card flex items-center gap-3 px-4 py-2 rounded-xl bg-(--bg-color) border border-(--light-border)">
                  <h2 className="Notoserif text-xl text-(--text-light)">
                    #Travel
                  </h2>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-5 sticky top-22 left-0 h-full">
              <div className="p-5 rounded-2xl bg-(--bg-color) border border-(--light-border) mb-4">
                <div className="title mb-5 recent-post-title">
                  <h2 className="Notoserif font-bold text-6xl md:text-2xl">
                    Latest Comment
                  </h2>
                </div>
                {CommentData.map((comment, index) => (
                  <div key={index} className="mb-3">
                    <p className="text-(--text-light)">{comment.pere}</p>
                    <div className="flex items-center gap-3 mt-5 border-b border-(--light-border) pb-4">
                      <Image
                        src={comment.author}
                        alt={comment.name}
                        width={35}
                        height={35}
                        className="rounded-full"
                      />
                      <div className="flex flex-col">
                        <span className="text-(--text) Notoserif text-xs">
                          {comment.name}
                        </span>
                        <span className="text-(--text) Notoserif text-xs">
                          {comment.date}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-5 rounded-2xl bg-(--bg-color) border border-(--light-border) mb-4">
                <div>
                  <Link
                    href="/"
                    className="text-2xl fontbold Notoserif text-(--prim-color)"
                  >
                    Su<span className="text-(--white)">man</span>
                  </Link>
                  <h2 className="Notoserif text-(--text-light)">
                    Follow us on Social media
                  </h2>
                </div>
                <div className="my-3 grid grid-cols-3 gap-3">
                  {GalleryData.map((gallery, index) => (
                    <Image
                      key={index}
                      src={gallery}
                      alt="Gallery-Img"
                      className="w-full h-full rounded-2xl object-contain gallery-img"
                    />
                  ))}
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-(--bg-color) border border-(--light-border)">
                <div className="title mb-5 recent-post-title">
                  <h1 className="Notoserif font-bold text-6xl md:text-2xl">
                    Popular Tags
                  </h1>
                </div>
                <div className="flex items-center flex-wrap gap-3 mt-6">
                    {PopularTags.map((tag, index) => (
                        <div key={index} className="tag-card flex items-center gap-3 px-4 py-2 rounded-xl bg-(--bg-color) border border-(--light-border)">
                            <h2 className="Notoserif text-xl text-(--text-light)">#{tag.name}</h2>
                        </div>
                    ))}
                </div>
              </div>
            </div> 
          </div>
        </div>
      </div>
    </>
  );
}
