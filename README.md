# InvitationByAaru

A React site that opens with a flower girl running toward the guest with the
invitation, a soft white glow, and then the card.

## Run it

Install Node.js (version 22 or newer), open a terminal in this folder, then:

    npm install
    npm run dev

Open the address it prints (usually http://localhost:5173).

## Change your details

Edit `src/config.js`: name, date, time, venue, map link, messages and animation length.

## Put it online

    npm run build

Upload the contents of the `dist` folder to any static host.
`npm run build:single` makes the whole site as one HTML file instead.

## Files

    src/App.jsx                       switches from the animation to the card
    src/components/Intro.jsx          animation timing, approach path, skip button
    src/components/Girl.jsx           the girl drawing and running movement
    src/components/Scenery.jsx        sky, path, arch and flowers
    src/components/Effects.jsx        petals, butterflies and sparkles
    src/components/Bubbles.jsx        the endless floating bubbles
    src/components/FallingFlowers.jsx the endless falling flowers
    src/components/InvitationCard.jsx the card screen and petal shower
    src/components/CardArt.jsx        the red and gold card artwork
    src/components/Mandala.jsx        the mandala pattern
    src/styles.css                    colors, layout and the white glow

## Behaviour

- Guests can press "Skip animation" or the Escape key.
- Devices set to reduce motion show the card straight away.
- There is no sound.
