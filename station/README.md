# Platform of the underground station
`station.js` draws the scene (`station.gz`: geometry with baked light; textures as webp). `me/station.js` moves the people, the train and the sounds.
While `STN.on` is true, `draw()` in `index.html` hands every picture to `STN.frame()`; the street stands still and its finished pictures leave the graphics memory.
Recordings are in `station/snd/` (coming, drive, closing, next .mp3); for where they come from see the main README. Stone and metal pictures are made from ambientCG (CC0).
