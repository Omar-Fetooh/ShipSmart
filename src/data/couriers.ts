export interface CourierResult {
  id: string;
  name: string;
  logo: string;
  basePrice: number;
  tax: number;
  totalPrice: number;
  deliveryDays: string;
  currency: string;
}

export function generateMockResults(isDomestic: boolean): CourierResult[] {
  const multiplier = isDomestic ? 1 : 2.5;
  return [
    {
      id: "fedex",
      name: "FedEx Express",
      logo: "📦",
      basePrice: +(12.5 * multiplier).toFixed(2),
      tax: +(2.25 * multiplier).toFixed(2),
      totalPrice: +(14.75 * multiplier).toFixed(2),
      deliveryDays: isDomestic ? "1–2 days" : "3–5 days",
      currency: "EGP",
    },
    {
      id: "dhl",
      name: "DHL International",
      logo: "✈️",
      basePrice: +(10.0 * multiplier).toFixed(2),
      tax: +(1.8 * multiplier).toFixed(2),
      totalPrice: +(11.8 * multiplier).toFixed(2),
      deliveryDays: isDomestic ? "2–3 days" : "4–7 days",
      currency: "EGP",
    },
    {
      id: "ups",
      name: "UPS Standard",
      logo: "🚛",
      basePrice: +(9.0 * multiplier).toFixed(2),
      tax: +(1.62 * multiplier).toFixed(2),
      totalPrice: +(10.62 * multiplier).toFixed(2),
      deliveryDays: isDomestic ? "2–4 days" : "5–8 days",
      currency: "EGP",
    },
    {
      id: "aramex",
      name: "Aramex",
      logo: "🌐",
      basePrice: +(8.0 * multiplier).toFixed(2),
      tax: +(1.44 * multiplier).toFixed(2),
      totalPrice: +(9.44 * multiplier).toFixed(2),
      deliveryDays: isDomestic ? "3–5 days" : "6–10 days",
      currency: "EGP",
    },
    {
      id: "usps",
      name: "USPS Priority",
      logo: "📮",
      basePrice: +(7.5 * multiplier).toFixed(2),
      tax: +(1.35 * multiplier).toFixed(2),
      totalPrice: +(8.85 * multiplier).toFixed(2),
      deliveryDays: isDomestic ? "3–5 days" : "7–14 days",
      currency: "EGP",
    },
    {
      id: "tnt",
      name: "TNT Express",
      logo: "🔶",
      basePrice: +(11.0 * multiplier).toFixed(2),
      tax: +(1.98 * multiplier).toFixed(2),
      totalPrice: +(12.98 * multiplier).toFixed(2),
      deliveryDays: isDomestic ? "1–3 days" : "3–6 days",
      currency: "EGP",
    },
  ];
}
