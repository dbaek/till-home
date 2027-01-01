# till-home

A small Korean convenience store street, shown as a miniature. The light and the weather follow Seoul.

**Open it:** https://dbaek.github.io/till-home/

- Drag or tilt to look around. Pinch to zoom. On a phone, swipe sideways to walk along the street, or use the strip at the bottom. The eye button hides all controls.
- Tap the clock to preview another hour, season or kind of weather, thunderstorms included.
- People, shops, trees, traffic and sounds change with the hour and the season. People wait at the crossing and walk when the light turns green.
- In winter the street trees wear warm lights and the cafe has a Christmas tree.
- On spring evenings from eight to ten there are fireworks at irregular moments, now and then two or three together, and people in the street look up.
- The moon has the shape, tilt and direction it really has over Seoul at that date and hour. You look south, so the sun rises on the left. Only its height is squeezed to fit above the roofs.
- Village bus 411 stops at the store. The blue city bus 0324 drives past.
- In winter, from 11:00 to 22:30, a stall sells fish-shaped pastry and roasted sweet potatoes across from the coffee shop.
- The sky has its own small events: heaps of cloud on some spring and summer days, a cloudless blue in autumn and winter, a rainbow when rain or a storm turns to clear weather, geese on autumn evenings, an airliner from left to right in summer and winter. Late at night there are many stars, the Milky Way and shooting stars, and on some winter nights an aurora. When it snows late on a winter night, Santa flies by instead of the airliner. On cloudy days the wind carries a white plastic bag away.
- A tap on the aerial of the shop with the red square calls a bolt of lightning down on it. On winter nights the three cats stand in the store and look out of the window; from dawn to midnight 모네 sits on the orange pot at the left of the café. Cats are heard only close by, and they purr when they are fed or stroked.
- Late at night there are few cars and the street is much quieter. Crickets come forward in spring and autumn, and cicadas go on softly in summer.
- The sound button turns the street sound on and off. Most sounds are made in the browser; Korean field recordings come in now and then, different ones each time. Small sounds such as cats, dishes or footsteps have their own place and get clearer when you zoom in on them.
- Late at night three cats play in front of the store, then trot off into the food alley.
- Tap "내 캐릭터 추가" at the top left to make a character of your own; from then on the button calls it into the street and opens its menu. It lives there by itself, with a small light over its head. Tap a place in the street and it walks there, waiting for the green light; tap the store or the café and it goes in. It is kept on your device only.
- Your character's menu also has "음악 듣기", a small music player. The music goes on when its window is closed and stops when the character goes home. "유튜브" in the same window plays a YouTube playlist there with a small video (200 by 200 pixels, the smallest YouTube allows); nothing is asked of YouTube before that. The video is only ever in that window: closing the window pauses it, and after opening it again the play button goes on from there. Two sliders in the window set how loud the sounds of the place and the music are; iPhone and iPad do not let a page set the volume of YouTube.
- The camera button keeps the moment as a picture in an album on your device. Nothing is uploaded.
- People go about their own errands, dress for the season, and come and go through the station entrance.

The street, the shops and their signs are invented. The station entrance only borrows the name Gyeongbokgung and the colour of line 3.

## Files
- `index.html`: the page
- `street.gz`: geometry and people (compressed)
- `pics/`: rendered light layers
- `me/`: the character maker, loaded only when it is used (`p/` detailed parts for the maker, `r/` light parts for the street)
- `ui/`: the controls. `ui.js` draws their glass into the picture and holds the menus, `album.js` the album. When one of these files changes, raise its `?v=` wherever it is named
- `sky/`: `sky.js` draws the clouds, rainbow, stars, aurora, geese and airliner, `guests.js` Santa and the plastic bag, `wild.js` plays insects and geese. When one of them changes, raise its `?v=` in `index.html`
- `station/`: the underground platform, loaded only when somebody goes down (see its README)
- `music/`: tracks of the player (`tracks.js` is the list, with `YOUTUBE` for playlists); a track is loaded only when it is played
- `snd/`: recordings, loaded only after the sound is switched on

To run it on your own computer, start `python3 -m http.server` in this folder and open `http://localhost:8000`.

