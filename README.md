# till-home

A small Korean convenience store street, shown as a miniature. The light and the weather follow Seoul.

**Open it:** https://dbaek.github.io/till-home/

- Drag or tilt to look around. Pinch to zoom. Tap once for the menu.
- In the menu, tap the card with the time and the weather to preview another hour, season or kind of weather, thunderstorms included.
- People, shops, trees, traffic and sounds change with the hour and the season. People wait at the crossing and walk when the light turns green.
- In winter the street trees wear warm lights and the cafe has a Christmas tree.
- On spring evenings from eight to ten there are fireworks.
- The sound button turns the street sound on and off.

- People go about their own errands, dress for the season, and come and go through the station entrance.

The street, the shops and their signs are invented. The station entrance only borrows the name Gyeongbokgung and the colour of line 3.

## Files
- `index.html`: the page
- `scene.gz`: geometry and people (compressed JSON)
- `pics/`: rendered light layers

To run it on your own computer, start `python3 -m http.server` in this folder and open `http://localhost:8000`.

## Credits
- Weather data by [Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0)
- 3D in the browser: [three.js](https://threejs.org/) (MIT)
- Surface materials: [ambientCG](https://ambientcg.com/) (CC0)
- People are based on the [MakeHuman](http://www.makehumancommunity.org/) body (CC0)
- Lettering on the signs: Nanum fonts (SIL Open Font License)
