"use client";

import React from "react";

interface Feature {
  title: string;
  values: string[];
}

const plans = ["Starter Plan", "Basic Plan", "Pro Plan", "Premium Plan"];

export const features: Feature[] = [
  { title: "Students only", values: ["✅", "❌", "❌", "❌"] },
  { title: "Custom Domain", values: ["❌", "❌", "✅", "Plus Free Domain for 1 Year"] },
  { title: "Online Payment Gateway", values: ["❌", "✅", "✅", "✅"] },
  { title: "Install Website as App", values: ["❌", "✅", "✅", "✅"] },
  { title: "WhatsApp AI", values: ["✅", "✅", "✅", "✅"] },
  { title: "Website Customization", values: ["✅", "Advanced", "Full Control", "Full Control + Custom Code"] },
  { title: "Logistics Support", values: ["✅", "✅", "Advanced", "Advanced + Custom API"] },
  { title: "Salesive AI", values: ["✅", "✅", "✅", "✅"] },
  { title: "Product Limit", values: ["15", "50", "100", "300"] },
  { title: "Storage Limit", values: ["100MB", "250MB", "400MB", "500MB"] },
  { title: "SSL Certificate", values: ["✅", "✅", "✅", "✅"] },
  { title: "Analytics", values: ["Advanced", "Advanced", "Pro-Level & Custom Reports", "Pro-Level & Custom Reports"] },
  { title: "Customer Tracking Analytics", values: ["Advanced", "Advanced", "Pro-Level & Custom Reports", "Pro-Level & Custom Reports"] },
  { title: "Staff Limit", values: ["1", "3", "10", "Unlimited"] },
  { title: "WhatsApp Notification", values: ["✅", "✅", "✅", "✅"] },
  { title: "Customer Support Messaging Credit", values: ["250", "500", "1,500", "5,000"] },
  { title: "Business Logo on Website Favicon", values: ["✅", "✅", "✅", "✅"] },
  { title: "Product Link Metadata Image Generation", values: ["✅", "✅", "✅", "✅"] },
  { title: "Product Variations", values: ["✅", "✅", "✅", "✅"] },
  { title: "Invoice and Receipt", values: ["✅", "✅", "✅", "✅"] },
  { title: "Coupon and Discount", values: ["✅", "✅", "✅", "✅"] },
  { title: "Advanced Options", values: ["❌", "✅", "✅", "✅"] },
  { title: "Currencies Supported", values: ["Naira", "Naira & Dollar", "Naira & Dollar", "Naira & Dollar"] },
  { title: "Customer Folders", values: ["5", "50", "200", "Unlimited"] },
  { title: "Third-party Integration", values: ["❌", "✅", "✅", "All Supported APIs"] },
  { title: "Customer Support", values: ["Email / In-App Support", "Email / In-App / Priority Support", "Email / In-App / Priority Support", "Dedicated Account Manager + 24/7 Support"] },
];

export default function PricingTable() {
  const renderIcon = (value: string) => {
    if (value === "✅") {
      return (
        <div className="flex items-center justify-center">
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth="0"
            viewBox="0 0 512 512"
            className="text-template-blue h-4 md:h-4.5 w-4 md:w-4.5"
            height="18"
            width="18"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path>
          </svg>
        </div>
      );
    }
    if (value === "❌") {
      return (
        <div className="flex items-center justify-center">
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth="0"
            viewBox="0 0 24 24"
            className="text-[#FF695485]"
            height="20"
            width="20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path fill="none" d="M0 0h24v24H0z"></path>
            <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path>
          </svg>
        </div>
      );
    }
    return <span className="text-[12px] md:text-sm font-extralight text-gray-700">{value}</span>;
  };

  return (
    <div className="w-full overflow-x-auto mt-10 border border-gray-300/30 rounded-lg bg-white">
      <table className="w-full border-collapse">
        <thead className="bg-gray-50 border-b border-gray-200/50">
          <tr>
            <th className="text-left p-3 text-sm font-normal text-gray-700">Features</th>
            {plans.map((plan, idx) => (
              <th key={idx} className="p-4 text-center text-sm font-semibold text-template-blue">
                {plan}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {features.map((feature, rowIdx) => (
            <tr
              key={rowIdx}
              className={`border-b border-gray-100/70 hover:bg-gray-50/30 transition-colors ${
                rowIdx % 2 !== 0 ? "bg-gray-50" : "bg-white"
              }`}
            >
              <td className="p-4 text-sm font-medium text-gray-800">{feature.title}</td>
              {feature.values.map((val, colIdx) => (
                <td key={colIdx} className="p-3 text-center">
                  {renderIcon(val)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}