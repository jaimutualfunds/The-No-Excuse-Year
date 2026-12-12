export interface PublicProductInfo {
  name: string;
  priceMajor: number;
  currency: string;
  formattedPrice: string;
  siteUrl: string;
  supportEmail: string;
  authorName: string;
  brandOwner: string;
  businessLocation: string;
}

export function formatCurrencyAmount(amountMajor: number, currency: string): string {
  const normalizedCurrency = (currency || "INR").toUpperCase();
  try {
    return new Intl.NumberFormat(normalizedCurrency === "INR" ? "en-IN" : "en-US", {
      style: "currency",
      currency: normalizedCurrency,
      maximumFractionDigits: amountMajor % 1 === 0 ? 0 : 2,
    }).format(amountMajor);
  } catch {
    return `${normalizedCurrency} ${amountMajor}`;
  }
}

export function getPublicProductInfo(): PublicProductInfo {
  const rawPrice = Number(process.env.PRODUCT_PRICE || "499");
  const priceMajor = Number.isFinite(rawPrice) && rawPrice > 0 ? rawPrice : 499;
  const currency = (process.env.PRODUCT_CURRENCY || "INR").toUpperCase();

  return {
    name: process.env.PRODUCT_NAME || "The No Excuses Year (Digital eBook PDF)",
    priceMajor,
    currency,
    formattedPrice: formatCurrencyAmount(priceMajor, currency),
    siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://jaiservices.store").replace(/\/$/, ""),
    supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@jaiservices.store",
    authorName: process.env.NEXT_PUBLIC_AUTHOR_NAME || "Jaibarathraj",
    brandOwner: process.env.NEXT_PUBLIC_BRAND_OWNER || "Jai services Ltd.",
    businessLocation: process.env.NEXT_PUBLIC_BUSINESS_LOCATION || "Odisha",
  };
}
