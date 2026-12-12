# Misskin — Client Input & Verification TODO List

Before launching to production, please confirm the following items with the Misskin clinic leadership:

1. **Doctor Portraits (`src/data/clinicData.ts` -> `DOCTORS`)**
   - `Dr. Chetan K` (`Consultant Dermatologist, MD`): Verified portrait & bio added from `misskin.in/aboutus-2/`. Confirm exact KMC registration number if desired on card.
   - `Dr. Shayista S Kazi` (`MBBS · MD Dermatology · KMC 125415`) & `Dr. Anjali Gautam` (`MBBS · MD Dermatology · TSMC/FMR/35924`): Verified credentials from `misskin.in/iv-drips/`. Provide clinic portrait photographs under `public/images/doctors/`.

2. **Branch Addresses & Google Maps Links (`src/data/clinicData.ts` -> `CLINIC_BRANCHES`)**
   - Verify exact suite/floor street addresses for Jayanagar, RR Nagar, HRBR Layout, and Sadashivanagar.
   - Confirm exact Google Maps short links for Jayanagar, RR Nagar, and Sadashivanagar (HRBR Layout currently uses `https://maps.app.goo.gl/F8QkGZc7Vsf1uhRs7`).

3. **Counter Numbers (`src/data/clinicData.ts` -> `CLINIC_STATS`)**
   - Verified `Happy Patients` count (currently placeholder `12,000+`)
   - Verified `Online Appointments` count (currently placeholder `4,500+`)
   - Verified `Years of Experience` (currently placeholder `10+`)
   - Verified `Doctors and Staff` count (currently placeholder `25+`)

4. **Before/After Case Consent & Captions (`src/components/sections/ResultsSection.tsx`)**
   - Confirm written patient consent and exact clinical treatment captions for Cases 01–03 (`r1`, `r2`, and `misskin.in` `before.png`/`after.png`).

5. **Appointment Form Integration (`src/components/sections/AppointmentSection.tsx`)**
   - Connect appointment submission handler to the clinic's booking API / CRM / WhatsApp desk webhook.