## Credits
- Weather data by [Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0)
- 3D in the browser: [three.js](https://threejs.org/) (MIT)
- Surface materials: [ambientCG](https://ambientcg.com/) (CC0)
- All people, bus passengers included, and the cats are drawn for this project
- Walking: recordings of real people, averaged and fitted to the figures. The data used in this project was obtained from [mocap.cs.cmu.edu](http://mocap.cs.cmu.edu/). The database was created with funding from NSF EIA-0196217. BVH conversion by Bruce Hahne.
- Lettering on the signs: Nanum fonts (SIL Open Font License)

### Sound recordings
From [Gongu Madang](https://gongu.copyright.or.kr/) (Korea Copyright Commission). All were cut, filtered and matched in level. KOGL Type 1 (공공누리 1유형) and CC BY both allow use with credit.

| Files in `snd/` | Title | Author | Licence |
|---|---|---|---|
| `stop-jeonju` | [한옥마을_버스정류장](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13372186&menuNo=200020) | JICA | [공공누리 1유형](https://www.mcst.go.kr/site/s_open/kogl/koglType.jsp?pTab=01) |
| `road-evening` | [교통_도로_광장시장앞_저녁_공간음](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13287532&menuNo=200020) | (재)전주정보문화산업진흥원 | [공공누리 1유형](https://www.mcst.go.kr/site/s_open/kogl/koglType.jsp?pTab=01) |
| `alley-day` | [주거_골목길_오후_공간음_환풍기](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13287682&menuNo=200020) | (재)전주정보문화산업진흥원 | [공공누리 1유형](https://www.mcst.go.kr/site/s_open/kogl/koglType.jsp?pTab=01) |
| `alley-evening` | [교통_공구사골목_저녁_공간음](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13287523&menuNo=200020) | (재)전주정보문화산업진흥원 | [공공누리 1유형](https://www.mcst.go.kr/site/s_open/kogl/koglType.jsp?pTab=01) |
| `alley-night-1` | [골목 밤 앰비언스1](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13252849&menuNo=200020) | 김용배 | [CC BY](https://creativecommons.org/licenses/by/4.0/) |
| `alley-night-2` | [골목 밤 앰비언스2](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13252850&menuNo=200020) | 김용배 | [CC BY](https://creativecommons.org/licenses/by/4.0/) |
| `crossing` | [사거리 횡단보도에서 듣는 도시의 소음](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13220793&menuNo=200020) | 한국저작권위원회 | [CC BY](https://creativecommons.org/licenses/by/4.0/) |
| `rain-crossing` | [비 내리는 횡단보도 앞](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13220792&menuNo=200020) | 한국저작권위원회 | [CC BY](https://creativecommons.org/licenses/by/4.0/) |
| `rain-platform` | [교통_전철역_플랫폼_공간음_소나기](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13287549&menuNo=200020) | (재)전주정보문화산업진흥원 | [공공누리 1유형](https://www.mcst.go.kr/site/s_open/kogl/koglType.jsp?pTab=01) |
| `cicada` | [뜨거운 무더위 속 매미 울음 소리](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13220768&menuNo=200020) | 한국저작권위원회 | [CC BY](https://creativecommons.org/licenses/by/4.0/) |
| `cricket` | [밤새 우는 귀뚜라미 소리](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13220766&menuNo=200020) | 한국저작권위원회 | [CC BY](https://creativecommons.org/licenses/by/4.0/) |
| `store-in` | [상업_편의점_실내_야간_공간음_01](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13287588&menuNo=200020) | (재)전주정보문화산업진흥원 | [공공누리 1유형](https://www.mcst.go.kr/site/s_open/kogl/koglType.jsp?pTab=01) |
| `bell-3`, `bell-4` | [K드라마 효과음 (945)](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13282228&menuNo=200020) | 김용배 | [CC BY](https://creativecommons.org/licenses/by/4.0/) |
| `fridge` | [냉장고 문 열고 닫는2](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13253083&menuNo=200020) | 김용배 | [CC BY](https://creativecommons.org/licenses/by/4.0/) |
| `bus-open` | [K드라마 효과음 (131)](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13281414&menuNo=200020) | 김용배 | [CC BY](https://creativecommons.org/licenses/by/4.0/) |
| `bus-shut` | [K드라마 효과음 (130)](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13281413&menuNo=200020) | 김용배 | [CC BY](https://creativecommons.org/licenses/by/4.0/) |
| `bus-in` | [K드라마 효과음 (127)](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13281410&menuNo=200020) | 김용배 | [CC BY](https://creativecommons.org/licenses/by/4.0/) |
| `bus-pass` | [K드라마 효과음 (1143)](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13282426&menuNo=200020) | 김용배 | [CC BY](https://creativecommons.org/licenses/by/4.0/) |
| `dog-1`, `dog-2`, `dog-3` | [K드라마 효과음 (1084)](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13282367&menuNo=200020) | 김용배 | [CC BY](https://creativecommons.org/licenses/by/4.0/) |
| `cat-1`, `cat-2`, `cat-3` | [가축_고양이_성묘 암컷이 애교를 부리며 내는 울음 소리](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13371929&menuNo=200020) | JICA | [공공누리 1유형](https://www.mcst.go.kr/site/s_open/kogl/koglType.jsp?pTab=01) |
| `umbrella-1`, `umbrella-2` | [전통사물_비닐우산_펼치다_접다_천천히](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13287390&menuNo=200020) | (재)전주정보문화산업진흥원 | [공공누리 1유형](https://www.mcst.go.kr/site/s_open/kogl/koglType.jsp?pTab=01) |

Geese (`geese`): [XC1048108, Greater White-fronted Goose, night flight calls](https://xeno-canto.org/1048108) by Christian Kahle, [CC0](https://creativecommons.org/publicdomain/zero/1.0/), from xeno-canto.

Purring (`purr`): [my kitty elle purring](https://archive.org/details/ellepurr) by Tracey Jaquith, [public domain](http://creativecommons.org/licenses/publicdomain/), from the Internet Archive.

Santa (`santa-1`, `santa-2`): [santa - ho ho ho #1](https://freesound.org/people/canucklovingbrit/sounds/110641/) and [#2](https://freesound.org/people/canucklovingbrit/sounds/110642/) by canucklovingbrit; his sleigh bells (`sleigh`): [Sleigh Bells Shaking](https://freesound.org/people/se2001/sounds/478601/) by se2001. All [CC0](https://creativecommons.org/publicdomain/zero/1.0/), from Freesound (previews), shortened and evened out.

Card reader of the village bus (`card-in`, `card-out`): recorded by the owner of this project; shortened and turned down.

Platform of the underground station (`station/snd/`): `coming`, `next` and `closing` are announcements from the archive of Seoul Metro (서울교통공사 자료실, [platform](http://www.seoulmetro.co.kr/kr/board.do?menuIdx=548&bbsIdx=2205354), [lines 1 to 4](https://www.seoulmetro.co.kr/kr/board.do?menuIdx=548&bbsIdx=2205424)), © Seoul Metro. The archive states no licence; they are used here without commercial purpose, with pauses shortened, and are not free to reuse. `drive` was recorded by the owner of this project.

### Music
Played only when chosen in "음악 듣기". All tracks were matched in level and re-encoded to 96 kbit/s; nothing else was changed.

| File in `music/` | Title | Author | Licence |
|---|---|---|---|
| `avec-soin` | [Avec Soin](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Avec%20Soin.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `danse-morialta` | [Danse Morialta](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Danse%20Morialta.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `fresh-air` | [Fresh Air](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Fresh%20Air.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `facile` | [Facile](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Facile.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `promises-to-keep` | [Promises to Keep](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Promises%20to%20Keep.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `gymnopedie-1` | [Gymnopedie No. 1](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Gymnopedie%20No.%201.mp3) | Erik Satie, Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `gymnopedie-3` | [Gymnopedie No. 3](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Gymnopedie%20No.%203.mp3) | Erik Satie, Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `prelude-c` | [Prelude in C (BWV 846)](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Prelude%20in%20C%20%28BWV%20846%29.mp3) | J. S. Bach, Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `nocturne-9-2` | [Nocturne Op. 9 No. 2](https://archive.org/details/musopen-chopin) | Frédéric Chopin, Musopen | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `waltz-64-2` | [Waltz Op. 64 No. 2](https://archive.org/details/musopen-chopin) | Frédéric Chopin, Musopen | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `waltz-69-1` | [Waltz Op. 69 No. 1](https://archive.org/details/musopen-chopin) | Frédéric Chopin, Musopen | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `prelude-28-15` | [Prelude Op. 28 No. 15](https://archive.org/details/musopen-chopin) | Frédéric Chopin, Musopen | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `equatorial-complex` | [Equatorial Complex](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Equatorial%20Complex.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `mana-two-1` | [Mana Two - Part 1](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Mana%20Two%20-%20Part%201.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `floating-cities` | [Floating Cities](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Floating%20Cities.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `water-prelude` | [Water Prelude](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Water%20Prelude.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `bathed-in-the-light` | [Bathed in the Light](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Bathed%20in%20the%20Light.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `morning` | [Morning](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Morning.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `evening` | [Evening](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Evening.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `late-night-radio` | [Late Night Radio](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Late%20Night%20Radio.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `carefree` | [Carefree](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Carefree.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `lobby-time` | [Lobby Time](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Lobby%20Time.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `clear-air` | [Clear Air](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Clear%20Air.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `windswept` | [Windswept](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Windswept.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `autumn-day` | [Autumn Day](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Autumn%20Day.mp3) | Kevin MacLeod (incompetech.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
