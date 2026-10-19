import re

with open('index.html', 'r', encoding='utf-8') as f:
    index_html = f.read()

# Helper to extract a section by id
def extract_section(section_id, html):
    pattern = rf'(<section id="{section_id}"[\s\S]*?</section>)'
    match = re.search(pattern, html)
    if match:
        return match.group(1)
    else:
        print(f"Error: Section {section_id} not found!")
        return ""

sec_hizmetler = extract_section('hizmetler', index_html)
sec_yapay_zeka = extract_section('yapay-zeka', index_html)
sec_paketler = extract_section('paketler', index_html)
sec_canli_projeler = extract_section('canli-projeler', index_html)
sec_kurucu_deneyimi = extract_section('kurucu-deneyimi', index_html)
sec_vakalar = extract_section('vakalar', index_html)
sec_surec = extract_section('surec', index_html)
sec_karsilastirma = extract_section('karsilastirma', index_html)
sec_ceo = extract_section('ceo', index_html)
sec_sss = extract_section('sss', index_html)
sec_iletisim = extract_section('iletisim', index_html)
sec_danismanlik = extract_section('danismanlik', index_html)
sec_marquee = extract_section('kayan-referanslar', index_html)

# Extract Shared Header, Announcement Bar, Drawer, Modal, and Footer
header_match = re.search(r'(<!-- =*[\s\n]*Header & Navigation Bar[\s\S]*?</header>)', index_html)
shared_header = header_match.group(1) if header_match else ""

drawer_match = re.search(r'(<!-- =*[\s\n]*Off-Canvas Hamburger Navigation Drawer[\s\S]*?</aside>)', index_html)
shared_drawer = drawer_match.group(1) if drawer_match else ""

footer_match = re.search(r'(<!-- =*[\s\n]*Footer[\s\S]*?</footer>)', index_html)
shared_footer = footer_match.group(1) if footer_match else ""

modal_match = re.search(r'(<!-- =*[\s\n]*Callback Request Modal[\s\S]*?<!-- =*[\s\n]*Core JavaScript Files)', index_html)
shared_modals = modal_match.group(1) if modal_match else ""

print("Sections extracted successfully!")
print("Hizmetler len:", len(sec_hizmetler))
print("Yapay Zeka len:", len(sec_yapay_zeka))
print("Paketler len:", len(sec_paketler))
print("Canli Projeler len:", len(sec_canli_projeler))
print("Kurucu Deneyimi len:", len(sec_kurucu_deneyimi))
print("Shared header len:", len(shared_header))
print("Shared drawer len:", len(shared_drawer))
print("Shared footer len:", len(shared_footer))
