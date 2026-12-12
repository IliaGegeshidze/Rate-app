# Rate App

A small rating card built with React and Tailwind CSS. You pick a number from 1 to 5, hit submit and get a thank you screen showing your choice.

I made this project to practice the basics of React, mostly state, props and conditional rendering. The design is the "Interactive rating component" from Figma.

## Features

- Pick a rating from 1 to 5
- The selected number turns orange
- Submit stays disabled until you choose something
- Thank you screen with your rating
- Small animations on the card, star and buttons
- Works on both mobile and desktop

## Built with

- React
- Vite
- Tailwind CSS v4
- Overpass font

## Run it locally

You need Node.js installed.

```bash
npm install
npm run dev
```

Then open the link shown in the terminal.

## Project structure

```
src/
  Components/
    information.jsx   card with the title and text
    buttons.jsx       rating buttons
    submit.jsx        submit button
    Thankyou.jsx      thank you screen
  images/
  App.jsx             keeps the state and decides what to show
  main.jsx
```

## What I learned

The main thing was where to keep state. The selected rating is needed by both the buttons and the thank you screen, so it lives in `App` and gets passed down as props.

I also used `children` for the first time. It let me put the buttons inside the card without passing data through a component that doesn't need it.
