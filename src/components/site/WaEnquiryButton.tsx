import { useServerFn } from "@tanstack/react-start";
import { submitEnquiry } from "@/lib/admin/functions";
import { useWaEnquiry } from "@/hooks/use-wa-enquiry";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { cn } from "@/lib/utils";

export function WaEnquiryButton({ product, choice, label = "Enquire on WhatsApp", className }: { product: string; choice?: string; label?: string; className?: string }) {
  const save = useServerFn(submitEnquiry);
  const href = useWaEnquiry(product, choice);
  return (
    <a onClick={() => { void save({data:{product_name:product,...(choice ? {selected_size:choice} : {}),message:`WhatsApp enquiry: ${product}${choice ? ` — ${choice}` : ""}`,page_url:window.location.href}}).catch(() => undefined); }} href={href} target="_blank" rel="noopener noreferrer" className={cn("inline-flex items-center justify-center gap-2 bg-whatsapp px-6 py-3.5 font-semibold text-primary-foreground hover:opacity-90", className)}>
      <WhatsAppIcon className="size-5" /> {label}
    </a>
  );
}
