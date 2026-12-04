---
name: patient-forum-research
description: >-
  Conduct deep internet research on real patient questions from forums, public
  medical libraries, and Google Trends/People-Also-Ask queries before writing FAQ
  or medical portal articles. Strictly enforces patient-only perspective.
---
# Patient Forum, Medical Library & Search Trend Research

## Purpose
Gather authentic, high-frequency questions asked by real patients (never clinic operators, developers, or internal staff) across target medical specialties.

## Instructions
1. **Define Specialty Silos Strictly**: Research each medical discipline independently (`Proktologia`, `Flebologia / Żylaki i naczynka`, `Chirurgia ogólna`, `Medycyna estetyczna`). Never merge questions across specialties.
2. **Query Patient Channels via Web Search**:
   - Polish patient forums & Q&A portals (ZnanyLekarz pytania, abcZdrowie, Medonet, Kafeteria, Reddit/Wy kop wątki pacjenckie).
   - Public clinical libraries & guidelines (MP.pl / Medycyna Praktyczna, Termedia, Mayo Clinic / NHS / NICE patient guides for baseline clinical accuracy).
   - Search intent / Google Trends & "Ludzie pytają też" patterns ("czy boli", "jak się przygotować", "po zabiegu kiedy do pracy", "cena / ile goi się", "czy zniknie samo", "przeciwwskazania", "słońce / sport / pończocha").
3. **Patient-Centric Filter (Mandatory)**:
   - INCLUDE: Symptoms & red flags, fear/embarrassment & comfort during exams, pre-visit prep (e.g., enema/razors/lotions), anesthesia & pain, recovery timeline (work, gym, bath, sex, flying, sun), scars/histopathology wait, recurrence risk, referral requirement.
   - EXCLUDE: Internal booking software mechanics, deposit rules framed like system specs, UX widgets, or internal clinic project names. Frame logistics only as practical patient answers when patients explicitly search for them (e.g., referral needed?, first visit steps?).
4. **Update Knowledge Library First**:
   - Store verified sources, forum themes, and patient terminology in `content/research/` before modifying UI, articles, or FAQ JSON.
5. **Write Clear, Empathetic Patient Copy**:
   - Plain Polish, direct reassuring answers without diagnosing or promising guaranteed outcomes; recommend medical qualification where needed.
