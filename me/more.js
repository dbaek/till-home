// More things the own character can do in the street. See README.md in this folder.
export default function(K){const{BACK,go1,act,stay,do_,rest_,add,stepY}=K;
  // ---------- up the steps beside the model shop, to the front of the hanok ----------
  add({kind:'steps',title:'한옥 골목',front:[-13.6,-13.2,-11.35,.1,3.9],spot:()=>[-12.35,-10.7],steps:()=>[go1(-12.35,-10.6),go1(-12.35,-12.6),go1(-12.35,-23.6),stay(.4,BACK),do_('mehanok'),stay(1e9,0)]});
  K.DOES.mehanok=(p,t)=>{if(t<9){p.w.yaw=.6*Math.sin(t*.6);p.w.pitch=-.12;return}K.DOES.meidle(p,t,K.a)};
}
