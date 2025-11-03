'use client';
import ClientFeedback from "@/components/ClientFeedback";
import { CustomSwitch } from "@/components/CustomSwitch";
import PricingTable from "@/components/PricingTable";
import { CircleArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function Home() {

  const [isOn, setIsOn] = useState<boolean>(false);

  return (
    <main className="2xl:max-w-[1400px] 2xl:mx-auto w-full min-h-screen overflow-x-hidden">
      <section className="w-full md:w-11/12 mx-auto">
        <div className="w-full mt-18 md:mt-23 px-4 md:px-9 py-10 bg-linear-55 from-[#ffffff] to-[#f2f3f4] md:rounded-2xl border-[1.5px] border-gray-400/10">
          <div className="flex flex-col justify-between lg:flex-row">
            <div className="w-full lg:w-[45%]">
              <div className="flex flex-col gap-y-8 md:gap-y-12 lg:gap-y-25">
                <div className="flex flex-col gap-y-3 md:pr-4">
                  <div className="text-[14.5px] font-medium font-template-geo text-template-blue">
                    Sell More. Stress less
                  </div>
                  <h1 className="font-template-geo text-[28px] md:text-[36px] font-bold leading-9 md:leading-11">
                    The easiest way to sell your <span className="text-template-orange">products online</span> — anywhere
                  </h1>
                  
                  <p className="w-full text-wrap leading-7 font-extralight md:font-extralight font-template-nunito lg:w-[80%] xl:w-full">Salesive is your all-in-one online store builder built to help you grow your business, reach global customers, and increase visibility, no tech skills needed.</p>
                </div>
                <div className="flex gap-y-4 sm:gap-y-0 gap-x-6">
                  <button className="bg-template-blue font-template-geo py-2.5 px-3 rounded-md text-slate-100 text-sm font-[550] cursor-pointer">Create Your Store</button>
                  <button className="flex gap-x-3 items-center font-template-geo cursor-pointer bg-transparent"><span className="text-sm font-medium">Join Waitlist</span><CircleArrowRight className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-[55%] mt-8 lg:mt-0">
              <div className="w-full h-auto md:h-[450px] rounded-xl bg-template-blue">
                <Image className="w-full h-full object-contain object-center" width={1000} height={1000} alt="ph1-banner-image" src="/hero.png" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-[94%] mx-auto ">
        <div className="w-full py-10">
          <div className="space-y-10">
            <div className="flex flex-col gap-y-0.5 items-center">
              <div className="text-[15px] md:text-base font-[550] text-template-blue font-template-space">
                Built for every kind of seller
              </div>
              <h1 className="text-[20px] md:text-[25px] font-bold font-template-geo">Who is Salesive for</h1>
            </div>
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="w-full h-[380px] relative overflow-hidden flex justify-start items-end py-8 px-3 z-10 before:absolute before:inset-0 before:w-full before:h-full before:bg-black/40 before:-z-10 hover:before:bg-black/70 before:transition-colors before:duration-500 before:ease-in-out rounded-2xl">
                <div className="flex flex-col space-y-1">
                  <h1 className="text-[22px] font-semibold text-slate-100 font-template-geo">Online Vendors</h1>
                  <p className="text-sm text-slate-100 w-[90%] font-normal font-template-space">Create a digital store and sell to more people daily.</p>
                </div>
                <div className="absolute inset-0 w-full h-full -z-20">
                  <Image alt="online-vendors" className="w-full h-full object-cover object-center" src="/images/cards/online-vendors.jpg" fill />
                </div>
              </div>
              
              <div className="w-full h-[380px] relative overflow-hidden flex justify-start items-end py-8 px-3 z-10 before:absolute before:inset-0 before:w-full before:h-full before:bg-black/40 before:-z-10 hover:before:bg-black/70 before:transition-colors before:duration-500 before:ease-in-out rounded-2xl">
                <div className="flex flex-col space-y-1">
                  <h1 className="text-[22px] font-semibold text-slate-100 font-template-geo">Small Businesses</h1>
                  <p className="text-sm text-slate-100 w-[90%] font-normal font-template-space">Reach new customers and grow beyond your physical location.</p>
                </div>
                <div className="absolute inset-0 w-full h-full -z-20">
                  <Image alt="small-business" className="w-full h-full object-cover object-center" src="/images/cards/small-business.jpg" fill />
                </div>
              </div>
              
              <div className="w-full h-[380px] relative overflow-hidden flex justify-start items-end py-8 px-3 z-10 before:absolute before:inset-0 before:w-full before:h-full before:bg-black/40 before:-z-10 hover:before:bg-black/70 before:transition-colors before:duration-500 before:ease-in-out rounded-2xl">
                <div className="flex flex-col space-y-1">
                  <h1 className="text-[22px] font-semibold text-slate-100 font-template-geo">Social Media Sellers</h1>
                  <p className="text-sm text-slate-100 w-[90%] font-normal font-template-space">Turn your followers into paying customers with your own store.</p>
                </div>
                <div className="absolute inset-0 w-full h-full -z-20">
                  <Image alt="social-store" className="w-full h-full object-cover object-center" src="/images/cards/social-store.jpg" fill />
                </div>
              </div>
              
              <div className="w-full h-[380px] relative overflow-hidden flex justify-start items-end py-8 px-3 z-10 before:absolute before:inset-0 before:w-full before:h-full before:bg-black/40 before:-z-10 hover:before:bg-black/70 before:transition-colors before:duration-500 before:ease-in-out rounded-2xl">
                <div className="flex flex-col space-y-1">
                  <h1 className="text-[22px] font-semibold text-slate-100 font-template-geo">Enterprises</h1>
                  <p className="text-sm text-slate-100 w-[90%] font-normal font-template-space">Manage large-scale sales, logistics, and customers in one place.</p>
                </div>
                <div className="absolute inset-0 w-full h-full -z-20">
                  <Image alt="enterprises" className="w-full h-full object-cover object-center" src="/images/cards/enterprises.jpg" fill />
                </div>
              </div>
              
              <div className="w-full h-[380px] relative overflow-hidden flex justify-start items-end py-8 px-3 z-10 before:absolute before:inset-0 before:w-full before:h-full before:bg-black/40 before:-z-10 hover:before:bg-black/70 before:transition-colors before:duration-500 before:ease-in-out rounded-2xl">
                <div className="flex flex-col space-y-1">
                  <h1 className="text-[22px] font-semibold text-slate-100 font-template-geo">Creators</h1>
                  <p className="text-sm text-slate-100 w-[90%] font-normal font-template-space">Sell your content, services, or merch with zero tech skills.</p>
                </div>
                <div className="absolute inset-0 w-full h-full -z-20">
                  <Image alt="creators" className="w-full h-full object-cover object-center" src="/images/cards/creators.jpg" fill />
                </div>
              </div>
              
              <div className="w-full h-[380px] relative overflow-hidden flex justify-start items-end py-8 px-3 z-10 before:absolute before:inset-0 before:w-full before:h-full before:bg-black/40 before:-z-10 hover:before:bg-black/70 before:transition-colors before:duration-500 before:ease-in-out rounded-2xl">
                <div className="flex flex-col space-y-1">
                  <h1 className="text-[22px] font-semibold text-slate-100 font-template-geo">Entrepreneurs</h1>
                  <p className="text-sm text-slate-100 w-[90%] font-normal font-template-space">Quickly launch a store and grow your brand from scratch.</p>
                </div>
                <div className="absolute inset-0 w-full h-full -z-20">
                  <Image alt="enterpreneur" className="w-full h-full object-cover object-center" src="/images/cards/enterpreneur.jpg" fill />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col space-y-0.5 items-center text-center">
          <div className="text-[15px] md:text-base font-[550] text-template-blue font-template-space">Pricing</div>
          <h1 className="text-[20px] md:text-[25px] font-bold font-template-geo">Choose the right plan for your business</h1>
        </div>
        <div className="py-10 flex flex-col items-center gap-y-5">
          <div className="flex items-center gap-x-5 text-sm font-template-geo font-[550] mb-5">
            <div>Monthly</div>
            <CustomSwitch checked={isOn} onChange={setIsOn} />
            <div>Yearly <span className="text-xs text-template-orange font-template-geo font-[550]">Saving 20%</span></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 w-full">
            <div className="flex flex-col justify-between gap-5 border border-gray-200 rounded-2xl p-7 transition-colors duration-300 ">
              <div className="flex flex-col gap-5">
                <h3 className="text-[16px] uppercase font-template-geo text-template-blue">Starter Plan</h3>
                {isOn ? (
                  <p className="text-2xl font-template-geo font-[550] text-black">₦9,600<span className="text-sm text-[#8593A3] font-template-geo font-[550] ml-1 "><span className="line-through">N12,000</span> /Year</span></p>
                ):(
                  <p className="text-2xl font-template-geo font-[550] text-black">₦1,000<span className="text-sm text-[#8593A3] font-template-geo font-[550] ml-1 ">/Month</span></p>
                )}
                <p className="min-h-[50px] text-xs font-template-geo font-light text-black">For students and small starters who need essential tools to sell online.</p>
              </div>
              <div className="w-full py-2">
                <div data-orientation="horizontal" role="none" data-slot="separator" className="bg-gray-200 shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px">
                </div>
              </div>
              <div className="flex flex-col gap-5">
                <ul className="flex flex-col gap-2">
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] ">
                  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Students only</li>

                  <li className="flex items-center gap-2 text-sm text-[#8593A3]">
                  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="text-[#FF695485] bg-white rounded-full" height="20" width="20" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg>Custom Domain</li>

                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="text-[#FF695485] bg-white rounded-full" height="20" width="20" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg>Online Payment Gateway</li>

                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="text-[#FF695485] bg-white rounded-full" height="20" width="20" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg>Install Website as App</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>WhatsApp AI</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Website Customization</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Logistics Support</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Salesive AI</li>
                </ul>
                <button className="relative cursor-pointer px-8 py-2 rounded-full border-template-blue border text-template-blue font-template-geo font-[550] text-sm transition-colors ">Select Plan</button>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-5 border border-gray-200 rounded-2xl p-7 transition-colors duration-300 ">
              <div className="flex flex-col gap-5">
                <h3 className="text-[16px] uppercase font-template-geo text-template-blue">Basic Plan</h3>
                {isOn ? (
                  <p className="text-2xl font-template-geo font-[550] text-black">₦48,000<span className="text-sm text-[#8593A3] font-template-geo font-[550] ml-1 "><span className="line-through">N60,000</span> /Year</span></p>
                ):(
                  <p className="text-2xl font-template-geo font-[550] text-black">₦5,000<span className="text-sm text-[#8593A3] font-template-geo font-[550] ml-1 ">/Month</span></p>
                )}
                <p className="min-h-[50px] text-xs font-template-geo font-light text-black">Perfect for small businesses that want more space, customization, and payment integration.</p>
              </div>
                
              <div className="w-full py-2">
                <div data-orientation="horizontal" role="none" data-slot="separator" className="bg-gray-200 shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px"></div>
              </div>

              <div className="flex flex-col gap-5">
                <ul className="flex flex-col gap-2">
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="text-[#FF695485] bg-white rounded-full" height="20" width="20" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg>Students only</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="text-[#FF695485] bg-white rounded-full" height="20" width="20" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg>Custom Domain</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Online Payment Gateway</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Install Website as App</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>WhatsApp AI</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Website Customization</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Logistics Support</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Salesive AI</li>
                </ul>
                <button className="relative cursor-pointer px-8 py-2 rounded-full border-template-blue border text-template-blue font-template-geo font-[550] text-sm transition-colors ">Select Plan</button>
              </div>
            </div>
          
            <div className="flex flex-col justify-between gap-5 border border-gray-200 rounded-2xl p-7 transition-colors duration-300 bg-template-blue">
              <div className="flex flex-col gap-5">
                <h3 className="text-[16px] uppercase font-template-geo text-white">Pro Plan</h3>
                {isOn ? (
                  <p className="text-2xl font-template-geo font-[550] text-white">₦67,200<span className="text-sm text-white font-template-geo font-[550] ml-1 "><span className="line-through">N84,000</span> /Year</span></p>
                ):(
                  <p className="text-2xl font-template-geo font-[550] text-white">₦7,000<span className="text-sm font-template-geo font-[550] ml-1 text-white">/Month</span></p>
                )}
                <p className="min-h-[50px] text-xs font-template-geo font-light text-white">For serious sellers who want more automation, integrations, and analytics insights.</p>
              </div>

              <div className="w-full py-2">
                <div data-orientation="horizontal" role="none" data-slot="separator" className="bg-gray-200 shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px"></div>
              </div>
            
              <div className="flex flex-col gap-5">
                <ul className="flex flex-col gap-2">
                  <li className="flex items-center gap-2 text-sm text-white"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="text-[#FF695485] bg-white rounded-full" height="20" width="20" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg>Students only</li>
                  
                  <li className="flex items-center gap-2 text-sm text-white"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-white" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Custom Domain</li>
                  
                  <li className="flex items-center gap-2 text-sm text-white"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-white" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Online Payment Gateway</li>
                  
                  <li className="flex items-center gap-2 text-sm text-white"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-white" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Install Website as App</li>
                  
                  <li className="flex items-center gap-2 text-sm text-white"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-white" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>WhatsApp AI</li><li className="flex items-center gap-2 text-sm text-white"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-white" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Website Customization</li>
                  
                  <li className="flex items-center gap-2 text-sm text-white"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-white" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Logistics Support</li>
                  
                  <li className="flex items-center gap-2 text-sm text-white"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-white" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Salesive AI</li>
                </ul>
                <button className="relative cursor-pointer px-8 py-2 rounded-full border-template-blue border font-template-geo font-[550] text-sm transition-colors bg-white text-template-blue">Select Plan</button>
              </div>
            </div>
              
            <div className="flex flex-col justify-between gap-5 border border-gray-200 rounded-2xl p-7 transition-colors duration-300 ">
              <div className="flex flex-col gap-5">
                <h3 className="text-[16px] uppercase font-template-geo text-template-blue">Premium Plan</h3>
                {isOn ? (
                  <p className="text-2xl font-template-geo font-[550] text-black">₦96,000<span className="text-sm text-[#8593A3] font-template-geo font-[550] ml-1 "><span className="line-through">N120,000</span> /Year</span></p>
                ):(
                  <p className="text-2xl font-template-geo font-[550] text-black">₦10,000<span className="text-sm text-[#8593A3] font-template-geo font-[550] ml-1 ">/Month</span></p>
                )}
                <p className="min-h-[50px] text-xs font-template-geo font-light text-black">For big brands needing maximum scalability, integrations, and dedicated support.</p>
              </div>

              <div className="w-full py-2">
                <div data-orientation="horizontal" role="none" data-slot="separator" className="bg-gray-200 shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px"></div>
              </div>
              
              <div className="flex flex-col gap-5">
                <ul className="flex flex-col gap-2">
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="text-[#FF695485] bg-white rounded-full" height="20" width="20" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg>Students only</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Custom Domain</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Online Payment Gateway</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Install Website as App</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>WhatsApp AI</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Website Customization</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Logistics Support</li>
                  
                  <li className="flex items-center gap-2 text-sm text-[#8593A3] "><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-template-blue" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>Salesive AI</li>
                </ul>
                <button className="relative cursor-pointer px-8 py-2 rounded-full border-template-blue border text-template-blue font-template-geo font-[550] text-sm transition-colors ">Select Plan</button>
              </div>
            </div>
          </div>
        </div>
        <div className="py-10 max-w-7xl mx-auto">
          <h1 className="text-center text-[25px] font-bold font-template-inter">Compare Price</h1>
          <p className="text-[#565656] text-center text-xs md:text-[15px] font-template-nunito mb-8">Choose the subscription plan that fits your business needs.</p>
          <PricingTable />
        </div>
        <div className="py-10">
          <div className="flex flex-col gap-y-4">
            <div className="text-[28px] font-template-geo font-[550]">Sell Online</div>
            <div className="py-5 md:py-10 px-4 md:px-8 border-[1.5px] border-template-whitesmoke rounded-2xl">
              <div className="flex flex-col md:flex-row items-center">
                <div className="w-full relative md:w-[50%] bg-template-blue rounded-2xl h-50 md:h-80">
                  <Image className="object-top w-full h-full rounded-2xl object-contain" alt="Design" src="/images/design.png" fill />
                </div>
                <div className="w-full md:px-7 py-5 md:w-[50%] flex items-center">
                  <div className="flex flex-col gap-y-3">
                    <div className="text-[27px] leading-8 font-[550] lg:w-[40%] font-template-inter">Get An Online Store</div>
                    <div className="text-base text-black/60 lg:w-[98%] font-template-nunito font-normal">Create a modern, mobile-friendly store in minutes. Customize it with your brand and logo.</div>
                    <button className="flex gap-x-3 items-center font-template-geo cursor-pointer bg-transparent text-template-blue"><span className="text-sm font-[550] font-template-geo">Learn More</span><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="15" width="15" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M4.5 7.5a.5.5 0 0 0 0 1h5.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5z"></path></svg></button>
                  </div>
                </div>
              </div>
            </div>
            <div className="py-5 md:py-10 px-4 md:px-8 border-[1.5px] border-template-whitesmoke rounded-2xl">
              <div className="flex flex-col-reverse md:flex-row items-center">
                <div className="w-full md:px-7 py-5 md:w-[50%] flex items-center">
                  <div className="flex flex-col gap-y-3">
                    <div className="text-[27px] leading-8 font-[550] lg:w-[40%] font-template-inter">Manage Customers</div>
                    <div className="text-base text-black/60 lg:w-[98%] font-template-nunito font-normal">Track customer orders and respond easily from your dashboard. Everything is organized in one place.</div>
                    <button className="flex gap-x-3 items-center font-template-geo cursor-pointer bg-transparent text-template-blue">
                      <span className="text-sm font-[550] font-template-geo">Learn More</span>
                      <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="15" width="15" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M4.5 7.5a.5.5 0 0 0 0 1h5.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5z"></path></svg>
                    </button>
                  </div>
                </div>
                <div className="w-full relative md:w-[50%] bg-template-card-brown rounded-2xl h-50 md:h-80">
                  <Image className="w-full h-full rounded-2xl object-contain object-center" alt="Group 38" src="/images/Group 38.png" fill />
                </div>
              </div>
            </div>
            <div className="py-5 md:py-10 px-4 md:px-8 border-[1.5px] border-template-whitesmoke rounded-2xl">
              <div className="flex flex-col md:flex-row items-center">
              <div className="w-full relative md:w-[50%] bg-template-card-purple rounded-2xl h-50 md:h-80">
              <Image className="object-center w-full h-full rounded-2xl object-contain" alt="Group 41" src="/images/Group 41.png" fill /></div><div className="w-full md:px-7 py-5 md:w-[50%] flex items-center"><div className="flex flex-col gap-y-3"><div className="text-[27px] leading-8 font-[550] lg:w-[40%] font-template-inter">Get Sales Insight</div>
              <div className="text-base text-black/60 lg:w-[98%] font-template-nunito font-normal">See what’s selling and how you’re growing. Make smarter decisions with real data.</div><button className="flex gap-x-3 items-center font-template-geo cursor-pointer bg-transparent text-template-blue"><span className="text-sm font-[550] font-template-geo">Learn More</span><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="15" width="15" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M4.5 7.5a.5.5 0 0 0 0 1h5.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5z"></path></svg></button></div></div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full py-10">
          <div className="flex flex-col gap-y-5">
            <h1 className="text-[26px] lg:w-[30%] font-medium font-template-inter leading-8">Reach Local and Global <span className="text-template-blue">Customers</span></h1>
            <div className="grid grid-cols-2 gap-4"><div className="col-span-2 w-full pt-5 bg-template-card-blue rounded-2xl">
              
              <div className="grid grid-cols-1 sm:grid-cols-[60%_40%]">
                <div className="w-full pl-7 md:pl-15 py-5 flex items-center">
                  <div className="flex flex-col gap-y-3">
                    <div className="text-[25px] md:text-[35px] leading-9 font-[550] lg:w-[40%] font-template-inter">Sell Internationally</div>
                    <div className="text-[14px] md:text-[18px] text-black/60 md:w-[70%] w-full font-template-nunito font-normal">Deliver your products to customers across the world. Expand beyond borders with ease.</div>
                    <button className="flex gap-x-3 items-center font-template-geo cursor-pointer bg-transparent text-template-blue"><span className="text-sm font-[550] font-template-geo">Learn More</span><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="15" width="15" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M4.5 7.5a.5.5 0 0 0 0 1h5.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5z"></path></svg></button>
                  </div>
                </div>
                <div className="relative w-full h-[250px] md:h-[300px] lg:h-[400px] rounded-2xl">
                  <Image className="w-full h-full object-contain lg:object-cover object-center" alt="glob" src="/images/3d7a6b215689101.6772d95f0af02 1.png" fill />
                  <Image className="w-[280px] h-[220px] lg:w-auto lg:h-auto absolute md:left-[40%] -translate-x-1/4 md:-translate-x-1/3 rotate-5 object-contain" alt="glob-absolute" src="/images/AdobeStock_1253479956 1.png" fill />
                </div>
            </div>
            </div>
            <div className="col-span-2 w-full flex flex-col lg:flex-row gap-4"><div className="w-full pt-7 px-[5%] rounded-xl bg-template-card-brown"><div className="h-full flex flex-col md:flex-row md:items-center lg:flex-col lg:items-start justify-between"><div className="flex flex-col gap-y-3"><div className="text-[32px] font-template-geo leading-10 font-[550]"><h1>Accept Payments In<br className="hidden lg:inline-block"/> Multiple Currencies</h1></div><div className="text-[15.5px] text-gray-500 font-template-nunito">Get paid in NGN, USD, GBP, EUR, and more. Local and global payment methods supported.</div><button className="flex gap-x-3 items-center font-template-geo cursor-pointer bg-transparent text-template-primary"><span className="text-sm font-[550] font-template-geo">Learn More</span><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="15" width="15" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M4.5 7.5a.5.5 0 0 0 0 1h5.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5z"></path></svg></button></div>
            
            <div className="relative w-full h-[250px] md:h-[300px] lg:h-[400px]"><Image className="w-full h-full object-contain lg:object-cover object-center" alt="1d68f2215689101" src="/images/1d68f2215689101.6772d96017f75 1.png" fill /></div>
            </div></div><div data-id="2" className="w-full pt-7 px-[5%] rounded-xl bg-template-card-purple"><div className="h-full flex flex-col md:flex-row md:items-center lg:flex-col lg:items-start justify-between"><div className="flex flex-col gap-y-3"><div className="text-[32px] font-template-geo leading-10 font-[550]"><h1>Support Global <br className="hidden lg:inline-block"/>Logistics</h1></div><div className="text-[15.5px] text-gray-500 font-template-nunito">Ship products nationwide or internationally with partners. Reliable delivery for every customer.</div><button className="flex gap-x-3 items-center font-template-geo cursor-pointer bg-transparent text-template-primary"><span className="text-sm font-[550] font-template-geo">Learn More</span><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="15" width="15" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M4.5 7.5a.5.5 0 0 0 0 1h5.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5z"></path></svg></button></div><div className="relative w-full h-[250px] md:h-[300px] lg:h-[400px]"><Image className="w-full h-full object-contain lg:object-cover object-center" alt="AdobeStock_1550483455 1" src="/images/AdobeStock_1550483455 1.png" fill /></div></div></div>
            </div>
            </div>
          </div>
        </div>
        <div className="w-full">
          <div className="flex flex-col gap-y-6"><div className="text-[26px] lg:w-[30%] font-medium font-template-inter leading-8">Manage Your Store from <span className="text-template-blue">Anywhere</span></div><div className="w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-x-4 gap-y-6"><div className="w-full h-full"><div className="lg:pt-40 pt-20 pb-10 md:px-10 px-5 flex flex-col rounded-2xl gap-y-1 bg-template-card-blue"><div className="md:text-[30px] text-[20px] font-[550] font-template-geo leading-9">Manage Inventory</div><div className="md:text-[15px] text-[12px] font-template-nunito font-[550] w-[80%] text-black/60">Track stock, variants and low‑stock alerts in real time. Update products, prices and availability in one place.</div></div><div className="pt-10 relative h-fit pb-4 z-10 px-3 md:px-8"><div className="w-full h-[300px] md:p-3 relative z-30 overflow-hidden"><Image alt="card image 1" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 inset-0 z-50 w-full h-[80%] object-center rounded-2xl object-contain" src="/images/manage inventory[2].png" fill /><Image alt="card image 1" className="absolute inset-0 z-30 w-full h-full object-center rounded-2xl object-cover" src="/images/ChatGPT Image Sep 8, 2025, 09_59_43 AM (1) 1.png" fill /><div className="absolute inset-0 w-full h-full fill-destructive z-20 backdrop-blur-3xl rounded-2xl bg-[#0D65D9]"></div></div><svg className="absolute top-0 -z-30 left-[15%]" preserveAspectRatio="none" width="5" height="105" viewBox="0 0 5 105" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="2.5" y1="0.96875" x2="2.5" y2="105.002" stroke="black" strokeOpacity="0.5" strokeWidth="4" strokeDasharray="8 8"></line></svg><svg className="absolute top-0 -z-30 right-[15%]" preserveAspectRatio="none" width="5" height="105" viewBox="0 0 5 105" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="2.5" y1="0.96875" x2="2.5" y2="105.002" stroke="black" strokeOpacity="0.5" strokeWidth="4" strokeDasharray="8 8"></line></svg></div></div><div className="flex flex-col-reverse lg:flex-col w-full h-full overflow-hidden"><div className="pt-10 lg:pt-0 lg:pb-8 relative h-fit md:px-8 px-3 mb-5 lg:mb-0"><div className="w-full h-[300px] p-3 relative z-30"><Image alt="card image 2" className="absolute inset-0 z-30 w-full h-full object-center rounded-2xl object-contain" src="/images/ChatGPT Image Sep 8, 2025, 09_27_14 AM (1) 1.png" fill /><div className="absolute inset-0 w-full h-full fill-destructive z-20 backdrop-blur-3xl rounded-2xl bg-template-card-brown"></div></div><svg className="absolute -z-30 top-0 lg:top-auto lg:bottom-0 left-[15%]" width="5" height="105" viewBox="0 0 5 105" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="2.5" y1="0.96875" x2="2.5" y2="105.002" stroke="black" strokeOpacity="0.5" strokeWidth="4" strokeDasharray="8 8"></line></svg><svg className="absolute -z-30 top-0 lg:top-auto lg:bottom-0 right-[15%]" width="5" height="105" viewBox="0 0 5 105" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="2.5" y1="0.96875" x2="2.5" y2="105.002" stroke="black" strokeOpacity="0.5" strokeWidth="4" strokeDasharray="8 8"></line></svg></div><div className="lg:pt-40 pt-20  pb-10 md:px-10 px-5 flex flex-col rounded-2xl gap-y-1 bg-template-card-brown"><div className="md:text-[30px] text-[20px] font-[550] font-template-geo">Work From Your Phone</div><div className="md:text-[15px] text-[12px] font-template-nunito font-[550] w-[80%] text-black/60">Create products, fulfill orders and chat with customers on WhatsApp from anywhere—no laptop required.</div></div></div><div className="w-full h-full"><div className="lg:pt-40 pt-20 pb-10 md:px-10 px-5 flex flex-col rounded-2xl gap-y-1 bg-template-card-purple"><div className="md:text-[30px] text-[20px] font-[550] font-template-geo leading-9">Connect With Tiktok, IG, and Analytics</div><div className="md:text-[15px] text-[12px] font-template-nunito font-[550] w-[80%] text-black/60">Sync your catalog to TikTok &amp; Instagram, run shoppable posts and see what&apos;s converting with built‑in analytics.</div></div><div className="pt-10 relative h-fit pb-4 z-10 px-3 md:px-8"><div className="w-full h-[300px] md:p-3 relative z-30 overflow-hidden"><Image alt="card image 3" className="absolute inset-0 z-30 w-full h-full object-center rounded-2xl object-cover" src="/images/ChatGPT Image Sep 8, 2025, 02_10_41 PM 1.png" fill /><div className="absolute inset-0 w-full h-full fill-destructive z-20 backdrop-blur-3xl rounded-2xl bg-template-card-purple"></div></div><svg className="absolute top-0 -z-30 left-[15%]" preserveAspectRatio="none" width="5" height="105" viewBox="0 0 5 105" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="2.5" y1="0.96875" x2="2.5" y2="105.002" stroke="black" strokeOpacity="0.5" strokeWidth="4" strokeDasharray="8 8"></line></svg><svg className="absolute top-0 -z-30 right-[15%]" preserveAspectRatio="none" width="5" height="105" viewBox="0 0 5 105" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="2.5" y1="0.96875" x2="2.5" y2="105.002" stroke="black" strokeOpacity="0.5" strokeWidth="4" strokeDasharray="8 8"></line></svg></div></div><div className="flex flex-col-reverse lg:flex-col w-full h-full overflow-hidden"><div className="pt-10 lg:pt-0 lg:pb-8 relative h-fit md:px-8 px-3 mb-5 lg:mb-0"><div className="w-full h-[300px] p-3 relative z-30"><Image alt="card image 4" className="absolute inset-0 z-30 w-full h-full object-center rounded-2xl object-cover" src="/images/Celestial Laptop Mockup.png" fill /><div className="absolute inset-0 w-full h-full fill-destructive z-20 backdrop-blur-3xl rounded-2xl bg-[#E1DFFF]"></div></div><svg className="absolute -z-30 top-0 lg:top-auto lg:bottom-0 left-[15%]" width="5" height="105" viewBox="0 0 5 105" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="2.5" y1="0.96875" x2="2.5" y2="105.002" stroke="black" strokeOpacity="0.5" strokeWidth="4" strokeDasharray="8 8"></line></svg><svg className="absolute -z-30 top-0 lg:top-auto lg:bottom-0 right-[15%]" width="5" height="105" viewBox="0 0 5 105" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="2.5" y1="0.96875" x2="2.5" y2="105.002" stroke="black" strokeOpacity="0.5" strokeWidth="4" strokeDasharray="8 8"></line></svg></div><div className="lg:pt-40 pt-20 h-[52.2%] justify-end pb-10 md:px-10 px-5 flex flex-col rounded-2xl gap-y-1 bg-[#E1DFFF]"><div className="md:text-[30px] text-[20px] font-[550] font-template-geo">Customize Your Store</div><div className="md:text-[15px] text-[12px] font-template-nunito font-[550] w-[80%] text-black/60">Choose a theme, edit colors, fonts and sections—no code. Add custom pages and banners as you grow.</div></div></div></div></div>
        </div>
        <div className="w-full py-10">
          <div className="flex flex-col gap-y-6"><div className="text-[25px] text-center font-[550] font-template-geo">Start Selling Today <span className="text-template-blue">(3- Step guide)</span></div><div className="flex flex-col gap-y-10"><div className="hidden md:flex items-center"><div className="w-full h-0.5 rounded-2xl relative before:absolute before:left-[50%] before:-translate-x-[50%] before:h-3 before:w-3 before:rounded-full before:bg-template-orange before:shadow-[0px_0px_0px_1vmax_#ffffff] before:-top-1 bg-template-orange"></div><div className="w-full h-0.5 rounded-2xl relative before:absolute before:left-[50%] before:-translate-x-[50%] before:h-3 before:w-3 before:rounded-full before:bg-template-orange before:shadow-[0px_0px_0px_1vmax_#ffffff] before:-top-1 bg-template-orange"></div><div className="w-full h-0.5 rounded-2xl relative before:absolute before:left-[50%] before:-translate-x-[50%] before:h-3 before:w-3 before:rounded-full before:bg-template-orange before:shadow-[0px_0px_0px_1vmax_#ffffff] before:-top-1 bg-template-orange"></div></div><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"><div className="w-full bg-template-whitefade rounded-2xl pt-12 pb-5 px-6"><div className="flex flex-col gap-y-4"><div className="w-full py-5 px-5 rounded-2xl bg-white"><div className="flex flex-col gap-y-3"><div className="flex flex-col gap-y-1"><div className="text-sm font-normal font-template-geo text-black/50">Store Name</div><span data-testid="react-typed"><input disabled className="w-full font-template-space py-2 px-4 border border-black/20 rounded-sm" type="text" placeholder="Mike's Print World" /></span><button className="mt-5 text-white bg-template-blue rounded-lg py-2 cursor-pointer">Create</button></div></div></div><div className="flex flex-col gap-y-2"><div className="text-sm text-black/60 font-[550] font-template-space">01</div><div className="text-[17px] font-template-space font-bold">Choose a store name</div><div className="text-base font-template-nunito text-black/90">Pick a memorable name that reflects your brand. Make it easy to spell and remember for your customers.</div></div></div></div><div className="w-full h-full bg-template-whitefade rounded-2xl pt-12 pb-5 px-6"><div className="flex flex-col gap-y-4 h-full justify-between"><div className="w-full py-5 px-5 rounded-2xl bg-white pb-16"><div className="flex flex-col gap-y-2 mb-3"><div className="text-sm font-normal font-template-geo text-black/50">You Receive</div><div className="flex flex-col gap-y-1"><span data-testid="react-typed"><input disabled className="w-full font-template-space py-2 px-4 border border-black/20 rounded-sm" type="text" placeholder="₦5,0" /></span></div></div></div><div className="flex flex-col gap-y-2"><div className="text-sm text-black/60 font-[550] font-template-space">02</div><div className="text-[17px] font-template-space font-bold">Configure Payments</div><div className="text-base font-template-nunito text-black/90">Set up secure payment methods to start receiving money from customers instantly via bank transfer, cards, or mobile money.</div></div></div></div><div className="w-full h-full bg-template-whitefade rounded-2xl pt-25 pb-5 px-6"><div className="h-full flex flex-col gap-y-4 justify-between"><div className="p-0.5 relative self-center rounded-full bg-linear-to-l from-template-blue to-template-orange"><button className="px-10 py-2 rounded-full cursor-pointer bg-white font-bold"><span className="text-[15.5px] font-template-space bg-linear-to-r from-template-blue to-template-orange text-transparent bg-clip-text">Upload Product</span></button><svg className="absolute bottom-[-20%] right-0" width="28" height="24" viewBox="0 0 39 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M38.0954 33.2754C38.2947 33.474 38.4528 33.7099 38.5606 33.9696C38.6685 34.2294 38.724 34.5079 38.724 34.7892C38.724 35.0705 38.6685 35.349 38.5606 35.6087C38.4528 35.8685 38.2947 36.1044 38.0954 36.303L35.8355 38.5576C35.6369 38.7568 35.401 38.9149 35.1412 39.0228C34.8815 39.1306 34.603 39.1862 34.3217 39.1862C34.0404 39.1862 33.7619 39.1306 33.5021 39.0228C33.2424 38.9149 33.0065 38.7568 32.8079 38.5576L22.7351 28.483L19.3086 37.4178C19.3086 37.4356 19.2943 37.4552 19.2854 37.4748C19.0674 37.9832 18.7046 38.4162 18.2423 38.7199C17.7799 39.0235 17.2385 39.1845 16.6853 39.1827H16.5446C15.9677 39.1583 15.4122 38.9573 14.9533 38.6069C14.4943 38.2566 14.154 37.7737 13.9783 37.2237L4.66947 8.71483C4.50967 8.21624 4.49032 7.68326 4.61356 7.1744C4.73681 6.66554 4.99787 6.20047 5.36809 5.83025C5.73831 5.46003 6.20338 5.19896 6.71224 5.07572C7.2211 4.95248 7.75408 4.97182 8.25267 5.13163L36.7615 14.4405C37.3064 14.6227 37.7834 14.9655 38.1301 15.4237C38.4767 15.8819 38.6767 16.4342 38.7039 17.0081C38.731 17.582 38.584 18.1507 38.2822 18.6396C37.9804 19.1285 37.5379 19.5147 37.0126 19.7476L36.9557 19.7707L28.0208 23.2026L38.0954 33.2754ZM15.9248 4.98915C16.3027 4.98915 16.6651 4.83905 16.9323 4.57186C17.1995 4.30467 17.3496 3.94229 17.3496 3.56442V2.13969C17.3496 1.76183 17.1995 1.39944 16.9323 1.13226C16.6651 0.865066 16.3027 0.714961 15.9248 0.714961C15.547 0.714961 15.1846 0.865066 14.9174 1.13226C14.6502 1.39944 14.5001 1.76183 14.5001 2.13969V3.56442C14.5001 3.94229 14.6502 4.30467 14.9174 4.57186C15.1846 4.83905 15.547 4.98915 15.9248 4.98915ZM1.67753 17.8117H3.10227C3.48013 17.8117 3.84251 17.6616 4.1097 17.3944C4.37689 17.1273 4.527 16.7649 4.527 16.387C4.527 16.0091 4.37689 15.6468 4.1097 15.3796C3.84251 15.1124 3.48013 14.9623 3.10227 14.9623H1.67753C1.29967 14.9623 0.937286 15.1124 0.670097 15.3796C0.402908 15.6468 0.252803 16.0091 0.252803 16.387C0.252803 16.7649 0.402908 17.1273 0.670097 17.3944C0.937286 17.6616 1.29967 17.8117 1.67753 17.8117ZM20.9862 6.26429C21.1536 6.34814 21.3359 6.39816 21.5227 6.41149C21.7095 6.42483 21.8971 6.40121 22.0747 6.342C22.2524 6.28278 22.4166 6.18913 22.558 6.0664C22.6994 5.94367 22.8153 5.79426 22.8989 5.62672L24.3236 2.77726C24.4927 2.43931 24.5206 2.04803 24.4012 1.68949C24.2818 1.33096 24.0249 1.03454 23.687 0.865448C23.349 0.696355 22.9577 0.668438 22.5992 0.787838C22.2407 0.907238 21.9442 1.16417 21.7751 1.50212L20.3504 4.35159C20.2665 4.51891 20.2164 4.70113 20.2029 4.88783C20.1895 5.07453 20.2129 5.26205 20.272 5.43968C20.331 5.61731 20.4245 5.78156 20.547 5.92305C20.6696 6.06454 20.8188 6.1805 20.9862 6.26429ZM3.88943 20.8126L1.03997 22.2373C0.702016 22.4064 0.445079 22.7028 0.325679 23.0614C0.206279 23.4199 0.234197 23.8112 0.40329 24.1491C0.572383 24.4871 0.868801 24.744 1.22734 24.8634C1.58587 24.9828 1.97715 24.9549 2.3151 24.7858L5.16456 23.3611C5.3319 23.2773 5.48111 23.1615 5.60366 23.0201C5.72622 22.8787 5.81973 22.7145 5.87885 22.537C5.93797 22.3595 5.96155 22.1721 5.94823 21.9854C5.93491 21.7988 5.88497 21.6166 5.80124 21.4493C5.71751 21.2819 5.60165 21.1327 5.46026 21.0102C5.31887 20.8876 5.15472 20.7941 4.97719 20.735C4.79967 20.6758 4.61223 20.6523 4.42559 20.6656C4.23895 20.6789 4.05677 20.7288 3.88943 20.8126Z" fill="#0D65D9"></path></svg></div><div className="flex flex-col gap-y-2"><div className="text-sm text-black/60 font-[550] font-template-space">03</div><div className="text-[17px] font-template-space font-bold">Upload products</div><div className="text-base font-template-nunito text-black/90">Add your products with high-quality photos, detailed descriptions, and competitive pricing to attract customers.</div></div></div></div></div></div></div>
        </div>
        <div className="col-span-2 relative w-full py-7 px-4 bg-template-blue rounded-2xl">
          <div className="grid grid-cols-1 gap-y-4 sm:grid-cols-[60%_40%] sm:gap-y-50">
            <div className="w-full pl-7 md:pl-15 py-5 flex items-center"><div className="flex flex-col gap-y-5 text-slate-100"><div className="text-[24px] md:text-[35px] leading-7 md:leading-9 font-[550] lg:w-[63%] font-template-inter">Developer-friendly API /custom integrations support</div><div className="text-[14px] md:text-[18px] text-white/60 w-[98%] font-template-nunito font-normal">Build powerful integrations with our RESTful API. Connect your store to existing systems, automate workflows, and create custom solutions that scale with your business.</div><button className="flex gap-x-3 items-center font-template-geo cursor-pointer bg-transparent relative z-10 text-template-blue"><span className="text-sm font-[550] font-template-geo text-slate-100">Learn More</span><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" className="text-slate-100" height="15" width="15" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M4.5 7.5a.5.5 0 0 0 0 1h5.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5z"></path></svg></button></div></div><div className="relative w-full h-full min-h-[200px] sm:min-h-[300px] rounded-2xl"><Image className="absolute inset-0 w-full h-full object-cover object-center z-10" alt="api-doc-image" src="/images/ChatGPT Image Sep 9, 2025, 12_48_19 PM 1.png" fill /></div></div><svg className="wave absolute top-0 left-0" width="1300" height="431" preserveAspectRatio="none" viewBox="0 0 1300 431" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.1" d="M-386.988 531.846C-375.015 447.449 -160.737 441.678 -152.287 282.831C-134.511 -51.3444 448.006 648.854 496.058 459.094C591.989 80.2668 1664.82 123.801 1688.29 63.3634M-344.764 243.977C-314.362 319.943 -217.935 444.615 -75.4467 335.569C102.664 199.263 195.92 -66.0776 408.786 16.7304C621.651 99.5384 860.734 421.707 970.165 214.047M-385.141 507.527C-372.29 430.766 -163.624 431.206 -148.792 274.731C-123.38 -50.0219 435.838 604.198 491.739 427.418C593.238 70.5733 1626.36 127.376 1653.93 59.9277M-383.294 483.208C-369.565 414.083 -166.511 420.735 -145.296 266.631C-112.25 -48.6994 423.67 559.543 487.42 395.742C594.487 60.8798 1587.91 130.95 1619.57 56.4919M-381.447 458.889C-366.841 397.4 -169.399 410.264 -141.801 258.531C-101.12 -47.377 411.502 514.887 483.1 364.066C595.736 51.1863 1549.46 134.525 1585.21 53.0562M-379.6 434.57C-364.116 380.718 -172.286 399.793 -138.305 250.432C-89.9888 -46.0537 399.335 470.232 478.781 332.391C596.985 41.4936 1511.01 138.101 1550.85 49.6212M-377.753 410.251C-361.392 364.035 -175.174 389.322 -134.81 242.332C-78.8585 -44.7312 387.167 425.577 474.461 300.715C598.234 31.8001 1472.55 141.676 1516.49 46.1854M-375.906 385.932C-358.667 347.353 -178.061 378.851 -131.314 234.233C-67.7282 -43.4087 374.999 380.921 470.142 269.038C599.482 22.1067 1434.1 145.251 1482.13 42.7497M-374.058 361.612C-355.942 330.67 -180.948 368.379 -127.819 226.133C-56.5976 -42.0862 362.832 336.266 465.822 237.362C600.732 12.4132 1395.65 148.825 1447.77 39.3139M-372.212 337.293C-353.218 313.987 -183.836 357.908 -124.323 218.033C-45.4673 -40.7637 350.664 291.61 461.503 205.686C601.98 2.71971 1357.19 152.4 1413.41 35.8781M-370.365 312.974C-350.493 297.304 -186.723 347.437 -120.828 209.933C-34.337 -39.4412 338.496 246.955 457.183 174.01C603.229 -6.97377 1318.74 155.975 1379.05 32.4424M-368.517 288.655C-347.768 280.621 -189.61 336.965 -117.332 201.833C-23.2063 -38.1187 326.329 202.299 452.864 142.334C604.478 -16.6673 1280.29 159.55 1344.69 29.0066M-366.671 264.336C-345.044 263.939 -192.498 326.495 -113.837 193.734C-12.076 -36.7954 314.161 157.644 448.544 110.659C605.727 -26.3599 1241.83 163.126 1310.33 25.5717M-364.823 240.017C-342.319 247.256 -195.385 316.023 -110.341 185.634C-0.94534 -35.4729 301.994 112.989 444.225 78.9824C606.976 -36.0534 1203.38 166.7 1275.97 22.1359M-362.884 221.7C-339.502 236.576 -198.18 311.555 -106.754 183.537C10.2775 -28.1478 289.918 74.3361 439.998 53.3089C608.317 -39.7443 1165.02 176.278 1241.7 24.7028M-360.756 215.621C-336.496 238.133 -200.786 319.323 -102.977 193.677C21.689 -8.58561 278.032 47.9202 435.96 39.8725C609.847 -31.1981 1126.85 198.092 1207.62 39.5067M-358.586 212.189C-333.45 242.337 -203.351 329.739 -99.1593 206.465C33.1418 13.6243 266.186 24.1521 431.963 29.0837C611.418 -20.0042 1088.71 222.555 1173.59 56.9583M-356.317 215.259C-330.303 253.043 -205.816 346.657 -95.2417 225.754C44.6944 42.3357 254.441 6.88545 428.065 24.7965C613.089 -2.30874 1050.68 253.518 1139.65 80.9115M-354.008 220.909C-327.116 266.33 -208.242 366.155 -91.2843 247.624C56.2867 73.6283 242.735 -7.79998 424.208 23.0905C614.8 17.9679 1012.69 287.063 1105.75 107.446M-351.697 226.646C-323.928 279.703 -210.665 385.74 -87.3251 269.58C67.8808 105.007 231.031 -22.3996 420.352 21.4702C616.513 38.3303 974.702 320.694 1071.85 134.066M-349.387 232.411C-320.74 293.105 -213.089 405.353 -83.366 291.565C79.475 136.414 219.327 -36.9704 416.496 19.8788C618.225 58.7216 936.713 354.354 1037.96 160.715M-347.075 238.19C-317.551 306.52 -215.512 424.98 -79.4062 313.564C91.0698 167.835 207.624 -51.5276 412.641 18.301C619.938 79.1263 898.724 388.027 1004.06 187.377" stroke="white" strokeWidth="0.69293"></path></svg>
        </div>
        <ClientFeedback />
          
      </section>
    </main>
  );
}
