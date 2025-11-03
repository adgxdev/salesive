// data/pricingData.ts
export interface Plan {
  name: string;
  values: string[];
}

export interface Feature {
  title: string;
  values: string[]; // Each corresponds to Starter, Basic, Pro, Premium
}

export const plans: Plan[] = [
  { name: "Starter Plan", values: [] },
  { name: "Basic Plan", values: [] },
  { name: "Pro Plan", values: [] },
  { name: "Premium Plan", values: [] },
];

export const features: Feature[] = [
  { title: "Students only", values: ["✅", "✅", "✅", "✅"] },
  { title: "Custom Domain", values: ["✅", "✅", "✅", "✅"] },
  { title: "Plus Free Domain for 1 Year", values: ["❌", "✅", "✅", "✅"] },
  { title: "Online Payment Gateway", values: ["✅", "✅", "✅", "✅"] },
  { title: "Install Website as App", values: ["✅", "✅", "✅", "✅"] },
  { title: "WhatsApp AI", values: ["❌", "✅", "✅", "✅"] },
  { title: "Website Customization", values: ["Advanced", "Advanced", "Full Control", "Full Control + Custom Code"] },
  { title: "Logistics Support", values: ["Basic", "Advanced", "Advanced", "Advanced + Custom API"] },
  { title: "Salesive AI", values: ["❌", "✅", "✅", "✅"] },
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