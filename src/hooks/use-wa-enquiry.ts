import { useEffect, useState } from "react";
import { waLink } from "@/lib/site";

/** Builds a WhatsApp enquiry link for a product, optional design/size, and the current page URL (added after hydration). */
export function useWaEnquiry(product: string, choice?: string) {
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(window.location.href), []);
  const msg = `Hello, I am interested in ${product}.${choice ? `\nSize / Variant: ${choice}.` : ""}\nPlease share the price and further details.${url ? `\nProduct page: ${url}` : ""}`;
  return waLink(msg);
}
