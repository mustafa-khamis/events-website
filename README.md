# Events & Weddings

A one-page demo website for event and wedding companies. React 19 and Vite, no other runtime dependencies besides `lucide-react` icons.

```bash
npm install
npm run dev      # local development
npm run build    # production build in dist/
npm run lint
```

## Make it your own

Everything a company would change lives in [`src/data/content.js`](src/data/content.js):

1. **`BRAND`**: name, city, address, hours, phone and social links. Any `&` in the name is drawn in the ornate brand style.
   - `phoneDigits` and `whatsappDigits` are digits only with the country code, e.g. `250788000000`.
   - While `whatsappDigits` is empty, WhatsApp still opens with the message ready and asks who to send it to, so the demo works in front of a client.
   - Set `footnote` to `''` for a live client site.
2. **`HERO`**: the two photos and one line for each side.
3. **`SERVICES`**, **`BEFORE`**, **`RUN_OF_DAY`**, **`OCCASIONS`**: services, planning steps, sample schedules and form options.
4. **`MOMENTS`**: gallery photos. `shape: 'tall'` or `'wide'` makes a larger tile. The desktop grid is four columns; it closes without gaps when the tiles add up to a multiple of four (tall and wide count as two).
5. **`REVIEWS`**: real client reviews only. The section stays hidden while the list is empty.

Photos can be an Unsplash id, a file in `public/` such as `/photos/hall.jpg`, or a full URL. Client files look best at 1600px wide or more.

Also update the title, description and `og:image` in `index.html`, which search engines and WhatsApp link previews read.

The colours are at the top of [`src/index.css`](src/index.css).

## Folder note

`client-photos-not-published/` holds the staff photos from the first version of this site. They are outside `public/`, so they are never deployed with the demo.
