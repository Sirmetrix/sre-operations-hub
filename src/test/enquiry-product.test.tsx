import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { EnquiryForm } from "@/components/site/EnquiryForm";

let products: { slug: string; name: string }[] = [];
vi.mock("@/lib/site-data", () => ({ useSiteProducts: () => products }));
vi.mock("@/hooks/use-configured-whatsapp", () => ({ useConfiguredWhatsApp: () => ({ number: "919993518555", general: "https://wa.me/919993518555", price: "https://wa.me/919993518555", visit: "https://wa.me/919993518555" }) }));
vi.mock("@tanstack/react-start", async importOriginal => ({ ...await importOriginal(), useServerFn: () => vi.fn() }));

describe("Product enquiry selection", () => {
  beforeEach(() => { products = []; });
  it("keeps the page's product selected when the live catalogue arrives", () => {
    const view = render(<EnquiryForm kind="quote" defaultProduct="AAC Blocks" />);
    products = [{ slug: "aac-blocks", name: "AAC Blocks" }];
    view.rerender(<EnquiryForm kind="quote" defaultProduct="AAC Blocks" />);
    const select = screen.getByLabelText("Interested Product *");
    expect(select).toHaveValue("AAC Blocks");
    expect(new FormData(select.closest("form")!).get("product")).toBe("AAC Blocks");
  });
});
