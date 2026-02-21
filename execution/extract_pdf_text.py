"""
extract_pdf_text.py
-------------------
Extracts text from the reference PDF documents (NCERT, NEP, ATL) and saves
them as plain-text files in .tmp/ for downstream curriculum synthesis.

Usage:
    python execution/extract_pdf_text.py
"""

import os
import sys

# Try PyPDF2 first, fall back to pypdf
try:
    from PyPDF2 import PdfReader
except ImportError:
    try:
        from pypdf import PdfReader
    except ImportError:
        print("ERROR: Neither PyPDF2 nor pypdf is installed.")
        print("Install with: pip install PyPDF2")
        sys.exit(1)

# --- Configuration ---
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REF_DIR = os.path.join(BASE_DIR, "directives", "Reference_doc")
TMP_DIR = os.path.join(BASE_DIR, ".tmp")

# PDF files to extract
PDFS = [
    ("NCERT_outcomes_science_5to8.pdf", "ncert_outcomes.txt"),
    ("NEP_Final_English_0.pdf", "nep_policy.txt"),
    ("ATL_Handbook_2021.pdf", "atl_handbook.txt"),
]


def extract_pdf(pdf_path: str, output_path: str) -> int:
    """Extract all text from a PDF and write to a text file.
    Returns the number of pages extracted.
    """
    reader = PdfReader(pdf_path)
    num_pages = len(reader.pages)
    
    with open(output_path, "w", encoding="utf-8") as f:
        for i, page in enumerate(reader.pages):
            text = page.extract_text()
            if text:
                f.write(f"\n--- Page {i + 1} ---\n")
                f.write(text)
                f.write("\n")
    
    return num_pages


def main():
    # Create .tmp/ if it doesn't exist
    os.makedirs(TMP_DIR, exist_ok=True)
    
    for pdf_name, txt_name in PDFS:
        pdf_path = os.path.join(REF_DIR, pdf_name)
        output_path = os.path.join(TMP_DIR, txt_name)
        
        if not os.path.exists(pdf_path):
            print(f"WARNING: {pdf_name} not found at {pdf_path}, skipping.")
            continue
        
        print(f"Extracting: {pdf_name} ...", end=" ")
        try:
            pages = extract_pdf(pdf_path, output_path)
            file_size = os.path.getsize(output_path)
            print(f"Done! ({pages} pages, {file_size:,} bytes -> {txt_name})")
        except Exception as e:
            print(f"FAILED: {e}")
    
    print("\nAll extractions complete. Files saved to .tmp/")


if __name__ == "__main__":
    main()
