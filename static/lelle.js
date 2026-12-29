// Oriģināls 2D modes lelles zīmējums. Python saglabā tikai izvēļu vērtības.
// Canvas uzzīmē ķermeni, matus, apģērbu un aksesuārus vienu virs otra.
(() => {
  const adas = {gaisa:"#f2c6a6",silta:"#e3ad82",videja:"#bd8560",tumsa:"#8e573b",dzila:"#68402f"};
  const mati = {gaisi:"#cc9e53",bruni:"#68412d",melni:"#3a3343",rudzi:"#af563b",roza:"#cc78a5"};
  const tint = (hex, n) => {
    const v = parseInt(hex.slice(1),16);
    return "#" + [v>>16,(v>>8)&255,v&255].map(x=>Math.max(0,Math.min(255,x+n)).toString(16).padStart(2,"0")).join("");
  };
  function makslinieks(ctx, t) {
    const a=adas[t.ada]||adas.gaisa, h=mati[t.mati]||mati.gaisi;
    const z=t.dzimums==="zens", l=z?2.2:1.75, ink="#4a3749";
    const p=(d,f,s=ink,w=l)=>{
      const x=new Path2D(d);
      if(f){ctx.fillStyle=f;ctx.fill(x)}
      if(s){ctx.lineWidth=w;ctx.strokeStyle=s;ctx.stroke(x)}
    };
    const oval=(x,y,rx,ry,f,s=false,w=l)=>{
      ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
      if(f){ctx.fillStyle=f;ctx.fill()}
      if(s){ctx.strokeStyle=s;ctx.lineWidth=w;ctx.stroke()}
    };
    const grad=(x,y,x2,y2,c1,c2)=>{
      const g=ctx.createLinearGradient(x,y,x2,y2);g.addColorStop(0,c1);g.addColorStop(1,c2);return g;
    };
    const skin=grad(85,30,160,130,tint(a,12),tint(a,-12));
    const hair=grad(75,20,155,140,tint(h,25),tint(h,-21));
    ctx.lineJoin="round";ctx.lineCap="round";
    // Vieglā ēna zem lelles.
    oval(120,423,65,8,"#a483b941");
    // Matu aizmugurējā daļa.
    if(t.frizura==="gari") {
      p("M88 31 C64 48 69 102 64 132 Q56 152 67 177 Q80 199 105 170 L134 172 Q165 187 177 157 C168 133 176 98 169 66 Q159 18 123 22 Z",hair);
      p("M81 63 Q77 112 77 147 Q79 168 73 176 M153 62 Q169 112 159 158",null,tint(h,38),1.4);
    } else if(t.frizura==="vilni"){
      p("M83 36 Q53 50 68 84 Q53 99 68 119 Q55 143 73 157 Q63 177 90 181 Q105 166 119 177 Q149 191 166 166 Q184 150 171 128 Q185 111 172 91 Q185 64 161 39 Q132 15 83 36 Z",hair);
      p("M76 74 Q89 89 76 107 Q69 123 83 143 Q94 156 82 171 M162 72 Q149 91 163 112 Q175 131 160 148",null,tint(h,31),1.4);
    } else if(t.frizura==="cope"){
      oval(123,25,26,23,hair,ink);
      p("M104 21 Q125 3 143 23 M109 34 Q129 14 139 33",null,tint(h,32),1.6);
      p("M87 39 Q69 64 76 91 L90 119 L146 118 Q170 89 162 56 Q141 15 87 39 Z",hair);
    } else {
      p("M86 39 Q67 60 78 90 L90 108 L151 106 Q168 89 163 54 Q141 19 86 39 Z",hair);
    }
    // Siluets: garākas kājas, neliela poza. Dzimuma izvēle maina proporcijas, nevis garderobi.
    const leftLeg="M93 223 Q91 262 93 305 L87 385 Q86 397 96 400 L108 399 L119 321 L124 248 Z";
    const rightLeg="M124 232 Q129 268 135 306 L139 387 Q140 402 152 400 L162 397 L159 313 Q157 261 149 224 Z";
    p(leftLeg,skin);p(rightLeg,skin);
    // Rokas aiz virsējā apģērba.
    const leftArm=z?"M83 132 Q75 134 69 154 L61 213 Q61 228 49 248 Q46 257 51 262 Q58 267 65 255 L81 228 L91 171 Z":"M94 133 Q81 130 76 152 L66 210 Q63 229 47 247 Q43 254 49 260 Q56 264 64 254 L83 228 L96 170 Z";
    const rightArm=z?"M157 133 Q168 136 174 158 L178 211 Q178 232 188 249 Q192 258 184 261 Q177 261 171 247 L159 223 L150 173 Z":"M146 133 Q160 130 166 153 L171 207 Q172 228 189 244 Q195 253 188 260 Q180 264 171 254 L154 228 L143 172 Z";
    p(leftArm,skin);p(rightArm,skin);
    p("M50 251 L56 248 M52 256 L58 253 M185 251 L180 247",null,tint(a,-40),1);
    // T-krekla, kakla un ķermeņa pamatne.
    p("M108 104 L108 126 Q100 132 94 134 L104 151 L137 151 L146 134 Q134 129 132 124 L132 104 Z",skin);
    p(z?"M81 134 Q93 127 106 126 Q120 143 134 126 L159 134 L150 176 Q147 201 152 227 L91 227 Q96 200 93 174 Z":"M93 133 Q101 127 108 127 Q120 142 132 127 L147 132 Q150 149 144 166 L137 191 Q143 208 151 230 L91 230 Q98 209 103 191 L96 165 Q89 149 93 133 Z",skin);
    // Bikses vai svārki: visos dzimumos atļauts izvēlēties jebkuru apģērbu.
    let top="#a990cb",bottom="#526c8d",detail="#e8d7f0";
    if(t.apgerbs==="zakete"){top="#665775";bottom="#666777";detail="#f4e5e0"}
    if(t.apgerbs==="krekls"){top="#8da8b2";bottom="#6e89a8";detail="#e8dfd8"}
    if(t.apgerbs==="tumss"){top="#3f394c";bottom="#514859";detail="#a79ab8"}
    if(t.apgerbs==="dzinsi"){top="#7b97b7";bottom="#c5a5a9";detail="#efe5cc"}
    if(t.apgerbs==="kleita"){
      const skirt=grad(96,210,149,287,"#7d628e","#573f72");
      p("M100 191 Q120 197 141 191 L166 275 Q141 288 121 282 Q95 290 76 276 Z",skirt);
      p("M101 199 L93 275 M116 204 L115 280 M134 201 L147 278",null,"#bca1cb",1.5);
      p("M94 133 Q103 128 108 127 Q118 145 132 127 L146 134 Q151 158 142 177 L141 194 Q120 200 100 194 L99 174 Q92 153 94 133 Z",grad(98,130,143,194,"#e3a9c7","#bd719c"));
      p("M108 130 Q120 148 132 130 M101 193 Q120 197 141 193",null,"#f8e0ef",1.8);
      p("M104 147 Q119 155 135 146",null,"#bd719c",1.2);
    } else {
      const trouser=grad(90,220,157,390,tint(bottom,17),tint(bottom,-14));
      p("M94 219 L147 219 Q157 251 158 284 L164 388 Q149 395 136 390 L129 313 L120 255 L111 313 L107 390 Q94 394 85 387 L90 305 Q88 254 94 219 Z",trouser);
      p("M120 239 L120 255 M95 235 Q102 250 111 248 M145 235 Q139 247 131 250 M99 294 L96 378 M143 299 L149 380",null,tint(bottom,32),1.25);
      p("M94 223 L147 223 L148 232 L94 232 Z",tint(bottom,-10),"#4e4256",1.2);
      oval(120,228,2.4,2.4,"#e2d4b8");
      const shoulders=z?"M81 133 L103 126 Q119 143 136 126 L159 133 L170 153 L161 180 L147 177 L151 223 Q121 232 91 223 L95 177 L78 178 L70 153 Z":"M92 131 L106 127 Q119 142 134 127 L147 131 L166 151 L157 175 L143 168 L137 191 L148 222 Q119 231 92 222 L103 191 L96 168 L82 176 L73 151 Z";
      p(shoulders,grad(76,132,161,222,tint(top,22),tint(top,-12)));
      if(t.apgerbs==="krekls"){
        ctx.save();ctx.clip(new Path2D(shoulders));for(let y=148;y<230;y+=13)p("M70 "+y+" L172 "+(y+3),null,"#f2e7e5",4);ctx.restore();
        p("M105 128 Q120 144 135 128",null,"#f3e7e3",2.5);
      } else if(t.apgerbs==="zakete" || t.apgerbs==="dzinsi"){
        p("M105 128 L135 128 L126 222 L113 222 Z",detail,"#6e5367",1.1);
        p("M105 127 L89 141 L108 169 L102 180 L117 219 L113 162 Z",tint(top,14),ink,1.3);
        p("M135 127 L150 140 L130 170 L137 180 L123 220 L127 160 Z",tint(top,14),ink,1.3);
        p("M91 191 L107 192 M134 192 L149 191 M92 196 L107 197 M134 197 L149 196",null,tint(top,-23),1.25);
        oval(121,188,2.1,2.1,"#e5cbaa");
      } else if(t.apgerbs==="dzemperis"){
        p("M105 131 Q119 148 135 131 L131 151 L108 151 Z",tint(top,-12),ink,1.3);
        p("M115 153 L114 172 M126 153 L128 172",null,"#f1e4f6",1.45);
        p("M105 188 L137 188 L141 208 Q120 213 99 207 Z",tint(top,12),tint(top,-27),1.4);
      } else {
        p("M104 129 Q119 145 136 129 M103 197 Q120 204 139 197",null,"#a28aaa",1.8);
        p("M112 149 L119 155 L126 149 L126 156 L119 164 L112 156 Z","#d2b7d5",false);
      }
    }
    // Apavi, veidoti tieši uz pēdām.
    const kurpe=t.apavi==="melni"?"#403545":t.apavi==="roza"?"#d58bac":"#f2e8e4";
    if(t.apavi==="melni"){
      p("M86 374 L110 376 L109 399 L118 406 Q119 414 105 416 L75 416 Q70 410 77 402 L86 394 Z",grad(83,377,113,415,"#5d4c61",kurpe));
      p("M136 376 L162 374 L162 395 Q175 403 175 411 L168 416 L138 416 Q132 412 136 403 Z",grad(139,377,167,415,"#5d4c61",kurpe));
      p("M77 411 L115 411 M137 411 L174 411 M91 380 L105 380 M140 380 L157 380",null,"#8e7692",2);
    } else {
      p("M86 391 L107 392 L109 403 L117 409 Q117 416 107 417 L75 417 Q68 412 77 405 Z",kurpe);
      p("M138 392 L161 391 L164 402 Q177 408 176 415 L170 417 L138 417 Q133 412 138 403 Z",kurpe);
      p("M76 413 L114 413 M139 413 L174 413",null,"#fcf3ef",3);
      p("M88 400 L103 400 M86 404 L104 404 M145 400 L160 400 M145 404 L164 404",null,"#fff4ee",1.8);
    }
    // Sejas forma, uzacis, acis un neliels grims.
    oval(87,79,6,9,skin,ink,1.3);oval(153,79,6,9,skin,ink,1.3);
    const face=z?"M88 43 Q101 32 121 32 Q142 32 152 43 L153 76 Q151 91 145 103 L129 116 Q120 119 111 116 L95 104 Q89 92 87 77 Z":"M88 45 Q98 31 120 31 Q142 31 154 45 L154 75 Q152 94 140 106 Q128 118 120 117 Q110 117 100 109 Q88 96 87 76 Z";
    p(face,skin);
    oval(99,91,9,4,"#ce749044");oval(142,91,9,4,"#ce749044");
    p(z?"M94 65 Q102 61 111 64 M128 64 Q138 61 146 65":"M95 65 Q102 60 111 64 M129 64 Q137 60 145 65",null,tint(h,-17),z?2.4:1.7);
    function acs(x){
      p("M"+(x-10)+" 77 Q"+x+" 67 "+(x+10)+" 77 Q"+x+" 86 "+(x-10)+" 77 Z","#fff6ef",ink,1.2);
      oval(x+1,76,z?3.9:4.7,z?4.6:5.1,"#777c78");
      oval(x+1,76,2.9,3.8,"#3d3041");oval(x+2,74.4,1.25,1.4,"#fffdf9");
      if(!z) p("M"+(x-10)+" 76 L"+(x-13)+" 73 M"+(x-8)+" 72 L"+(x-10)+" 69",null,ink,1.35);
    }
    acs(103);acs(137);
    p("M121 77 L118 88 Q121 90 124 88",null,tint(a,-42),1.25);
    p(z?"M113 100 Q120 103 128 99":"M112 99 Q120 95 128 99 Q120 107 112 99 Z",z?null:"#c77388",z?"#925b59":"#9b4f68",1.25);
    // Frizūras augšējā daļa (visas izvēles neatkarīgi no dzimuma).
    if(t.frizura==="isi"){
      p("M85 65 Q77 51 88 37 L97 30 L99 23 L111 30 L119 21 L127 28 L140 24 L142 31 Q164 33 161 60 L155 69 L150 49 Q134 56 113 46 Q102 56 88 52 Z",hair);
      p("M96 39 Q118 27 143 37 M107 45 Q130 37 148 44",null,tint(h,34),1.4);
    } else if(t.frizura==="cope"){
      p("M85 69 Q75 49 91 34 Q116 20 145 30 Q164 39 160 67 L154 79 L151 53 Q133 55 120 43 Q108 60 88 53 L87 75 Z",hair);
      p("M91 47 Q100 32 120 31 Q141 29 153 44",null,tint(h,37),1.5);
    } else if(t.frizura==="vilni"){
      p("M85 75 Q73 58 86 38 Q100 26 122 25 Q154 22 164 49 L159 81 L151 73 Q157 57 143 49 Q134 41 130 37 Q116 60 86 64 Z",hair);
      p("M84 67 Q74 91 84 116 Q95 133 82 158 Q96 154 95 135 Q98 120 90 107 L89 73 Z",hair);
      p("M155 66 Q176 89 158 113 Q149 129 166 155 Q144 151 149 128 Q157 106 152 83 Z",hair);
      p("M92 47 Q108 34 125 33 M140 34 Q156 42 158 55",null,tint(h,36),1.5);
    } else {
      p("M85 70 Q74 50 89 34 Q111 19 139 28 Q165 38 162 66 L154 81 L152 55 Q130 49 121 37 Q112 58 87 59 Z",hair);
      p("M86 67 Q82 104 86 131 Q90 151 85 163 Q100 153 98 136 Q93 101 92 71 Z",hair);
      p("M155 65 Q162 97 157 128 Q153 150 158 164 Q143 155 145 138 Q151 105 150 76 Z",hair);
      p("M92 44 Q105 32 120 31 M132 32 Q146 36 154 47 M91 83 Q91 118 93 145 M153 84 Q156 118 151 142",null,tint(h,35),1.5);
    }
    // Piederumi.
    if(t.aksesuars==="brilles"){
      p("M92 71 Q102 68 114 72 L115 79 Q113 87 103 87 Q93 87 92 78 Z M126 72 Q138 68 148 71 L148 78 Q147 87 137 87 Q127 87 126 80 Z","#e6d9f833","#443747",2);
      p("M115 75 Q120 72 126 75 M91 74 L86 72 M148 74 L153 72",null,"#443747",2);
    } else if(t.aksesuars==="austinas"){
      p("M83 72 Q75 35 120 29 Q165 35 157 72",null,"#544468",5);
      p("M80 66 Q86 63 89 69 L89 87 Q85 94 80 89 Z M160 66 Q154 63 151 69 L151 87 Q155 94 160 89 Z","#c7a6dd","#544468",2);
    } else if(t.aksesuars==="soma"){
      p("M151 163 Q180 164 186 239 M159 165 Q185 181 179 240",null,"#8d6d48",3);
      p("M162 230 L199 229 L204 275 Q180 285 157 275 Z","#efe1af","#8d6d48",1.6);
      p("M166 235 L195 235 M167 271 L194 271",null,"#ccb780",1.2);
      ctx.fillStyle="#8e6e9d";ctx.font="bold 14px Georgia";ctx.textAlign="center";ctx.fillText("RI",181,254);
    } else if(t.aksesuars==="kamera"){
      p("M105 130 Q115 160 120 186 Q128 162 136 130",null,"#4f3d54",2.4);
      p("M101 180 L137 180 L141 202 L99 202 Z","#807487","#4b3b58",1.8);
      oval(120,191,9,9,"#d1c3d6","#4b3b58",1.3);oval(120,191,5.5,5.5,"#5c526e");
      p("M104 184 L111 184 L111 188 L104 188 Z","#f5e6db",false);
    } else if(t.aksesuars==="auskari"){
      oval(89,91,3,7,"#efd08c","#a8875e",1.2);oval(151,91,3,7,"#efd08c","#a8875e",1.2);
    }
  }
  const laukumi={frizura:[67,14,106,141],apgerbs:[65,120,110,165],apavi:[60,367,120,59],aksesuars:[65,30,145,250]};
  window.zimetTelu=(canvas, tels, dalja)=>{
    const ctx=canvas.getContext("2d");ctx.clearRect(0,0,canvas.width,canvas.height);
    const piederumuLaukumi = {nav:[79,28,82,100],brilles:[80,59,80,40],austinas:[75,18,90,90],soma:[146,202,67,86],kamera:[93,163,53,49],auskari:[79,58,83,49]};
    const rect=(dalja==="aksesuars" ? piederumuLaukumi[tels.aksesuars] : laukumi[dalja])||[0,0,240,434];
    const scale=Math.min(canvas.width/rect[2],canvas.height/rect[3]);
    ctx.save();ctx.translate((canvas.width-rect[2]*scale)/2,(canvas.height-rect[3]*scale)/2);ctx.scale(scale,scale);ctx.translate(-rect[0],-rect[1]);
    makslinieks(ctx,tels);ctx.restore();
  };
})();
