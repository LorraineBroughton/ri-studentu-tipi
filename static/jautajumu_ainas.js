// V4: katrā atbildes kartītē zīmē to pašu spēlētāja izvēlēto tēlu,
// fonu un konkrētās situācijas priekšmetus. Punktus tas nemaina.
(() => {
  // 12 foni: guļamistaba, darba istaba, gaitenis, lekciju telpa,
  // galerija, autobuss, bibliotēka, kafejnīca, teātris, aizkulises, iela, nakts darba istaba.
  // Katrā pārī: fona numurs, tēla novietojums, darbība.
  const ainas = {
    "1-1":[1,"galds","prezentacija"], "1-2":[0,"gulta","miegs"],
    "1-3":[0,"atminas","piga"], "1-4":[2,"grupa","saruna"],
    "2-1":[3,"galds","prezentacija"], "2-2":[3,"galds","saraksts"],
    "2-3":[3,"stends","idejas"], "2-4":[2,"grupa","mekle"],
    "3-1":[4,"izstade","glezna"], "3-2":[11,"galds","darbs"],
    "3-3":[1,"galds","ideju_klade"], "3-4":[2,"grupa","mekle_draugus"],
    "4-1":[6,"galds","citati"], "4-2":[5,"lasa","gramata"],
    "4-3":[1,"galds","konspekts"], "4-4":[3,"galds","jautajums"],
    "5-1":[1,"stends","kolaza"], "5-2":[1,"galds","sizets"],
    "5-3":[10,"stav","lokacija"], "5-4":[10,"telefons","zvans"],
    "6-1":[3,"galds","spuldze"], "6-2":[3,"telefons","vakars"],
    "6-3":[3,"stends","dizains"], "6-4":[3,"galds","darbs"],
    "7-1":[7,"grupa","piga"], "7-2":[8,"teatris","izrade"],
    "7-3":[9,"stav","aizkulises"], "7-4":[10,"telefons","vakars"],
    "8-1":[4,"izstade","plakats"], "8-2":[9,"stav","organizators"],
    "8-3":[4,"izstade","instalacija"], "8-4":[10,"grupa","pec_tam"],
    "9-1":[11,"galds","parbaude"], "9-2":[6,"galds","vel_citati"],
    "9-3":[11,"galds","energija"], "9-4":[10,"telefons","iesniegt"],
    "9-5":[11,"galds","uzlabot"],
    "10-1":[9,"stav","festivals"], "10-2":[4,"izstade","kurators"],
    "10-3":[11,"galds","alga"], "10-4":[7,"lete","ipasnieks"],
    "10-5":[4,"grupa","kontakti"]
  };
  const adas={gaisa:"#f2c6a6",silta:"#e3ad82",videja:"#bd8560",tumsa:"#8e573b",dzila:"#68402f"};
  const drapes={dzemperis:"#a990cb",zakete:"#665775",kleita:"#d98db7",krekls:"#8da8b2",tumss:"#3f394c",dzinsi:"#7b97b7"};
  const ink="#523b51", krem="#fff2e3", roz="#dd99b5", vio="#a98ac8", teal="#81a3a5";
  function illustrator(canvas, t, key, background, avatar, peers, pozeti = {}) {
    const spec=ainas[key]; if(!spec) return false;
    const [bg, mode, action]=spec;
    const c=canvas.getContext("2d"); c.save();
    c.clearRect(0,0,canvas.width,canvas.height);c.scale(canvas.width/400,canvas.height/400);
    c.lineJoin="round";c.lineCap="round";
    const skin=adas[t.ada]||adas.gaisa, apgerbs=drapes[t.apgerbs]||drapes.dzemperis;
    const garasPiedurknes=["dzemperis","zakete","dzinsi"].includes(t.apgerbs);
    const rokuKrasa=garasPiedurknes?apgerbs:skin;
    const path=(d,fill,stroke=ink,w=2)=>{
      const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke(p)}
    };
    const rect=(x,y,w,h,fill,stroke=ink,r=0)=>{
      c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke()}
    };
    const ellipse=(x,y,rx,ry,fill,stroke=null,w=2)=>{
      c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
    };
    const line=(x,y,x2,y2,color=ink,w=2)=>{
      c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.strokeStyle=color;c.lineWidth=w;c.stroke()
    };
    const text=(s,x,y,sz=18,color=ink)=>{
      c.font="bold "+sz+"px Verdana, sans-serif";c.textAlign="center";c.fillStyle=color;c.fillText(s,x,y)
    };
    // MI zīmēts fons; ja tas neielādējas, tēls joprojām redzams uz vienkāršas skatuves.
    if(background){
      const sw=background.width/4,sh=background.height/3;
      c.drawImage(background,(bg%4)*sw+2,Math.floor(bg/4)*sh+2,sw-4,sh-4,0,0,400,400)
    }else{
      const g=c.createLinearGradient(0,0,0,400);g.addColorStop(0,"#ead1e9");g.addColorStop(1,"#bca1cb");
      rect(0,0,400,400,g,null);rect(0,285,400,115,"#d4b8c5",null)
    }
    function actor(x,y,w,source=avatar, flip=false){
      c.save();if(flip){c.translate(x+w,y);c.scale(-1,1);c.drawImage(source,0,0,w,w*434/240)}
      else c.drawImage(source,x,y,w,w*434/240);c.restore();
    }
    function spark(x,y,r=12,color="#f7d787"){
      path("M "+x+" "+(y-r)+" Q "+(x+2)+" "+(y-2)+" "+(x+r)+" "+y+" Q "+(x+2)+" "+(y+2)+" "+x+" "+(y+r)+" Q "+(x-2)+" "+(y+2)+" "+(x-r)+" "+y+" Q "+(x-2)+" "+(y-2)+" "+x+" "+(y-r)+" Z",color,ink,1.3)
    }
    function bubble(x,y,w,h,kind){
      path("M "+(x+15)+" "+(y+h)+" L "+(x+11)+" "+(y+h+14)+" L "+(x+36)+" "+(y+h-2)+" Z","#fff5e9",ink,2);
      rect(x,y,w,h,"#fff5e9",ink,13);
      if(kind==="notes"){text("♫",x+w/2,y+h*.72,33,"#78528e")}
      else if(kind==="question"){text("?",x+w/2,y+h*.77,33,"#78528e")}
      else if(kind==="where"){text("→",x+w/2,y+h*.76,32,"#78528e")}
      else if(kind==="idea") bulb(x+w/2,y+h*.45,17);
      else if(kind==="check") tick(x+w/2,y+h*.50,17);
      else {for(let j=0;j<3;j++)ellipse(x+w*.28+j*w*.22,y+h*.5,4,4,"#9d79b5")}
    }
    function bulb(x,y,r){
      ellipse(x,y,r,r,"#ffe39a",ink);rect(x-r*.33,y+r*.73,r*.66,r*.68,"#ddd1d7",ink,3);
      for(let j=0;j<6;j++){const a=j*Math.PI/3;line(x+Math.cos(a)*r*1.35,y+Math.sin(a)*r*1.35,x+Math.cos(a)*r*1.71,y+Math.sin(a)*r*1.71,"#e8c077",2)}
    }
    function tick(x,y,s=14){path("M "+(x-s)+" "+y+" L "+(x-s*.22)+" "+(y+s*.7)+" L "+(x+s)+" "+(y-s*.72),null,"#5d9a83",Math.max(3,s*.28))}
    function clock(x,y,r,late=false){
      ellipse(x,y,r,r,"#fdf0e3",ink,2.4);for(let i=0;i<12;i++){const a=i*Math.PI/6;line(x+Math.sin(a)*r*.78,y-Math.cos(a)*r*.78,x+Math.sin(a)*r*.89,y-Math.cos(a)*r*.89,ink,1.3)}
      line(x,y,x+(late?-r*.15:-r*.54),y-r*.55,ink,3.8);line(x,y,x+(late?-r*.07:-r*.75),y-r*.2,ink,2.5);
      ellipse(x,y,3,3,ink);
    }
    function cup(x,y,color="#e1a3bd"){
      rect(x,y,36,37,color,ink,6);path("M "+(x+36)+" "+(y+6)+" Q "+(x+58)+" "+(y+4)+" "+(x+48)+" "+(y+29)+" L "+(x+36)+" "+(y+28),null,ink,3);
      ellipse(x+18,y+3,17,5,"#7f4e3b",ink);path("M "+(x+10)+" "+(y-8)+" Q "+(x+5)+" "+(y-17)+" "+(x+15)+" "+(y-23),null,"#fff5df",2)
    }
    function can(x,y){
      rect(x,y,33,65,"#8865ae",ink,7);ellipse(x+16.5,y+4,15,4,"#e5e0e5",ink);
      path("M "+(x+19)+" "+(y+13)+" L "+(x+8)+" "+(y+35)+" L "+(x+19)+" "+(y+34)+" L "+(x+12)+" "+(y+54)+" L "+(x+27)+" "+(y+28)+" L "+(x+17)+" "+(y+29)+" Z","#ffe483",ink,1.2)
    }
    function book(x,y,w,h,color="#fff4e5",highlight=false,closed=false){
      if(closed){
        rect(x,y,w,h,"#8d739e",ink,3);rect(x+5,y+5,w-10,h-10,"#dec5e2",null,2);line(x+13,y+12,x+w-12,y+12,"#8d739e");return
      }
      path("M "+x+" "+(y+9)+" Q "+(x+w*.25)+" "+(y-5)+" "+(x+w*.5)+" "+(y+7)+" Q "+(x+w*.75)+" "+(y-5)+" "+(x+w)+" "+(y+9)+" L "+(x+w-5)+" "+(y+h)+" Q "+(x+w*.75)+" "+(y+h-10)+" "+(x+w*.5)+" "+(y+h+2)+" Q "+(x+w*.25)+" "+(y+h-10)+" "+(x+5)+" "+(y+h)+" Z","#876a98",ink,2);
      path("M "+(x+5)+" "+y+" Q "+(x+w*.25)+" "+(y-8)+" "+(x+w*.5)+" "+(y+4)+" Q "+(x+w*.75)+" "+(y-8)+" "+(x+w-5)+" "+y+" L "+(x+w-9)+" "+(y+h-6)+" Q "+(x+w*.75)+" "+(y+h-13)+" "+(x+w*.5)+" "+(y+h-2)+" Q "+(x+w*.25)+" "+(y+h-13)+" "+(x+9)+" "+(y+h-6)+" Z",color,ink,1.5);
      line(x+w*.5,y+4,x+w*.5,y+h-2,"#b497a6",1.3);
      for(let j=0;j<4;j++){const yy=y+15+j*(h-25)/4;
        if(highlight&&j===1){line(x+14,yy,x+w*.42,yy,"#f6d378",5);line(x+w*.57,yy,x+w-14,yy,"#e7a5c4",5)}
        line(x+15,yy,x+w*.41,yy,"#b69ba8",1);line(x+w*.59,yy,x+w-16,yy,"#b69ba8",1)
      }
    }
    function clipboard(x,y,w=90,h=112,style="check"){
      rect(x,y,w,h,"#8e7397",ink,6);rect(x+6,y+9,w-12,h-16,"#fff4e5",ink,3);rect(x+w*.25,y-3,w*.5,15,"#d5bbd7",ink,3);
      if(style==="story"){
        for(let j=0;j<3;j++){rect(x+14,y+20+j*25,w-28,19,"#e9d8e9","#a0849d",2);ellipse(x+24,y+29+j*25,4,4,"#9f7fbb");line(x+34,y+33+j*25,x+w-17,y+27+j*25,"#b89eb8",1.5)}
      }else if(style==="idea"){
        bulb(x+w*.5,y+h*.47,Math.min(w,h)*.15);line(x+15,y+h*.76,x+w-15,y+h*.76,"#a58da8",2);
      }else{
        for(let j=0;j<4;j++){const yy=y+23+j*(h-35)/4;rect(x+15,yy,10,10,"#fff",ink,1);if(style==="check")tick(x+20,yy+5,4);line(x+31,yy+4,x+w-15,yy+4,"#aa8ea9",2.5)}
      }
    }
    function laptop(x,y,w=168,h=104,style="work"){
      rect(x+7,y,w-14,h,"#5d4c6b",ink,6);rect(x+14,y+8,w-28,h-18,"#f9e8f4",ink,3);
      if(style==="slide"){
        rect(x+22,y+17,w*.3,h*.61,"#c6aedc",null,3);
        rect(x+30+w*.3,y+22,w*.39,9,"#a18bbf",null,2);
        for(let j=0;j<3;j++)rect(x+31+w*.3+j*w*.12,y+h-23-(j+1)*11,w*.075,(j+1)*11,[roz,vio,teal][j],null,1);
      }else if(style==="done"||style==="money"){
        ellipse(x+w/2,y+h*.46,24,24,"#e1f1e4",null);tick(x+w/2,y+h*.46,17);
        if(style==="money")text("€",x+w*.77,y+h*.69,21,"#5d9a83");
      }else if(style==="check"){
        for(let j=0;j<4;j++){tick(x+29,y+23+j*15,5);line(x+42,y+23+j*15,x+w-24,y+23+j*15,"#a992b8",2)}
      }else{
        for(let j=0;j<5;j++)line(x+25,y+22+j*11,x+w-28-(j%2)*18,y+22+j*11,"#ab91b9",2);
        if(style==="idea")spark(x+w-30,y+22,10)
      }
      path("M "+(x+7)+" "+(y+h)+" L "+(x+w-7)+" "+(y+h)+" L "+(x+w+12)+" "+(y+h+23)+" L "+(x-12)+" "+(y+h+23)+" Z","#d5c7d7",ink,2);
      line(x+13,y+h+10,x+w-13,y+h+10,"#ac9aae",2.5);
      rect(x+w*.37,y+h+13,w*.26,5,"#b8a5bd",null,2)
    }
    function phone(x,y,w=49,h=88,style="chat"){
      rect(x,y,w,h,"#51445e",ink,7);rect(x+4,y+7,w-8,h-15,"#f4e5f2",null,4);
      if(style==="upload"){
        ellipse(x+w/2,y+h*.48,w*.32,w*.32,"#d8eadd",null);line(x+w/2,y+h*.61,x+w/2,y+h*.32,"#5d9a83",4);
        path("M "+(x+w*.30)+" "+(y+h*.43)+" L "+(x+w*.50)+" "+(y+h*.30)+" L "+(x+w*.70)+" "+(y+h*.43),null,"#5d9a83",4)
      }else if(style==="call"){
        ellipse(x+w/2,y+h*.47,w*.30,w*.30,"#d9ebdd");text("☎",x+w/2,y+h*.56,w*.49,"#5d9a83")
      }else{
        for(let j=0;j<3;j++){rect(x+8+(j%2)*6,y+17+j*17,w-21,13,j%2?"#bea7dd":"#ead0df",null,4)}
      }
      line(x+w*.38,y+3,x+w*.62,y+3,"#e3cfde",1.3)
    }
    // Viena roka ir nepārtraukta plecs–elkonis–plaukstas locītava.
    // Plaukstu pēc tam uzzīmē pār priekšmetu turpat, kur beidzas piedurkne.
    function rokasPoza(layout, side, elbow, hand){
      const [x,y,w]=layout, scale=w/240;
      const shoulder=[x+(side==="kreisa"?(t.dzimums==="zens"?84:88):(t.dzimums==="zens"?156:152))*scale,y+145*scale];
      const unit=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;return [dx/d,dy/d]};
      const toward=unit(elbow,hand), wrist=[hand[0]-toward[0]*7*scale,hand[1]-toward[1]*7*scale];
      const u0=unit(shoulder,elbow),u1=unit(elbow,wrist),n0=[-u0[1],u0[0]],n1=[-u1[1],u1[0]];
      const point=(v,n,r)=>[v[0]+n[0]*r,v[1]+n[1]*r], xy=p=>p.map(v=>v.toFixed(2)).join(" ");
      const r0=10*scale,r1=8*scale,r2=5.8*scale;
      const outline="M "+xy(point(shoulder,n0,r0))+
        " L "+xy(point(elbow,n0,r1))+" Q "+xy(point(elbow,[n0[0]+n1[0],n0[1]+n1[1]],r1))+" "+xy(point(elbow,n1,r1))+
        " L "+xy(point(wrist,n1,r2))+" L "+xy(point(wrist,n1,-r2))+
        " L "+xy(point(elbow,n1,-r1))+" Q "+xy(point(elbow,[n0[0]+n1[0],n0[1]+n1[1]],-r1))+" "+xy(point(elbow,n0,-r1))+
        " L "+xy(point(shoulder,n0,-r0))+" Z";
      return {
        roka(){
          const g=c.createLinearGradient(shoulder[0]-r0,shoulder[1],wrist[0]+r2,wrist[1]);
          g.addColorStop(0,rokuKrasa);g.addColorStop(1,rokuKrasa);
          path(outline,g,ink,1.8);
          if(garasPiedurknes){const a=point(wrist,n1,r2),b=point(wrist,n1,-r2);line(a[0],a[1],b[0],b[1],ink,1.4)}
        },
        plauksta(){
          c.save();c.translate(hand[0],hand[1]);c.rotate(Math.atan2(toward[1],toward[0])-Math.PI/2);c.scale(scale,scale);
          // Noapaļota plauksta ar īkšķi; sākums precīzi pārklāj locītavu.
          path("M -5.7 -7.7 Q -6.4 -4 -6 -1 Q -8 -2 -8.7 1 Q -9 4 -5 5 L -3 8 Q 1 11 4.7 7 Q 7.3 4 6.2 -1 L 5.7 -7.7 Z",skin,ink,1.15);
          path("M -4.5 3 Q -2.5 5.2 .2 5.2",null,"#98736b",.65);
          c.restore();
        }
      };
    }
    function divasRokas(layout, elkonisL, plaukstaL, elkonisR, plaukstaR){
      return [rokasPoza(layout,"kreisa",elkonisL,plaukstaL),rokasPoza(layout,"laba",elkonisR,plaukstaR)];
    }
    function desk(rokas){
      // Virs galda paliek tikai ķermeņa augšdaļa. Pozētās rokas ir viens
      // nepārtraukts slānis, tādēļ pie galda malas nav atsevišķu piedurkņu.
      path("M 0 266 L 400 266 L 400 400 L 0 400 Z","#d5b19f",ink,2.5);
      path("M 0 266 L 400 266 L 400 284 L 0 284 Z","#ebd0bc",ink,2);
      for(let i=0;i<3;i++)line(0,305+i*39,400,305+i*39,"#b58d83",1.2);
      rokas.forEach(r=>r.roka());
      c.save();c.beginPath();c.rect(0,0,400,266);c.clip();actor(52,0,296,pozeti.abas||avatar);c.restore();
    }
    function artboard(x,y,w,h,type){
      rect(x,y,w,h,"#a07e98",ink,5);rect(x+7,y+7,w-14,h-14,"#f9e5e8",ink,2);
      if(type==="idea"||type==="kolaza"){
        for(let j=0;j<6;j++){const xx=x+15+(j%2)*(w/2-3), yy=y+18+Math.floor(j/2)*(h/3-2);const f=[roz,"#f7d98b",teal,"#c1a8d7","#e8b99a","#b59dc8"][j];
          c.save();c.translate(xx+18,yy+15);c.rotate((j%2?1:-1)*.07);rect(-18,-15,37,29,f,ink,2);if(type==="kolaza"){path("M -15 10 L -3 -5 L 5 1 L 14 -8 L 15 10 Z","#fff3df88",null);ellipse(9,-7,4,4,"#fff4bc")}else{line(-11,-3,10,-3,"#fff3df",2);line(-11,5,4,5,"#fff3df",2)}c.restore()
        }
      } else if(type==="plakats"){
        rect(x+15,y+17,w-30,h-34,"#c299c9",null,2);ellipse(x+w*.58,y+h*.35,w*.24,w*.24,"#f8d7a4");path("M "+(x+20)+" "+(y+h*.75)+" L "+(x+w*.55)+" "+(y+h*.25)+" L "+(x+w-20)+" "+(y+h*.77)+" Z","#815f9c",null);line(x+22,y+h-30,x+w-22,y+h-30,"#fff2e0",4)
      } else if(type==="dizains"){
        rect(x+16,y+18,w-32,15,vio,null,2);ellipse(x+w*.36,y+h*.57,w*.19,w*.19,roz);for(let j=0;j<3;j++)rect(x+w*.57+j*12,y+h*.79-(j+1)*13,9,(j+1)*13,teal,null,1)
      } else {
        rect(x+14,y+14,w-28,h-28,"#d6a5ca",null);ellipse(x+w*.68,y+h*.33,w*.17,w*.17,"#ffe3ae");path("M "+(x+14)+" "+(y+h*.72)+" L "+(x+w*.36)+" "+(y+h*.42)+" L "+(x+w*.6)+" "+(y+h*.72)+" L "+(x+w-14)+" "+(y+h*.46)+" L "+(x+w-14)+" "+(y+h-14)+" L "+(x+14)+" "+(y+h-14)+" Z","#769da3",null)
      }
    }
    switch(mode){
      case "galds":{
        const layout=[52,0,296];
        const lasisana=["citati","vel_citati","ideju_klade","konspekts","saraksts","sizets","jautajums","spuldze"].includes(action);
        const planot=action==="saraksts"||action==="sizets";
        const rokas=divasRokas(layout,lasisana?[124,265]:[110,265],planot?[149,318]:lasisana?[137,310]:[120,346],
                                     lasisana?[276,265]:[290,265],planot?[250,318]:lasisana?[263,310]:[280,346]);
        desk(rokas);
        if(["citati","vel_citati","ideju_klade","konspekts","saraksts","sizets"].includes(action)){
          if(planot){
            c.save();c.translate(142,281);c.rotate(-.08);clipboard(0,0,115,105,action==="sizets"?"story":"check");c.restore();
            line(273,293,250,348,"#684b87",5)
          }else{
            book(110,289,180,90,"#fff4e5",action!=="ideju_klade");
            if(action==="ideju_klade"){bulb(320,249,15);spark(344,230,9);line(310,338,284,365,"#6e518e",5)}
            if(action==="konspekts"){line(325,292,344,358,"#d78baf",8);line(342,290,359,345,"#e9cb74",8)}
            if(action==="vel_citati"){book(20,290,68,31,krem,false,true);book(23,324,74,29,krem,false,true)}
          }
        }else if(action==="jautajums"||action==="spuldze"){
          book(110,289,180,90);bubble(259,64,87,68,action==="spuldze"?"idea":"question")
        }else{
          laptop(119,230,166,103,action==="prezentacija"?"slide":action==="parbaude"?"check":action==="alga"?"money":action==="uzlabot"?"idea":"work");
          cup(32,303);
          if(action==="energija")can(310,290);
          else if(action==="parbaude"){clock(331,79,31,true);clipboard(309,291,70,91,"check")}
          else if(action==="uzlabot"){bubble(278,48,86,64,"idea");book(300,326,78,43)}
          else if(action==="alga"){spark(316,85,14);bubble(266,58,87,55,"check")}
          else if(action==="prezentacija"){spark(302,185,10);spark(325,168,7);book(304,313,78,52)}
          else {clock(333,66,29,true);book(304,318,76,51)}
        }
        // Apakšdelmi un plaukstas uz galda, virs grāmatas vai tastatūras.
        c.save();c.beginPath();c.rect(0,lasisana?284:333,400,116);c.clip();rokas.forEach(r=>r.roka());c.restore();
        rokas.forEach(r=>r.plauksta());
        break;
      }
      case "gulta":{
        rect(10,237,390,144,"#b195ae",ink,12);rect(7,220,393,38,"#f0d7dc",ink,9);rect(27,205,116,82,"#fff1e0",ink,22);
        c.save();c.translate(89,249);c.rotate(-Math.PI/2);actor(-134,-37,267);c.restore();
        path("M 154 182 Q 243 171 400 182 L 400 375 Q 282 356 155 366 Q 169 295 154 182 Z","#ae8fcb",ink,2.6);
        for(let n=0;n<3;n++)path("M "+(173+n*40)+" 195 Q "+(192+n*45)+" 286 "+(181+n*50)+" 356",null,"#dfc4e7",3);
        clock(334,72,35);text("Z",131,168,36,"#906ba9");text("z",165,146,24,"#906ba9");break
      }
      case "atminas":{
        actor(41,32,280);rect(0,302,400,98,"#cfb0cf",ink,5);
        bubble(260,42,110,82,"notes");clock(57,57,33);spark(360,146,11);break
      }
      case "grupa":{
        // Kompanjoni ir neitrāli blakustēli; spēlētāja tēls ir priekšplānā.
        actor(0,77,164,peers[0]);actor(244,81,158,peers[1],true);actor(94,8,212);
        bubble(32,28,77,53,action==="mekle"?"question":"chat");bubble(290,27,77,53,action==="pec_tam"?"where":action==="mekle_draugus"?"question":"chat");
        if(action==="mekle_draugus")spark(285,120,14);
        if(action==="piga"){
          path("M 0 285 Q 200 245 400 285 L 400 400 L 0 400 Z","#b58c84",ink,2.5);cup(73,315);cup(198,300,"#b2a1ce");cup(305,315,"#e9ae9c")
        }
        if(action==="kontakti"){spark(326,127,11);spark(67,130,9)}
        break;
      }
      case "stends":{
        const layout=[-8,26,226], r=rokasPoza(layout,"laba",[180,245],[220,301]);
        r.roka();actor(...layout,pozeti.laba||avatar);artboard(213,52,174,205,action==="idejas"?"idea":action);
        if(action==="idejas")bubble(198,9,79,62,"idea");else if(action==="dizains")spark(365,270,13);
        clipboard(224,270,86,104,action==="idejas"?"idea":"story");r.plauksta();break
      }
      case "izstade":{
        const layout=[-14,28,238], r=action==="kurators"?rokasPoza(layout,"laba",[187,254],[237,310]):null;
        if(r)r.roka();actor(...layout,r?(pozeti.laba||avatar):avatar);
        if(action==="instalacija"){
          ellipse(300,312,80,16,"#b18da8");path("M 243 300 L 265 144 L 300 214 L 343 133 L 359 302 Z","#bf9bce",ink,2);
          path("M 265 144 L 300 214 L 343 133 L 313 273 Z","#f2c4d2",ink,1.3);spark(296,106,14);spark(355,191,9)
        }else{
          artboard(218,52,163,210,action==="plakats"?"plakats":"glezna");
          if(action==="kurators"){clipboard(236,279,94,104,"check");r.plauksta()}
          else if(action==="plakats"){spark(355,276,12)}
        }
        break
      }
      case "lasa":{
        const layout=[37,13,323];
        const rokas=divasRokas(layout,[109,293],[127,271],[291,293],[273,271]);
        rokas.forEach(r=>r.roka());
        actor(...layout,pozeti.abas||avatar);
        book(124,239,152,91,"#fff4e5",true);
        // Saliektie apakšdelmi paliek redzami gar grāmatas malām.
        c.save();c.beginPath();c.rect(0,258,400,75);c.clip();rokas.forEach(r=>r.roka());c.restore();
        rokas.forEach(r=>r.plauksta());
        path("M 0 365 Q 45 344 86 353 L 400 353 L 400 400 L 0 400 Z","#9c83b4",ink,2);break
      }
      case "telefons":{
        const layout=[49,-4,300];
        if(action==="zvans"){
          const r=rokasPoza(layout,"laba",[282,207],[288,132]);
          r.roka();actor(...layout,pozeti.laba||avatar);
          phone(268,71,41,75,"call");r.plauksta();bubble(26,35,75,60,"chat")
        }else{
          const rokas=divasRokas(layout,[130,260],[177,255],[270,260],[223,255]);
          rokas.forEach(r=>r.roka());actor(...layout,pozeti.abas||avatar);
          // Pārzīmē apakšdelma daļu virs krūšu/vidukļa slāņa.
          c.save();c.beginPath();c.rect(0,221,400,90);c.clip();rokas.forEach(r=>r.roka());c.restore();
          phone(175,213,50,91,action==="iesniegt"?"upload":"chat");
          rokas.forEach(r=>r.plauksta());bubble(292,60,78,57,action==="iesniegt"?"check":"notes");if(action==="vakars")spark(43,82,13)
        }
        break
      }
      case "stav":{
        const layout=[35,12,240], r=rokasPoza(layout,"laba",[209,235],[238,280]);
        r.roka();actor(...layout,pozeti.laba||avatar);
        if(action==="festivals"){
          path("M 237 55 L 385 55 L 385 222 L 237 222 Z",null,"#67485f",4);
          path("M 249 63 L 274 85 L 299 63 L 324 85 L 349 63 L 379 84",null,"#f7d58d",4);
          for(let j=0;j<4;j++)ellipse(260+j*35,72,6,6,[roz,teal,vio,"#f9d791"][j],ink,1.2)
        }
        if(action==="lokacija"){
          rect(247,67,135,125,"#fff4e7",ink,5);
          for(let j=0;j<4;j++){line(252,83+j*28,376,95+j*28,"#c4a0b7",5);line(264+j*30,72,270+j*30,185,"#c4a0b7",3)}
          ellipse(315,120,16,16,roz,ink);path("M 315 151 L 302 125 L 328 125 Z",roz,ink,1.7);ellipse(315,119,6,6,krem,ink,1.2)
        }
        clipboard(237,218,122,142,"check");r.plauksta();
        if(action==="aizkulises"){rect(301,132,39,65,"#51445e",ink,4);line(326,132,326,103,ink,4);rect(308,141,25,11,"#c4b5dd",null,2);for(let n=0;n<3;n++)line(310,161+n*5,331,161+n*5,"#927aa5",2)}
        if(action==="organizators")clock(320,130,38);
        if(action==="aizkulises"||action==="organizators"||action==="festivals"){path("M 142 122 L 151 173 L 166 122",null,"#7f6399",3);rect(141,168,22,29,"#fff3dd",ink,3)}
        break
      }
      case "teatris":{
        actor(68,18,266);path("M 0 294 Q 50 259 94 280 Q 144 242 200 280 Q 256 242 306 280 Q 355 254 400 292 L 400 400 L 0 400 Z","#8e5e83",ink,2.5);
        for(let i=0;i<4;i++){rect(i*105+7,293,84,108,"#ae7894",ink,13);rect(i*105+15,305,68,76,"#b982a2",null,11)}
        spark(330,71,13);break
      }
      case "lete":{
        actor(55,12,285);rect(0,264,400,136,"#96736c",ink,3);rect(0,255,400,23,"#d8b49b",ink,3);
        cup(58,288,"#bda3d2");cup(306,296,"#d99ab7");
        ellipse(280,311,15,15,"#e6cd8e",ink);ellipse(280,311,7,7,"#96736c",ink);line(293,311,328,311,"#e6cd8e",8);line(321,311,321,320,"#e6cd8e",6);
        break
      }
    }
    c.restore();return true;
  }
  window.riAinas={ainas,zimet:illustrator};
  // Pārlūkā ielasa izvēles no Flask un uzzīmē tikai pašreizējo jautājumu kartītes.
  if(typeof document!=="undefined"){
    const forma=document.querySelector(".atbildes-forma[data-tels]");
    if(!forma||!window.zimetTelu)return;
    const tels=JSON.parse(forma.dataset.tels);
    const veidotTelu=(t,poza)=>{const a=document.createElement("canvas");a.width=480;a.height=868;window.zimetTelu(a,t,undefined,poza);return a};
    const avatar=veidotTelu(tels);
    const pozeti={abas:veidotTelu(tels,{bezKreisas:true,bezLabas:true}),laba:veidotTelu(tels,{bezLabas:true})};
    const peers=[
      veidotTelu({dzimums:"zens",ada:"videja",frizura:"isi",mati:"melni",apgerbs:"dzinsi",apavi:"balti",aksesuars:"austinas"}),
      veidotTelu({dzimums:"meitene",ada:"silta",frizura:"vilni",mati:"rudzi",apgerbs:"tumss",apavi:"roza",aksesuars:"brilles"})
    ];
    const kartites=[...forma.querySelectorAll("canvas[data-aina]")];
    const zimetVisas=(bg)=>{
      for(const kartite of kartites){
        try {
          if(illustrator(kartite,tels,kartite.dataset.aina,bg,avatar,peers,pozeti))kartite.parentElement.classList.add("aina-gatava");
        }catch(e){console.warn("Ainas attēls netika uzzīmēts",e)}
      }
    };
    // Tēls ir redzams arī tad, ja fons vēl ielādējas vai nav tīkla savienojuma.
    zimetVisas(null);
    const fons=new Image();fons.onload=()=>zimetVisas(fons);fons.src=forma.dataset.vides;
  }
})();
