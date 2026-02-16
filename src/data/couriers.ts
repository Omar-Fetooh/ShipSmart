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

export function generateMockResults(isDomestic: boolean, weight: number): CourierResult[] {
  // Simulate empty state if weight is huge (e.g. > 500kg)
  if (weight > 500) {
    console.log("weight",weight);
    return [];
  }

  const multiplier = isDomestic ? 1 : 4;
  return [
    {
      id: "fedex",
      name: "FedEx Express",
      logo: "📦",
      basePrice: +(150 * multiplier).toFixed(2),
      tax: +(22.5 * multiplier).toFixed(2),
      totalPrice: +(172.5 * multiplier).toFixed(2),

      deliveryDays: isDomestic ? "1–2 days" : "3–5 days",
      currency: "EGP",
    },
    {
      id: "dhl",
      name: "DHL International",
      logo: "✈️",
      basePrice: +(130 * multiplier).toFixed(2),
      tax: +(19.5 * multiplier).toFixed(2),
      totalPrice: +(149.5 * multiplier).toFixed(2),
      deliveryDays: isDomestic ? "2–3 days" : "4–7 days",
      currency: "EGP",
    },
    {
      id: "ups",
      name: "UPS Standard",
      logo: "🚛",
      basePrice: +(120 * multiplier).toFixed(2),
      tax: +(18 * multiplier).toFixed(2),
      totalPrice: +(138 * multiplier).toFixed(2),
      deliveryDays: isDomestic ? "2–4 days" : "5–8 days",
      currency: "EGP",
    },
    {
      id: "aramex",
      name: "Aramex",
      logo: "🌐",
      basePrice: +(110 * multiplier).toFixed(2),
      tax: +(16.5 * multiplier).toFixed(2),
      totalPrice: +(126.5 * multiplier).toFixed(2),
      deliveryDays: isDomestic ? "3–5 days" : "6–10 days",
      currency: "EGP",
    },
    {
      id: "usps",
      name: "USPS Priority",
      logo: "📮",
      basePrice: +(100 * multiplier).toFixed(2),
      tax: +(15 * multiplier).toFixed(2),
      totalPrice: +(115 * multiplier).toFixed(2),
      deliveryDays: isDomestic ? "3–5 days" : "7–14 days",
      currency: "EGP",
    },
    {
      id: "tnt",
      name: "TNT Express",
      logo: "🔶",
      basePrice: +(90 * multiplier).toFixed(2),
      tax: +(13.5 * multiplier).toFixed(2),
      totalPrice: +(103.5 * multiplier).toFixed(2),
      deliveryDays: isDomestic ? "1–3 days" : "3–6 days",
      currency: "EGP",
    },
  ];
}
