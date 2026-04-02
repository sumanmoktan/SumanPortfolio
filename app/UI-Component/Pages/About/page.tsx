"use client";

import Image from "next/image";
import Link from "next/link";

import HeroImg from "@/public/hero (1).webp";
import Herolmg1 from "@/public/Hero-elm1.svg";
import Herolmg2 from "@/public/Hero-elm2.svg";
import Herolmg3 from "@/public/Hero-elm3.svg";
import Herolmg4 from "@/public/Hero-elm4.svg";

import serviceIcon1 from "@/public/service-Icon1.svg";
import serviceIcon2 from "@/public/service-Icon2.svg";
import serviceIcon3 from "@/public/service-Icon3.svg";
import serviceIcon4 from "@/public/service-Icon4.svg";
import serviceIcon5 from "@/public/service-Icon5.svg";
// import serviceIcon6 from '@/public/service-Icon6.svg';

import plusIcon from "@/public/plus-Icon.svg";
import minusIcons from "@/public/minus-Icon.svg";

import projects from "@/app/JsonData/Projects.json";
import { useState } from "react";

import pricingIcon from "@/public/pricing-Icon.svg";

const tabs = [
  { id: "all projects", label: "All Projects" },
  { id: "web development", label: "Web Development" },
  { id: "mobile app", label: "Mobile App" },
  { id: "motion", label: "Motion" },
  { id: "graphic design", label: "Graphic Design" },
];

const service = [
  {
    Icon: serviceIcon1,
    name: "Motion & Web Graphy",
    pere: "NetTracking is a Powerful web 2.0 site search engine allows you to find ",
  },
  {
    Icon: serviceIcon2,
    name: "UI/Ux Consultancy",
    pere: "NetTracking is a Powerful web 2.0 site search engine allows you to find ",
  },
  {
    Icon: serviceIcon3,
    name: "Product Photography",
    pere: "NetTracking is a Powerful web 2.0 site search engine allows you to find ",
  },
  {
    Icon: serviceIcon4,
    name: "Branding & Design",
    pere: "NetTracking is a Powerful web 2.0 site search engine allows you to find ",
  },
  {
    Icon: serviceIcon5,
    name: "Key Seo Optimization",
    pere: "NetTracking is a Powerful web 2.0 site search engine allows you to find ",
  },
];

type FAQItems = {
  question: string;
  answer: string;
};

const faqData: FAQItems[] = [
  {
    question: "Understanding company billing and account",
    answer: "Nulla non sollicitudin.",
  },
  {
    question: "Understanding company billing and account",
    answer: "Nulla non sollicitudin.",
  },
  {
    question: "Understanding company billing and account",
    answer: "Nulla non sollicitudin.",
  },
  {
    question: "Understanding company billing and account",
    answer: "Nulla non sollicitudin.",
  },
];

