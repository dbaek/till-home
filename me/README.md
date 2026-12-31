# The own character

- `figure.js`, `look.js`, `maker.js`: how it looks and how it is made.
- `more.js` (café, store, stall, night cats, big shop, umbrella, restaurant table), `talk.js`, `rides.js` (village bus, taxi, bicycle, underground): things it can do. Each file here with actions exports one function; its name stands in `MORE` in `index.html` (search for `const MORE=`). Files load together with the figure. Raise `?v=` there when a file changes.
- `shops.js`: salon, laundry, bookshop, snack bar, tent on the roof, headphones, 모네 beside the character (`WITH`: by pose; she comes through `K.MON.call`). `K.restyle(look)` changes the look on the spot and keeps it.
- `talk.js`: talking to people. Somebody who is spoken to has `a.talk={t,me,on,pose}` and stands still until it is removed.

## Words and the line round a chosen thing

- Write everything in Korean and add the English once: `K.en({'의자에 앉기':'Sit on the chair'})`. Menus, `K.note()` and names find it by themselves. For a sentence put together from pieces: `K.kr('모네와 '+n+'분','…')`, called when it is shown, not at the start.
- What was tapped gets a warm line round it and its name. That happens by itself for every action: `front` draws the shop front, `frame` a frame on the screen. Better for anything made of meshes: add `obj:t=>theGroup, h:1.8` (its height) and the line follows its real outline. `name:'벤치'` if the name differs from `title`.
- By hand: `K.PICK.show({obj,h,name})`, `K.PICK.show({rect:[z,x0,x1,y0,y1],name})`, `K.PICK.off()`.

## One more thing to do

    export default function(K){const{add,go1,go,stay,act,do_,rest_,BACK}=K;
     add({kind:'bench',title:'Bench',
      front:[-11.5, 2,3, 0,1],           // a rectangle at depth z: [z, x0,x1, y0,y1]; or hit:q=>true for things that move (q = finger, in px)
      frame:t=>({x0,y0,x1,y1}),          // only with hit: where it stands on the screen, for the frame around a chosen thing (K.scr(x,y,z) gives px)
      on:()=>true,                       // can it be tapped now (hour, season, visible)
      closed:()=>null,                   // or a sentence that says why not
      menu:t=>[{icon,label,how}],        // choices; the chosen one comes back as t.how. Leave it out if there is nothing to choose
      far:true,                          // is it on the side of the shops (true) or of the station (false): the character crosses at green by itself
      spot:t=>[x,z],                     // where the light on the ground shows
      steps:t=>[go1(x,z),stay(3,BACK),do_('mebench'),stay(1e9,BACK)],
      within:t=>null,                    // already there: a list to use instead of the whole way
      leave:()=>K.a.free==='bench'?[…]:null,   // how it gets away again when the next word comes
      mine:()=>[{icon,label,go}],        // entries for the character's own menu
      tick:(dt,p,a)=>{}})}               // each picture

Steps: `go1(x,z)` walk past a point, `{go:[x,z]}` walk to it exactly, `{go:null,at:()=>[x,z]}` to something that moves, `stay(s,face)`, `K.til(()=>ready,face)` wait, `act(()=>…)` do at once, `do_('name')` start a pose, `rest_` end it, `K.has('prop',1)` take something in the hand.
Faces: 0 towards the viewer, `BACK` towards the shops, 1.57 to the right.

- `K.a` is the walker: `x,z,r,on` (false: not to be seen), `free` (any name: walks through things and without the way finder; set it back to `undefined`), `y0` (height of the floor), `in_` (name of the house it is in), `list`,`i` (steps).
- `K.p` is the body, `K.p.w` the wishes for this picture: `yaw,pitch,roll,lean,side,twist,drop,shrug,sit,seat`, and the hands `H[0]` left, `H[1]` right: `{at,d,n,e}`. A pose is `K.DOES.name=(p,t,a)=>{…}`; `K.mind(p,id,TABLE,K.clock)` runs a small table of states.
- `K.p` and `K.a` are null while there is no character, and new after each change of look. Never keep them.
- After its last step it stays where it is until the next word. Do not send it home.
- Names in `PROP` must be new. Names of poses begin with `me` and must be new as well: the last file to use a name wins, silently.
- `rides.js` uses the traffic: a car in `K.LANES` with `hold` set stops at that place. `K.UBK.value=1` takes the painted pink bicycle beside the café out of the pictures while the real one is on the road. While a ride goes on, `K.a.in_` and `K.a.free` are `'ride'`.

## Hidden moments and music
- Something that needs the right hour, season, weather or action says so while it can be seen, about once a second: `dispatchEvent(new CustomEvent('found',{detail:{id,obj}}))` (or `at:[x,y]` in screen pixels). The page checks that it is in view and keeps a picture the first time. The list with its hints is in `ui/secrets.js`; a new id needs one line there.
- `UI.music.on`, `UI.music.set(true|false)`, `UI.music.open()` and the event `music` (`detail.on`) for whatever plays or listens. `UI.moment()` keeps the moment.
- Traffic: everything that rolls belongs to a lane in `K.LANES` (the passing cyclist too), so nothing drives through anything. `lane.keep=true` stops new cars until there is room to enter; set it back to `false`. `node lap.js` in the tests lists every meeting of two bodies.
