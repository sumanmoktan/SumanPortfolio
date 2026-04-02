"use client";

import { useParams } from "next/navigation";

import Image from "next/image";
import portfolio1 from "@/public/portfolio-1.webp";
import portfolio2 from "@/public/portfolio-2.webp";
import portfolio3 from "@/public/portfolio-3.webp";

import projects from "@/app/JsonData/Projects.json";
import Link from "next/link";

export default function ProjectDetails() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="text-center text-gray-400 py-20 text-2xl">
        Project not found.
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
            <Link
              href="/UI-Component/Projects/Project"
              className="text-(--text-light)"
            >
              <h2 className="text-(--text-light)">Projects</h2>
            </Link>
            <span className="mx-2">
              <i className="ri-arrow-right-wide-line text-(--text)"></i>
            </span>
            <h2 className="text-(--text)">{project.title}</h2>
          </div>
        </div>
        <div className="mt-10 flex flex-col lg:flex-row gap-5">
          <div className="w-full lg:w-1/1">
            <div className="flex flex-col md:flex-row gap-5">
              <div className="w-full md:w-1/2 flex justify-center items-center">
                <Image
                  src={project.img}
                  alt={project.title}
                  width={400}
                  height={400}
                  className="w-full h-full rounded-2xl"
                />
              </div>
              <div className="w-full md:w-1/2">
                <div className="title flex flex-col items-center justify-center">
                  <h1 className="text-5xl  leading-[1.3] Notoserif font-bold text-(--prim-color)">
                    {project.title}
                  </h1>
                  <div className="mt-5 border-t border-(--light-border) pt-5 space-y-3">
                    <h3 className="text-2xl font-semibold text-(--text) Notoserif">
                      Project Overview
                    </h3>
                    <p className="text-(--text-light) text-base leading-relaxed">
                      This project represents a creative exploration of design
                      and innovation from concept to excution, the focus was on
                      delivering crafted to ensure brand alignment and digital
                      impact.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div>
                      <h4 className="text-xl font-semibold text-(--text) mb-2 Notoserif">
                        Tools Used
                      </h4>
                      <ul className="text-(--text-light) list-disc list-inside space-y-1">
                        <li>Adobe Photoshop</li>
                        <li>Illustator</li>
                        <li>Figma</li>
                        <li>Canva</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-(--text) mb-2 Notoserif">
                        Project Type
                      </h4>
                      <p className="text-(--text-light)">
                        Graphic Design / Creative Artwork
                      </p>

                      <h4 className="text-xl font-semibold text-(--text) mb-2 Notoserif">
                        Complete Date
                      </h4>
                      <p className="text-(--text-light)">September</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-10">
              <h1 className="Notoserif text-(--text-light) text-5xl font-bold mb-4">
                Project Details
              </h1>
              <p className="text-(--text-light) text-lg mb-3">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio
                nostrum adipisci eius quam debitis, optio aut at. Quas maiores
                natus ut delectus velit voluptates facilis nobis magni
                aspernatur, dolore suscipit!
              </p>
              <p className="text-(--text-light) text-lg mb-3">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio
                nostrum adipisci eius quam debitis, optio aut at. Quas maiores
                natus ut delectus velit voluptates facilis nobis magni
                aspernatur, dolore suscipit!
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
                <div>
                  <Image
                    src={portfolio1}
                    alt="portfolio1"
                    className="w-full h-full rounded-2xl object-cover"
                  />
                </div>
                <div className="flex flex-col gap-5">
                  <Image
                    src={portfolio2}
                    alt="portfolio2"
                    className="w-full h-full rounded-2xl object-cover"
                  />
                  <Image
                    src={portfolio3}
                    alt="portfolio3"
                    className="w-full h-full rounded-2xl object-cover"
                  />
                </div>
              </div>
              <div className="flex items-center justify-center my-5">
                <h1 className="Notoserif text-(--text-light) text-5xl font-bold mb-4">
                  The brand identity
                </h1>
              </div>
              <h1 className="Notoserif text-(--text-light) text-5xl font-bold mb-4">
                Hire Me
              </h1>
              <p className="text-(--text-light) text-lg mb-3 border-b border-(--light-border)">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio
                nostrum adipisci eius quam debitis, optio aut at. Quas maiores
                natus ut delectus velit voluptates facilis nobis magni
                aspernatur, dolore suscipit!
              </p>
              <div className="flex items-center flex-wrap gap-5 mt-6">
                <div className="tag-card flex items-center gap-3 px-4 py-2 rounded-2xl bg-(--bg-color) border border-(--light-border)">
                  <h2 className="Notoserif text-xl text-(--text-light)">
                    #Nature
                  </h2>
                </div>
                <div className="tag-card flex items-center gap-3 px-4 py-2 rounded-2xl bg-(--bg-color) border border-(--light-border)">
                  <h2 className="Notoserif text-xl text-(--text-light)">
                    #Beautiful
                  </h2>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 sticky top-22 left-0 h-full">
            <div className="p-5 rounded-2xl bg-(--bg-color) border border-(--light-border) mb-4">
              <div className="title mb-5 recent-post-title">
                <h1 className="Notoserif font-bold text-6xl md:text-2xl">
                  Project Information
                </h1>
              </div>
              <div className="text-(--text-light) border-b border-(--light-border) pb-3 mb-5">
                <h2 className="text-(--text) Notoserif uppercase">Category</h2>
                <p>Graphic Design, Marketing kits</p>
              </div>
              <div className="text-(--text-light) border-b border-(--light-border) pb-3 mb-5">
                <h2 className="text-(--text) Notoserif uppercase">Client</h2>
                <p>Orion Cooperation</p>
              </div>
              <div className="text-(--text-light) border-b border-(--light-border) pb-3 mb-5">
                <h2 className="text-(--text) Notoserif uppercase">
                  Project date
                </h2>
                <p>01,November,2023</p>
              </div>
              <div className="text-(--text-light) border-b border-(--light-border) pb-3 mb-5">
                <h2 className="text-(--text) Notoserif uppercase">Project URL</h2>
                <p>www.sumantamang.com.np</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
