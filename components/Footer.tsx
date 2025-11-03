import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full md:rounded-t-3xl mt-10 border  border-black/5  gap-8 flex justify-between p-10 relative max-md:p-5 max-xs:flex-col max-sm:flex-col">
            <div className="w-100 flex flex-col gap-3 max-md:w-80 max-sm:w-full">
                <Link href="/" className="w-32 h-6 sm:w-40 sm:h-6" data-discover="true">
                    <Image src="/logo.png" alt="Salesive Logo" className="w-auto h-[30px] object-contain object-left" width={160} height={40} />
                </Link>
                <h1 className="text-[20px] md:text-[25px]  font-template-geo">Ready to start selling with ease?</h1>
                <p className="text-xs  text-black/30">Create your own online store and grow your business with smart tools - no coding, no stress. Salesive makes it simple </p>
                <div className="flex gap-4 mt-5 max-md:gap-2">
                    <button className="cursor-pointer bg-template-blue rounded-md text-white font-normal text-sm px-4 py-2 font-template-geo capitalize hover:bg-template-blue/90 transition-all max-md:text-xs max-md:px-2">Create your store</button>
                    <button className="cursor-pointer border border-template-orange rounded-md text-template-orange font-[550] text-sm px-4 py-2 font-template-geo capitalize hover:bg-template-orange hover:text-white transition-all max-md:text-xs max-md:px-2">Join Waitlist</button>
                </div>
            </div>
            <div className="flex gap-10 text-xs  text-black/90 mr-30 max-lg:mr-0 max-lg:gap-5  max-sm:font-[2px] max-sm:w-full max-sm:mb-15 ">
                <div className="flex flex-col gap-4 max-lg:gap-2 ">
                    <p>Company</p>
                    <p>Blog</p>
                    <p>About us</p>
                    <p>Community</p>
                    <p>YouTube tutorials</p>
                </div>
                <div className="flex flex-col gap-4 max-lg:gap-2 ">
                    <p>Product</p>
                    <p>Features</p>
                    <p>Pricing</p>
                    <p>Start Selling</p>
                    <p>Help Center</p>
                </div>
            </div>
            <div className="flex gap-4 text-sm absolute right-8 bottom-5">
                <Link rel="noreferrer" href="https://www.facebook.com/share/1FLZKmKJp1/" target="_blank"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className=" text-template-blue/90" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.8 194.2 504.5V334.2H141.4V256h52.8V222.3c0-87.1 39.4-127.5 125-127.5c16.2 0 44.2 3.2 55.7 6.4V172c-6-.6-16.5-1-29.6-1c-42 0-58.2 15.9-58.2 57.2V256h83.6l-14.4 78.2H287V510.1C413.8 494.8 512 386.9 512 256h0z"></path></svg></Link>
                
                <Link rel="noreferrer" href="https://instagram.com" target="_blank"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" className=" text-template-blue/90" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"></path></svg></Link>
                
                <Link rel="noreferrer" href="https://x.com/salesive84940" target="_blank"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className=" text-template-blue/90" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"></path></svg></Link>
                
                <Link rel="noreferrer" href="https://www.tiktok.com/@salesive" target="_blank"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" fillRule="evenodd" className=" text-template-blue/90" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M800 112.962C800 50.575 749.425 0 687.038 0H112.962C50.575 0 0 50.575 0 112.962v574.076C0 749.426 50.575 800 112.962 800h574.076C749.425 800 800 749.426 800 687.038zM662.759 348.916c-51.615.577-99.71-15.027-141.938-43.927v202.874c0 90.166-61.72 167.62-148.996 187.848-119.068 27.165-219.864-58.954-232.577-161.835-13.294-102.884 52.322-193.051 152.892-213.281 19.651-4.045 49.209-4.045 64.458-.577v108.661c-4.692-1.153-9.086-2.31-13.709-2.888-39.304-6.937-77.371 12.715-92.977 48.55-15.605 35.838-5.16 77.451 26.629 101.73 26.586 20.806 56.085 23.694 86.14 9.822 30.057-13.291 46.21-37.567 49.676-70.512.578-4.622.546-9.826.546-15.028V110.206c0-10.981.086-10.502 11.068-10.502h86.12c6.36 0 8.673.915 9.25 8.433 4.621 67.047 55.526 124.147 120.838 132.818 6.937 1.155 14.369 1.613 22.58 2.19z" transform="translate(112 112)"></path></svg></Link>
                
                <Link rel="noreferrer" href="https://youtube.com" target="_blank"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 576 512" className="text-template-blue/90" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"></path></svg></Link>
            </div>
        </footer>
    );
}