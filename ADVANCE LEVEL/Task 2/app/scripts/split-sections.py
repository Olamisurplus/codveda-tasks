#!/usr/bin/env python3
"""One-off refactor helper: split the single-file demo into lazy section modules.

Run from the app directory:  python3 scripts/split-sections.py
It rewrites src/App.jsx in place and writes src/sections/*.jsx.
Kept in the repo so the transformation is reviewable.
"""
import os
import re

APP = "src/App.jsx"
OUT = "src/sections"

INDEX_EXPORTS = """AddToCartButton Alert Breadcrumbs CartItem CartSummary Checkbox CheckoutButton
DiscountBadge FormButton InputField LoadingSpinner Modal Navbar OrderStatusBadge Pagination
ProductCard ProductImageGallery ProductPrice ProductRating ProgressBar QuantitySelector SearchBar
SelectField StockStatus Toast ToastProvider Tooltip WishlistButton cx formatPrice useToast""".split()
DATA_EXPORTS = "CATEGORIES FEATURED HEADPHONES LAPTOP PRODUCTS RECENT_ORDERS SEARCH_SUGGESTIONS WATCH".split()
ICON_EXPORTS = "CheckCircle ChevronRight Package Shield Truck".split()
HELPERS = ["SectionHeading", "Panel"]
STORE_KEYS = """toast cart setCart wishlist setWishlist search setSearch page setPage galleryIndex
setGalleryIndex detailQty setDetailQty modal setModal quickView setQuickView checkoutLoading form
setForm errors setErrors saving saved cartLines subtotal itemCount shipping discount tax addToCart
removeFromCart toggleWishlist handleCheckout submitForm""".split()

SECTIONS = [
    ("ProductDetailSection", "ProductDetailSection.jsx", 584, 714, "product-detail"),
    ("CartSection", "CartSection.jsx", 717, 805, "cart-checkout"),
    ("FormsSection", "FormsSection.jsx", 808, 961, "forms"),
    ("FeedbackSection", "FeedbackSection.jsx", 964, 1105, "feedback"),
    ("TokensSection", "TokensSection.jsx", 1108, 1193, "tokens"),
    ("Modals", "Modals.jsx", 1210, 1363, None),
]

lines = open(APP).read().split("\n")


def used(body):
    names = set()
    for name in INDEX_EXPORTS + DATA_EXPORTS + ICON_EXPORTS + HELPERS + STORE_KEYS:
        if re.search(r"(?<![\w.$])" + re.escape(name) + r"(?![\w$])", body):
            names.add(name)
    return names


def render(name, body, names):
    props = [n for n in STORE_KEYS if n in names]
    header = ['import { memo } from "react";', ""]
    idx = [n for n in INDEX_EXPORTS if n in names]
    if idx:
        header.append("import {\n" + "".join(f"  {n},\n" for n in idx) + '} from "../index.js";')
    dat = [n for n in DATA_EXPORTS if n in names]
    if dat:
        header.append("import { " + ", ".join(dat) + ' } from "../data/products.js";')
    ico = [n for n in ICON_EXPORTS if n in names]
    if ico:
        header.append("import { " + ", ".join(ico) + ' } from "../lib/icons.jsx";')
    hlp = [n for n in HELPERS if n in names]
    if hlp:
        header.append("import { " + ", ".join(hlp) + ' } from "./SectionKit.jsx";')
    sig = (
        "function " + name + "({ " + ", ".join(props) + " })"
        if props
        else "function " + name + "()"
    )
    out = "\n".join(header) + "\n\n" + sig + " {\n  return (\n    <>\n"
    out += body + "\n    </>\n  );\n}\n\nexport default memo(" + name + ");\n"
    return out


def dedent(block):
    out = []
    for line in block:
        out.append(line[8:] if line.startswith(" " * 8) else line)
    return "\n".join(out)


os.makedirs(OUT, exist_ok=True)

# SectionKit with the shared heading/panel helpers (lines 71-96 of the original file).
kit = """import { cx } from "../index.js";

export function SectionHeading({ id, eyebrow, title, description, children }) {
""" + "\n".join(l[2:] if l.startswith("  ") else l for l in lines[71:84]) + """
}

export function Panel({ title, note, children, className }) {
""" + "\n".join(l[2:] if l.startswith("  ") else l for l in lines[85:95]) + """
}
"""
open(os.path.join(OUT, "SectionKit.jsx"), "w").write(kit)

replacements = []
for name, filename, start, end, section_id in SECTIONS:
    if section_id:
        body = dedent(lines[start : end - 1])  # inner JSX, minus <section> / </section>
    else:
        body = dedent(lines[start - 1 : end])  # whole dialogs block
    names = used(body)
    open(os.path.join(OUT, filename), "w").write(render(name, body, names))
    props = [n for n in STORE_KEYS if n in names]
    print(f"{filename:32s} props={len(props):2d}  {', '.join(props)}")
    replacements.append((start, end, name, section_id, props))

# Rewrite App.jsx bottom-up so earlier line numbers stay valid.
text = "\n".join(lines)
for start, end, name, section_id, props in reversed(replacements):
    attr = " ".join(f'{p}={{{p}}}' for p in props)
    if section_id:
        block = (
            f'          <section id="{section_id}" className="demo-section" aria-labelledby="{section_id}-heading">\n'
            f'            <DeferredSection id="{section_id}">\n'
            f"              <{name} {attr} />\n"
            f"            </DeferredSection>\n"
            f"          </section>"
        )
    else:
        block = (
            f"      {{modal !== null ? (\n"
            f"        <Suspense fallback={{null}}>\n"
            f"          <{name} {attr} />\n"
            f"        </Suspense>\n"
            f"      ) : null}}"
        )
    seg = "\n".join(lines[start - 1 : end])
    assert seg in text, (name, seg.split("\n")[0])
    text = text.replace(seg, block, 1)

open(APP, "w").write(text)
print("App.jsx rewritten;", len(replacements), "blocks extracted")
