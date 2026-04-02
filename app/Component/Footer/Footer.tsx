import Link from 'next/link';


export default function Footer() {
  return (
    <>
      <div className="px-[8%] lg:px-[16%] py-10 text-(--white)">
        <div className="p-5 rounded-2xl bg-(--bg-color) border border-(--light-border) mb-4">
            <div className="p-0 md:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <div>
                    <Link href="/" className="text-3xl font-bold Merienda text-(--prim-color)">
                        Su<span className="text-(--text)">ma</span>n
                    </Link>
                    <p className="text-(--text-light) Notoserif text-[15px] mt-5">
                        When an unknown pronot sans took a gallery and 
                        scrambled it the specimen book not only five 
                        when an unknown prnoto sans took and 
                        scrambled it to five centurie.
                    </p>
                    <h2 className="mt-5 Notoserif">Address:</h2>
                    <p className="text-(--text-light)">09,Ithacha,Bhaktapur</p>
                    <p className="text-(--text-light)">Bagmati,Provience,Nepal</p>
                </div>
                <div>
                    <h2 className='Notoserif text-2xl font-bold text-(--text-light) mb-5'>
                        Categories
                    </h2>
                    <div className="flex gap-x-20 gap-y-5">
                        <div className="flex flex-col gap-5">
                            <Link href="#" className='Notoserif footer-link font-semibold text-(--text-light) hover:text-(--prim-color)'>Action</Link>
                            <Link href="#" className='Notoserif footer-link font-semibold text-(--text-light) hover:text-(--prim-color)'>Ramechhap</Link>
                            <Link href="#" className='Notoserif footer-link font-semibold text-(--text-light) hover:text-(--prim-color)'>Chitwan</Link>
                            <Link href="#" className='Notoserif footer-link font-semibold text-(--text-light) hover:text-(--prim-color)'>Lumbini</Link>
                            <Link href="#" className='Notoserif footer-link font-semibold text-(--text-light) hover:text-(--prim-color)'>Palpa</Link>
                            <Link href="#" className='Notoserif footer-link font-semibold text-(--text-light) hover:text-(--prim-color)'>Pokhara</Link>
                        </div>
                        <div className="flex flex-col gap-5">
                            <Link href="#" className='Notoserif footer-link font-semibold text-(--text-light) hover:text-(--prim-color)'>Action</Link>
                            <Link href="#" className='Notoserif footer-link font-semibold text-(--text-light) hover:text-(--prim-color)'>Ramechhap</Link>
                            <Link href="#" className='Notoserif footer-link font-semibold text-(--text-light) hover:text-(--prim-color)'>Chitwan</Link>
                            <Link href="#" className='Notoserif footer-link font-semibold text-(--text-light) hover:text-(--prim-color)'>Lumbini</Link>
                            <Link href="#" className='Notoserif footer-link font-semibold text-(--text-light) hover:text-(--prim-color)'>Palpa</Link>
                            <Link href="#" className='Notoserif footer-link font-semibold text-(--text-light) hover:text-(--prim-color)'>Pokhara</Link>
                        </div>
                    </div>
                </div>
                <div>
                    <h2 className='Notoserif text-2xl font-bold text-(--text-light) mb-5'>
                        Newsletter
                    </h2>
                    <p className="text-(--text-light)  Notoserif mt-2">Sign up to be first to receive the latest stories inspiring us, case studies, and industry news</p>
                    <div className="footer-input flex flex-col gap-2 pe-10 mt-5">
                        <div className="flex items-center border-b border-(--light-border) gap-2 pb-2">
                            <i className="bi bi-person"></i>
                            <input type="text" placeholder='Your Name' className='outline-none w-full' />
                        </div>
                         <div className="flex items-center border-b border-(--light-border) gap-2 pb-2">
                            <i className="bi bi-envelope"></i>
                            <input type="text" placeholder='Your Email' className='outline-none w-full' />
                        </div>
                        <div>
                            <button className='btn mt-2 text-white font-medium px-4 py-2 rounded-md hover:opacity-90 transition-all'>
                                Subscribe <i className='bi bi-aarrow-right'></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-10 p-8 border-t border-(--light-border)">
                <div className="flex flex-col md:flex-row justify-between items-center gap-5">
                   <p className='text-(--text)'> @ copyright 2025. All Rights Reserved <Link href="https://uicode.in/" className='text-(--prim-color) Notoserif font-bold hover:underline'>Suman</Link></p>
                   <div className="flex items-center gap-8">
                    <div className="hover:text-(--prim-color) cursor-pointer">
                        <i className="bi bi-linkedin pe-2"></i>LinkedIn
                    </div>
                     <div className="hover:text-(--prim-color) cursor-pointer">
                        <i className="bi bi-twitter pe-2"></i>Twitter
                    </div>
                     <div className="hover:text-(--prim-color) cursor-pointer">
                        <i className="bi bi-instagram pe-2"></i>Instagram
                    </div>
                   
                   </div>
                    
                </div>
            </div>
        </div>
      </div>
    </>
  )
}