export default function About() {
  const [activeTab, setActiveTab] = useState("all projects");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <>
      {/* Hero section */}
      <div className="px-[8%] lg:px-[16%] py-15">
        <div className="heading border-b border-(--light-border) pb-5 px-5 mb-10 z-50">
          <div className="flex">
            <Link href="/" className="text-(--text-light)">
              <i className="bi bi-house text-white me-2 px-2 py-1 rounded-full bg-(--prim-color)"></i>
            </Link>
            <span className="mx-2">
              <i className="ri-arrow-right-wide-line text-(--text)"></i>
            </span>
            <h2 className="text-(-text-light)">About</h2>
          </div>
        </div>
      </div>
      <div className="hero h-full p-[8%] lg:px[16%] text-(--text)">
        <div className="w-full flex flex-col lg:flex-row gap-5 justify-between items-center">
          <div className="w-full z-10 lg:w-1/2">
            <span className="text-(--text-light) font-bold text-[13px]">
              Hey There!
            </span>
            <h1 className="text-(--text) Notoserif text-7xl font-bold my-5">
              I'm Suman Moktan
            </h1>
            <p className="text-[15px] font-light text-(--text-light)">
              I craft seamless digital experiences with clean design, meaningful
              and modern web technologies.Every animation, color, and element i
              serves a purpose- to make the web more intuitive and inspiring.
            </p>
            <div className="flex gap-2 items-center justify-between p-1 mt-10">
              <div className="hero-input border border-(--prim-color) rounded p-1 w-full max-w-xl  flex gap-5 justify-between">
                <input
                  type="text"
                  placeholder="Type your email address"
                  className="w-full outline-none ps-3 text-(--text)"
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
      </div>
      {/* services */}
      <div className="px-[8%] lg:px-[16%] py-15">
        <div className="title flex flex-col items-center justify-center">
          <h1 className="Notoserif font-bold text-6xl mb-5">My Services</h1>
          <p className="text-xl text-(--text-light) Notoserif text-center lg:w-[58%] mb-10">
            with year of experience in the field of Web Development, i am
            confident to bring you man outstanding values
          </p>
        </div>
        <div className="bg-(--bg-color) rounded-2xl p-15">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.map((services, index) => (
              <div
                key={index}
                className="flex flex-col cursor-pointer group border-b border-(--light-border) pb-5"
              >
                <div className="service-icon mb-4">
                  <Image
                    src={services.Icon}
                    alt={services.name}
                    className="rounded group-hover:bg-(--text-light) transition-all shadow-lg shadow-white/10 object-cover bg-(--body-color) h-15 w-15 p-3"
                  />
                </div>
                <h3 className="font-semibold text-2xl text-(--white) mb-3 Notoserif hover:text-(--prim-color)">
                  {services.name}
                </h3>
                <p className="text-(--text-light) text-lg Notoserif">
                  {services.pere}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* projects */}
      <div className="px-[8%] lg:px-[16%] py-15">
        <div className="title flex flex-col items-center justify-center">
          <h1 className="text-5xl mb-5 leading-15 Notoserif font-bold">
            My Latest Projects
          </h1>
          <p className="text-xl text-(--text-light) text-center lg:w-[60%] mb-10 Notoserif">
            The convention is the main event of the year for professionals in
            the world of design and Develop.
          </p>
        </div>
        <div className="flex flex-wrap lg:flex-nowrap justify-center gap-5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-full transition-all duration-300 ${activeTab === tab.id ? "bg-(--prim-color) text-(--text) font-semibold" : "border-2 text-(--text) border-(--prim-color) hover:bg-(--prim-color) hover:border-transparent cursor-pointer hover:text-white"}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="mt-15">
          {activeTab === "all projects" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <Link
                  href={`/UI-Component/Projects/ProjectDetails/${project.id}`}
                  key={index}
                >
                  <div className="project-section rounded-2xl overflow-hidden z-10 cursor-pointer relative group">
                    <div className="project-image">
                      <Image
                        src={project.img}
                        alt={project.title}
                        width={400}
                        height={400}
                        className="rounded-lg object-cover w-full transition-all duration-300"
                      />
                    </div>
                    <div className="project-content absolute p-3 bottom-0 left-0 z-20">
                      <h3 className="text-3xl text-(--prim-color) Notoserif mb-3 font-bold">
                        {project.title}
                      </h3>
                      <p className="Notoserif text-gray-400 text-sm">
                        {project.desc}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
          {activeTab === "web development" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {projects.slice(0, 3).map((project, index) => (
                <Link
                  href={`/UI-Components/Projects/ProjectDetails/${project.id}`}
                  key={index}
                >
                  <div className="project-section rounded-2xl overflow-hidden z-10 cursor-pointer relative group">
                    <div className="project-image">
                      <Image
                        src={project.img}
                        alt={project.title}
                        width={400}
                        height={400}
                        className="rounded-lg object-cover w-full transition-all duration-300"
                      />
                    </div>
                    <div className="project-content absolute p-3 bottom-0 left-0 z-20">
                      <h3 className="text-3xl text-(--prim-color) Notoserif mb-3 font-bold">
                        {project.title}
                      </h3>
                      <p className="Notoserif text-gray-400 text-sm">
                        {project.desc}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
          {activeTab === "mobile app" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {projects.slice(2, 4).map((project, index) => (
                <Link
                  href={`/UI-Components/Projects/ProjectDetails/${project.id}`}
                  key={index}
                >
                  <div className="project-section rounded-2xl overflow-hidden z-10 cursor-pointer relative group">
                    <div className="project-image">
                      <Image
                        src={project.img}
                        alt={project.title}
                        width={400}
                        height={400}
                        className="rounded-lg object-cover w-full transition-all duration-300"
                      />
                    </div>
                    <div className="project-content absolute p-3 bottom-0 left-0 z-20">
                      <h3 className="text-3xl text-(--prim-color) Notoserif mb-3 font-bold">
                        {project.title}
                      </h3>
                      <p className="Notoserif text-gray-400 text-sm">
                        {project.desc}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* pricing */}
      <div className="px-[8%] lg:px-[16%] py-15">
        <div className="title flex flex-col items-center justify-center">
          <h1 className="text-5xl Notoserif font-bold text-center lg:w-[60%]">
            The best Work solution, for the best price.
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-10">
          <div className="pricing-card bg-(--bg-color) p-5 rounded-xl border border-[#222f43]">
            <div className="pricing-content border-b py-6 border-[#222f43]">
              <h3 className="font-bold text-3xl mb-5 Notoserif text-(--text)">
                free
              </h3>
              <p className="text-(--text-light) Notoserif font-semibold text-xl mb-5">
                Best for personal use
              </p>
              <p className="text-(--text-light) Notoserif font-semibold text-xl mb-5">
                Get started without creadit card or payment
              </p>
              <button className="px-5 py-1 rounded-full text-(--text) cursor-pointer font-semibold transition-all duration-300 border-2 border-(--prim-color) hover:bg-(--prim-color) hover:border-transparent hover:text-white">
                Try for free
              </button>
            </div>
            <div className="pricing-list py-">
              <h4 className="text-(--text) text-lg mb-5 font-semibold Notoserif">
                What you get:
              </h4>
              <ul className="list-item px-3">
                <li className="flex gap-2 Notoserif mb-2 text-[#94a9c9]">
                  <Image src={pricingIcon} alt="pricing-icon" />
                  Unlimited Storage
                </li>
                <li className="flex gap-2 Notoserif mb-2 text-[#94a9c9]">
                  <Image src={pricingIcon} alt="pricing-icon" />
                  Unlimited Members
                </li>
                <li className="flex gap-2 Notoserif mb-2 text-[#94a9c9]">
                  <Image src={pricingIcon} alt="pricing-icon" />
                  Two-Factor Authentication
                </li>
                <li className="flex gap-2 Notoserif mb-2 text-[#94a9c9]">
                  <Image src={pricingIcon} alt="pricing-icon" />
                  Collaboration Docs
                </li>
                <li className="flex gap-2 Notoserif mb-2 text-[#94a9c9]">
                  <Image src={pricingIcon} alt="pricing-icon" />
                  Sprint Management
                </li>
              </ul>
            </div>
          </div>
          <div className="pricing-card bg-(--bg-color) p-5 rounded-xl border border-[#222f43]">
            <div className="pricing-content border-b py-6 border-[#222f43]">
              <div className="pricing-head flex justify-between items-center relative">
                <h3 className="font-bold text-3xl mb-5 Notoserif text-(--text)">
                  Business
                </h3>
                <label className="text-black absolute top-0 right-0 bg-[#6cffc1] px-4 py-2 rounded-full font-semibold">
                  Popular
                </label>
              </div>

              <p className="text-(--text-light) Notoserif font-semibold text-xl mb-5">
                Best for personal use
              </p>
              <p className="text-(--text-light) Notoserif font-semibold text-xl mb-5">
                Get started without creadit card or payment
              </p>
              <button className="px-5 py-1 rounded-full text-(--text) cursor-pointer font-semibold transition-all duration-300 border-2 border-(--prim-color) hover:bg-(--prim-color) hover:border-transparent hover:text-white">
                Get started
              </button>
            </div>
            <div className="pricing-list py-">
              <h4 className="text-(--text) text-lg mb-5 font-semibold Notoserif">
                What you get:
              </h4>
              <ul className="list-item px-3">
                <li className="flex gap-2 Notoserif mb-2 text-[#94a9c9]">
                  <Image src={pricingIcon} alt="pricing-icon" />
                  Unlimited Storage
                </li>
                <li className="flex gap-2 Notoserif mb-2 text-[#94a9c9]">
                  <Image src={pricingIcon} alt="pricing-icon" />
                  Unlimited Members
                </li>
                <li className="flex gap-2 Notoserif mb-2 text-[#94a9c9]">
                  <Image src={pricingIcon} alt="pricing-icon" />
                  Two-Factor Authentication
                </li>
                <li className="flex gap-2 Notoserif mb-2 text-[#94a9c9]">
                  <Image src={pricingIcon} alt="pricing-icon" />
                  Collaboration Docs
                </li>
                <li className="flex gap-2 Notoserif mb-2 text-[#94a9c9]">
                  <Image src={pricingIcon} alt="pricing-icon" />
                  Sprint Management
                </li>
              </ul>
            </div>
          </div>
          <div className="pricing-card bg-(--bg-color) p-5 rounded-xl border border-[#222f43]">
            <div className="pricing-content border-b py-6 border-[#222f43]">
              <div className="pricing-head flex justify-between items-center relative">
                <h3 className="font-bold text-3xl mb-5 Notoserif text-(--text)">
                  Enterprise
                </h3>
                <label className="text-black absolute top-0 right-0 bg-[#ff756c] px-4 py-2 rounded-full font-semibold">
                  Premium
                </label>
              </div>

              <p className="text-(--text-light) Notoserif font-semibold text-xl mb-5">
                Best for personal use
              </p>
              <p className="text-(--text-light) Notoserif font-semibold text-xl mb-5">
                Get started without creadit card or payment
              </p>
              <button className="px-5 py-1 rounded-full text-(--text) cursor-pointer font-semibold transition-all duration-300 border-2 border-(--prim-color) hover:bg-(--prim-color) hover:border-transparent hover:text-white">
                Get started
              </button>
            </div>
            <div className="pricing-list py-">
              <h4 className="text-(--text) text-lg mb-5 font-semibold Notoserif">
                What you get:
              </h4>
              <ul className="list-item px-3">
                <li className="flex gap-2 Notoserif mb-2 text-[#94a9c9]">
                  <Image src={pricingIcon} alt="pricing-icon" />
                  Unlimited Storage
                </li>
                <li className="flex gap-2 Notoserif mb-2 text-[#94a9c9]">
                  <Image src={pricingIcon} alt="pricing-icon" />
                  Unlimited Members
                </li>
                <li className="flex gap-2 Notoserif mb-2 text-[#94a9c9]">
                  <Image src={pricingIcon} alt="pricing-icon" />
                  Two-Factor Authentication
                </li>
                <li className="flex gap-2 Notoserif mb-2 text-[#94a9c9]">
                  <Image src={pricingIcon} alt="pricing-icon" />
                  Collaboration Docs
                </li>
                <li className="flex gap-2 Notoserif mb-2 text-[#94a9c9]">
                  <Image src={pricingIcon} alt="pricing-icon" />
                  Sprint Management
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* faq */}
      <div className="px-[8%] lg:px-[16%] py-15">
        <div className="title flex flex-col items-center justify-center">
          <h1 className="text-5xl Notoserif font-bold text-center text-(--prim-color)">
            FAQs
          </h1>
        </div>
        <div className="space-y-4 w-full py-10">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="overflow-hidden border-b-2 py-2 border-[#222f43] transition-all duration-300"
            >
              <button
                className="w-full flex justify-between items-center text-(--text) py-6 text-left focus:outline-none cursor-pointer"
                onClick={() => toggle(index)}
              >
                <span className="text-2xl Notoserif text-(--text-color)">
                  {item.question}
                </span>
                <div className="relative w-10 h-10">
                  <Image
                    src={plusIcon}
                    alt="plus icon"
                    width={50}
                    height={50}
                    className={`absolute top-0 left-0 transition-all duration-500 ease-in-out ${openIndex === index ? "opacity-0 scale-75 rotate-90" : "opacity-100 scale-100 rotate-0"}`}
                  />
                   <Image
                    src={minusIcons}
                    alt="minus icon"
                    width={40}
                    height={40}
                    className={`absolute top-0 left-0 transition-all duration-500 ease-in-out ${openIndex === index ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-0 rotate-90"}`}
                  />
                </div>
              </button>
              <div style={{
                maxHeight: openIndex === index ? "300px" : "0px",
                opacity: openIndex === index ? 1: 0,
                transition:"all 0.6s cubic-bezier(0.4,0,0.2,1)",
              }}
              className="overflow-hidden"
              >
                  <p className="text-lg text-(--text-light) Notoserif py-3">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
