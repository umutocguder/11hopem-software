# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary — the small-business owner (revenue).** Boutique e-commerce sellers, veterinary and
medical clinics, insurance agencies, sports and fitness centres, B2B field-sales operations.
They are not technical and do not want to be. They arrive asking three things: what exactly do
I get, what does it cost, and when is it live. They evaluate on evidence they can click, not on
architecture diagrams. Many first contact over WhatsApp rather than a form.

**Secondary — the enterprise technical evaluator (credibility).** CTO/manager level at banks,
industry and public institutions. Fewer deals, larger scope. They are the reason the founder's
corporate track record must stay visible, but they are not who the page speaks to first.

The confirmed order is **SMB language first, enterprise history as the proof layer underneath.**

## Product Purpose

11Hopem builds and ships production software for businesses that cannot staff an engineering
team: mobile apps, AI/LLM integrations, e-commerce and web platforms, FinTech payment flows,
and IoT telemetry. Success is a working system in production that the client owns outright,
delivered without an agency layer between the buyer and the person writing the code.

## Positioning

**AI that actually runs in the field, not an AI demo.** Confirmed by the user as the one claim a
neighbouring agency could not truthfully copy: working RAG architectures, autonomous WhatsApp
sales agents, Vision AI document analysis and multi-agent pipelines that are live in real
businesses today — with LLMOps around them rather than a one-off prompt.

Supporting, not leading: no subcontractors (the person who quotes is the person who writes the
code), bank-grade engineering discipline carried into small-business budgets, and a showcase of
live systems rather than mockups. These are true and usable as evidence; the AI claim is the
spine of the narrative.

## Operating Context

- Buyers often arrive from WhatsApp or a phone call, not a contact form. Phone and WhatsApp are
  first-class contact paths, not fallbacks.
- Evaluation is comparative: the visitor is weighing 11Hopem against an agency and a freelancer.
- The site serves six locales (tr, en, de, es, fr, ar) via a runtime dictionary.
- Turkish is the primary language; the founder and client base are in Türkiye (Ankara).

## Capabilities and Constraints

**Service lines:** mobile (iOS/Swift, Android/Kotlin, React Native) · AI & LLM integration
(enterprise RAG, autonomous agents, Vision AI, LLMOps) · FinTech and secure payments (KYC, NFC,
biometrics, PCI-DSS) · e-commerce and web (Next.js, React, Node, PostgreSQL, Supabase) · IoT and
hardware messaging (MQTT, BLE) · code audit and architecture consulting.

**Turnkey packages:** boutique e-commerce · field sales & B2B ordering · WhatsApp CRM &
follow-up · custom MVP & AI (4–6 weeks).

**Stated commitments:** 30-day free code warranty · intellectual property belongs to the client ·
99.99% availability target.

**Technical constraints:**
- Static HTML/CSS/JS, no framework or build step for the app itself. Deployed on Vercel from
  `public/`, which is produced by `scripts/build_multipage_site.py` + `npm run build` out of a
  single source `index.html`.
- All on-page strings that carry `data-i18n` are overwritten at runtime from
  `assets/js/translations.js`; changing HTML text alone does not change what ships.
- Firebase (`hopem-software-cloud`) telemetry is a standing project requirement.
- Code layer is English-only; UI copy is Turkish-first.

**Undecided / not established:** pricing figures are not published on the site; no company
registration number or VAT identity is claimed as a limited company.

## Brand Commitments

- The name is **11Hopem** only. "Software Ltd. Şti." or any limited-company form must never
  appear anywhere — no such legal entity exists. All brand links resolve to `https://11hopem.com`.
- The emblem is the 11H monogram: two numeral "1" stems joined by a bridge, reading as both
  "11" and "H". `favicon.svg` is the single source; the navbar emblem and the favicon must stay
  pixel-identical at 1:1, and the ICO/PNG set derives from the same render.
- The founder is named **Umut Öçgüder**, identified as *Kurucu* (founder). The "CEO" title was
  removed by the user on 28.10.2026 and must not be reintroduced.
- Contact e-mail is strictly **umutocgdr@gmail.com**. No `@11hopem.com` e-mail addresses exist
  or belong to the owner (`info@11hopem.com`, `contact@11hopem.com`, `kvkk@11hopem.com`, `privacy@11hopem.com`
  were all fabricated placeholders and have been completely removed across the entire repository).
  Never reintroduce any `@11hopem.com` address.
- The "Resmi Domain: 11hopem.com" callout was removed from marketing surfaces at the user's
  request; the domain row inside the legal company-information page remains as registry fact.

## Evidence on Hand

**Real and verifiable — safe to feature:**
- 24+ live products with working URLs and bespoke vector logos in `assets/images/logos/`:
  Zootech Veteriner, Misbetyy Butik, Yüzdeyüz Spor (ydyspor.com), Kargo Kapımda, Museum AI,
  Custom Rugs Merch, Interview Master AI, Sigorta Takip CRM, Dorya Dizayn, Nolte Mimarlık,
  Osman Savaş Akademi, Vet Market, Social Studio, Elif Arısahin Hukuk and others.
- Founder's corporate contributions: Softtech / İşCep (İş Bankası), Arçelik HomeWhiz IoT,
  T.C. Çevre ve Şehircilik Bakanlığı (DOA), biometric KYC / FinTech work.
- Live operations console at `/ops-console.html` and `/status.html`.
- Legal pages exist and are real: KVKK, privacy, cookie policy, terms, company information.

**Claimed on the site, origin not independently verified — carry forward verbatim, do not inflate:**
"2M+ active users reached", "99.99% availability", "55+ brands", five-star rating, "+55" avatar count.

**Must not be fabricated:** named client testimonials with quotes, pricing figures, award claims,
employee headcount, or any limited-company legal identity.

## Product Principles

1. **Lead with what runs.** A clickable live system outranks any adjective. Evidence before claim.
2. **Speak the owner's language.** Scope, timeline and ownership in plain Turkish; architecture
   vocabulary only where an enterprise evaluator needs it, and never in the opening move.
3. **AI is the spine, not a section.** The differentiator is working autonomous agents in the
   field; the site should read as an AI-native builder, not a general agency with an AI page.
4. **The founder is the proof, not the product.** His track record earns trust for the company;
   the company is what is being sold.
5. **Make contact cheap.** WhatsApp and phone are primary paths, reachable from anywhere on the page.

## Accessibility & Inclusion

Six locales including Arabic, which requires RTL-safe layout. Dark and light themes both ship and
both must meet contrast on real content, not just tokens.
