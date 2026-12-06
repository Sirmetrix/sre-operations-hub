import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import { useContent } from "@/lib/site-data";

/** Builds a WhatsApp enquiry link for a product, optional design/size, and the current page URL (added after hydration). */
export function useWaEnquiry(product: string, choice?: string) {
  const [url, setUrl] = useState("");
  const number = useContent("whatsapp_number", SITE.whatsappNumber);
  useEffect(() => setUrl(window.location.href), []);
  const msg = `Hello, I am interested in ${product}.${choice ? `\nSize / Variant: ${choice}.` : ""}\nPlease share the price and further details.${url ? `\nProduct page: ${url}` : ""}`;
  return `https://wa.me/${number.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(msg)}`;
}
