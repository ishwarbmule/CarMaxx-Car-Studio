#!/usr/bin/env python3
"""Merge cover + body into final proposal PDF, normalized to A4."""
from pypdf import PdfReader, PdfWriter

A4_W, A4_H = 595.28, 841.89

def normalize(page, force=False):
    w, h = float(page.mediabox.width), float(page.mediabox.height)
    if force or abs(w - A4_W) > 0.1 or abs(h - A4_H) > 0.1:
        page.scale_to(A4_W, A4_H)
    return page

writer = PdfWriter()
writer.add_page(normalize(PdfReader("cover.pdf").pages[0], force=True))
for p in PdfReader("body.pdf").pages:
    writer.add_page(normalize(p))

writer.add_metadata({
    "/Title": "Website Development Proposal — CarMaxx Car Detailing Studio",
    "/Author": "Web Development Partner",
    "/Creator": "Z.ai",
    "/Subject": "Premium website + booking system + owner app for CarMaxx Car Detailing Studio, Latur (₹25,000 one-time)",
})
with open("CarMaxx-Website-Proposal.pdf", "wb") as f:
    writer.write(f)
print("merged → CarMaxx-Website-Proposal.pdf, pages:", len(writer.pages))
