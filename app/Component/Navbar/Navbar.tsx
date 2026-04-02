"use client";
import Link from "next/link";
import { useEffect, useState } from "react"


type NavLink = {
    label: string;
    href: string;
    dropdown?: {label: string; href: string}[];
}

const navLinks: NavLink[] = [
    {label:"Home", href:"/"},
    {   
        label:"Project", 
        href:"/UI-Component/Projects/Project",
        dropdown: [
            {label:"Project", href:"/UI-Component/Projects/Project"},
            {label:"Project Details", href:"/UI-Component/Projects/ProjectDetails/2"},
        ],
    },
    {   
        label:"Blogs", 
        href:"/UI-Component/Blogs/Blog",
        dropdown: [
            {label:"Blog", href:"/UI-Component/Blogs/Blog"},
            {label:"BlogDetails", href:"/UI-Component/Blogs/BlogDetails/2"},
        ],
    },
    {   
        label:"Pages", 
        href:"/UI-Component/Pages/About",
        dropdown: [
            {label:"About", href:"/UI-Component/Pages/About"},
            {label:"Login", href:"/UI-Component/Pages/Login"},
            {label:"Signup", href:"/UI-Component/Pages/Signup"},
            {label:"Contact", href:"/UI-Component/Pages/Contact"},
            {label:"Page404", href:"/UI-Component/Pages/Page404"},
        ],
    },
    {   
        label:"Contact", 
        href:"/app/UI-Component/Pages/Contact"
    },
]


export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({})
    const [isFixed, setIsFixed] = useState(false);
    const [darkMode, setDarkMode] = useState(true);

    const toggleTheme = () =>{
        const newMode = !darkMode;
        setDarkMode(newMode);

        if(newMode) {
            document.documentElement.classList.remove("light");
            localStorage.setItem("theme", "dark")
        }else{
            document.documentElement.classList.add("light");
            localStorage.setItem("theme", "light");
        }
    }

    useEffect(()=>{
        const savedTheme = localStorage.getItem("theme");
        if(savedTheme === "light"){
            setDarkMode(false);
            document.documentElement.classList.add("light");
        } else {
            document.documentElement.classList.remove("light");
        }
    },[]);

    useEffect(()=>{
        const handleScroll = () => setIsFixed(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleDropdown = (label: string) => {
        setOpenDropdowns((prev)=> (prev[label] ? {} : {[label]:true}));
    }



  return (
   <>
    <div className={`w-full transition-all duration-500 ${isFixed ? "fixed top-0 left-0 z-[9999] bg-(--bg-color) backdrop-blur-lg": "" }`}>
        <div className="flex items-center justify-between px-[8%] lg:px-[16%] py-5">
            {/* logo */}
            <Link href="/" className="text-3xl font-bold Merienda text-(--prim-color)">
                Su<span className="text-(--text)">ma</span>n
            </Link>
            {/* Desktop Nav */}
            <nav className="hidden lg:flex space-x-6 menu-link relative">
                {
                    navLinks.map((link)=>link.dropdown ? (
                        <div key={link.label} className="relative group z-50">
                           <Link href={link.href} className="flex menu-links items-center gap-1" >
                            {link.label} <i className="ri-arrow-down-s-line"></i>
                           </Link>
                           <div className="absolute left-0 top-10 opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-300 bg-(--bg-color) z-50 shadow-xl border broder-gray-50/10 rounded-lg min-w-[170]">
                           {link.dropdown.map((item)=>(
                             <Link key={item.label} href={item.href} className="block px-4 py-2 rounded-md hover:text-(--prim-color) transition-all">
                                <i className="bi bi-gear text-xs"></i> {item.label}
                             </Link>
                           ))}</div>
                        </div>
                    ):(
                       <Link key={link.label} href={link.href}>
                            {link.label}
                       </Link> 
                    ))
                }
            </nav>
            {/* Right section */}
            <div className="flex items-center gap-4">
                <div className="mode flex items-center justify-center cursor-pointer w-10 h-10 bg-(--text) rounded-full relative overflow-hidden" onClick={toggleTheme}>
                    <i className={`bi bi-brightness-high-fill text-black text-xl absolute transition-all duration-700 ease-in-out ${darkMode ? "scale-100 opacity-100" : "scale-0 opacity-0"} `}></i>
                     <i className={`bi bi-moon-stars-fill text-white text-xl absolute transition-all duration-700 ease-in-out ${darkMode ? "scale-0 opacity-0" : "scale-100 opacity-100"} `}></i>
                </div>
                <Link href="/">
                    <button className="btn nav-btn text-white font-medium px-4 py-2 rounded-md hover:opacity-90 transition">
                        Log-in
                    </button>
                </Link>

                <button onClick={()=>setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-(--text) text-2xl">
                    <i className={`ri-${mobileMenuOpen ? "close-line" : "menu-3-line"}`}></i>
                </button>
            </div>
        </div>
        {/* Mobile Menu */}
        <div className={`lg:hidden bg-(--bg-color) border-t border-gray-700 overflow-hidden transition-all duration-500 ${mobileMenuOpen ? "max-h-[700px] opacity-100 py-4" : "max-h-0 opacity-0 py-0"}`}>
                <div className="px-[8%] space-y-3">
                   {navLinks.map((link) => (
                        <div
                            key={link.href}
                            className="border menu-link border-gray-700/50 rounded-lg overflow-hidden"
                        >
                            {link.dropdown ? (
                            <>
                                <button
                                onClick={() => toggleDropdown(link.label)}
                                className="w-full flex justify-between items-center px-4 py-3 text-left text-(--text-light) font-medium hover:text-(--prim-color) transition"
                                >
                                {link.label}
                                <i
                                    className={`ri-arrow-down-s-line transition-transform duration-300 ${
                                    openDropdowns[link.label] ? "rotate-180" : ""
                                    }`}
                                ></i>
                                </button>

                                <div
                                className={`pl-6 pr-4 bg-gray-800/40 border-t border-gray-700/40 transition-all duration-500 ${
                                    openDropdowns[link.label]
                                    ? "max-h-[300px] opacity-100 py-2"
                                    : "max-h-0 opacity-0 py-0"
                                }`}
                                >
                                {link.dropdown.map((item) => (
                                    <Link
                                    key={item.href}
                                    href={item.href}
                                    className="block py-2 text-sm hover:text-(--prim-color) transition"
                                    >
                                    {item.label}
                                    </Link>
                                ))}
                                </div>
                            </>
                            ) : (
                            <Link
                                href={link.href}
                                className="block px-4 py-3 text-(--text-light) hover:text-(--prim-color) transition"
                            >
                                {link.label}
                            </Link>
                            )}
                        </div>
                        ))}

                </div>
        </div>
    </div>
   </>
  )
}
