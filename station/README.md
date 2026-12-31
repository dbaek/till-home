# Platform of the underground station
`station.js` draws the scene (`station.gz`: geometry with baked light; textures as webp). `me/station.js` moves the people, the train and the sounds.
While `STN.on` is true, `draw()` in `index.html` hands every picture to `STN.frame()`; the street stands still and its finished pictures leave the graphics memory.
Recordings are looked for in `station/snd/` (coming, drive, closing, next .mp3). They are not part of the repository; without them the platform has no announcements.
