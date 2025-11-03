"use client";

import Image from "next/image";
import React, { useEffect, useRef } from "react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  message: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Fashion Retailer",
    image: "https://i.pravatar.cc/150?img=1",
    message:
      "Salesive transformed my boutique business! I went from struggling with inventory to managing 500+ products effortlessly. My sales increased 300% in just 3 months.",
  },
  {
    id: 2,
    name: "Marcus Johnson",
    role: "Electronics Store Owner",
    image: "https://i.pravatar.cc/150?img=12",
    message:
      "The API integration saved me countless hours. I can now sync my inventory across 3 platforms automatically. Customer support is exceptional too!",
  },
  {
    id: 3,
    name: "Priya Patel",
    role: "Handmade Crafts",
    image: "https://i.pravatar.cc/150?img=9",
    message:
      "As a small business owner, Salesive's mobile-first approach means I can manage orders while at craft fairs. The payment processing is lightning fast.",
  },
  {
    id: 4,
    name: "Ahmed Hassan",
    role: "Food & Beverage",
    image: "https://i.pravatar.cc/150?img=15",
    message:
      "Setting up my online restaurant was so simple. The localized payment options helped me reach customers I never could before. Highly recommend!",
  },
  {
    id: 5,
    name: "Emily Rodriguez",
    role: "Beauty Products",
    image: "https://i.pravatar.cc/150?img=23",
    message:
      "The analytics dashboard gives me insights I never had before. I can see exactly which products sell best and when. My profit margins improved 40%.",
  },
];

const ClientFeedback: React.FC = () => {
  const topRowRef = useRef<HTMLDivElement>(null);
  const bottomRowRef = useRef<HTMLDivElement>(null);

  // Clone content for both rows (for infinite scroll)
  useEffect(() => {
    const cloneContent = (ref: React.RefObject<HTMLDivElement | null>) => {
      const node = ref.current;
      if (!node) return;
      node.innerHTML += node.innerHTML;
    };
    cloneContent(topRowRef);
    cloneContent(bottomRowRef);
  }, []);

  return (
    <section className="bg-[#FAFAFA] w-full rounded-[30px] py-12 overflow-hidden relative">
      <div className="flex flex-col items-center mb-8 text-center">
        <p className="text-[15px] md:text-base font-[550] text-blue-600">
          Client Feedback
        </p>
        <p className="text-[20px] md:text-[25px] font-medium">
          What They Say After Using Our Product
        </p>
      </div>

      {/* Top Row */}
      <div
        className="marquee-container group mb-6"
        onMouseEnter={() => topRowRef.current?.classList.add("paused")}
        onMouseLeave={() => topRowRef.current?.classList.remove("paused")}
      >
        <div ref={topRowRef} className="marquee-track flex gap-6">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white flex flex-col gap-5 rounded-lg px-5 py-4 shadow min-h-[200px] max-h-[300px] w-[360px] shrink-0"
            >
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full overflow-hidden relative">
                  <Image
                    src={item.image}
                    alt={`${item.name} profile`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col font-extralight">
                  <p>{item.name}</p>
                  <p className="text-xs text-black/40">{item.role}</p>
                </div>
              </div>
              <p className="text-black/90 font-extralight leading-relaxed">
                {item.message}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Row */}
      <div
        className="marquee-container group"
        onMouseEnter={() => bottomRowRef.current?.classList.add("paused")}
        onMouseLeave={() => bottomRowRef.current?.classList.remove("paused")}
      >
        <div
          ref={bottomRowRef}
          className="marquee-track-reverse flex gap-6"
        >
          {testimonials.map((item) => (
            <div
              key={`b-${item.id}`}
              className="bg-white flex flex-col gap-5 rounded-lg px-5 py-4 shadow min-h-[200px] max-h-[300px] w-[360px] shrink-0"
            >
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full overflow-hidden relative">
                  <Image
                    src={item.image}
                    alt={`${item.name} profile`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col font-extralight">
                  <p>{item.name}</p>
                  <p className="text-xs text-black/40">{item.role}</p>
                </div>
              </div>
              <p className="text-black/90 font-extralight leading-relaxed">
                {item.message}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Animation Styles */}
      <style jsx>{`
        .marquee-container {
          position: relative;
          width: 100%;
          overflow: hidden;
        }

        .marquee-track,
        .marquee-track-reverse {
          display: flex;
          width: max-content;
          animation: scroll-left 60s linear infinite;
        }

        .marquee-track-reverse {
          animation: scroll-right 60s linear infinite;
        }

        .paused {
          animation-play-state: paused;
        }

        @keyframes scroll-left {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes scroll-right {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
};

export default ClientFeedback;