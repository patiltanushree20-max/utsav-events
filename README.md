# Utsav Events (React + Vite)
Needs Node.js 18 or newer.

    npm install
    npm run dev       # open the address it prints
    npm run build     # creates dist/ for hosting

- Edit `WHATSAPP_NUMBER`, contact details, services, upcoming events (12 included), gallery photos, packages and FAQs in `src/data.js`.
- Enter `WHATSAPP_NUMBER` with country code and digits only (no `+` or spaces), e.g. `'919876543210'`.
- No pricing is displayed anywhere — every booking, package and event action sends a pre-filled event request directly to WhatsApp.
- Single interactive home page with smooth scroll-spy navigation across Services, Events, Gallery, Packages, Reviews, 3-step WhatsApp Request Builder, and FAQ.
- Images load from Unsplash, so an internet connection is needed.
