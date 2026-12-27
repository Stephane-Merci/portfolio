# Portfolio of Stephane Noupouwo

```bash
npm install
npm run dev       # work locally
npm run build     # produces docs/, which GitHub Pages serves: run it before each push
```

- `src/content.js`: all text (English and French), projects, career, booking hours, links
- `src/watch.js`: the 3D watch and how it reacts to scrolling
- `src/style.css`: colours for both themes are at the top
- `public/`: photos, project screenshots and the CV

Bookings open a pre-filled Google Calendar event or email. The calendar does not know when you are busy;
set `bookingUrl` in `src/content.js` to a Cal.com, Calendly or Google appointment link for live availability.
