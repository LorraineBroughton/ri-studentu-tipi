// Oriģināls 2D modes lelles zīmējums. Python saglabā tikai izvēļu vērtības.
// Canvas uzzīmē ķermeni, matus, apģērbu un aksesuārus vienu virs otra.
(() => {
  const adas = {gaisa:"#f2c6a6",silta:"#e3ad82",videja:"#bd8560",tumsa:"#8e573b",dzila:"#68402f"};
  const mati = {gaisi:"#cc9e53",bruni:"#68412d",melni:"#3a3343",rudzi:"#af563b",roza:"#cc78a5"};
  // Vienota apģērbu palete tēlam un jautājumu pozu piedurknēm.
  const apgerbi = {
    dzemperis:{top:"#a990cb",bottom:"#526c8d",detail:"#e8d7f0",garas:true},
    zakete:{top:"#665775",bottom:"#666777",detail:"#f4e5e0",garas:true},
    kleita:{top:"#d98db7",bottom:"#526c8d",garas:false},
    krekls:{top:"#8da8b2",bottom:"#6e89a8",detail:"#e8dfd8",garas:false},
    tumss:{top:"#3f394c",bottom:"#514859",detail:"#a79ab8",garas:false},
    dzinsi:{top:"#7b97b7",bottom:"#c5a5a9",detail:"#efe5cc",garas:true},
    hudijs:{top:"#738d77",bottom:"#9d927c",detail:"#edf0d8",garas:true},
    t_krekls:{top:"#e4d7bd",bottom:"#526c8d",detail:"#6f798c",garas:false},
    virskrekls:{top:"#a16d63",bottom:"#5f7272",detail:"#f5e8d0",garas:true},
    bomberjaka:{top:"#506c8b",bottom:"#768eab",detail:"#e5d2ad",garas:true},
    uzvalks:{top:"#41495e",bottom:"#41495e",detail:"#f7efe0",garas:true},
    sporta:{top:"#5b5e69",bottom:"#5b5e69",detail:"#b4c6bf",garas:true}
  };
  window.riApgerbs = apgerbi;
  const tint = (hex, n) => {
    const v = parseInt(hex.slice(1),16);
    return "#" + [v>>16,(v>>8)&255,v&255].map(x=>Math.max(0,Math.min(255,x+n)).toString(16).padStart(2,"0")).join("");
  };
  // Sesijā aksesuāri ir saraksts, priekšskatījumā — komatatdalītas vērtības.
  const piederumi = t => (Array.isArray(t.aksesuars) ? t.aksesuars : String(t.aksesuars || "").split(",")).filter(x => x && x !== "nav");
  function makslinieks(ctx, t, poza = {}) {
    const a=adas[t.ada]||adas.gaisa, h=mati[t.mati]||mati.gaisi;
    const z=t.dzimums==="zens", l=z?2.2:1.75, ink="#4a3749";
    const ir = piederums => piederumi(t).includes(piederums);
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
    } else if(t.frizura==="iss_skujums"){
      p("M87 49 Q87 25 120 25 Q154 25 156 49 L154 83 L146 95 L94 95 L86 82 Z",hair);
    } else if(t.frizura==="viduscelins"){
      p("M85 40 Q67 64 79 98 L88 119 Q101 124 105 109 L141 109 Q153 120 161 107 Q174 76 161 46 Q144 17 85 40 Z",hair);
    } else if(z && ["isi","sanu_celins","cirtas"].includes(t.frizura)){
      p("M86 41 Q76 54 80 75 L87 86 L153 86 L160 75 Q164 46 150 34 Q120 20 86 41 Z",hair);
    } else {
      p("M86 39 Q67 60 78 90 L90 108 L151 106 Q168 89 163 54 Q141 19 86 39 Z",hair);
    }
    // Apģērbs, rokas un kājas izmanto vienu simetrijas asi: x = 120.
    // Vispirms ķermenis, tad piegulošas piedurknes un apģērbs.
    const spiegel = draw => {ctx.save();ctx.translate(240,0);ctx.scale(-1,1);draw();ctx.restore()};
    const arm=z
      ?"M90 132 Q76 133 72 147 L64 194 Q61 218 57 237 L54 244 Q53 251 58 255 Q64 260 70 252 L76 241 Q83 225 87 209 L95 168 Z"
      :"M94 132 Q81 132 77 145 L72 190 Q70 214 63 234 L61 243 Q59 249 63 253 Q68 258 74 251 L79 241 Q86 226 88 209 L96 167 Z";
    const drawArm=()=>{
      p(arm,grad(62,140,96,257,tint(a,7),tint(a,-14)));
      p(z?"M58 249 L63 244 M62 253 L67 249":"M65 248 L70 243 M68 251 L73 247",null,tint(a,-36),1);
    };
    // Darbību ainās sākotnējo roku izlaid, ja to aizstās ar konkrētu pozu.
    // Garderobes un rezultāta zīmējums bez pozas parametra nemainās.
    if(!poza.bezKreisas)drawArm();
    if(!poza.bezLabas)spiegel(drawArm);
    // Kājas bez apģērba vajadzīgas tikai kleitai. Biksēm redzamas vienīgi potītes.
    if(t.apgerbs==="kleita"){
      const leg=()=>p("M94 225 Q91 267 92 306 L88 390 Q87 398 96 400 L106 397 L114 315 L120 246 Z",skin);
      leg();spiegel(leg);
    }else{
      const ankle=()=>p("M89 383 L107 383 L106 397 L89 397 Z",skin,ink,1.2);
      ankle();spiegel(ankle);
    }
    p("M108 104 L108 124 Q102 131 93 134 L104 151 L136 151 L147 134 Q138 131 132 124 L132 104 Z",skin);
    // Nedaudz šaurāka ķermeņa pamatne — tā neizspraucas aiz apģērba.
    p(z?"M83 135 Q98 129 108 126 Q120 141 132 126 Q142 129 157 135 L148 175 L146 223 L94 223 L92 175 Z":"M94 133 Q102 127 108 126 Q120 141 132 126 Q138 127 146 133 L141 167 L137 191 L145 225 L95 225 L103 191 L99 167 Z",skin);
    const {top,bottom,detail,garas} = apgerbi[t.apgerbs] || apgerbi.dzemperis;
    if(t.apgerbs==="kleita"){
      const skirt=grad(96,210,149,287,"#7d628e","#573f72");
      p("M100 190 Q120 195 140 190 L164 275 Q141 285 120 282 Q99 285 76 275 Z",skirt);
      p("M101 199 L93 275 M116 202 L115 280 M139 199 L147 275",null,"#bca1cb",1.3);
      const kleitasAugsa=z
        ?"M92 131 Q101 127 108 126 Q120 141 132 126 Q139 127 148 131 L148 160 Q142 178 140 191 Q120 197 100 191 Q98 178 92 160 Z"
        :"M93 132 Q101 127 108 126 Q120 141 132 126 Q139 127 147 132 Q146 150 140 167 L140 191 Q120 197 100 191 L100 167 Q94 150 93 132 Z";
      p(kleitasAugsa,grad(98,130,142,194,"#e3a9c7","#bd719c"));
      p("M108 128 Q120 142 132 128 M101 191 Q120 196 139 191",null,"#f8e0ef",1.5);
      p("M105 149 Q120 154 135 149",null,"#bd719c",1.15);
    }else{
      // Simetriskas bikses ar centrētu jostasvietu un pieguļošām starām.
      const trouser=grad(90,220,150,390,tint(bottom,17),tint(bottom,-14));
      p("M93 219 L147 219 Q154 251 153 284 L155 388 Q144 393 133 388 L126 312 L120 256 L114 312 L107 388 Q96 393 85 388 L87 284 Q86 251 93 219 Z",trouser);
      p("M120 239 L120 256 M95 235 Q102 248 111 247 M145 235 Q138 248 129 247 M99 294 L96 378 M141 294 L144 378",null,tint(bottom,31),1.25);
      p("M93 223 L147 223 L148 232 L92 232 Z",tint(bottom,-10),"#4e4256",1.2);
      oval(120,228,2.4,2.4,"#e2d4b8");
      if(t.apgerbs==="hudijs"){
        p("M87 265 L109 265 L111 294 L87 294 Z M131 265 L153 265 L153 294 L129 294 Z",tint(bottom,8),ink,1.2);
        p("M87 265 L109 265 L109 274 L87 274 Z M131 265 L153 265 L153 274 L131 274 Z",tint(bottom,-9),ink,1.1);
      }else if(t.apgerbs==="sporta"){
        p("M89 238 L91 287 L88 382 M151 238 L149 287 L152 382",null,detail,2);
      }else if(t.apgerbs==="uzvalks"){
        p("M102 240 L101 382 M138 240 L139 382",null,tint(bottom,27),1.2);
      }
      const piedurkne=()=>{
        // Piedurkne seko tai pašai rokas kontūrai, aproce noslēdzas virs plaukstas.
        const d=z?"M88 132 Q76 133 71 148 L63 194 Q60 220 56 237 Q67 243 77 241 Q84 225 88 210 L98 166 Z":"M94 132 Q81 132 76 146 L71 190 Q69 214 62 234 Q70 242 80 239 Q87 225 89 208 L98 166 Z";
        p(d,grad(62,142,97,240,tint(top,17),tint(top,-12)));
        p(z?"M57 235 Q67 240 77 239":"M63 232 Q71 239 80 237",null,tint(top,-27),1.3);
      };
      if(garas){if(!poza.bezKreisas)piedurkne();if(!poza.bezLabas)spiegel(piedurkne)}
      const shoulders=z
        ?"M82 134 Q96 127 107 126 Q120 142 133 126 Q144 127 158 134 Q165 138 171 150 L165 170 Q154 174 145 167 L145 191 L149 223 Q120 227 91 223 L95 191 L95 167 Q86 174 75 170 L69 150 Q75 138 82 134 Z"
        :"M91 132 Q101 127 107 126 Q120 142 133 126 Q139 127 149 132 Q159 136 165 150 L160 169 Q151 172 144 166 L139 191 Q141 207 147 222 Q120 227 93 222 Q99 207 101 191 L96 166 Q89 172 80 169 L75 150 Q81 136 91 132 Z";
      const torso=z
        ?"M83 134 Q96 127 107 126 Q120 142 133 126 Q144 127 157 134 L148 171 L147 192 L149 223 Q120 227 91 223 L93 192 L92 171 Z"
        :"M91 132 Q101 127 107 126 Q120 142 133 126 Q139 127 149 132 L144 166 L139 191 Q141 207 147 222 Q120 227 93 222 Q99 207 101 191 L96 166 Z";
      const siluets=garas?torso:shoulders;
      p(siluets,grad(76,132,164,222,tint(top,20),tint(top,-12)));
      if(t.apgerbs==="hudijs"){
        p("M98 130 Q102 119 108 121 Q120 139 132 121 Q138 119 142 130 L134 150 Q120 158 106 150 Z",tint(top,-12),ink,1.4);
        p("M112 149 L112 177 M128 149 L128 177",null,detail,1.7);
        p("M105 186 L135 186 L142 206 Q120 211 98 206 Z",tint(top,10),tint(top,-27),1.4);
        p("M92 218 Q120 222 148 218",null,tint(top,-25),2);
      }else if(t.apgerbs==="t_krekls"){
        p("M107 126 Q120 142 133 126 M75 166 Q85 170 95 166 M145 166 Q155 170 165 166",null,tint(top,-23),2);
        p("M129 150 L141 150 L141 162 L135 166 L129 162 Z",detail,ink,1.2);
        p("M96 214 Q120 219 144 214",null,tint(top,-18),1.1);
      }else if(t.apgerbs==="virskrekls"){
        p("M106 126 L134 126 L132 221 L108 221 Z",detail,ink,1.2);
        p("M106 126 L93 135 L101 154 L108 144 Z M134 126 L147 135 L139 154 L132 144 Z",tint(top,13),ink,1.4);
        p("M95 158 L105 158 L105 174 L95 174 Z M135 158 L145 158 L145 174 L135 174 Z",tint(top,10),ink,1.2);
        p("M96 190 L104 190 M136 190 L144 190",null,tint(top,-23),1.3);
      }else if(t.apgerbs==="bomberjaka"){
        p("M110 127 Q120 140 130 127 L128 145 L112 145 Z",detail,ink,1.3);
        p("M120 144 L120 223 M92 217 Q120 221 148 217",null,tint(top,-30),2.3);
        p("M96 188 L109 177 M144 188 L131 177",null,detail,2);
        p("M131 151 L141 151 L141 165 L131 165 Z",tint(top,18),ink,1.2);
        p("M119 150 L123 154",null,detail,2);
      }else if(t.apgerbs==="uzvalks"){
        p("M107 127 L133 127 L126 222 L114 222 Z",detail,ink,1.2);
        p("M116 139 L124 139 L124 145 L127 175 L120 184 L113 175 L116 145 Z","#8b5260",ink,1);
        p("M107 127 L91 142 L108 166 L102 180 L116 218 L113 162 Z",tint(top,15),ink,1.3);
        p("M133 127 L149 142 L132 166 L138 180 L124 218 L127 162 Z",tint(top,15),ink,1.3);
        p("M95 193 L108 193 M132 193 L145 193 M134 153 L143 153",null,detail,1.4);
        oval(120,195,2,2,"#b8a8a0");
      }else if(t.apgerbs==="sporta"){
        p("M105 129 Q120 140 135 129 L132 145 L108 145 Z",tint(top,-18),ink,1.4);
        p("M120 145 L120 222",null,detail,1.8);
        p("M94 150 L113 167 L120 159 L127 167 L146 150 M98 191 L112 190 M128 190 L142 191",null,detail,2.4);
        p("M92 218 Q120 223 148 218",null,tint(top,-24),2);
      }else if(t.apgerbs==="krekls"){
        ctx.save();ctx.clip(new Path2D(siluets));
        for(let y=145;y<230;y+=13)p("M69 "+y+" L171 "+y,null,"#f2e7e5",4);
        ctx.restore();
        p("M107 126 Q120 142 133 126",null,"#f3e7e3",2.5);
        p("M80 167 Q89 170 96 165 M144 165 Q151 170 160 167",null,tint(top,-22),1.3);
      }else if(t.apgerbs==="zakete"||t.apgerbs==="dzinsi"){
        p("M107 128 L133 128 L126 222 L114 222 Z",detail,"#6e5367",1.1);
        p("M107 127 L91 142 L108 166 L102 180 L116 218 L113 162 Z",tint(top,14),ink,1.3);
        p("M133 127 L149 142 L132 166 L138 180 L124 218 L127 162 Z",tint(top,14),ink,1.3);
        p("M96 191 L108 192 M132 192 L144 191 M96 196 L108 197 M132 197 L144 196",null,tint(top,-23),1.25);
        oval(120,190,2.1,2.1,"#e5cbaa");
      }else if(t.apgerbs==="dzemperis"){
        p("M107 130 Q120 147 133 130 L130 151 L110 151 Z",tint(top,-12),ink,1.3);
        p("M115 153 L114 172 M125 153 L126 172",null,"#f1e4f6",1.45);
        p("M105 188 L135 188 L140 208 Q120 212 100 208 Z",tint(top,12),tint(top,-27),1.4);
      }else{
        p("M107 128 Q120 142 133 128 M103 197 Q120 203 137 197",null,"#a28aaa",1.8);
        p("M113 149 L120 155 L127 149 L127 156 L120 164 L113 156 Z","#d2b7d5",false);
      }
    }
    // Abi apavi atrodas precīzi zem kājām.
    const kurpe=t.apavi==="melni"?"#403545":t.apavi==="roza"?"#d58bac":"#f2e8e4";
    const drawShoe=()=>{
      if(t.apavi==="melni"){
        p("M86 374 L110 376 L109 399 L118 406 Q119 414 105 416 L75 416 Q70 410 77 402 L86 394 Z",grad(83,377,113,415,"#5d4c61",kurpe));
        p("M77 411 L115 411 M91 380 L105 380",null,"#8e7692",2);
      }else{
        p("M86 390 L107 391 L109 403 L117 409 Q117 416 107 417 L75 417 Q68 412 77 405 Z",kurpe);
        p("M76 413 L114 413",null,"#fcf3ef",3);
        p("M88 400 L103 400 M86 404 L104 404",null,"#fff4ee",1.8);
      }
    };
    drawShoe();spiegel(drawShoe);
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
    // Frizūras augšējā daļa — zēnu un meiteņu garderobēm ir atsevišķas izvēles.
    if(t.frizura==="sanu_celins"){
      p("M85 72 Q77 57 82 43 Q88 24 115 24 Q145 17 160 42 Q166 56 155 74 L151 52 Q134 56 113 38 Q101 54 89 54 L88 72 Z",hair);
      p("M91 46 Q103 31 115 31 M120 31 Q142 29 155 43 M121 37 Q137 47 151 47",null,tint(h,37),1.7);
    }else if(t.frizura==="cirtas"){
      p("M85 71 Q72 64 79 53 Q69 42 84 36 Q80 22 97 24 Q104 12 118 22 Q130 12 141 24 Q158 20 160 36 Q174 39 165 52 Q174 67 156 70 L151 58 Q142 66 137 52 Q125 67 118 53 Q105 66 99 53 Q89 64 87 73 Z",hair);
      p("M90 41 Q87 30 99 30 M105 32 Q114 23 122 35 M131 29 Q145 26 146 40 M151 47 Q163 44 156 57 M101 47 Q107 36 115 45 M124 44 Q135 35 140 46",null,tint(h,33),1.5);
    }else if(t.frizura==="iss_skujums"){
      p("M86 74 L86 51 Q86 28 120 27 Q154 28 154 51 L154 74 L150 60 Q142 46 120 46 Q98 46 90 60 Z",tint(h,-3),ink,1.5);
      p("M90 49 Q96 32 120 32 Q144 32 151 49",null,tint(h,24),1.4);
      for(let x=95;x<=145;x+=6)p("M"+x+" "+(39+Math.abs(x-120)*.17)+" l 1 4",null,tint(h,24),.8);
    }else if(t.frizura==="viduscelins"){
      p("M85 77 Q74 67 77 48 Q80 24 112 22 Q119 22 120 30 Q128 19 143 25 Q165 33 164 57 Q165 77 155 91 L151 76 Q150 65 143 58 Q129 50 120 36 Q110 52 96 58 Q89 65 90 79 L86 89 Z",hair);
      p("M116 31 Q102 32 91 45 Q85 57 89 68 M124 31 Q144 32 153 48 Q159 61 153 70",null,tint(h,33),1.6);
    }else if(t.frizura==="isi"){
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
    if(ir("brilles")){
      p("M92 71 Q102 68 114 72 L115 79 Q113 87 103 87 Q93 87 92 78 Z M126 72 Q138 68 148 71 L148 78 Q147 87 137 87 Q127 87 126 80 Z","#e6d9f833","#443747",2);
      p("M115 75 Q120 72 126 75 M91 74 L86 72 M148 74 L153 72",null,"#443747",2);
    }
    if(ir("austinas")){
      p("M83 72 Q75 35 120 29 Q165 35 157 72",null,"#544468",5);
      p("M80 66 Q86 63 89 69 L89 87 Q85 94 80 89 Z M160 66 Q154 63 151 69 L151 87 Q155 94 160 89 Z","#c7a6dd","#544468",2);
    }
    if(ir("soma")){
      p("M148 143 Q165 149 174 185 L183 231 M153 143 Q170 151 179 184 L188 231",null,"#8d6d48",2.6);
      p("M163 228 L199 228 L203 273 Q180 281 158 273 Z","#efe1af","#8d6d48",1.6);
      p("M166 235 L195 235 M167 271 L194 271",null,"#ccb780",1.2);
      ctx.fillStyle="#8e6e9d";ctx.font="bold 14px Georgia";ctx.textAlign="center";ctx.fillText("RI",181,254);
    }
    if(ir("kamera")){
      p("M105 130 Q115 160 120 186 Q128 162 136 130",null,"#4f3d54",2.4);
      p("M101 180 L137 180 L141 202 L99 202 Z","#807487","#4b3b58",1.8);
      oval(120,191,9,9,"#d1c3d6","#4b3b58",1.3);oval(120,191,5.5,5.5,"#5c526e");
      p("M104 184 L111 184 L111 188 L104 188 Z","#f5e6db",false);
    }
    if(ir("auskari")){
      oval(89,91,3,7,"#efd08c","#a8875e",1.2);oval(151,91,3,7,"#efd08c","#a8875e",1.2);
    }
  }
  const laukumi={frizura:[67,14,106,141],apgerbs:[65,120,110,165],apavi:[60,367,120,59],aksesuars:[65,30,145,250]};
  window.zimetTelu=(canvas, tels, dalja, poza)=>{
    const ctx=canvas.getContext("2d");ctx.clearRect(0,0,canvas.width,canvas.height);
    const piederumuLaukumi = {nav:[79,28,82,100],brilles:[80,59,80,40],austinas:[75,18,90,90],soma:[146,202,67,86],kamera:[93,163,53,49],auskari:[79,58,83,49]};
    const rect=(dalja==="aksesuars" ? piederumuLaukumi[piederumi(tels)[0] || "nav"] : dalja==="apgerbs" && tels.dzimums==="zens" ? [65,120,110,184] : laukumi[dalja])||[0,0,240,434];
    const scale=Math.min(canvas.width/rect[2],canvas.height/rect[3]);
    ctx.save();ctx.translate((canvas.width-rect[2]*scale)/2,(canvas.height-rect[3]*scale)/2);ctx.scale(scale,scale);ctx.translate(-rect[0],-rect[1]);
    makslinieks(ctx,tels,poza);ctx.restore();
  };
})();
