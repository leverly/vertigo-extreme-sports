globalThis.vertigoImages={"media/cliff.png":"media/cliff.webp","media/desert.png":"media/desert.webp","media/dunes.png":"media/dunes.webp","media/falls.png":"media/falls.webp","media/fjord.png":"media/fjord.webp","media/glacier.png":"media/glacier.webp","media/hero.png":"media/hero.webp","media/lagoon.png":"media/lagoon.webp","media/meadow.png":"media/meadow.webp","media/mesa.png":"media/mesa.webp","media/pine.png":"media/pine.webp","media/red.png":"media/red.webp","media/sand.png":"media/sand.webp","media/sky.png":"media/sky.webp","media/vista.png":"media/vista.webp","media/water.png":"media/water.webp","moto/badlands.png":"moto/badlands.webp","moto/summit.png":"moto/summit.webp","moto/timber.png":"moto/timber.webp","parkour/concrete.png":"parkour/concrete.webp","parkour/rooftop.png":"parkour/rooftop.webp","parkour/skyline.png":"parkour/skyline.webp","parkour/spire.png":"parkour/spire.webp","parkour/yard.png":"parkour/yard.webp"};
(()=>{var K0=Object.defineProperty;var J0=(e,t)=>{for(var n in t)K0(e,n,{get:t[n],enumerable:!0})};var dd=[{id:"ridge",name:"\u5185\u7EF4\u65AF\u5CE1\u8C37",country:"\u65B0\u897F\u5170",title:"NEVIS GORGE",height:134,wind:4.2,level:"\u8FDB\u9636",rank:2,target:.77,margin:.1,period:1.23,seed:53,k:4.32},{id:"falls",name:"\u4E91\u7011\u5CE1\u6E7E",country:"\u632A\u5A01",title:"MIST FJORD",height:88,wind:-2.6,level:"\u5165\u95E8",rank:1,target:.68,margin:.14,period:1.45,seed:78,k:5},{id:"red",name:"\u8D64\u5CA9\u5CE1\u8C37",country:"\u7F8E\u56FD",title:"RED CANYON",height:216,wind:-7.8,level:"\u4E13\u5BB6",rank:3,target:.85,margin:.065,period:1.02,seed:107,k:3.7}],ut=1/120,Mt=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),ct=(e,t,n)=>e+(t-e)*n;function X(e,t,n){let i=Mt((n-e)/(t-e));return i*i*(3-2*i)}var ko=(e,t)=>1-Math.abs(t/e.period%2-1),Nh=9.81,Fh=2*Math.PI;function Bo(e,t,n=0){let i=t-e.target;return{site:e,seed:n,power:t,accuracy:Mt(1-Math.max(0,Math.abs(i)-e.margin)*1.75),n:0,t:0,x:0,y:.96,z:.16,vx:0,vy:.45+t*1.62,vz:-1.75-t*2.75,roll:0,rate:i*.43,turn:0,spin:0,tuck:0,flip:0,locked:!1,length:e.height*.49,stretch:0,speed:0,load:0,peakG:0,peakV:0,height:e.height,low:e.height,firstPull:0,firstBottom:0,bounces:0,turnError:0,turnQuality:0,balance:0,stable:0,end:!1}}function ja(e,t=0,n=!1){if(e.end)return;let{site:i,length:r}=e,s=i.height,o=e.t=++e.n*ut,a=e.seed*.618,l=i.wind*(.75+.52*Math.sin(o*1.92+a)+.45*Math.cos(o*3.46-a)),c=Math.hypot(e.x,e.y,e.z),h=Math.max(0,c-r),u=(e.x*e.vx+e.y*e.vy+e.z*e.vz)/c;h>0&&!e.firstPull&&(e.firstPull=o,e.flip=Math.round(e.turn/Fh),e.turnError=Math.abs(e.turn/Fh-e.flip),e.turnQuality=e.flip>0?Mt(1-e.turnError*2.55-e.tuck*.52):0,e.locked=!0),e.tuck+=((n&&!e.locked?1:0)-e.tuck)*ut*11,e.locked?(e.spin+=((Fh*e.flip-e.turn)*24-9*e.spin)*ut,e.turn+=e.spin*ut):(e.spin+=(e.tuck*5.7-e.spin)*ut*8,e.turn+=e.spin*ut);let f=Mt(t,-1,1);e.rate+=ut*(f*3.3+l*.24+Math.sin(o*5+a)*.24-(2.15+2*e.tuck)*e.roll-2.4*e.rate),e.roll=Mt(e.roll+e.rate*ut,-1.16,1.16),Math.abs(e.roll)>=1.16&&(e.rate*=.3),e.stable+=ut*Math.exp(-Math.pow(e.roll/.34,2)),e.balance=e.stable/o;let p=i.k*Nh/s,g=h===0?0:Math.max(0,p*h*(1+.36*h/r)+.29*Math.sqrt(p)*u*X(0,r*.25,h)),x=.0043*(1-.43*e.tuck-.17*Math.abs(e.roll)),m=e.vx-l,d=x*Math.hypot(m,e.vy,e.vz),b=-m*d-g*e.x/c+e.roll*Math.min(1.7,Math.abs(e.vy)*.06),_=-d*e.vy-g*e.y/c,y=-d*e.vz-g*e.z/c,S=e.vy;e.vx+=ut*b,e.vy+=ut*(_-Nh),e.vz+=ut*y,e.x+=e.vx*ut,e.y+=e.vy*ut,e.z+=e.vz*ut,e.stretch=h/r,e.speed=Math.hypot(e.vx,e.vy,e.vz)*3.6,e.load=Math.hypot(b,_,y)/Nh,e.height=s+e.y-.96,e.peakG=Math.max(e.peakG,e.load),e.peakV=Math.max(e.peakV,e.speed),e.low=Math.min(e.low,e.height),S<0&&e.vy>=0&&(e.bounces++,e.firstBottom?e.second=o:e.firstBottom=o),e.end=e.second>0&&o-e.second>1.25||o>32}function kh(e){let t=Math.round(300*e.accuracy),n=Math.round(450*e.balance),i=e.flip?Math.round((200+50*Mt(e.flip-1))*e.turnQuality):Math.round(135*Mt(1-e.turnError*2)),r=t+n+i;return{launch:t,balance:n,form:i,points:r,grade:r>=900?"S":r>=750?"A":r>=570?"B":r>=400?"C":"D"}}function pd(e){let t=Bo(e,e.target);for(;!t.firstPull&&!t.end;)ja(t);return t.firstPull}function md(e,t){return 18+e.height*.04+3*Math.sin(t*.068)+6*Math.cos(t*.026)+2*Math.cos(t*.139)+(e.id==="red"?34:e.id==="ridge"?10:0)*(1-X(48,170,Math.abs(t)))}var tl=.3535,Oh=1.444,zh={spin:0,frontSpin:0,rearRate:0,frontRate:0,forkTravel:0,shockTravel:0,forkRate:0,shockRate:0,effort:0,weight:0,stand:0,standRate:0,shift:0,brace:0,bodyTrim:0,susp:0},gd=Object.keys(zh);function Bh(e,t,n,i,r,s,o,a){let l=2*Math.PI*r;e[n]+=ut*(l*l*(i-e[t])-2*s*l*e[n]),e[t]=Mt(e[t]+ut*e[n],o,a),(e[t]===o||e[t]===a)&&(e[n]=0)}function Qa(e){return .54*Math.sin(e*.69+.29*Math.sin(e*1.7))+.34*Math.sin(e*1.36)+.27*Math.sin(e*2.78+.84)}function xd(e,t,n,i,r,s){let{d:o,v:a,air:l,impact:c,drive:h,roll:u,steer:f}=e;if(e.reset||!t&&!l)e.frontRate=e.rearRate=0;else if(i&&l)e.frontRate*=1-.043*ut,e.rearRate=Mt(e.rearRate+ut*(h>0?13:h<0?-22:-3),0,115);else{e.frontRate=t/(ut*tl);let v=r&&h>0?.065*X(0,6,a):0;e.rearRate=e.frontRate*(1+v)}e.spin+=e.rearRate*ut,e.frontSpin+=e.frontRate*ut;let p=X(0,6,a),g=e.site.jumps[e.next]-o,x=l||!Number.isFinite(g)?0:X(22,5,g)*p,m=Mt((a-n)/ut/9,-1,1);e.effort=ct(e.effort,e.reset?0:h,ut*11),e.weight=ct(e.weight,e.reset?0:m,ut*8);let d=Math.max(0,-e.weight),b=e.boost&&!l?.068:0,_=p*(r?.065:.032),y=.055*d-.032*Math.max(0,e.weight),S=X(0,1,c),T=l?-.047:b+y+_*Qa(o+.72)+S*.162,A=l?-.032:b-y*.69+_*Qa(o-.72)+S*.139;Bh(e,"forkTravel","forkRate",T,5.3,.56,-.055,.159),Bh(e,"shockTravel","shockRate",A,4.7,.59,-.045,.147),e.susp=(e.forkTravel+e.shockTravel)*.5;let E=X(1,23,a),M=l?.94:Mt(.49*E+.54*r*p+.48*x+.25*d+.26*X(.04,.23,Math.abs(s))-.43*Math.abs(u)+.18*Qa(o-1.4)*p);Bh(e,"stand","standRate",M,2.45,.78,0,1),e.shift=ct(e.shift,Mt(.8*f+1.12*u,-1,1)*p,ut*6.7),e.brace=ct(e.brace,Mt(S*1.7+b*10+(e.reset?.5:0)),ut*19),e.bodyTrim=ct(e.bodyTrim,l?e.trim:0,ut*12)}function vd(e,t,n=!0){let i=e.t||t,r=X(.5,8,e.v),s=1-r,{stand:o,weight:a,brace:l,shift:c,roll:h,effort:u}=e,f=Math.sin(2.53*i)*s,p=n?1:.33,g=Math.max(0,-a),x=X(0,.28,e.air),m=X(.02,.32,e.air)*(1-X(.32,.85,e.air)),d=Mt(e.pitch,-.35,.35),b=e.bodyTrim,_=p*r*(.014*Qa(e.d-.85)+.009*Math.sin(.43*e.d))*(1-x),y=Mt(.25*g+.87*l+.21*m,0,1),S=.66+.19*o+.175*a+.11*u+.15*y-.31*b-.23*d,T=Mt(S,.39,1.19)+p*(.035*f+.044*Math.sin(i*4.1)*r),A=Mt(1.012+.158*o-.1*y+_+.014*f*p,1.003,1.188),E=.086+.088*g-.102*a-.055*c*c+.056*m+.108*b+.058*d;return{x:.084*c-.061*h+.016*s*p*Math.sin(i*1.7),y:A,z:E,lean:T,twist:-.22*c+.047*p*Math.sin(i*2.3)*s,counter:.76*h-.11*c,look:-.34*c-.14*e.steer+p*.22*Math.sin(i*1.21)*s,nod:T-.115-.61*d-.15*l+.026*f*p,elbow:.18+.36*o+.62*y+.19*g,knees:.17+.26*l+.19*m,wrist:.36*u-.15*l}}var Gh=[{id:"timber",name:"\u677E\u6E56\u6797\u9053",country:"\u745E\u58EB",level:"\u5165\u95E8",theme:"\u6E56\u7554\u677E\u6797",surface:"\u6E7F\u6CE5",length:1440,goal:68,limit:125,width:5.8,drop:16,bends:[13,.022,4,.039],jumps:[92,312,542,768,1004,1252],lips:[.24,.31,.28],rough:[212,650,1100],gates:[[188,1],[430,-1],[604,1],[910,-1],[1160,-1],[1360,1]],checks:[268,493,727,962,1213]},{id:"badlands",name:"\u8D64\u6C99\u98DE\u5761",country:"\u7F8E\u56FD",level:"\u8FDB\u9636",theme:"\u843D\u65E5\u4E39\u971E",surface:"\u6D6E\u6C99",length:1960,goal:86,limit:132,width:5.3,drop:34,bends:[17,.019,5,.042],jumps:[76,228,390,548,780,902,1100,1265,1410,1635,1810],lips:[.33,.39,.31,.36],rough:[300,692,1015,1510,1880],gates:[[174,-1],[338,1],[494,1],[667,-1],[848,1],[1046,-1],[1204,1],[1370,-1],[1570,1],[1755,-1],[1914,1]],checks:[287,627,977,1335,1706]},{id:"summit",name:"\u96EA\u810A\u901F\u964D",country:"\u632A\u5A01",level:"\u4E13\u5BB6",theme:"\u51B0\u5DDD\u5C71\u810A",surface:"\u788E\u77F3",length:2280,goal:96,limit:144,width:4.6,drop:213,bends:[15,.026,5.5,.044],jumps:[102,245,457,591,806,955,1180,1350,1516,1710,1886,2040,2198],lips:[.28,.32,.27,.34],rough:[184,387,666,885,1140,1450,1650,1950],gates:[[55,1],[192,-1],[334,1],[409,-1],[531,-1],[710,1],[748,-1],[895,1],[1043,-1],[1118,-1],[1270,1],[1455,1],[1610,-1],[1656,1],[1805,-1],[1973,1],[2127,-1]],checks:[288,558,850,1090,1406,1672,1935,2168]}].map((e,t)=>({...e,moto:!0,rank:t+1}));function ze(e,t){let[n,i,r,s]=e.bends;return X(0,66,t)*(n*Math.sin(i*t)+r*Math.sin(s*t+e.rank*2.3))}var ws=(e,t)=>(ze(e,t+1)-ze(e,t-1))*.5,nl=(e,t)=>(ze(e,t+2)+ze(e,t-2)-2*ze(e,t))*.25,Ts=(e,t)=>Mt(-nl(e,t)*4.2,-.07,.07),il=(e,t)=>-t*e.drop/e.length+2.4*Math.sin(t*.019)+1.3*Math.sin(t*.043+e.rank);function Hh(e,t){let n=il(e,t);for(let i=0;i<e.jumps.length;i++){let r=t-e.jumps[i];if(r<-16)break;if(r<26)return n+8*e.lips[i%e.lips.length]*(r<0?(1+r/16)**2:X(26,0,r))}return n}var Ue=(e,t,n=0)=>Hh(e,t)+Ts(e,t)*n,Qi=(e,t,n=0)=>(Ue(e,t+.65,n)-Ue(e,t-.65,n))/1.3,tr=(e,t)=>e.rough.some(n=>t>=n&&t<n+34);function Wh(e){return{site:e,n:0,t:0,end:!1,won:!1,d:0,v:0,x:0,z:0,y:Ue(e,0),vx:0,offset:0,vy:0,drive:0,steer:0,gear:1,rpm:1600,speed:0,peak:0,pitch:Math.atan(Qi(e,0)),yaw:0,roll:0,...zh,air:0,boost:!1,trim:0,impact:0,next:0,gate:0,sector:0,faults:0,reset:0,recoverX:0,jumps:0,clean:0,bestAir:0,cleared:0,note:"",until:0}}function el(e,t,n=1.2){e.note=t,e.until=e.t+n}function Vh(e,t){e.recoverX=0,e.faults++,e.v=e.vx=0,e.reset=1.15,e.boost=!1,e.air=0,el(e,t+" \xB7 \u91CD\u65B0\u4E0A\u8DEF",1.45)}function j0(e,t){let n=Math.max(0,e.v*t/Math.hypot(1,ws(e.site,e.d))-e.vy),i=Math.abs(e.pitch-Math.atan(t));if(e.bestAir=Math.max(e.bestAir,e.air),e.jumps++,e.air=0,e.impact=1,e.vy=0,i>.59){Vh(e,"\u843D\u5730\u5931\u8861");return}i<.24&&n<14.3?(e.clean++,e.boost&&(e.v=Math.min(34,e.v+2.4)),el(e,e.boost?"\u5B8C\u7F8E\u98DE\u5761 \xB7 \u52A0\u901F":"\u5E73\u7A33\u843D\u5730")):(e.v*=.72,el(e,"\u91CD\u843D\u5730 \xB7 \u51CF\u901F")),e.boost=!1}function Xh(e,t=0,n=0,i=!1){if(e.end)return;let{site:r,d:s,offset:o,x:a,v:l,air:c}=e;if(e.n++,e.t=e.n*ut,e.drive=n,e.impact=Math.max(0,e.impact-ut*3.1),e.reset>0)e.reset=Math.max(0,e.reset-ut),e.offset=ct(e.offset,e.recoverX,.044),e.roll*=.96,e.steer=0,e.pitch=ct(e.pitch,Math.atan(Qi(r,s,e.offset)),.14);else{let f=tr(r,s),p=f?.64:1,g=nl(r,s),x=Math.abs(o)/r.width,m=Qi(r,s,o),d=r.jumps[e.next],b=d-s;if(i&&!e.air&&b<=11&&b>0&&(e.boost=!0),e.steer=ct(e.steer,t,ut*8),!e.air){let w=1.25+e.v*e.v*.007+(f?2.5:0)+X(.73,1,x)*8,R=n>0?8.6*p:n<0?-13*p:0;e.v=Mt(e.v+(R-w-9.81*m*(e.v>0||n>0))*ut,0,34)}let _=g*e.v*e.v,y=e.steer*Math.min(21,3.4*e.v),S=e.air?y*.26-e.vx*1.1-_*.19:(y-2.75*e.vx-.88*o)*p-_*(.45+.07*r.rank);e.vx=Mt(e.vx+S*ut,-8,8),e.offset+=e.vx*ut;let T=e.v/Math.hypot(1,ws(r,s));e.d=Math.min(r.length,s+T*ut);let A=Qi(r,e.d,e.offset),E=Ue(r,e.d,e.offset);s<d&&e.d>=d&&(e.next++,e.v>9?(e.vy=T*Qi(r,d-.7,e.offset)+(e.boost?1.25:0),e.trim=0,e.air=ut,e.y=Ue(r,d,e.offset)):e.boost=!1),e.air&&(e.vy-=9.81*ut,e.y+=e.vy*ut,e.air+=ut,e.trim=Mt(e.trim-n*ut*.26,-.49,.72),e.pitch=ct(e.pitch,.47*Math.atan2(e.vy,T)+e.trim,ut*7),e.y<=E&&e.air>.045&&j0(e,A)),e.air||(e.pitch=ct(e.pitch,Math.atan2(A,Math.hypot(1,ws(r,e.d))),ut*20));let M=Mt(.034*_+.32*e.steer,-.64,.64)*X(0,6,e.v);e.roll=ct(e.roll,M,ut*6),Math.abs(e.offset)>r.width&&!e.reset&&Vh(e,"\u9A76\u51FA\u8D5B\u9053");let v=r.gates[e.gate];v&&e.d>=v[0]&&(e.gate++,e.offset*v[1]<.68?(e.reset||Vh(e,"\u78B0\u5230\u8DEF\u969C"),e.recoverX=v[1]*1.8):e.cleared++),e.d>=r.checks[e.sector]&&(e.sector++,e.reset||el(e,"\u8BA1\u65F6\u70B9 "+e.sector+"  \xB7  "+e.t.toFixed(2)+" s"))}e.air||(e.y=Ue(r,e.d,e.offset)),e.x=ze(r,e.d)+e.offset,e.z=-e.d,e.yaw=Math.atan(ws(r,e.d)+e.vx/Math.max(9,e.v));let h=Ue(r,e.d,e.offset)-Ue(r,s,o),u=e.d>s?Math.hypot(e.x-a,e.d-s,h):0;xd(e,u,l,c,tr(r,s),Qi(r,e.d,e.offset)),e.speed=e.v*3.6,e.peak=Math.max(e.peak,e.speed),e.gear=Mt(1+Math.floor((e.v-3)/5.15),1,5),e.rpm=ct(e.rpm,1600+6200*e.v/(5.15*e.gear+4)+(n>0?1150:0),ut*10),e.won=e.d>=r.length,e.end=e.won||e.t>=r.limit}function rl(e){let{site:t,won:n,t:i}=e;return{time:i,won:n,grade:n?i<=t.goal&&!e.faults&&e.clean>=.7*t.jumps.length?"S":i<=t.goal*1.12&&e.faults<3?"A":i<=t.goal*1.3?"B":"C":"\u2014"}}var Q0={moto:'<circle cx="5" cy="16.5" r="3.6"/><circle cx="19" cy="16.5" r="3.6"/><path d="M2 8.5 11 11l3-3h2m-3-3h2l4 11.5m-14 0 5-6 2 6H5m7 0 5-6 4-1"/>',skydive:'<path d="M2 11a10 9 0 0 1 20 0Q19 8 17 11Q12 8 7 11Q5 8 2 11ZM7 11q1-7 5-9 4 2 5 9M2 11l8 7m12-7-8 7m-7-7 3 7m7-7-3 7M10 18h4v3h-4z"/>',bullseye:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',runner:'<circle cx="16" cy="4" r="2"/><path d="M4 10l4-3 5 1 4 4 4-2M13 8l-4 7 6 1-2 6M9 15l-4 4H2"/>',hurdle:'<path d="M4 20V6h16v14M4 11h16M3 20h4m10 0h4M8 6l-2 5m7-5-2 5m7-5-2 5"/>',wings:'<path d="M2 5l10 4 10-4-6 9-4 5-4-5zM12 9v10M5 10l4 1m6 0 4-1"/><circle cx="12" cy="5" r="1.3"/>',bungee:'<circle cx="14" cy="18.5" r="2"/><path d="M3 3c2 8 7-1 10 5l1 5m-7-2 7 3 7-3M13 8l3-5"/>',route:'<circle cx="5" cy="17" r="2.6"/><circle cx="19" cy="6" r="2.6"/><path d="M8 17h9a3 3 0 0 0 0-6H7a2.5 2.5 0 0 1 0-5h9"/>',trophy:'<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H3v1a5 5 0 0 0 4.8 5M17 6h4v1a5 5 0 0 1-4.8 5M12 15v5m-4 1h8"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',gear:'<path d="M10 2h4l.8 2.4 2 .9 2.4-1 2.1 3.6-1.9 1.9v4.4l1.9 1.9-2.1 3.6-2.4-1-2 .9L14 22h-4l-.8-2.4-2-.9-2.4 1-2.1-3.6 1.9-1.9V9.8L2.7 7.9l2.1-3.6 2.4 1 2-.9z"/><circle cx="12" cy="12" r="3.3"/>',full:'<path d="M3 9V4h5m8 0h5v5m0 6v5h-5M8 20H3v-5"/>',pin:'<path d="M19.5 10C19.5 15 12 22 12 22S4.5 15 4.5 10a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="10" r="2.5"/>',height:'<path d="M3 3h18M3 21h18M12 6v12m-3-9 3-3 3 3m-6 6 3 3 3-3"/>',wind:'<path d="M2 8h9a3 3 0 1 0-3-3M3 12h16a3 3 0 1 0-3-3M2 16h11a3 3 0 1 1-3 3"/>',time:'<circle cx="12" cy="14" r="8"/><path d="M10 2h4m-2 0v3m6 3 2-2m-8 4v4l2 1"/>',go:'<path d="m5 5 7 7-7 7m8-14 7 7-7 7" stroke-width="3" stroke-linejoin="miter" stroke-linecap="square"/>',keys:'<rect x="1" y="5" width="22" height="14" rx="2"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.4h8"/>',left:'<path d="M15 5l-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',check:'<path d="m4 12 5 5L20 6"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11H2V8z"/><circle cx="12" cy="13" r="3.5"/>',waves:'<path d="M2 7q2 3 5 0 2 3 5 0 2 3 5 0 2 3 5 0M2 12q2 3 5 0 2 3 5 0 2 3 5 0 2 3 5 0M2 17q2 3 5 0 2 3 5 0 2 3 5 0 2 3 5 0"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',play:'<path d="M6 4v16l13-8Z" fill="currentColor"/>',replay:'<path d="M3 4v6h6M3 10a9 9 0 1 1 .4 6"/><path d="M11 9v6l4-3z" fill="currentColor"/>'},ln=e=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+Q0[e]+"</svg>";var zi=e=>globalThis.vertigoImages?.[e]??e;var cn=e=>document.getElementById(e),Ve=(e,t)=>{cn(e).textContent!==String(t)&&(cn(e).textContent=t)},qh=[["mxL","KeyA"],["mxR","KeyD"],["mxGas","KeyW"],["mxBrake","KeyS"],["mxPop","Space"]];function yd(e){cn("backdrop").insertAdjacentHTML("beforeend",e.map(t=>'<img data-src="moto/'+t.id+'.png" alt="">').join("")),cn("hud").insertAdjacentHTML("beforeend",`
 <div id="mx">
  <div id="mxProgress"><strong id="mxDist"></strong> <span id="mxFinish"></span><div id="mxRail"></div></div>
  <div id="mxReply"></div>
  <div id="mxGauge"><div><strong id="mxSpeed"></strong><span>km/h</span><b id="mxGear"></b></div>
   <div id="mxMeter"><i></i></div>
   <div id="mxSurface"></div>
   <strong id="mxTime"></strong> s<div id="mxLimit"></div>
  </div>
  <div id="mxNotes"><svg viewBox="0 0 130 180" aria-label="\u524D\u65B9\u4E00\u767E\u7C73\u8DEF\u7EBF">
   <path id="mxPath" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>
   <path id="mxLine" stroke="#ff772d" stroke-width="4" fill="none" stroke-linecap="round"/>
   <g id="mxSigns"></g><path id="mxHere" fill="#44ffde" stroke="#06142a" stroke-width="2" d="M0 -10L8 8 0 5 -8 8Z"/>
  </svg><span id="mxChecks"></span></div>
  <div class="lower" id="mxHelp">
   <div id="mxCue"></div>
   <div class="controls"><button id="mxL">A</button><button id="mxR">D</button>\u8F6C\u5411
    <button id="mxGas">W</button><span id="mxForward">\u6CB9\u95E8</span><button id="mxBrake">S</button><span id="mxBack">\u5239\u8F66</span>
    <button id="mxPop">\u7A7A\u683C</button>\u538B\u7C27\u8D77\u8DF3</div>
  </div>
 </div>`)}function _d(e){Ve("discipline","MOTOCROSS"),Ve("sportTitle","\u8D8A\u91CE\u6469\u6258\u8F66"),Ve("heightLabel","\u8D5B\u9053\u957F\u5EA6"),Ve("midLabel","\u98DE\u5761\u6570\u91CF"),Ve("midUnit","\u5904"),Ve("siteLabel","\u9009\u62E9\u8D5B\u9053"),cn("heightLabel").previousElementSibling.innerHTML=ln("route"),cn("midLabel").previousElementSibling.innerHTML=ln("moto"),cn("wind").previousElementSibling.innerHTML="<i>"+ln("time")+"</i>\u76EE\u6807\u65F6\u95F4",cn("wind").nextElementSibling.textContent="s",document.querySelectorAll(".pickerTitle button").forEach((t,n)=>t.setAttribute("aria-label",(n?"\u4E0B\u4E00\u6761":"\u4E0A\u4E00\u6761")+"\u8D5B\u9053")),cn("sites").innerHTML=e.map((t,n)=>`<button data-action="site" data-id="${n}" style="--pic:url(${zi("moto/"+t.id+".png")})" class="site"><i>${ln("check")}</i>${t.name}<small>${t.length} m</small></button>`).join("")}function Md(e){let t=Array.from({length:111},(s,o)=>Hh(e,e.length*o/110)),n=Math.max(...t),i=n-Math.min(...t),r=t.map((s,o)=>o+" "+(2+(n-s)/i*18).toFixed(1)).join("L");cn("runInfo").firstChild.innerHTML='<path d="M'+r+'" fill="none" stroke="#ff773c" stroke-width="2"/>',cn("runInfo").lastChild.textContent=e.theme+"\u3000\xB7\u3000"+e.surface+"\u8DEF\u6BB5\u3000\xB7\u3000\u843D\u5DEE "+e.drop+" m",Ve("height",e.length),Ve("fall",e.jumps.length),Ve("wind",e.goal)}var bd="W \u52A0\u901F\uFF0CS \u5239\u8F66\uFF0CA / D \u8F6C\u5411\u3002\u6309\u7BAD\u5934\u7ED5\u8FC7\u8DEF\u969C\uFF0C\u5761\u9876\u524D 11 \u7C73\u53EF\u6309\u7A7A\u683C\u538B\u7C27\u3002\u7A7A\u4E2D\u677E\u6CB9\u95E8\uFF0C\u8F7B\u6309 S \u62AC\u5934\u3001W \u538B\u4F4E\uFF0C\u5C3D\u91CF\u8BA9\u53CC\u8F6E\u540C\u65F6\u7740\u5730\u3002",Sd=`
 <div class="row"><div><kbd>\u7A7A\u683C</kbd> \u53D1\u8F66</div><span>\u4E5F\u53EF\u6309 W \u53D1\u8F66\uFF0C\u677E\u5F00\u6ED1\u884C\uFF0CS \u5239\u8F66</span></div>
 <div class="row"><div><kbd>A</kbd><kbd>D</kbd> \u8F6C\u5411</div><span>\u5165\u5F2F\u524D\u51CF\u901F\uFF0C\u671D\u7BAD\u5934\u65B9\u5411\u7ED5\u8FC7\u8DEF\u969C</span></div>
 <div class="row"><div><kbd>\u7A7A\u683C</kbd> \u538B\u7C27</div><span>\u5761\u9876\u524D 11 \u7C73\u70B9\u6309\uFF0C\u5E73\u7A33\u843D\u5730\u53EF\u52A0\u901F</span></div>
 <div class="row"><div><kbd>W</kbd><kbd>S</kbd> \u7A7A\u4E2D\u8C03\u59FF</div><span>W \u538B\u4F4E\u8F66\u5934\uFF0CS \u62AC\u5934\uFF0C\u53CC\u8F6E\u8D34\u5761\u843D\u5730</span></div>
 <div class="row"><div><kbd>C</kbd> \u955C\u5934</div><span>\u62D6\u52A8\u73AF\u987E\u3000Esc \u6682\u505C\u3000R \u91CD\u6765</span></div>
 <p>\u53F3\u4FA7\u663E\u793A\u524D\u65B9 100 \u7C73\u3002\u9752\u8272\u6A2A\u7EBF\u662F\u98DE\u5761\uFF0C\u6A59\u8272\u7BAD\u5934\u6307\u5411\u8DEF\u969C\u7684\u901A\u884C\u4FA7\u3002\u51B2\u51FA\u8D5B\u9053\u3001\u649E\u4E0A\u8DEF\u969C\u6216\u843D\u5730\u5931\u8861\u4F1A\u505C\u8F66\u590D\u4F4D\uFF0C\u8BA1\u65F6\u7EE7\u7EED\u3002</p>
 <p>\u5728\u9650\u65F6\u5185\u51B2\u7EBF\u5373\u5B8C\u8D5B\u3002\u8FBE\u5230\u76EE\u6807\u65F6\u95F4\u3001\u5168\u7A0B\u96F6\u5931\u8BEF\u4E14\u81F3\u5C11\u4E03\u6210\u98DE\u5761\u5E73\u7A33\u843D\u5730\u53EF\u83B7 S \u7EA7\u3002</p>`;function wd(e){Ve("action","\u53D1\u8F66"),Ve("readyHint","\u6309\u4F4F W \u52A0\u901F\u3000\xB7\u3000A / D \u8F6C\u5411\u3000\xB7\u3000S \u5239\u8F66\u3000\xB7\u3000\u9650\u65F6 "+e.limit+" \u79D2"),Ve("mxFinish","/ "+e.length+" m"),cn("mxRail").innerHTML="<b></b>"+e.checks.map(t=>'<i style="left:'+100*t/e.length+'%"></i>').join("")}function tg(e){let{site:t,d:n}=e,i=a=>65+ze(t,a)*1.86,r=a=>158-(a-n)*1.43,s=[];for(let a=0;a<=100;a+=4){let l=Math.min(t.length,n+a);if(s.push(i(l).toFixed(1)+" "+r(l).toFixed(1)),l===t.length)break}for(let a of["mxPath","mxLine"])cn(a).setAttribute("d","M"+s.join("L"));cn("mxHere").setAttribute("transform","translate("+(i(n)+e.offset*2.9)+" 158)");let o=[];for(let a of t.jumps)a>=n&&a<n+100&&o.push(`<path stroke="#00fddc" stroke-width="5" d="M${i(a)-12} ${r(a)}h24"/>`);for(let[a,l]of t.gates)a>=n&&a<n+100&&o.push(`<path transform="translate(${i(a)} ${r(a)}) scale(${l} 1)" d="M-12 -4H0V-10L13 0 0 10V4H-12Z" fill="#ff6718" stroke="#fff" stroke-width="2"/>`);cn("mxSigns").innerHTML=o.join("")}function eg(e){let{site:t,d:n,air:i,speed:r,offset:s}=e,o=t.gates[e.gate],a=t.jumps[e.next]-n;if(e.reset)return"\u6309\u4F4F W \u91CD\u65B0\u52A0\u901F";if(i)return"\u817E\u7A7A "+i.toFixed(2)+" s\u3000\xB7\u3000"+(e.pitch<-.27?"\u8F7B\u6309 S \u62AC\u5934":e.pitch>.3?"\u8F7B\u6309 W \u538B\u4F4E":"\u677E\u5F00\u6CB9\u95E8\uFF0C\u51C6\u5907\u843D\u5730");if(r<10)return"\u6309\u4F4F W \u52A0\u901F";if(Math.abs(s)>t.width*.78)return s>0?"\u2190\u3000A \u8FDC\u79BB\u53F3\u4FA7\u8DEF\u80A9":"D \u8FDC\u79BB\u5DE6\u4FA7\u8DEF\u80A9\u3000\u2192";if(a<=11)return e.boost?"\u5DF2\u538B\u7C27\u3000\xB7\u3000\u817E\u7A7A\u540E\u677E\u5F00\u6CB9\u95E8":"\u7A7A\u683C\u3000\u538B\u7C27\u8D77\u8DF3";if(o&&o[0]-n<58&&!(a<o[0]-n))return(o[1]>0?"D\u3000\u5411\u53F3\u7ED5\u884C\u3000\u2192":"\u2190\u3000\u5411\u5DE6\u7ED5\u884C\u3000A")+"\u3000"+Math.ceil(o[0]-n)+" m";if(a<52)return"\u98DE\u5761\u3000"+Math.ceil(a)+" m\u3000\xB7\u3000\u63A5\u8FD1\u5761\u9876\u65F6\u6309\u7A7A\u683C";let l=nl(t,n+16);return Math.abs(l)>.011?(l>0?"\u53F3\u6025\u5F2F\u3000\u2192":"\u2190\u3000\u5DE6\u6025\u5F2F")+"\u3000\xB7\u3000\u5165\u5F2F\u51CF\u901F":tr(t,n)?t.surface+"\u8DEF\u6BB5\u3000\xB7\u3000\u5C0F\u5E45\u8F6C\u5411":t.length-n<95?"\u51B2\u523A\u3000\xB7\u3000\u7EC8\u70B9 "+Math.ceil(t.length-n)+" m":"\u76EE\u6807\u65F6\u95F4\u3000"+t.goal+" s"}function Td(e,t){let{site:n,t:i,d:r,air:s}=e;Ve("phase",t==="ready"?"\u51C6\u5907\u53D1\u8F66":t==="replay"?"\u7CBE\u5F69\u56DE\u653E":e.reset?"\u590D\u4F4D\u4E2D":s?"\u817E\u7A7A":"\u8D8A\u91CE\u8BA1\u65F6\u8D5B"),Ve("mxDist",Math.floor(r)),cn("mxRail").firstChild.style.width=100*r/n.length+"%",Ve("mxTime",i.toFixed(2)),Ve("mxLimit","\u9650\u65F6 "+n.limit+" s"),Ve("mxSpeed",Math.round(e.speed)),Ve("mxGear",e.gear),cn("mxMeter").firstChild.style.width=Math.min(100,e.rpm/94)+"%",Ve("mxSurface",s?"\u817E\u7A7A "+s.toFixed(2)+" s":tr(n,r)?n.surface+" \xB7 \u4F4E\u6293\u5730\u529B":"\u786C\u571F"),Ve("mxChecks","\u8BA1\u65F6\u70B9\u3000"+e.sector+" / "+n.checks.length),Ve("mxReply",e.until>i?e.note:""),cn("mx").classList.toggle("hit",!!e.reset),cn("mx").classList.toggle("pop",!s&&n.jumps[e.next]-r<=11),Ve("mxCue",eg(e)),Ve("mxForward",s?"\u538B\u4F4E":"\u6CB9\u95E8"),Ve("mxBack",s?"\u62AC\u5934":"\u5239\u8F66"),tg(e)}function Ad(e,t,n){let i=t?"\u4E2A\u4EBA\u65B0\u7EAA\u5F55"+(n?"\u3000\u2212"+(n-e.t).toFixed(2)+" s":""):n?"\u6700\u4F73 "+n.toFixed(2)+" s":"\u5C1A\u672A\u5B8C\u8D5B",r=[["\u6781\u901F",Math.round(e.peak),"km/h"],["\u6700\u957F\u817E\u7A7A",e.bestAir.toFixed(2),"s"],["\u5E73\u7A33\u843D\u5730",e.clean+" / "+e.site.jumps.length,""],["\u987A\u5229\u7ED5\u969C",e.cleared+" / "+e.site.gates.length,""],["\u5931\u8BEF",e.faults,"\u6B21"]],s=e.cleared<e.site.gates.length?"\u5728\u8DEF\u969C\u524D\u63D0\u524D\u53D8\u7EBF\uFF0C\u5411\u7BAD\u5934\u6307\u5411\u7684\u4E00\u4FA7\u7ED5\u884C\u3002":e.clean<e.site.jumps.length?"\u817E\u7A7A\u540E\u677E\u5F00\u6CB9\u95E8\uFF0C\u8F66\u5934\u4E0B\u6C89\u65F6\u77ED\u6309 S\uFF0C\u5E73\u7A33\u843D\u5730\u80FD\u4FDD\u7559\u901F\u5EA6\u3002":"\u8BD5\u7740\u5728\u5761\u9876\u524D\u70B9\u6309\u7A7A\u683C\u538B\u7C27\uFF0C\u5E73\u7A33\u843D\u5730\u540E\u80FD\u83B7\u5F97\u77ED\u6682\u52A0\u901F\u3002";return`<div class="total"><strong>${e.t.toFixed(2)}</strong><span>\u79D2\u3000\u76EE\u6807 ${e.site.goal} s<small>${i}</small></span><em>${rl(e).grade}</em></div>
 <div class="results">${r.map(([o,a,l])=>`<div>${o}<strong>${a} <small>${l}</small></strong></div>`).join("")}</div>
 <p>${e.won?"\u5168\u7A0B "+e.site.length+" \u7C73\u3002":"\u5DF2\u5B8C\u6210 "+Math.floor(e.d)+" \u7C73\u3002"}${s}</p>`}var{hypot:sl,sin:Yh,cos:Ed,abs:ol,round:Oo,PI:Zh}=Math;function $h(e,t,n,i,r,s,o,a,l,c){return{sky:!0,id:e,name:t,country:n,rank:i,height:r,wind:s,x:o,d:a,radius:l,band:c,level:["","\u5165\u95E8","\u8FDB\u9636","\u4E13\u5BB6"][i],goal:i+1}}var Cd=[$h("lagoon","\u78A7\u6D77\u73AF\u7901","\u6590\u6D4E",1,1100,1.8,57,334,65,58),$h("glacier","\u51B0\u5DDD\u6E56\u8C37","\u65B0\u897F\u5170",2,1480,-4.2,-66,379,47,46),$h("dunes","\u8D64\u91D1\u6C99\u6D77","\u7EB3\u7C73\u6BD4\u4E9A",3,1870,6.8,138,451,34,35)],Wr=265,Kh=390,ng=160,Jh=8,ig=1.45,al=e=>ol(e.y-Wr)<=e.site.band;function jh(e,t=0){return{site:e,seed:t,n:0,t:0,x:0,y:e.height,z:0,height:e.height,vx:0,vy:0,vz:0,wind:e.wind,load:1,speed:0,peakV:0,roll:0,yaw:0,pitch:0,spin:0,trick:0,dir:0,lastDir:0,rolls:0,chain:0,opened:0,openAt:0,opening:0,auto:!1,unstable:!1,initialSink:0,brake:0,flare:0,impact:0,dist:sl(e.x,e.d),landed:!1,end:!1,reason:""}}function zo(e,t=0,n=0,i=0){if(e.end)return;let{site:r,vx:s,vy:o,vz:a}=e,l=e.t=++e.n*ut,c=e.seed*1.754;if(e.wind=r.wind*(.81+.24*Yh(.64*l+c)+.19*Yh(1.29*l-c)+.13*Ed(e.y*.021)),e.opened)i===1&&!e.brake&&e.y<=Jh&&e.opening===1&&(e.brake=l);else if(i===1&&e.y<=Kh||e.y<=ng?(e.opened=l,e.openAt=e.y,e.initialSink=-e.vy,e.auto=i!==1,e.unstable=!!e.trick,e.trick=0,e.spin-=Oo(e.spin/(2*Zh))*2*Zh):ol(i)===2&&!e.trick&&l>.65&&(e.trick=l,e.dir=i/2),e.trick){let d=(l-e.trick)/ig;e.spin=-e.dir*2*Zh*X(0,1,d),d>=1&&(e.lastDir!==e.dir&&e.chain++,e.rolls++,e.lastDir=e.dir,e.spin=0,e.trick=0)}let h=e.opening=e.opened?X(0,2.65,l-e.opened):0;e.opened&&(e.spin*=1-ut*6);let u=l-e.brake;e.flare=e.brake?X(0,.51,u)*(1-X(1.18,2.03,u)):0;let f=X(.21,2,l)*(e.trick?.28:1)*(1-.75*e.flare);if(e.roll+=(t*f-e.roll)*ut*ct(3.7,2.68,h),e.pitch+=(n*f-e.pitch)*ut*3.16,e.yaw=e.roll*(.32+.61*h),e.opened){let d=6.8+.44*e.pitch+.61*e.roll*e.roll-4.08*e.flare;e.vy=h===1?-d:-ct(e.initialSink,d,h)}else{let d=56+6*e.pitch+3*ol(e.roll)+(e.trick?7:0);e.vy-=ut*9.81*(1-(o/d)**2)}let p=(11+7.9*e.pitch)*(1-.66*e.flare),g=ct(e.roll*11.7,Yh(e.yaw)*12.6,h)+e.wind*(.7+.12*h),x=ct(3.65+9*e.pitch,p*Ed(e.yaw),h);e.vx+=ut*(g-s)*ct(1.13,2.32,h),e.vz+=ut*(-x-a)*ct(1.28,2.32,h),e.load=sl(e.vx-s,e.vy-o+9.81*ut,e.vz-a)/(9.81*ut),e.speed=sl(e.vx,e.vy,e.vz)*3.6,e.peakV=Math.max(e.speed,e.peakV);let m=Math.min(ut,e.y/-e.vy);e.x+=m*e.vx,e.z+=m*e.vz,e.y=e.height=Math.max(0,e.y+ut*e.vy),e.dist=sl(r.x-e.x,r.d+e.z),(e.y<=0||e.dist>570)&&(e.end=!0,e.landed=e.y===0&&e.dist<=r.radius,e.impact=-e.vy,e.reason=e.y>0?"\u98DE\u51FA\u8DF3\u533A":e.landed?e.dist<5?"\u547D\u4E2D\u9776\u5FC3":"\u5B9A\u70B9\u7740\u9646":"\u504F\u79BB\u9776\u533A")}function Rd(e){let t={...e};for(;!t.end;){let n=t.opened?!t.brake&&t.y<=4.4:t.y<=Wr;zo(t,0,0,n?1:0)}return{dx:e.site.x-t.x,dz:e.site.d+t.z,miss:t.dist}}function Qh(e){let t=Oo(200*Mt(e.chain/e.site.goal)),n=e.auto||!e.opened?0:Oo(200*Mt(1-Math.max(0,ol(e.openAt-Wr)-e.site.band)/80)*(e.unstable?.45:1)),i=e.landed?Oo(450*Mt(1-.9*Math.max(0,e.dist-2)/e.site.radius)):0,r=e.landed?Oo(150*Mt((6.31-e.impact)/3.32)):0,s=t+n+i+r;return{moves:t,timing:n,landing:i,brake:r,points:s,grade:e.landed?s>=900?"S":s>=750?"A":s>=570?"B":s>=400?"C":"D":"\u2014"}}var gn=e=>document.getElementById(e),Gn=(e,t)=>{gn(e).textContent!==t&&(gn(e).textContent=t)},tu=e=>Math.round(Math.abs(e))+" m",eu=[["rollLeft","KeyQ"],["rollRight","KeyE"]],Id=`
 <div class="row"><div><kbd>\u7A7A\u683C</kbd> \u8DC3\u51FA\u8231\u95E8</div><span>\u5411\u6A59\u8272\u9776\u533A\u9760\u8FD1</span></div>
 <div class="row"><div><kbd>Q</kbd><kbd>E</kbd> \u5DE6\u53F3\u7FFB\u6EDA</div><span>\u4EA4\u66FF\u5B8C\u6210\u6574\u5468\u7FFB\u6EDA\uFF0C\u6700\u9AD8 200 \u5206</span></div>
 <div class="row"><div><kbd>\u7A7A\u683C</kbd> \u5F00\u4F1E</div><span>\u5728\u7EFF\u8272\u533A\u5E73\u7A33\u5F00\u4F1E\uFF0C\u6700\u9AD8 200 \u5206</span></div>
 <div class="row"><div><kbd>A</kbd><kbd>D</kbd> \u5DE6\u53F3\u4FEE\u6B63</div><span>W \u98DE\u8FDC\u4E9B\uFF0CS \u98DE\u8FD1\u4E9B\uFF0C\u4E5F\u53EF\u7528\u65B9\u5411\u952E</span></div>
 <div class="row"><div><kbd>\u7A7A\u683C</kbd> \u7740\u9646\u51CF\u901F</div><span>\u51FA\u73B0\u51CF\u901F\u63D0\u793A\u540E\u6309\u4E00\u6B21\uFF0C\u6700\u9AD8 150 \u5206</span></div>
 <p>\u9776\u5FC3\u5360 450 \u5206\u3002\u5DE6\u4E0B\u767D\u70B9\u4EE3\u8868\u677E\u5F00\u65B9\u5411\u952E\u540E\u7684\u9884\u8BA1\u843D\u70B9\uFF0C\u6309\u63D0\u793A\u628A\u70B9\u79FB\u5230\u4E2D\u5FC3\u3002\u9884\u6D4B\u5047\u8BBE\u5728\u7EFF\u533A\u4E2D\u6BB5\u5F00\u4F1E\u5E76\u5728\u6700\u540E\u4E00\u6B21\u63D0\u793A\u65F6\u51CF\u901F\u3002\u843D\u5728\u5916\u5708\u5185\u624D\u8BA1\u5165\u4E2A\u4EBA\u6700\u4F73\u3002</p>
 <p>C \u5207\u955C\u5934\u3000Esc \u6682\u505C\u3000R \u91CD\u8BD5\u3000M \u9759\u97F3\u3000F \u5168\u5C4F\u3002\u6E38\u620F\u6709\u81EA\u52A8\u5F00\u4F1E\u8F85\u52A9\uFF0C\u573A\u666F\u548C\u53C2\u6570\u5747\u4E3A\u865A\u6784\uFF0C\u8BF7\u52FF\u7167\u505A\u3002</p>`,Pd="Q / E \u4EA4\u66FF\u7FFB\u6EDA\uFF0C\u8FDB\u5165\u7EFF\u8272\u9AD8\u5EA6\u533A\u6309\u7A7A\u683C\u5F00\u4F1E\u3002A / D \u5DE6\u53F3\u4FEE\u6B63\uFF0CW \u98DE\u8FDC\u4E9B\uFF0CS \u98DE\u8FD1\u4E9B\u3002\u63A5\u8FD1\u5730\u9762\u65F6\u6309\u63D0\u793A\u518D\u6309\u4E00\u6B21\u7A7A\u683C\u51CF\u901F\u3002";function Ld(e){Gn("action","\u8DC3\u51FA\u8231\u95E8"),Gn("readyHint","\u7A7A\u4E2D\u4EA4\u66FF\u6309 Q / E \u7FFB\u6EDA\uFF0C\u8FDB\u5165\u7EFF\u8272\u9AD8\u5EA6\u533A\u518D\u6309\u7A7A\u683C\u5F00\u4F1E"),Gn("altLabel","\u8DDD\u5730\u9AD8\u5EA6"),Gn("timeLabel","\u8DF3\u4F1E\u65F6\u95F4"),gn("course").hidden=!1,gn("gates").innerHTML="<i></i>".repeat(e.goal),As=null}function Dd(e,t,n,i){if(t==="Space")if(!e.opened&&e.y>Kh)i("\u7B49\u5F85\u9AD8\u5EA6\u5C3A\u8FDB\u5165\u7EFF\u8272\u533A",1.22);else if(e.opened&&e.y>Jh)i("\u63A5\u8FD1\u5730\u9762\u65F6\u518D\u51CF\u901F",1.14);else return 1;else if(!e.opened&&!e.trick&&n!==1&&(t==="KeyQ"||t==="KeyE"))if(e.t<=.65)i("\u79BB\u5F00\u673A\u8EAB\u540E\u518D\u7FFB\u6EDA",.85);else return t==="KeyQ"?-2:2;return n}function Ud(e,t,n,i,r,s){let{chain:o,rolls:a,opened:l,brake:c,y:h}=e,u=al(e);zo(e,t,n,i),e.rolls>a&&(s(o===e.chain?"\u6362\u4E00\u4E2A\u65B9\u5411\u7FFB\u6EDA":(e.lastDir>0?"\u53F3":"\u5DE6")+"\u7FFB\u6EDA\u3000360\xB0",1.05),r.tone(460,o===e.chain?300:860,.12,.34)),!u&&al(e)&&!e.opened&&(r.tone(740,925,.17,.26),r.tone(925,1100,.15,.33,.17)),!l&&e.opened&&(r.tone(218,42,.68,1.52),r.tone(92,37,.42,.54,.71),s(e.auto?"\u8F85\u52A9\u5F00\u4F1E":e.unstable?"\u7FFB\u6EDA\u4E2D\u5F00\u4F1E":u?"\u7CBE\u51C6\u5F00\u4F1E":"\u964D\u843D\u4F1E\u5C55\u5F00",1.42)),h>6&&e.y<=6&&r.tone(681,901,.19,.33),!c&&e.brake&&r.tone(347,134,.14,.51)}var As;function Nd(e,t,n,i){let{site:r,t:s,y:o,wind:a,opening:l,opened:c,chain:h,brake:u}=e,f=r.goal,p=t==="ready",g=t==="fly",x=al(e),m=p?"\u8231\u95E8\u5F85\u547D":s<1.75?"\u79BB\u5F00\u76F4\u5347\u673A":c?l<1?"\u4F1E\u8863\u5C55\u5F00":u?"\u7740\u9646\u51CF\u901F":"\u64CD\u4F1E\u6ED1\u884C":e.trick?"\u7A7A\u4E2D\u7FFB\u6EDA":"\u81EA\u7531\u843D\u4F53";Gn("phase",t==="replay"?"\u56DE\u653E \xB7 "+m:m),Gn("checkpoint",p?"\u5B9A\u70B9\u8DF3\u4F1E\u3000\xB7\u3000\u9776\u533A\u534A\u5F84 "+tu(r.radius):c?"\u8DDD\u9776\u5FC3\u3000"+e.dist.toFixed(1)+" m":"\u4EA4\u66FF\u7FFB\u6EDA\u3000"+Math.min(h,f)+" / "+f),gn("gates").hidden=!!c||p;for(let[L,N]of Array.from(gn("gates").children).entries()){let G=L<h?"hit":L===h?"current":"";N.className!==G&&(N.className=G)}let d=gn("ruler"),b=c?Math.max(30,Math.min(e.openAt,o*1.4)):r.height;d.firstElementChild.style.top=Mt(1-o/b)*100+"%",d.style.setProperty("--green",(1-(c?6:Wr+r.band)/b)*100+"%"),d.style.setProperty("--band",(c?3:2*r.band)/b*100+"%");let _="\u4FA7\u98CE  "+(a>0?"\u2192  ":"\u2190  ")+Math.abs(a).toFixed(1)+" m/s";if(Gn("steering",c?"\u4E0B\u964D  "+(-e.vy).toFixed(1)+" m/s\u3000\xB7\u3000"+_:_),gn("skyMap").hidden=!g||s<1.75,Gn("toast",g&&s<i?n:""),!g)return;gn("spinCommands").hidden=!!c,Gn("pitchDown","\u524D\u8FDB"),Gn("pitchUp","\u51CF\u901F"),Gn("deployLabel",c?"\u7740\u9646\u51CF\u901F":"\u5F00\u4F1E"),gn("deploy").hidden=gn("deployLabel").hidden=!!u;let y=c?o<=6:x||o<Wr;gn("deploy").classList.toggle("go",y),gn("rollLeft").classList.toggle("go",!e.trick&&e.lastDir===1&&h<f),gn("rollRight").classList.toggle("go",!e.trick&&e.lastDir===-1&&h<f),(!As||e.n-As.n>=8||As.n>e.n)&&(As={n:e.n,...Rd(e)});let{dx:S,dz:T,miss:A}=As,E=Math.max(1.52*r.radius,A*1.12),M=gn("impactDot");M.style.left=50-50*S/E+"%",M.style.top=50+50*T/E+"%",gn("landingRing").style.width=100*r.radius/E+"%",gn("skyMap").classList.toggle("aligned",A<=r.radius),Gn("deviation","\u9884\u8BA1\u504F\u5DEE  "+A.toFixed(1)+" m");let v=[];Math.abs(S)>2.5&&v.push((S>0?"D \u5411\u53F3 ":"A \u5411\u5DE6 ")+tu(S)),Math.abs(T)>2.5&&v.push((T>0?"W \u524D\u8FDB ":"S \u51CF\u901F ")+tu(T));let w=v.length?v.join("\u3000\xB7\u3000"):"\u5DF2\u5BF9\u51C6\u9776\u5FC3\u3000\u677E\u5F00\u65B9\u5411\u952E";Gn("correction",w);let R=w;c?l<1?R="\u4F1E\u8863\u5C55\u5F00\u4E2D":u?R="\u6B63\u5728\u51CF\u901F\u3000\xB7\u3000\u4E0B\u964D "+(-e.vy).toFixed(1)+" m/s":y?R="\u6309\u7A7A\u683C\u51CF\u901F\u7740\u9646":o<23&&(R="\u5373\u5C06\u7740\u9646\u3000\u51C6\u5907\u51CF\u901F"):y?R=x?"\u8FDB\u5165\u7EFF\u8272\u533A\u3000\u6309\u7A7A\u683C\u5F00\u4F1E":"\u7ACB\u5373\u6309\u7A7A\u683C\u5F00\u4F1E":o<Wr+r.band+154?R="\u505C\u6B62\u7FFB\u6EDA\u3000\u51C6\u5907\u5F00\u4F1E":e.trick?R="\u7FFB\u6EDA\u4E2D\u3000\u7B49\u5F85\u8EAB\u4F53\u56DE\u6B63":h<f?R=e.lastDir?"\u6309 "+(e.lastDir>0?"Q \u5411\u5DE6":"E \u5411\u53F3")+" \u7FFB\u6EDA\u4E00\u5468":"\u6309 Q \u6216 E \u5B8C\u6210\u7B2C\u4E00\u6B21\u7FFB\u6EDA":R="\u7FFB\u6EDA\u76EE\u6807\u8FBE\u6210\u3000\xB7\u3000"+w,Gn("advice",R),gn("advice").classList.toggle("alert",y&&!u)}function Fd(e,t){let{moves:n,timing:i,landing:r,brake:s}=t,o=[["\u6700\u9AD8\u901F\u5EA6",Math.round(e.peakV),"km/h"],["\u5F00\u4F1E\u9AD8\u5EA6",e.opened?Math.round(e.openAt):"\u2014","m"],["\u843D\u70B9\u504F\u5DEE",e.y?"\u2014":e.dist.toFixed(1),"m"],["\u7740\u9646\u4E0B\u964D\u7387",e.y?"\u2014":e.impact.toFixed(1),"m/s"]],a=[["\u4EA4\u66FF\u7FFB\u6EDA",n,200],[e.auto?"\u8F85\u52A9\u5F00\u4F1E":"\u5F00\u4F1E\u65F6\u673A",i,200],["\u5B9A\u70B9\u7CBE\u5EA6",r,450],["\u7740\u9646\u51CF\u901F",s,150]],l=e.auto?"\u5728\u7EFF\u8272\u533A\u6309\u7A7A\u683C\u4E3B\u52A8\u5F00\u4F1E\uFF0C\u4E89\u53D6\u66F4\u591A\u64CD\u4F1E\u65F6\u95F4\u3002":e.landed?e.unstable?"\u7B49\u7FFB\u6EDA\u5B8C\u6210\u3001\u8EAB\u4F53\u56DE\u6B63\u540E\u518D\u5F00\u4F1E\u3002":s<120?"\u63A5\u8FD1\u5730\u9762\u65F6\uFF0C\u7B49\u6A59\u8272\u51CF\u901F\u63D0\u793A\u4EAE\u8D77\u518D\u6309\u7A7A\u683C\u3002":n<200?"\u8BD5\u8BD5\u5DE6\u53F3\u4EA4\u66FF\u7FFB\u6EDA\uFF0C\u8FDE\u7EED\u540C\u5411\u7FFB\u6EDA\u4E0D\u4F1A\u589E\u52A0\u52A8\u4F5C\u5206\u3002":r<380?"\u6309\u63D0\u793A\u8F7B\u70B9\u65B9\u5411\u952E\u4FEE\u6B63\u98CE\u504F\uFF0C\u767D\u70B9\u8D8A\u9760\u8FD1\u4E2D\u5FC3\u8D8A\u597D\u3002":"\u6F02\u4EAE\u7684\u5B9A\u70B9\u7740\u9646\uFF01\u70B9\u51FB\u9AD8\u5EA6\u66F2\u7EBF\uFF0C\u56DE\u770B\u5F00\u4F1E\u548C\u6700\u540E\u7684\u51CF\u901F\u3002":"\u770B\u5DE6\u4E0B\u65B9\u7684\u9884\u8BA1\u504F\u5DEE\uFF0C\u7528\u65B9\u5411\u952E\u628A\u767D\u70B9\u79FB\u5230\u9776\u5FC3\uFF0C\u677E\u5F00\u6309\u952E\u4FDD\u6301\u3002";return{info:o,meters:a,tip:l}}var lu={};J0(lu,{current:()=>Ke,onSide:()=>qr,run:()=>su,runScore:()=>au,runStep:()=>ou,streets:()=>ll,timeLimit:()=>kd,windowSize:()=>cl});var rg={V:"vault",S:"slide",L:"pass",R:"pass",G:"gap",WL:"wall",WR:"wall"},sg={vault:.64,slide:1.66,pass:2.5};function nu(e,t,n,i,r,s,o){let a=o.map(([l,c,h])=>{let u=rg[c],f=c.endsWith("L")?-1:c.endsWith("R")?1:0;return{kind:u,d:l,side:f,end:l+(h??sg[u]),hole:u==="gap"||u==="wall"}});return{park:!0,id:e,name:t,country:"\u9646\u5730 \xB7 \u4E34\u6E2F\u5E02",rank:n,level:["","\u5165\u95E8","\u8FDB\u9636","\u4E13\u5BB6"][n],length:i,pace:r,goal:s,obstacles:a}}var ll=[nu("port","\u6EE8\u6D77\u5929\u53F0",1,208,7.2,29,[[21,"V"],[44,"S"],[68,"G",3.2],[94,"R"],[115,"V"],[136,"G",3.7],[159,"S"],[180,"L"],[196,"V"]]),nu("yard","\u540A\u5854\u5DE5\u533A",2,296,7.85,38,[[19,"G",3.8],[40,"L"],[59,"V"],[77,"S"],[99,"WL",8.5],[126,"R"],[144,"G",4.3],[165,"S"],[183,"V"],[199,"L"],[222,"WR",9],[249,"V"],[265,"S"],[282,"G",4.4]]),nu("spire","\u4E91\u7AEF\u4E2D\u73AF",3,382,8.45,45,[[18,"R"],[34,"V"],[49,"G",4.5],[68,"S"],[86,"WL",9.2],[112,"R"],[128,"L"],[145,"G",5],[163,"V"],[179,"WR",9.7],[205,"S"],[220,"L"],[235,"V"],[250,"G",5.1],[270,"R"],[286,"S"],[303,"WL",9.6],[326,"V"],[341,"S"],[358,"G",5.25]])],kd=180;function su(e){return{site:e,t:0,n:0,d:0,x:0,y:0,v:0,vy:0,vx:0,speed:0,peakV:0,steps:0,i:0,chain:0,longest:0,faults:0,perfect:0,land:-1,move:"run",since:0,takeX:0,takeD:0,slide:0,buffer:0,edge:0,reason:"",event:"",lastClear:0,clean:!1,end:!1,won:!1}}var Ke=e=>e.site.obstacles[e.i],qr=(e,t)=>e.x*t.side>=(t.kind==="wall"?1.68:1.09);function cl(e,t){if(t.kind==="pass")return 10;if(t.kind==="slide")return 5.1;if(t.kind==="vault")return 4.8;let n=t.kind==="wall"?1.65:.995;return Mt(e.v*n-(t.end-t.d)-.12,0,4.5)}function Vi(e,t){e.move=t,e.since=e.t,e.takeX=e.x,e.takeD=e.d}function Xr(e,t){Vi(e,"miss"),e.reason=t,e.faults++,e.chain=0,e.event="miss",e.buffer=0,e.vx=e.v=e.speed=0}function iu(e,t){e.i++,e.chain++,e.longest=Math.max(e.longest,e.chain),e.lastClear=e.t,e.clean=t,t?e.perfect++:e.v*=.94,e.event="clear"}var ru=11.2;function ou(e,t=0,n=!1,i=!1,r=!1){if(e.end)return;if(e.t=++e.n*ut,e.event="",e.t>=kd){e.end=!0;return}let s=Ke(e),o=e.t-e.since;if(e.move==="miss"){o>=.92&&(e.d=Math.max(s.d-13,(e.site.obstacles[e.i-1]?.end??-2)+1),e.v=e.site.pace*.79,e.x=e.vy=e.y=e.slide=e.edge=0,e.land=-1,Vi(e,"run"),e.event="resume");return}i?e.buffer=.14:e.buffer=Math.max(0,e.buffer-ut);let a=s?s.d-e.d:1/0,l=e.move==="run";l&&e.buffer>0?(e.buffer=0,e.edge=0,e.slide=0,s?.kind==="vault"&&a<=5.4&&a>=.72?Vi(e,"vault"):s?.kind==="wall"&&qr(e,s)&&a<=cl(e,s)+.5?Vi(e,"wall"):(Vi(e,"jump"),e.y=0,e.vy=5.65),e.event=e.move):l&&n?(Vi(e,"slide"),e.event="slide"):e.move==="slide"&&!n&&o>.78&&!(s?.kind==="slide"&&a<1.45&&e.d<s.end+.3)&&Vi(e,"run"),e.slide=Mt(e.slide+(e.move==="slide"?8:-6)*ut);let c=e.site.pace+.15*Math.min(e.chain,5)+(r?1.35:0)-(e.move==="slide"?1.15:0);e.v+=Mt(c-e.v,-3*ut,6.9*ut),e.speed=e.v*3.6,e.peakV=Math.max(e.peakV,e.speed);let h=e.d;e.d+=ut*e.v,e.steps+=ut*(1.62+.216*e.v);let u=e.t-e.since;if(e.move!=="wall"){let f=Mt(t,-1,1)*(e.move==="jump"?2.45:5.15);e.vx+=(f-e.vx)*ut*13,e.x=Mt(e.x+ut*e.vx,-3.12,3.12)}if(e.move==="jump"){if(e.y+=e.vy*ut-ru*ut*ut/2,e.vy-=ru*ut,e.y<=0){if(s?.hole&&e.d>=s.d&&e.d<s.end)return Xr(e,"\u8D77\u8DF3\u8FC7\u65E9\uFF0C\u6CA1\u80FD\u843D\u4E0A\u5BF9\u5CB8");e.y=e.vy=0,e.land=e.t,Vi(e,"run"),e.event="land"}}else if(e.move==="wall"){let f=X(0,.31,u),p=Math.max(0,u-.91);if(e.x=ct(e.takeX,s.side*3.41,f)-s.side*2.7*p,e.y=1.14*X(0,.44,u)+p*(2.73-ru*p*.5),e.vx=p?-s.side*2.7:0,e.y<=0&&p){if(e.d<s.end)return Xr(e,"\u8E6C\u5899\u592A\u65E9\uFF0C\u7B49\u5230\u8D77\u8DD1\u6807\u7EBF");e.y=0,e.land=e.t,Vi(e,"run"),e.event="land"}}else if(e.move==="vault"){let f=s.d+.26,p=e.d<f?(e.d-e.takeD)/(f-e.takeD):1+(e.d-f)/2.62;e.y=.64*Math.sin(Math.PI*.5*Mt(p,0,2)),p>=2&&(e.y=0,e.land=e.t,Vi(e,"run"),e.event="land")}if(s)if(s.hole){if(e.d>=s.d&&e.d<s.end){if(e.move==="run"||e.move==="slide"){if(e.edge+=ut,e.edge>.105)return Xr(e,s.kind==="wall"?"\u5148\u8D34\u8FD1\u6807\u8BB0\u4FA7\uFF0C\u518D\u6309\u7A7A\u683C":"\u9519\u8FC7\u8FB9\u7F18\uFF0C\u5728\u6A59\u8272\u6807\u7EBF\u8D77\u8DF3")}else if(s.kind==="wall"&&e.move!=="wall")return Xr(e,"\u9760\u8FD1\u6807\u8BB0\u4FA7\u518D\u8D77\u8DF3\uFF0C\u501F\u5899\u8DE8\u8D8A")}e.d>=s.end&&e.move==="run"&&(e.edge=0,iu(e,e.takeD>=s.d-2.35&&e.takeD<=s.d+.12))}else if(e.d>=s.d-.18&&h<=s.end+.18){if(s.kind==="pass"&&!qr(e,s))return Xr(e,"\u6CBF\u7BAD\u5934\u79FB\u5230"+(s.side===1?"\u53F3":"\u5DE6")+"\u4FA7\u901A\u9053");if(s.kind==="slide"&&e.slide<.58)return Xr(e,"\u63D0\u524D\u6309\u4F4F S\uFF0C\u4ECE\u6A2A\u6881\u4E0B\u6ED1\u8FC7");if(s.kind==="vault"&&e.move!=="vault"&&e.y<.91)return Xr(e,"\u5728\u6A59\u8272\u6807\u7EBF\u6309\u7A7A\u683C\u7FFB\u8D8A");e.d>s.end+.18&&e.move!=="vault"&&iu(e,s.kind==="pass"?e.x*s.side>=1.72:s.kind==="slide"?e.takeD>=s.d-3.65:e.takeD>=s.d-3.6)}else s.kind==="vault"&&e.d>s.end+.18&&e.move==="run"&&iu(e,e.takeD>=s.d-3.6&&e.takeD<=s.d-1.7);e.d>=e.site.length&&(e.d=e.site.length,e.end=!0,e.won=!0,e.event="finish")}function au(e){let t=Math.round(e.t*100)/100,n=t-e.site.goal,i=e.won?n<=0&&!e.faults?"S":n<=2?"A":n<=9?"B":n<=22?"C":"D":"\u2014";return{time:t,grade:i,won:e.won,perfect:e.perfect,faults:e.faults,longest:e.longest,peak:e.peakV}}var Bd=[{id:"port",name:"\u6EE8\u6D77\u5929\u53F0",theme:"\u9636\u68AF\u5C4B\u9876 \xB7 \u8FDE\u7EED\u98DE\u964D",pace:7.2,goal:87,limit:245,sections:[["\u706F\u5854\u8D77\u70B9",[20,"V"],[17,"S"],[19,"G",7,3],[17,"R"],[14,"V"]],["\u89C2\u666F\u53F0",[21,"G",8,4],[18,"L"],[13,"S"],[17,"G",5.5],[16,"V"]],["\u8DE8\u6D77\u8FDE\u5ECA",[20,"S"],[15,"V"],[16,"G",9,6],[15,"G",7.5,3],[16,"R"]],["\u843D\u65E5\u7801\u5934",[20,"L"],[14,"G",8.6,5],[14,"S"],[13,"V"],[15,"G",10,7]],["\u6D77\u98CE\u9636\u68AF",[21,"G",8.7,4],[14,"G",10.1,6],[15,"S"],[12,"R"],[14,"G",10.6,8]],["\u6CBF\u5CB8\u51B2\u523A",[20,"V"],[13,"L"],[12,"R"],[14,"G",6.8],[14,"S"],[15,"G",10.8,7]],["\u9632\u6CE2\u5824",[21,"G",11.2,9],[15,"V"],[12,"S"],[14,"G",8.8,4],[13,"G",11.8,10],[15,"V"]]]},{id:"yard",name:"\u540A\u5854\u5DE5\u533A",theme:"\u79FB\u52A8\u540A\u7BB1 \xB7 \u4EA4\u66FF\u8E6C\u5899",pace:7.85,goal:119,limit:310,sections:[["\u9F99\u95E8\u540A",[19,"M"],[17,"V"],[18,"WL",10.8],[20,"S"],[15,"G",8.8,3]],["\u88C5\u5378\u533A",[21,"R"],[15,"M"],[16,"WR",11.7],[17,"V"],[15,"S"],[14,"L"]],["\u9AD8\u67B6\u8D70\u5ECA",[21,"WL",12.1],[18,"WR",12.3],[17,"M"],[14,"G",10.2,5],[15,"V"]],["\u94A2\u67B6\u6808\u9053",[20,"S"],[14,"M"],[14,"L"],[15,"WL",12.6],[16,"G",7.6],[13,"S"]],["\u53CC\u540A\u81C2",[20,"M"],[15,"M"],[16,"G",10.9,6],[14,"R"],[13,"WR",12.7],[16,"V"]],["\u5806\u573A\u897F\u4FA7",[20,"R"],[13,"L"],[14,"M"],[15,"WR",13],[17,"WL",12.8],[16,"S"]],["\u5854\u9876\u901F\u964D",[21,"G",11.7,7],[15,"S"],[13,"M"],[14,"V"],[14,"G",12.1,8]],["\u4F38\u7F29\u6865",[21,"WR",13.2],[16,"M"],[15,"WL",13.1],[15,"V"],[13,"S"],[14,"G",7.8]],["\u540A\u7D22\u7EC8\u6BB5",[21,"M"],[14,"WR",13.3],[17,"WL",13.5],[16,"M"],[14,"G",12.8,9],[14,"S"]]]},{id:"spire",name:"\u4E91\u7AEF\u4E2D\u73AF",theme:"\u9519\u4F4D\u7A84\u53F0 \xB7 \u6781\u9650\u8FDC\u8DF3",pace:8.45,goal:150,limit:390,sections:[["\u9713\u8679\u5165\u53E3",[19,"R"],[16,"PR",6.6,0,1.28],[17,"V"],[15,"PL",9.2,3,1.26],[16,"S"],[14,"G",7.9]],["\u9519\u5C42\u8857\u533A",[21,"PL",10.1,4,1.2],[16,"PR",7,0,1.2],[15,"L"],[14,"S"],[14,"G",11.9,7]],["\u5929\u9645\u8FDE\u6865",[21,"WR",12.8],[16,"PL",10,3,1.1],[16,"V"],[13,"S"],[15,"G",9.4],[15,"R"]],["\u4E1C\u4FA7\u697C\u7FA4",[21,"PR",11.2,5,1.1],[15,"PL",11.8,6,1.05],[14,"V"],[13,"G",8.5],[14,"S"],[14,"WL",13.4]],["\u7535\u6CE2\u5854",[21,"G",13.7,9],[14,"PR",7.6,0,1.08],[14,"L"],[12,"R"],[14,"PL",10.7,4,1.05],[13,"V"]],["\u7A7A\u4E2D\u82B1\u56ED",[21,"S"],[13,"WR",13.5],[16,"PL",12.2,6,1],[14,"PR",12.8,7,1],[14,"S"],[14,"G",9.5]],["\u98CE\u53E3",[21,"PL",8,0,1],[15,"PR",10.2,3,.96],[14,"V"],[13,"S"],[14,"G",14.4,10],[13,"L"]],["\u897F\u5854\u53CC\u5899",[20,"WL",13.7],[16,"WR",13.9],[16,"PL",8.1,0,.96],[14,"S"],[13,"V"],[14,"PR",13.4,8,.96]],["\u73BB\u7483\u6B65\u9053",[21,"G",9.6],[14,"V"],[13,"PL",11.5,5,.94],[14,"PR",8.2,0,.94],[14,"PL",12.6,7,.94],[14,"S"]],["\u5854\u5C16\u98DE\u964D",[21,"PR",13.6,8,.92],[14,"G",14.8,11],[14,"S"],[13,"WL",14],[16,"L"],[13,"G",9.7]],["\u6700\u540E\u4E00\u8DC3",[21,"PL",11.5,5,.9],[14,"PR",12.6,6,.9],[14,"V"],[13,"S"],[14,"WR",14.1],[16,"PL",15.1,12,.9],[14,"V"]]]}];var{current:cu,onSide:Od}=lu,ag={V:"vault",S:"slide",L:"pass",R:"pass",G:"gap",WL:"wall",WR:"wall",M:"load",PL:"pad",PR:"pad"},lg={vault:.64,slide:1.66,pass:2.5,load:2.4},Es=11.2,hl=5.65,cg=e=>(hl+Math.sqrt(hl*hl+2*Es*e))/Es;function hg({sections:e,...t},n){let i=n+1,r=[],s=[],o=0,a=0;for(let[c,...h]of e){let u=s.length?o+6:0;s.push({name:c,d:u,floor:a,i:r.length});for(let[f,p,g,x=0,m]of h){let d=o+f,b=ag[p],_=p.endsWith("L")?-1:p.endsWith("R")?1:0,y=["wall","gap","pad"].includes(b);o=d+(g??lg[b]),r.push({kind:b,d,end:o,side:_,hole:y,floor:a,drop:x,landing:a-x,section:s.length-1,radius:m,target:_*1.73,arc:b==="wall"?1.664:cg(x)}),a-=x}}let l=r.filter(c=>c.drop).map(c=>c.drop);return{...t,park:!0,version:2,country:"\u9646\u5730 \xB7 \u4E34\u6E2F\u5E02",rank:i,level:["","\u6311\u6218","\u9AD8\u96BE","\u4E13\u5BB6"][i],obstacles:r,checks:s,length:Math.ceil(o+17),totalDrop:-a,maxDrop:Math.max(...l),drops:l.length}}var Vd=Bd.map(hg);function uu(e){let t=su(e);return e.version?{...t,floor:0,section:0,bank:0,rollBank:0,rolls:0,hard:0,rollAt:-1,armed:!1,heldS:!1,checkpointAt:-1,resumeAt:-1,impactAt:-1}:t}var Vo=(e,t)=>1.92*Math.sin(t*1.46+e.d*.65);function Gd(e,t){let n=((t.end+t.d)*.5-e.d)/Math.max(e.v,e.site.pace);return Vo(t,e.t+n)>0?-1:1}var fu=e=>[0,.57,.47,.39][e.site.rank],du=e=>cu(e).arc-(e.t-e.since),Hd=(e,t)=>t?.kind==="gap"&&!t.drop&&t.end-t.d>=9?.58*Mt((e.v-9.2)/1.2):0,pu=(e,t)=>e.v*(t.arc+2*Hd(e,t)/Es)-(t.end-t.d);function mu(e,t){return e.site.version?t.kind==="pass"||t.kind==="load"?12:t.kind==="slide"?4.7:t.kind==="vault"?4.45:Mt(pu(e,t)-.08,0,4.45-.62*e.site.rank):cl(e,t)}function Gi(e,t){e.move=t,e.since=e.t,e.takeX=e.x,e.takeD=e.d}function er(e,t){Gi(e,"miss"),e.reason=t,e.faults++,e.chain=0,e.event="miss",e.buffer=0,e.vx=e.v=e.speed=0}function hu(e,t){e.i++,e.chain++,e.longest=Math.max(e.longest,e.chain),e.lastClear=e.t,e.clean=t,t?e.perfect++:e.v*=.94,e.event="clear"}function zd(e,t){if(e.d<t.end)return er(e,"\u8DDD\u79BB\u4E0D\u8DB3\uFF0C\u6309\u4F4F W\uFF0C\u9760\u8FD1\u8FB9\u7F18\u518D\u8DF3");if(t.kind==="pad"&&Math.abs(e.x-t.target)>t.radius)return er(e,"\u843D\u70B9\u504F\u79BB\uFF0C\u5148\u5BF9\u51C6\u9752\u8272\u7A84\u53F0\uFF0C\u7A7A\u4E2D\u5FAE\u8C03");if(t.drop>=6&&!e.armed)return er(e,"\u843D\u5730\u8FC7\u91CD\uFF0C\u7B49\u7FFB\u6EDA\u63D0\u793A\u53D8\u9752\u518D\u6309 S");let n=e.takeD>=t.d-2.25&&e.takeD<=t.d+.08&&(t.kind!=="pad"||Math.abs(e.x-t.target)<t.radius*.68);e.floor=t.landing,e.edge=e.y=e.vy=0,e.land=e.t,Gi(e,"run"),hu(e,n&&(!t.drop||e.armed)),t.drop&&(e.armed?(e.rolls++,e.rollAt=e.t,e.event="roll"):(e.v*=.49,e.chain=0,e.hard++,e.impactAt=e.t,e.event="impact"),e.armed=!1)}function gu(e,t=0,n=!1,i=!1,r=!1){if(!e.site.version)return ou(e,t,n,i,r);if(e.end)return;if(e.t=++e.n*ut,e.event="",e.t>=e.site.limit){e.end=!0;return}let s=cu(e),o=e.t-e.since,a=n&&!e.heldS;if(e.heldS=n,e.move==="miss"){if(o>=1.12){let g=e.site.checks[e.section];e.i=g.i,e.d=g.d,e.floor=g.floor,e.perfect=e.bank,e.rolls=e.rollBank,e.v=e.site.pace*.79,e.x=e.vy=e.y=e.slide=e.edge=0,e.land=e.rollAt=-1,e.armed=!1,e.lastClear=0,e.resumeAt=e.t,Gi(e,"run"),e.event="resume"}return}let l=e.site.checks[e.section+1];l&&e.i===l.i&&e.d>=l.d&&(e.section++,e.bank=e.perfect,e.rollBank=e.rolls,e.checkpointAt=e.t);let c=s?s.d-e.d:1/0,h=e.move==="run"&&e.t-e.rollAt>.52;e.buffer=i?.12:Math.max(0,e.buffer-ut),h&&e.buffer>0?(e.buffer=0,e.edge=0,e.slide=0,s?.kind==="vault"&&c<=4.65&&c>=.72?Gi(e,"vault"):s?.kind==="wall"&&Od(e,s)&&c<=mu(e,s)+.07?Gi(e,"wall"):(Gi(e,"jump"),e.vy=hl+Hd(e,s),e.armed=!1),e.event=e.move):h&&a?(Gi(e,"slide"),e.event="slide"):e.move==="slide"&&(!n&&o>.6||o>1.08)&&Gi(e,"run"),e.slide=Mt(e.slide+(e.move==="slide"?8:-6)*ut);let u=e.site.pace+.15*Math.min(e.chain,5)+(r?1.35:0)-(e.move==="slide"?1.15:0);e.move!=="jump"&&e.move!=="wall"&&(e.v+=Mt(u-e.v,-3*ut,6.9*ut)),e.speed=e.v*3.6,e.peakV=Math.max(e.peakV,e.speed);let f=e.d;e.d+=ut*e.v,e.steps+=ut*(1.62+.216*e.v);let p=e.t-e.since;if(e.move!=="wall"){let g=Mt(t,-1,1)*(e.move==="jump"?2.45:5.15);e.vx+=(g-e.vx)*ut*13,e.x=Mt(e.x+ut*e.vx,-3.12,3.12);let x=e.site.obstacles[e.i-1];x?.kind==="pad"&&e.d<x.end+4.5&&e.move!=="jump"&&(e.x=Mt(e.x,x.target-x.radius,x.target+x.radius))}if(e.move==="jump"){e.y+=e.vy*ut-Es*ut*ut/2,e.vy-=Es*ut;let g=s?.hole&&e.d>=s.d;if(g&&s.drop&&a&&du(e)<=fu(e)&&(e.armed=!0),g&&s.kind==="wall")return er(e,"\u5148\u8D34\u8FD1\u6807\u8BB0\u4FA7\uFF0C\u5728\u6A59\u8272\u63D0\u793A\u4EAE\u8D77\u540E\u8E6C\u5899");e.y<=-(g?s.drop:0)&&(g?zd(e,s):(e.y=e.vy=0,e.land=e.t,Gi(e,"run"),e.event="land"))}else if(e.move==="wall"){let g=X(0,.31,p),x=Math.max(0,p-.91);e.x=ct(e.takeX,s.side*3.41,g)-s.side*2.7*x,e.y=1.14*X(0,.44,p)+x*(2.73-Es*x*.5),e.vx=x?-s.side*2.7:0,e.y<=0&&x&&zd(e,s)}else if(e.move==="vault"){let g=s.d+.26,x=e.d<g?(e.d-e.takeD)/(g-e.takeD):1+(e.d-g)/2.62;if(e.y=.64*Math.sin(Math.PI*.5*Mt(x,0,2)),x>=2){let m=e.takeD>=s.d-3.6&&e.takeD<=s.d-1.7;e.y=0,e.land=e.t,Gi(e,"run"),hu(e,m)}}if(e.move!=="miss"){if(s&&cu(e)===s){if(s.hole){if(e.d>=s.d&&(e.move==="run"||e.move==="slide")&&(e.edge+=ut,e.edge>[0,.082,.06,.042][e.site.rank]))return er(e,"\u9519\u8FC7\u8FB9\u7F18\uFF0C\u5728\u6A59\u8272\u63D0\u793A\u4EAE\u8D77\u65F6\u8D77\u8DF3")}else if(e.d>=s.d-.18&&f<=s.end+.18){if(s.kind==="pass"&&!Od(e,s))return er(e,"\u6CBF\u7BAD\u5934\u79FB\u5230"+(s.side===1?"\u53F3":"\u5DE6")+"\u4FA7\u901A\u9053");if(s.kind==="load"&&Math.abs(e.x-Vo(s,e.t))<2.55)return er(e,"\u78B0\u5230\u79FB\u52A8\u540A\u7BB1\uFF0C\u63D0\u524D\u79FB\u5230\u7A7A\u9699\u4E00\u4FA7");if(s.kind==="slide"&&e.slide<.58)return er(e,"\u5230\u9752\u7EBF\u65F6\u6309\u4E0B S\uFF0C\u6ED1\u8FC7\u6A2A\u6881");if(s.kind==="vault"&&e.move!=="vault"&&e.y<.91)return er(e,"\u5728\u6A59\u8272\u6807\u7EBF\u6309\u7A7A\u683C\u7FFB\u8D8A");e.d>s.end+.18&&e.move!=="vault"&&hu(e,s.kind==="pass"?e.x*s.side>=1.72:s.kind==="load"?Math.abs(e.x-Vo(s,e.t))>=2.95:s.kind==="slide"?e.takeD>=s.d-3.65:e.takeD>=s.d-3.6)}}e.d>=e.site.length&&e.i===e.site.obstacles.length&&(e.d=e.site.length,e.end=!0,e.won=!0,e.event="finish")}}function Cs(e){let t=au(e);if(!e.site.version)return t;let n=e.perfect/e.site.obstacles.length;return t.grade==="S"&&(e.hard||n<.8)&&(t.grade="A"),{...t,version:2,rolls:e.rolls,hard:e.hard}}var rn=e=>document.getElementById(e);function We(e,t){rn(e).textContent!==String(t)&&(rn(e).textContent=t)}var Xd=["rooftop","yard","spire"],xu=[["runL","KeyA"],["runR","KeyD"],["runS","KeyS"],["runW","KeyW"],["runJump","Space"]];function qd(){let e=document.createElement("div");e.id="cityCovers",e.innerHTML=Xd.map(t=>'<img data-src="parkour/'+t+'.png" alt="">').join(""),rn("backdrop").after(e),document.querySelector(".metrics").insertAdjacentHTML("beforebegin",'<div id="runInfo"><svg viewBox="0 0 110 22"></svg><span></span></div>'),rn("hud").insertAdjacentHTML("beforeend",`
 <div id="runHud">
   <div id="runProgress"><div><strong id="runMeters"></strong><span id="runGoal"></span></div>
    <div id="runTrack"><b></b></div><div id="runSector"></div>
   </div>
   <div id="runStats"><div>\u7528\u65F6</div><strong id="runTime">0.00</strong><small> s</small>
    <div>\u901F\u5EA6</div><strong id="runSpeed">0</strong><small> km/h</small></div>
   <div id="runChain"><div>\u8FDE\u7EED\u901A\u8FC7</div><strong id="chain">0</strong><div id="runCount"></div></div>
   <div id="runReply"></div>
   <div id="runHelp" class="lower">
     <div id="padAim"><i></i><b></b></div>
     <div id="runPrompt"><i id="runKey"></i><span id="runCue"></span><strong id="cueDist"></strong></div>
     <div class="controls"><button id="runL">A</button><button id="runR">D</button>\u79FB\u52A8
     <button id="runJump">\u7A7A\u683C</button>\u8DF3\u8DC3 / \u7FFB\u8D8A<button id="runS">S</button>\u6ED1\u94F2 / \u7FFB\u6EDA<button id="runW">W</button>\u51B2\u523A</div>
   </div>
 </div>`)}function Yd(e,t){document.body.classList.toggle("park",e),rn("heightLabel").previousElementSibling.innerHTML=ln(e?"route":"height");let n=rn("wind");n.previousElementSibling.innerHTML="<i>"+ln(e?"time":"wind")+"</i>"+(e?"\u76EE\u6807\u65F6\u95F4":"\u4FA7\u98CE\u98CE\u901F"),n.nextElementSibling.textContent=e?"s":"m/s",e&&(We("discipline","URBAN PARKOUR"),We("sportTitle","\u57CE\u5E02\u8DD1\u9177"),We("heightLabel","\u8D5B\u9053\u957F\u5EA6"),We("midLabel","\u969C\u788D\u6570\u91CF"),We("midUnit","\u4E2A"),We("siteLabel","\u9009\u62E9\u8D5B\u9053"),rn("midLabel").previousElementSibling.innerHTML=ln("hurdle"),document.querySelectorAll(".pickerTitle button").forEach((i,r)=>i.setAttribute("aria-label",(r?"\u4E0B\u4E00\u6761":"\u4E0A\u4E00\u6761")+"\u8D5B\u9053")),rn("sites").innerHTML=t.map((i,r)=>`<button data-action="site" data-id="${r}" style="--pic:url(${zi("parkour/"+Xd[r]+".png")})" class="site"><i>${ln("check")}</i>${i.name}<small>${i.length} m</small></button>`).join(""))}function Zd(e){let t=e.rank-1;[...rn("cityCovers").children].forEach((i,r)=>{t===r&&!i.hasAttribute("src")&&(i.src=zi(i.dataset.src)),i.classList.toggle("shown",t===r)});let n=["M0 2"];for(let i of e.obstacles)i.drop&&n.push("H"+(i.d/e.length*110).toFixed(1)+"V"+(2-i.landing/e.totalDrop*18).toFixed(1));rn("runInfo").firstChild.innerHTML='<path d="'+n.join(" ")+'H110" fill="none" stroke="#ff773c" stroke-width="2"/>',rn("runInfo").lastChild.textContent=e.theme+"\u3000\u4E0B\u964D "+e.totalDrop+" m",We("height",e.length),We("fall",e.obstacles.length),We("wind",e.goal)}var $d=`
 <div class="row"><div><kbd>\u7A7A\u683C</kbd> \u8D77\u8DD1</div><span>\u81EA\u52A8\u524D\u8FDB\uFF0C\u957F\u8DF3\u524D\u6309\u4F4F W \u51B2\u523A</span></div>
 <div class="row"><div><kbd>A</kbd><kbd>D</kbd> \u6A2A\u79FB</div><span>\u7ED5\u5F00\u540A\u7BB1\uFF0C\u8E6C\u5899\u524D\u5148\u8D34\u8FD1\u6807\u8BB0\u4FA7</span></div>
 <div class="row"><div><kbd>\u7A7A\u683C</kbd> \u8D77\u8DF3</div><span>\u63D0\u793A\u53D8\u6A59\u65F6\u7FFB\u8D8A\u3001\u8DE8\u697C\u6216\u8E6C\u5899</span></div>
 <div class="row"><div><kbd>S</kbd> \u6ED1\u94F2</div><span>\u63A5\u8FD1\u6A2A\u6881\u65F6\u6309\u4E0B\uFF0C\u7A7F\u8FC7\u540E\u677E\u5F00</span></div>
 <div class="row"><div><kbd>S</kbd> \u7FFB\u6EDA</div><span>\u98DE\u964D\u65F6\u7B49\u63D0\u793A\u53D8\u9752\u518D\u6309\uFF0C\u843D\u5DEE \u2265 6 m \u5FC5\u505A</span></div>
 <div class="row"><div>\u7A84\u53F0\u843D\u70B9</div><span>\u8BA9\u767D\u7EBF\u843D\u5728\u9752\u8272\u533A\uFF0C\u7A7A\u4E2D\u53EF\u5DE6\u53F3\u5FAE\u8C03</span></div>
 <div class="row"><div><kbd>Esc</kbd> \u6682\u505C</div><span>R \u91CD\u6765\u3000C \u955C\u5934\u3000M \u9759\u97F3\u3000F \u5168\u5C4F</span></div>
 <p>\u5931\u8BEF\u9000\u56DE\u672C\u6BB5\u8D77\u70B9\uFF0C\u8BA1\u65F6\u7EE7\u7EED\u3002\u8FBE\u5230\u76EE\u6807\u65F6\u95F4\u3001\u5168\u7A0B\u65E0\u5931\u8BEF\u548C\u91CD\u843D\u5730\u3001\u5B8C\u7F8E\u901A\u8FC7\u81F3\u5C11\u516B\u6210\u969C\u788D\u53EF\u83B7 S \u7EA7\u3002</p>`;function Kd(e){We("action","\u8D77\u8DD1"),We("readyHint",e.version?e.theme+"\u3000\xB7\u3000\u6700\u5927\u843D\u5DEE "+e.maxDrop+" m\u3000\xB7\u3000\u9650\u65F6 "+e.limit+" \u79D2":"\u65E7\u7248\u8D5B\u9053"),We("runGoal"," / "+e.length+" m"),rn("runTrack").innerHTML="<b></b>"+(e.checks?.slice(1)??e.obstacles).map(t=>'<i style="left:'+100*t.d/e.length+'%"></i>').join("")}var Wd={jump:"\u817E\u7A7A",run:"\u5954\u8DD1",wall:"\u8E6C\u5899\u8DD1",vault:"\u6491\u624B\u7FFB\u8D8A",slide:"\u6ED1\u94F2",miss:"\u91CD\u8BD5"};function Jd(e,t){let{t:n,d:i,speed:r,i:s,site:o,move:a}=e,l=Ke(e),c=l?l.d-i:o.length-i,h=a==="miss",u=n-e.rollAt<.52;We("phase",t==="ready"?"\u51C6\u5907\u8D77\u8DD1":t==="replay"?"\u7CBE\u5F69\u56DE\u653E":u?"\u843D\u5730\u7FFB\u6EDA":Wd[a]),We("runMeters",Math.floor(i)),We("runTime",n.toFixed(2)),We("runSpeed",Math.round(r)),We("chain",e.chain),We("runCount",s+" / "+o.obstacles.length+"  \u969C\u788D"),rn("runTrack").firstChild.style.width=100*i/o.length+"%",rn("runHud").classList.toggle("miss",h),rn("runHelp").hidden=t!=="fly";let f=(o.limit??180)-n,p=o.checks?.[e.section];We("runSector",p?e.section+1+" / "+o.checks.length+"\u3000"+p.name+"\u3000\u2193 "+Math.round(-e.floor-Math.min(0,e.y))+" / "+o.totalDrop+" m":"\u65E7\u7248\u8D5B\u9053");let g="";if(h?g=e.reason:n-e.resumeAt<.87?g="\u8FD4\u56DE\u68C0\u67E5\u70B9 \xB7 "+p.name:n-e.impactAt<.94?g="\u91CD\u843D\u5730 \xB7 \u6389\u901F\u65AD\u8FDE":n-e.rollAt<.69?g="\u7FFB\u6EDA\u5378\u529B  \xD7 "+e.chain:n-e.checkpointAt<.72?g="\u68C0\u67E5\u70B9 \xB7 "+p.name:e.lastClear&&n-e.lastClear<.66?g=(e.clean?"\u5B8C\u7F8E\u901A\u8FC7":"\u6210\u529F\u901A\u8FC7")+"  \xD7 "+e.chain:f<20&&(g="\u5269\u4F59 "+Math.ceil(f)+" \u79D2"),We("runReply",g),t!=="fly")return;let x=l?.kind==="pad";if(rn("padAim").hidden=!x||h,x){let S=rn("padAim");S.firstChild.style.left=50+(l.target-l.radius)*14+"%",S.firstChild.style.width=28*l.radius+"%",S.lastChild.style.left=50+e.x*14+"%"}let m="",d="\u51B2\u5411\u7EC8\u70B9",b=!1,_=!1,y=c>0?Math.ceil(c)+" m":"";if(l){let{kind:S,drop:T}=l,A=S==="load"?Gd(e,l):l.side,E=A>0?"\u53F3":"\u5DE6",M=l.target-e.x;b=c<=mu(e,l),a==="jump"&&l.hole&&e.d>=l.d-4.6||a==="wall"||a==="vault"?(b=!1,d=Wd[a],y="",a==="jump"&&T&&(_=!0,m=e.armed?"\u2713":"S",b=du(e)<=fu(e)&&!e.armed,d=e.armed?"\u51C6\u5907\u7740\u9646":b?e.heldS?"\u677E\u5F00\u518D\u6309 \xB7 \u7FFB\u6EDA":"\u843D\u5730\u7FFB\u6EDA":"\u51C6\u5907 \xB7 \u843D\u5730\u7FFB\u6EDA",y="\u2193 "+Math.max(0,T+e.y).toFixed(1)+" m"),x&&!b&&Math.abs(M)>l.radius*.8&&(m=M>0?"D":"A",d="\u5FAE\u8C03\u843D\u70B9",b=!0,_=!1)):S==="load"?(m=A>0?"D":"A",d="\u9760"+E+"\u907F\u5F00\u540A\u7BB1",b=e.x*A<3,b||(m="\u2713",d="\u4FDD\u6301\u9760"+E)):S==="pass"||S==="wall"&&!qr(e,l)?(m=A>0?"D":"A",d=S==="pass"?"\u5411"+E+"\u7ED5\u884C":"\u9760"+E+"\u8D34\u5899",b=!qr(e,l),b||(m="\u2713",d="\u4FDD\u6301\u4F4D\u7F6E")):S==="slide"?(m="S",_=!0,d=a==="slide"?"\u4FDD\u6301\u6ED1\u94F2":b?"\u6309\u4E0B\u6ED1\u94F2":"\u51C6\u5907 \xB7 \u6ED1\u94F2"):x&&Math.abs(M-e.vx*.07)>.42&&c>4?(m=M>0?"D":"A",d="\u5BF9\u51C6"+E+"\u4FA7\u7A84\u53F0",b=!0):l.hole&&pu(e,l)<.76&&c>1?(m="W",d="\u51B2\u523A \xB7 \u8FDC\u8DF3",b=!0):(m="\u7A7A\u683C",d=S==="vault"?"\u7FFB\u8D8A\u77EE\u5899":S==="wall"?"\u8E6C\u5899\u8DD1":x?E+"\u4FA7\u7A84\u53F0":T?"\u98DE\u964D":"\u8DE8\u8D8A\u697C\u7F1D",T&&(d+=" \u2193 "+T+" m"),b||(d="\u51C6\u5907 \xB7 "+d),l.hole&&c>0&&c<5&&(y=c.toFixed(1)+" m"))}else m="W";We("runKey",m),rn("runKey").hidden=!m,We("runCue",d),We("cueDist",y),rn("runPrompt").className=b?_?"slide":"now":"",rn("runPrompt").hidden=h}function jd(e,t,n){let i=(o,a,l="")=>`<div>${o}<strong>${a}<small> ${l}</small></strong></div>`,r=t?"\u4E2A\u4EBA\u65B0\u7EAA\u5F55"+(n?"\u3000\u5FEB\u4E86 "+(n-Cs(e).time).toFixed(2)+" \u79D2":""):n?"\u4E2A\u4EBA\u6700\u4F73 "+n.toFixed(2)+" s":"\u5C1A\u65E0\u5B8C\u8D5B\u7EAA\u5F55",s=e.won?e.faults||e.hard?"\u63D0\u524D\u6309\u4F4F W \u52A9\u8DD1\uFF0C\u98DE\u964D\u65F6\u7B49\u63D0\u793A\u53D8\u9752\u518D\u6309 S \u7FFB\u6EDA\u3002":Cs(e).grade==="S"?"\u5168\u7A0B\u65E0\u5931\u8BEF\uFF0C\u8FBE\u6210\u76EE\u6807\u65F6\u95F4\u3002\u53EF\u4EE5\u6311\u6218\u66F4\u5FEB\u7684\u4E2A\u4EBA\u7EAA\u5F55\u3002":"\u6311\u6218 S \u7EA7\u9700\u8981\u8FBE\u6210\u76EE\u6807\u7528\u65F6\uFF0C\u4E14\u81F3\u5C11\u516B\u6210\u969C\u788D\u5B8C\u7F8E\u901A\u8FC7\u3002":"\u8D85\u65F6\u3002\u770B\u5230\u5DE6\u53F3\u63D0\u793A\u5148\u79FB\u52A8\uFF0C\u518D\u6839\u636E\u6807\u7EBF\u6309\u952E\u3002";return`<div class="total"><strong>${e.t.toFixed(2)}</strong><span>\u79D2<small>${r}</small></span><em>${Cs(e).grade}</em></div>
   <div class="results">${i("\u901A\u8FC7\u969C\u788D",e.i+"/"+e.site.obstacles.length)}${i("\u6700\u9AD8\u901F\u5EA6",e.peakV.toFixed(1),"km/h")}${i("\u6700\u957F\u8FDE\u8FC7",e.longest)}${i("\u5931\u8BEF\u6B21\u6570",e.faults)}</div>
   <div class="row">\u76EE\u6807\u7528\u65F6<span>${e.site.goal} \u79D2</span></div>
   <div class="row">\u5B8C\u7F8E\u901A\u8FC7<span>${e.perfect} / ${e.site.obstacles.length}</span></div>
   <div class="row">\u843D\u5730\u7FFB\u6EDA<span>${e.rolls} / ${e.site.drops}\u3000\xB7\u3000\u7D2F\u8BA1\u4E0B\u964D ${-e.floor} m</span></div>
   <p>${s}</p>`}function Qd(e,t,n){t.event==="miss"?e.tone(163,36,.57,.42):t.event==="clear"?(e.tone(582,776,.075,.18),t.clean&&e.tone(873,1164,.05,.23,.07)):t.event==="roll"?(e.tone(118,39,.39,.24),e.tone(440,882,.083,.18,.145)):t.event==="impact"?e.tone(97,28,.58,.49):t.event==="land"?e.tone(113,41,.4,.18):t.event==="slide"?e.tone(211,60,.18,.21):t.event==="vault"||t.event==="jump"||t.event==="wall"?e.tone(96,45,.36,.165):(t.move==="run"||t.move==="wall")&&Math.floor(t.steps)!==n&&(e.tone(125+Math.sin(t.steps*4.75)*17,42,.17,.095),e.footfall(t.move==="wall"),e.tone(441,100,.026,.053,.018))}var{sin:sn,cos:Si,abs:fl,atan:ug,hypot:ul}=Math,dl=ug(1/3),Go=9.81;function vu(e,t,n,i,r,s,o,a){let l=i*3-55-(s-1)*28,c=a.map(([h,u,f])=>({d:h,x:u,y:i-h/3+f,r:o}));return{wing:!0,id:e,name:t,country:n,height:i,wind:r,rank:s,length:l,gates:c,level:["","\u5165\u95E8","\u8FDB\u9636","\u4E13\u5BB6"][s]}}var tp=[vu("sky","\u96EA\u5CF0\u5C71\u8C37","\u745E\u58EB",510,2.2,1,34,[[165,7,0],[388,37,-4],[606,-16,-13],[822,-39,-4],[1050,12,-12],[1200,0,-7]]),vu("fjord","\u6668\u96FE\u5CE1\u6E7E","\u632A\u5A01",665,-4.7,2,28,[[195,-20,4],[435,-70,-20],[680,12,-6],[903,42,-24],[1150,-23,-13],[1395,-77,-35],[1630,8,-27]]),vu("mesa","\u71C3\u5CA9\u5929\u95E8","\u7F8E\u56FD",840,7.1,3,24,[[190,30,-5],[435,-21,-16],[700,-72,-40],[958,38,-22],[1220,113,-52],[1470,18,-62],[1710,-40,-48],[1960,59,-47],[2145,0,-20]])];function Rs(e,t){let{gates:n,length:i}=e,r=0,s=0;for(let o of n){if(t<o.d)return ct(s,o.x,X(r,o.d,t));r=o.d,s=o.x}return ct(s,0,X(r,i,t))}function yu(e,t){let n=e.rank===2,i=X(e.length-475,e.length-234,t);return[Rs(e,t)*.64+(sn(.011*t+2)*46+Si(.024*t)*11)*(1-i)-i*214,n?49+11*sn(.016*t):13+4*Si(.025*t)]}function br(e,t,n){let{length:i,rank:r}=e,s=t-Rs(e,n),o=s>0?1:-1,a=X(i-520,i-145,n),l=X(i+270,i+610,n),[c,h]=yu(e,n),u=Math.max(0,fl(s)-58-55*a-21*(3-r)+o*24*sn(n*.013+o)),f=.58+.22*sn(.013*n+o*1.84)+.17*Si(.025*n+.007*t)+.11*sn(.048*n+.042*t),p=r===3?X(.46,.69,f):f,g=.5+.22*sn(.0063*n+o*1.97+.001*t)+.17*Si(n*.017-t*.002)+.1*sn(.024*n+.018*t),x=.94-.43*X(120,i-120,n)+.27*l,m=.039*sn(n*.094+t*.071)+.035*Si(n*.109-.039*t),d=(.31+.59*g+.31*p+m)*x*(r===2?.88:1),_=(r===3?X(1,202,u):X(1,302+63*sn(.01*n),u))*(e.height+128)*d+X(226,680,u)*(131+97*g),y=sn(t*.16+n*.095)*4+Si(.19*n-.05*t)*3.1+sn(.42*t+.27*n)*1.9,S=X(h-3,h+17,fl(t-c)),T=(22+19*sn(.016*n+.034*t)+y)*(1-a+l),A=(_+y*X(0,32,u))*Math.max(1-a,l,X(108,200,fl(s))),E=1-X(93,150,Math.hypot(t,(n-i)*.46));return ct(-6+S*(6+T)+A,0,E)}function _u(e,t=0){let n=e.wind*(.72+.36*sn(t*.91)+.23*sn(-t*.91));return{site:e,seed:t,t:0,n:0,x:0,y:e.height,z:0,height:e.height,agl:e.height-br(e,0,0),v:48,roll:0,yaw:0,gamma:dl,vx:n,vy:-48*sn(dl),vz:-48*Si(dl),speed:172.8,peakV:172.8,load:1,gate:0,hit:0,mask:0,precision:0,opened:0,auto:!1,opening:0,openAt:0,openRange:0,landed:!1,end:!1,reason:"",miss:0,dist:e.length,wind:n,command:0}}function pl(e){let t=Mt(1-e.opening);return Math.max(0,e.y*2.25+.81*e.command*e.opening+t*(Math.max(0,-e.vz)+2.25*e.vy)*1.06)}function Ho(e){return!e.opened&&e.y<=143&&e.t>1}function Mu(e,t=0,n=0,i=!1){if(e.end)return;let{site:r}=e,s=-e.z,o=e.x,a=e.y,l=e.t=++e.n*ut,c=Mt(n,-1,1);e.command+=(c-e.command)*ut*4.6;let h=e.seed*.91;e.wind=r.wind*(.72+.36*sn(l*.71+h)+.23*sn(l*1.33-h)),!e.opened&&(i&&Ho(e)||e.y<=43)&&(e.opened=l,e.openAt=e.y,e.openRange=r.length-s,e.auto=!i);let u=e.opening=e.opened?X(0,1.93,l-e.opened):0;e.roll+=ut*((.89-.47*u)*Mt(t,-1,1)-e.roll)*4.6,e.yaw+=ut*(e.roll*(.62+.93*u)-e.yaw)*2.5;let f=dl+.218*e.command+.048*e.roll*e.roll+.21*X(34,24,e.v),p=Go*Si(e.gamma)+(e.gamma-f)*1.92*e.v;e.gamma=Mt(e.gamma+ut*(Go*Si(e.gamma)-p)/e.v,.059,.72);let g=(.001346+45e-5*Math.max(0,-e.command)+18e-5*e.roll*e.roll)*e.v*e.v;e.v+=ut*(Go*sn(e.gamma)-g);let x=ct(Si(e.gamma)*e.v,11.25+4.7*e.command,u),m=ct(sn(e.gamma)*e.v,5+.68*e.command,u),d=e.vy,b=e.vx,_=e.vz;e.vz=-Si(e.yaw)*x,e.vx=sn(e.yaw)*x+e.wind*(1-u*.53),e.vy=-m,e.load=ul(e.vx-b,e.vy-d+Go*ut,e.vz-_)/(Go*ut),e.x+=ut*e.vx,e.y+=ut*e.vy,e.z+=ut*e.vz,e.height=e.y,e.speed=ul(e.vx,e.vy,e.vz)*3.6,e.peakV=Math.max(e.peakV,e.speed);let y=r.gates[e.gate];if(y&&-e.z>=y.d){let T=(y.d-s)/(-e.z-s),A=ul(ct(o,e.x,T)-y.x,ct(a,e.y,T)-y.y);A<=y.r&&!e.opened&&(e.hit++,e.mask|=1<<e.gate,e.precision+=1-.38*Math.pow(A/y.r,2)),e.gate++}let S=br(r,e.x,-e.z);if(e.agl=e.y-Math.max(-2,S),e.dist=ul(r.length+e.z,e.x),fg(e)){e.end=!0,e.reason="\u89E6\u53CA\u5CA9\u62F1",e.miss=e.dist;return}(e.agl<=0||l>=130||-e.z>r.length+380)&&(e.end=!0,e.landed=u>.96&&e.dist<=90&&e.agl<=0,e.landed&&(e.y=0,e.height=0,e.agl=0),e.reason=e.landed?"\u5B9A\u70B9\u7740\u9646":e.agl>0?"\u98DE\u51FA\u822A\u7EBF":u<.96?"\u89E6\u53CA\u5730\u5F62":"\u504F\u79BB\u7740\u9646\u533A",e.miss=e.dist)}function bu(e){let t=Math.round(600*e.precision/e.site.gates.length),n=e.opened&&!e.auto?Math.round(150*Mt(1-Math.max(0,fl(e.openAt-87)-13)/55)):0,i=e.landed?Math.round(250*Mt(1-e.miss/90)):0,r=t+n+i;return{rings:t,timing:n,landing:i,points:r,grade:e.landed?r>=900?"S":r>=750?"A":r>=570?"B":r>=400?"C":"D":"\u2014"}}function Su(e){return e.rank===3?[e.gates[3],e.gates[6]]:[]}function fg(e){return Su(e.site).some(t=>{let n=Math.abs(e.x-t.x),i=e.y-t.y;if(Math.abs(-e.z-t.d)>11||n>109)return!1;let r=Math.sqrt(Math.max(0,1-(n/109)**2));return i<r*93&&(n>=68||i>57*Math.sqrt(1-(n/68)**2))})}var wi=e=>document.getElementById(e);function Nn(e,t){wi(e).textContent!==t&&(wi(e).textContent=t)}var np=`
 <div class="row"><div><kbd>\u7A7A\u683C</kbd> \u5F00\u59CB\u6ED1\u7FD4</div><span>\u7A7F\u8D8A\u6A59\u8272\u822A\u73AF\uFF0C\u9760\u8FD1\u5706\u5FC3\u5206\u6570\u66F4\u9AD8</span></div>
 <div class="row"><div><kbd>A</kbd><kbd>D</kbd> \u6216 <kbd>\u2190</kbd><kbd>\u2192</kbd></div><span>\u5DE6\u53F3\u503E\u8F6C\uFF0C\u677E\u5F00\u540E\u9010\u6E10\u56DE\u6B63</span></div>
 <div class="row"><div><kbd>W</kbd> \u4FEF\u51B2\u3000<kbd>S</kbd> \u62AC\u5934</div><span>\u7528\u4E0A\u4E0B\u65B9\u5411\u952E\u4E5F\u80FD\u8C03\u8282\u4FEF\u4EF0</span></div>
 <div class="row"><div><kbd>\u7A7A\u683C</kbd> \u5C55\u5F00\u964D\u843D\u4F1E</div><span>\u9AD8\u5EA6\u5C3A\u7EFF\u8272\u533A\u5185\u5F00\u4F1E\u5F97\u6EE1\u5206</span></div>
 <div class="row"><div><kbd>C</kbd> \u5207\u6362\u955C\u5934</div><span>Esc \u6682\u505C\u3000R \u91CD\u98DE\u3000F \u5168\u5C4F</span></div>
 <p>\u7A7F\u73AF\u5360 600 \u5206\uFF0C\u5F00\u4F1E\u65F6\u673A\u5360 150 \u5206\uFF0C\u843D\u70B9\u5360 250 \u5206\u3002\u4F1E\u4E0B\u7684\u9752\u8272\u6807\u8BB0\u9884\u6D4B\u677E\u5F00\u65B9\u5411\u952E\u540E\u7684\u843D\u70B9\uFF0C\u6309 W \u98DE\u8FDC\u4E9B\uFF0C\u6309 S \u7F29\u77ED\u8DDD\u79BB\uFF0C\u7528 A / D \u5BF9\u51C6\u9776\u5FC3\u3002\u843D\u5728\u6700\u5916\u5708\u5185\u624D\u7B97\u5B8C\u6210\u6311\u6218\u3002</p>
 <p>\u672C\u6E38\u620F\u6709\u4F4E\u7A7A\u81EA\u52A8\u5F00\u4F1E\u8F85\u52A9\u3002\u573A\u666F\u4E0E\u53C2\u6570\u4E3A\u865A\u6784\u8BBE\u5B9A\uFF0C\u4E0D\u80FD\u7528\u4E8E\u771F\u5B9E\u98DE\u884C\u3002</p>`;function ip(e,t){let{rings:n,landing:i,timing:r}=t,s=[["\u7A7F\u8D8A\u822A\u73AF",e.hit+"/"+e.site.gates.length,""],["\u6700\u9AD8\u901F\u5EA6",e.peakV.toFixed(0),"km/h"],["\u5F00\u4F1E\u9AD8\u5EA6",e.opened?e.openAt.toFixed(0):"\u2014","m"],["\u843D\u70B9\u504F\u5DEE",e.opening>.96?e.miss.toFixed(1):"\u2014","m"]],o=[["\u7A7F\u73AF\u7CBE\u5EA6",n,600],[e.auto?"\u8F85\u52A9\u5F00\u4F1E":"\u5F00\u4F1E\u65F6\u673A",r,150],["\u7740\u9646\u7CBE\u5EA6",i,250]],a=e.reason==="\u89E6\u53CA\u5CA9\u62F1"?"\u4E0B\u4E00\u6B21\u5148\u5BF9\u51C6\u5CA9\u62F1\u91CC\u7684\u822A\u73AF\uFF0C\u63D0\u524D\u677E\u5F00\u8F6C\u5411\u952E\uFF0C\u907F\u514D\u60EF\u6027\u628A\u4F60\u5E26\u51FA\u822A\u7EBF\u3002":e.reason==="\u89E6\u53CA\u5730\u5F62"?"\u63D0\u524D\u5411\u822A\u73AF\u8F6C\u5F2F\uFF0C\u6CE8\u610F\u5C71\u810A\u3002\u4FEF\u51B2\u8FC7\u591A\u65F6\uFF0C\u7528 S \u62AC\u5934\u4FEE\u6B63\u3002":e.landed?e.auto?"\u5728\u7EFF\u8272\u9AD8\u5EA6\u533A\u5185\u6309\u7A7A\u683C\u4E3B\u52A8\u5F00\u4F1E\uFF0C\u8FD8\u80FD\u5F97\u5230\u5F00\u4F1E\u65F6\u673A\u5206\u3002":e.hit<e.site.gates.length?"\u63A5\u8FD1\u822A\u73AF\u65F6\u8F7B\u70B9\u65B9\u5411\u952E\uFF0C\u7559\u4E00\u70B9\u56DE\u6B63\u8DDD\u79BB\uFF0C\u8BD5\u8BD5\u7A7F\u8FC7\u6240\u6709\u822A\u73AF\u3002":i<190?"\u5168\u73AF\u901A\u8FC7\uFF01\u4F1E\u4E0B\u8F7B\u70B9 W / S \u63A7\u5236\u6ED1\u884C\u8DDD\u79BB\uFF0C\u8BA9\u843D\u70B9\u66F4\u63A5\u8FD1\u9776\u5FC3\u3002":"\u5B8C\u6210\u5168\u73AF\u4E0E\u5B9A\u70B9\u7740\u9646\uFF01\u70B9\u9009\u9AD8\u5EA6\u66F2\u7EBF\uFF0C\u56DE\u770B\u8F6C\u5F2F\u548C\u5F00\u4F1E\u3002":"\u98DE\u5165\u7EFF\u8272\u9AD8\u5EA6\u533A\u6309\u7A7A\u683C\u5F00\u4F1E\u3002\u6839\u636E\u9884\u8BA1\u843D\u70B9\uFF0C\u6309 W \u5EF6\u957F\u6ED1\u884C\uFF0C\u6309 S \u7F29\u77ED\u6ED1\u884C\u3002";return{info:s,meters:o,tip:a}}var ml=[["port","KeyA"],["starboard","KeyD"],["down","KeyW"],["up","KeyS"],["deploy","Space"]];function rp(e){let t=e.wing;Nn("loadLabel",t?"\u6ED1\u7FD4\u6BD4":"\u8FC7\u8F7D"),Nn("loadUnit",t?"\u2236 1":"G"),Nn("timeLabel",t?"\u98DE\u884C\u65F6\u95F4":"\u8DF3\u8DC3\u65F6\u95F4"),Nn("altLabel",t?"\u76F8\u5BF9\u9AD8\u5EA6":"\u8DDD\u6C34\u9762"),wi("course").hidden=!t,t&&(Nn("action","\u5F00\u59CB\u6ED1\u7FD4"),Nn("readyHint","\u7A7F\u8FC7\u6A59\u8272\u822A\u73AF\uFF0C\u8FDB\u5165\u7EFF\u8272\u9AD8\u5EA6\u533A\u540E\u6309\u7A7A\u683C\u5F00\u4F1E"),wi("ruler").style.setProperty("--green",100-1e4/e.height+"%"),wi("ruler").style.setProperty("--band",2600/e.height+"%"),wi("gates").innerHTML=e.gates.map(()=>"<i></i>").join(""))}var Wo=e=>Math.round(Math.abs(e))+" m",ep=(e,t)=>Math.abs(e)<t?"\u822A\u5411\u5C45\u4E2D":(e>0?"\u5411\u53F3  D  ":"\u5411\u5DE6  A  ")+Wo(e);function sp(e,t,n,i){let{site:r,gate:s,hit:o,t:a,y:l,z:c,x:h,opened:u,opening:f,wind:p}=e,g=r.gates[s],x=r.length+c,m=t==="ready",d=t==="replay",b=l>=74&&l<=100,_=u?f<1?"\u4F1E\u8863\u5C55\u5F00":"\u5B9A\u70B9\u7740\u9646":"\u7FFC\u88C5\u6ED1\u7FD4";Nn("phase",d?"\u98DE\u884C\u56DE\u653E":m?"\u51C6\u5907\u98DE\u884C":_);for(let[A,E]of Array.from(wi("gates").children).entries()){let M=A===s&&!u?"current":A<s?e.mask&1<<A?"hit":"miss":"";E.className!==M&&(E.className=M)}Nn("pitchDown",u?"\u52A0\u901F":"\u4FEF\u51B2"),Nn("pitchUp",u?"\u51CF\u901F":"\u62AC\u5934"),wi("deploy").classList.toggle("go",!u&&b),wi("deploy").hidden=wi("deployLabel").hidden=!!u;let y="\u4FA7\u98CE  "+(p>0?"\u2192  ":"\u2190  ")+Math.abs(p).toFixed(1)+" m/s",S=y,T=!1;if(g&&!u){let A=g.d+c;Nn("checkpoint","\u822A\u73AF  "+o+" / "+r.gates.length+"\u3000\xB7\u3000\u524D\u65B9 "+Wo(A));let E=g.x-h-A/-e.vz*p-e.yaw*18,M=g.y-l+A/3,v=g.r*.3;Nn("steering",m?y:ep(E,v)+"\u3000\xB7\u3000"+(Math.abs(M)<v?"\u4FDD\u6301\u4FEF\u4EF0":M>0?"\u62AC\u5934  S":"\u4FEF\u51B2  W"))}else{Nn("checkpoint","\u7740\u9646\u533A\u3000\xB7\u3000"+Wo(e.dist));let A=(u?.47:.65)*p*l/(u?5:9);Nn("steering",ep(-h-A,6)+"\u3000\xB7\u3000"+(u?"\u5DF2\u7A7F "+o+" \u73AF":y))}if(u){let A=x-pl(e);S=f<1?e.auto?"\u8F85\u52A9\u5F00\u4F1E":"\u964D\u843D\u4F1E\u5C55\u5F00\u4E2D":Math.abs(A)<6?"\u9884\u8BA1\u7EB5\u5411\u843D\u70B9\u5DF2\u5BF9\u51C6":A>0?"\u9884\u8BA1\u843D\u77ED "+Wo(A)+"\u3000\u6309 W \u52A0\u901F":"\u9884\u8BA1\u98DE\u8FC7 "+Wo(A)+"\u3000\u6309 S \u51CF\u901F",x<0&&(S="\u5DF2\u8D8A\u8FC7\u9776\u5FC3\u3000\u6309 S \u51CF\u901F")}else e.agl<58&&l>82?(S="\u63A5\u8FD1\u5730\u5F62\u3000\u6309 S \u62AC\u5934\uFF0C\u8F6C\u5411\u8C37\u5E95",T=!0):b||l<74?(S=b?"\u8FDB\u5165\u7EFF\u8272\u533A\u3000\u6309\u7A7A\u683C\u5F00\u4F1E":"\u7ACB\u5373\u6309\u7A7A\u683C\u5F00\u4F1E",T=!0):Ho(e)?S="\u63A5\u8FD1\u5F00\u4F1E\u533A\u3000\u7B49\u5F85\u9AD8\u5EA6\u6307\u9488\u8FDB\u5165\u7EFF\u8272\u533A":g||(S="\u524D\u5F80\u7740\u9646\u533A\u3000\u7559\u610F\u53F3\u4FA7\u9AD8\u5EA6\u5C3A");Nn("advice",S),wi("advice").classList.toggle("alert",T),Nn("toast",t==="fly"&&a<i?n:"")}var Dp=0,sf=1,Up=2;var of=1,lo=2,qi=3,hr=0,Xe=1,Ot=2,dr=0,jr=1,as=2,af=3,lf=4,Np=5,Ir=100,Fp=101,kp=102,Bp=103,Op=104,zp=200,Vp=201,Gp=202,Hp=203,Hl=204,Wl=205,Wp=206,Xp=207,qp=208,Yp=209,Zp=210,$p=211,Kp=212,Jp=213,jp=214,mc=0,gc=1,xc=2,Qr=3,vc=4,yc=5,_c=6,Mc=7,bc=0,Qp=1,tm=2,pr=0,em=1,nm=2,im=3,rm=4,sm=5,om=6,am=7;var cf=300,ls=301,cs=302,Sc=303,wc=304,Sa=306,Hi=1e3,Rr=1001,kn=1002,Hn=1003,lm=1004;var wa=1005;var Wn=1006,Tc=1007;var Ur=1008;var Ni=1009,hf=1010,uf=1011,co=1012,Ac=1013,Yi=1014,Fi=1015,ho=1016,Ec=1017,Cc=1018,uo=1020,ff=35902,df=35899,pf=1021,mf=1022,pi=1023,$s=1026,fo=1027,po=1028,Rc=1029,gf=1030,Ic=1031;var Pc=1033,Ta=33776,Aa=33777,Ea=33778,Ca=33779,Lc=35840,Dc=35841,Uc=35842,Nc=35843,Fc=36196,kc=37492,Bc=37496,Oc=37808,zc=37809,Vc=37810,Gc=37811,Hc=37812,Wc=37813,Xc=37814,qc=37815,Yc=37816,Zc=37817,$c=37818,Kc=37819,Jc=37820,jc=37821,Qc=36492,th=36494,eh=36495,nh=36283,ih=36284,rh=36285,sh=36286;var ra=2300,Xl=2301,Vl=2302,Ku=2400,Ju=2401,ju=2402;var cm=3200,hm=3201;var oh=0,um=1,mr="",Te="srgb",ts="srgb-linear",sa="linear",Re="srgb";var Jr=7680;var Qu=519,fm=512,dm=513,pm=514,Ra=515,mm=516,gm=517,xm=518,vm=519,ql=35044,xf=35048;var vf="300 es",Ri=2e3,oa=2001;var ur=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],op=1234567,ta=Math.PI/180,Ks=180/Math.PI;function lr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[e&255]+Tn[e>>8&255]+Tn[e>>16&255]+Tn[e>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[n&63|128]+Tn[n>>8&255]+"-"+Tn[n>>16&255]+Tn[n>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function ue(e,t,n){return Math.max(t,Math.min(n,e))}function yf(e,t){return(e%t+t)%t}function dg(e,t,n,i,r){return i+(e-t)*(r-i)/(n-t)}function pg(e,t,n){return e!==t?(n-e)/(t-e):0}function ea(e,t,n){return(1-n)*e+n*t}function mg(e,t,n,i){return ea(e,t,1-Math.exp(-n*i))}function gg(e,t=1){return t-Math.abs(yf(e,t*2)-t)}function xg(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function vg(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function yg(e,t){return e+Math.floor(Math.random()*(t-e+1))}function _g(e,t){return e+Math.random()*(t-e)}function Mg(e){return e*(.5-Math.random())}function bg(e){e!==void 0&&(op=e);let t=op+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sg(e){return e*ta}function wg(e){return e*Ks}function Tg(e){return(e&e-1)===0&&e!==0}function Ag(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Eg(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Cg(e,t,n,i,r){let s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),c=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),f=o((t-i)/2),p=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":e.set(a*h,l*u,l*f,a*c);break;case"YZY":e.set(l*f,a*h,l*u,a*c);break;case"ZXZ":e.set(l*u,l*f,a*h,a*c);break;case"XZX":e.set(a*h,l*g,l*p,a*c);break;case"YXY":e.set(l*p,a*h,l*g,a*c);break;case"ZYZ":e.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ci(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Ce(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var _f={DEG2RAD:ta,RAD2DEG:Ks,generateUUID:lr,clamp:ue,euclideanModulo:yf,mapLinear:dg,inverseLerp:pg,lerp:ea,damp:mg,pingpong:gg,smoothstep:xg,smootherstep:vg,randInt:yg,randFloat:_g,randFloatSpread:Mg,seededRandom:bg,degToRad:Sg,radToDeg:wg,isPowerOfTwo:Tg,ceilPowerOfTwo:Ag,floorPowerOfTwo:Eg,setQuaternionFromProperEuler:Cg,normalize:Ce,denormalize:Ci},Ut=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ue(this.x,t.x,n.x),this.y=ue(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ue(this.x,t,n),this.y=ue(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],f=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=f,t[n+1]=p,t[n+2]=g,t[n+3]=x;return}if(u!==x||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*x,b=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let S=Math.sqrt(_),T=Math.atan2(S,d*b);m=Math.sin(m*T)/S,a=Math.sin(a*T)/S}let y=a*b;if(l=l*m+f*y,c=c*m+p*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return t[n]=a*g+h*u+l*p-c*f,t[n+1]=l*g+h*f+c*u-a*p,t[n+2]=c*g+h*p+a*f-l*u,t[n+3]=h*g-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),f=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],u=n[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,r=t._y,s=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*s+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-n)*h)/c,f=Math.sin(n*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(ap.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(ap.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*n-s*r),u=2*(s*i-o*n);return this.x=n+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ue(this.x,t.x,n.x),this.y=ue(this.y,t.y,n.y),this.z=ue(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ue(this.x,t,n),this.y=ue(this.y,t,n),this.z=ue(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,r=t.y,s=t.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wu.copy(this).projectOnVector(t),this.sub(wu)}reflect(t){return this.sub(wu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wu=new B,ap=new En,ae=class e{constructor(t,n,i,r,s,o,a,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c)}set(t,n,i,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],x=r[0],m=r[3],d=r[6],b=r[1],_=r[4],y=r[7],S=r[2],T=r[5],A=r[8];return s[0]=o*x+a*b+l*S,s[3]=o*m+a*_+l*T,s[6]=o*d+a*y+l*A,s[1]=c*x+h*b+u*S,s[4]=c*m+h*_+u*T,s[7]=c*d+h*y+u*A,s[2]=f*x+p*b+g*S,s[5]=f*m+p*_+g*T,s[8]=f*d+p*y+g*A,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,p=c*s-o*l,g=n*u+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(r*c-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=f*x,t[4]=(h*n-r*l)*x,t[5]=(r*s-a*n)*x,t[6]=p*x,t[7]=(i*l-c*n)*x,t[8]=(o*n-i*s)*x,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Tu.makeScale(t,n)),this}rotate(t){return this.premultiply(Tu.makeRotation(-t)),this}translate(t,n){return this.premultiply(Tu.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Tu=new ae;function Mf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Js(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function ym(){let e=Js("canvas");return e.style.display="block",e}var lp={};function js(e){e in lp||(lp[e]=!0,console.warn(e))}function _m(e,t,n){return new Promise(function(i,r){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var cp=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hp=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rg(){let e={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Re&&(r.r=cr(r.r),r.g=cr(r.g),r.b=cr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(r.r=Zs(r.r),r.g=Zs(r.g),r.b=Zs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===mr?sa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[ts]:{primaries:t,whitePoint:i,transfer:sa,toXYZ:cp,fromXYZ:hp,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:cp,fromXYZ:hp,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),e}var ge=Rg();function cr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Zs(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Is,Yl=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Is===void 0&&(Is=Js("canvas")),Is.width=t.width,Is.height=t.height;let r=Is.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Is}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Js("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=cr(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(cr(n[i]/255)*255):n[i]=cr(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ig=0,Qs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Au(r[o].image)):s.push(Au(r[o]))}else s=Au(r);i.url=s}return n||(t.images[this.uuid]=i),i}};function Au(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Yl.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pg=0,Eu=new B,Cn=class e extends ur{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Rr,r=Rr,s=Wn,o=Ur,a=pi,l=Ni,c=e.DEFAULT_ANISOTROPY,h=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=lr(),this.name="",this.source=new Qs(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Eu).x}get height(){return this.source.getSize(Eu).y}get depth(){return this.source.getSize(Eu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case Rr:t.x=t.x<0?0:1;break;case kn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case Rr:t.y=t.y<0?0:1;break;case kn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=cf;Cn.DEFAULT_ANISOTROPY=1;var Ne=class e{constructor(t=0,n=0,i=0,r=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(c+1)/2,y=(p+1)/2,S=(d+1)/2,T=(h+f)/4,A=(u+x)/4,E=(g+m)/4;return _>y&&_>S?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=T/i,s=A/i):y>S?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=T/r,s=E/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=A/s,r=E/s),this.set(i,r,s,n),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ue(this.x,t.x,n.x),this.y=ue(this.y,t.y,n.y),this.z=ue(this.z,t.z,n.z),this.w=ue(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ue(this.x,t,n),this.y=ue(this.y,t,n),this.z=ue(this.z,t,n),this.w=ue(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zl=class extends ur{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Ne(0,0,t,n),this.scissorTest=!1,this.viewport=new Ne(0,0,t,n);let r={width:t,height:n,depth:i.depth},s=new Cn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},t.textures[n].image);this.textures[n].source=new Qs(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Zl{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},aa=class extends Cn{constructor(t=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $l=class extends Cn{constructor(t=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wi=class{constructor(t=new B(1/0,1/0,1/0),n=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Ti.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Ti.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Ti.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ti):Ti.fromBufferAttribute(s,o),Ti.applyMatrix4(t.matrixWorld),this.expandByPoint(Ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gl.copy(i.boundingBox)),gl.applyMatrix4(t.matrixWorld),this.union(gl)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ti),Ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xo),xl.subVectors(this.max,Xo),Ps.subVectors(t.a,Xo),Ls.subVectors(t.b,Xo),Ds.subVectors(t.c,Xo),Sr.subVectors(Ls,Ps),wr.subVectors(Ds,Ls),Yr.subVectors(Ps,Ds);let n=[0,-Sr.z,Sr.y,0,-wr.z,wr.y,0,-Yr.z,Yr.y,Sr.z,0,-Sr.x,wr.z,0,-wr.x,Yr.z,0,-Yr.x,-Sr.y,Sr.x,0,-wr.y,wr.x,0,-Yr.y,Yr.x,0];return!Cu(n,Ps,Ls,Ds,xl)||(n=[1,0,0,0,1,0,0,0,1],!Cu(n,Ps,Ls,Ds,xl))?!1:(vl.crossVectors(Sr,wr),n=[vl.x,vl.y,vl.z],Cu(n,Ps,Ls,Ds,xl))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(nr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},nr=[new B,new B,new B,new B,new B,new B,new B,new B],Ti=new B,gl=new Wi,Ps=new B,Ls=new B,Ds=new B,Sr=new B,wr=new B,Yr=new B,Xo=new B,xl=new B,vl=new B,Zr=new B;function Cu(e,t,n,i,r){for(let s=0,o=e.length-3;s<=o;s+=3){Zr.fromArray(e,s);let a=r.x*Math.abs(Zr.x)+r.y*Math.abs(Zr.y)+r.z*Math.abs(Zr.z),l=t.dot(Zr),c=n.dot(Zr),h=i.dot(Zr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Lg=new Wi,qo=new B,Ru=new B,fr=class{constructor(t=new B,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):Lg.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qo.subVectors(t,this.center);let n=qo.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(qo,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ru.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qo.copy(t.center).add(Ru)),this.expandByPoint(qo.copy(t.center).sub(Ru))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ir=new B,Iu=new B,yl=new B,Tr=new B,Pu=new B,_l=new B,Lu=new B,la=class{constructor(t=new B,n=new B(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ir)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=ir.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(ir.copy(this.origin).addScaledVector(this.direction,n),ir.distanceToSquared(t))}distanceSqToSegment(t,n,i,r){Iu.copy(t).add(n).multiplyScalar(.5),yl.copy(n).sub(t).normalize(),Tr.copy(this.origin).sub(Iu);let s=t.distanceTo(n)*.5,o=-this.direction.dot(yl),a=Tr.dot(this.direction),l=-Tr.dot(yl),c=Tr.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Iu).addScaledVector(yl,f),p}intersectSphere(t,n){ir.subVectors(t.center,this.origin);let i=ir.dot(this.direction),r=ir.dot(ir)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(t){return this.intersectBox(t,ir)!==null}intersectTriangle(t,n,i,r,s){Pu.subVectors(n,t),_l.subVectors(i,t),Lu.crossVectors(Pu,_l);let o=this.direction.dot(Lu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Tr.subVectors(this.origin,t);let l=a*this.direction.dot(_l.crossVectors(Tr,_l));if(l<0)return null;let c=a*this.direction.dot(Pu.cross(Tr));if(c<0||l+c>o)return null;let h=-a*Tr.dot(Lu);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class e{constructor(t,n,i,r,s,o,a,l,c,h,u,f,p,g,x,m){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c,h,u,f,p,g,x,m)}set(t,n,i,r,s,o,a,l,c,h,u,f,p,g,x,m){let d=this.elements;return d[0]=t,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,r=1/Us.setFromMatrixColumn(t,0).length(),s=1/Us.setFromMatrixColumn(t,1).length(),o=1/Us.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,x=a*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=p+g*c,n[5]=f-x*c,n[9]=-a*l,n[2]=x-f*c,n[6]=g+p*c,n[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,g=c*h,x=c*u;n[0]=f+x*a,n[4]=g*a-p,n[8]=o*c,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=p*a-g,n[6]=x+f*a,n[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,g=c*h,x=c*u;n[0]=f-x*a,n[4]=-o*u,n[8]=g+p*a,n[1]=p+g*a,n[5]=o*h,n[9]=x-f*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,x=a*u;n[0]=l*h,n[4]=g*c-p,n[8]=f*c+x,n[1]=l*u,n[5]=x*c+f,n[9]=p*c-g,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;n[0]=l*h,n[4]=x-f*u,n[8]=g*u+p,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=p*u+g,n[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=f*u+x,n[5]=o*h,n[9]=p*u-g,n[2]=g*u-p,n[6]=a*h,n[10]=x*u+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dg,t,Ug)}lookAt(t,n,i){let r=this.elements;return $n.subVectors(t,n),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Ar.crossVectors(i,$n),Ar.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Ar.crossVectors(i,$n)),Ar.normalize(),Ml.crossVectors($n,Ar),r[0]=Ar.x,r[4]=Ml.x,r[8]=$n.x,r[1]=Ar.y,r[5]=Ml.y,r[9]=$n.y,r[2]=Ar.z,r[6]=Ml.z,r[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],b=i[3],_=i[7],y=i[11],S=i[15],T=r[0],A=r[4],E=r[8],M=r[12],v=r[1],w=r[5],R=r[9],L=r[13],N=r[2],G=r[6],H=r[10],et=r[14],q=r[3],W=r[7],k=r[11],tt=r[15];return s[0]=o*T+a*v+l*N+c*q,s[4]=o*A+a*w+l*G+c*W,s[8]=o*E+a*R+l*H+c*k,s[12]=o*M+a*L+l*et+c*tt,s[1]=h*T+u*v+f*N+p*q,s[5]=h*A+u*w+f*G+p*W,s[9]=h*E+u*R+f*H+p*k,s[13]=h*M+u*L+f*et+p*tt,s[2]=g*T+x*v+m*N+d*q,s[6]=g*A+x*w+m*G+d*W,s[10]=g*E+x*R+m*H+d*k,s[14]=g*M+x*L+m*et+d*tt,s[3]=b*T+_*v+y*N+S*q,s[7]=b*A+_*w+y*G+S*W,s[11]=b*E+_*R+y*H+S*k,s[15]=b*M+_*L+y*et+S*tt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+s*l*u-r*c*u-s*a*f+i*c*f+r*a*p-i*l*p)+x*(+n*l*p-n*c*f+s*o*f-r*o*p+r*c*h-s*l*h)+m*(+n*c*u-n*a*p-s*o*u+i*o*p+s*a*h-i*c*h)+d*(-r*a*h-n*l*u+n*a*f+r*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],b=u*m*c-x*f*c+x*l*p-a*m*p-u*l*d+a*f*d,_=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,y=h*x*c-g*u*c+g*a*p-o*x*p-h*a*d+o*u*d,S=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,T=n*b+i*_+r*y+s*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=b*A,t[1]=(x*f*s-u*m*s-x*r*p+i*m*p+u*r*d-i*f*d)*A,t[2]=(a*m*s-x*l*s+x*r*c-i*m*c-a*r*d+i*l*d)*A,t[3]=(u*l*s-a*f*s-u*r*c+i*f*c+a*r*p-i*l*p)*A,t[4]=_*A,t[5]=(h*m*s-g*f*s+g*r*p-n*m*p-h*r*d+n*f*d)*A,t[6]=(g*l*s-o*m*s-g*r*c+n*m*c+o*r*d-n*l*d)*A,t[7]=(o*f*s-h*l*s+h*r*c-n*f*c-o*r*p+n*l*p)*A,t[8]=y*A,t[9]=(g*u*s-h*x*s-g*i*p+n*x*p+h*i*d-n*u*d)*A,t[10]=(o*x*s-g*a*s+g*i*c-n*x*c-o*i*d+n*a*d)*A,t[11]=(h*a*s-o*u*s-h*i*c+n*u*c+o*i*p-n*a*p)*A,t[12]=S*A,t[13]=(h*x*r-g*u*r+g*i*f-n*x*f-h*i*m+n*u*m)*A,t[14]=(g*a*r-o*x*r-g*i*l+n*x*l+o*i*m-n*a*m)*A,t[15]=(o*u*r-h*a*r+h*i*l-n*u*l-o*i*f+n*a*f)*A,this}scale(t){let n=this.elements,i=t.x,r=t.y,s=t.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){let r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,h=o+o,u=a+a,f=s*c,p=s*h,g=s*u,x=o*h,m=o*u,d=a*u,b=l*c,_=l*h,y=l*u,S=i.x,T=i.y,A=i.z;return r[0]=(1-(x+d))*S,r[1]=(p+y)*S,r[2]=(g-_)*S,r[3]=0,r[4]=(p-y)*T,r[5]=(1-(f+d))*T,r[6]=(m+b)*T,r[7]=0,r[8]=(g+_)*A,r[9]=(m-b)*A,r[10]=(1-(f+x))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){let r=this.elements,s=Us.set(r[0],r[1],r[2]).length(),o=Us.set(r[4],r[5],r[6]).length(),a=Us.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ai.copy(this);let c=1/s,h=1/o,u=1/a;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=u,Ai.elements[9]*=u,Ai.elements[10]*=u,n.setFromRotationMatrix(Ai),i.x=s,i.y=o,i.z=a,this}makePerspective(t,n,i,r,s,o,a=Ri,l=!1){let c=this.elements,h=2*s/(n-t),u=2*s/(i-r),f=(n+t)/(n-t),p=(i+r)/(i-r),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Ri)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===oa)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,r,s,o,a=Ri,l=!1){let c=this.elements,h=2/(n-t),u=2/(i-r),f=-(n+t)/(n-t),p=-(i+r)/(i-r),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Ri)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===oa)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Us=new B,Ai=new xe,Dg=new B(0,0,0),Ug=new B(1,1,1),Ar=new B,Ml=new B,$n=new B,up=new xe,fp=new En,hi=class e{constructor(t=0,n=0,i=0,r=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return up.makeRotationFromQuaternion(t),this.setFromRotationMatrix(up,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return fp.setFromEuler(this),this.setFromQuaternion(fp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ng=0,dp=new B,Ns=new En,rr=new xe,bl=new B,Yo=new B,Fg=new B,kg=new En,pp=new B(1,0,0),mp=new B(0,1,0),gp=new B(0,0,1),xp={type:"added"},Bg={type:"removed"},Fs={type:"childadded",child:null},Du={type:"childremoved",child:null},be=class e extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new hi,i=new En,r=new B(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xe},normalMatrix:{value:new ae}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Ns.setFromAxisAngle(t,n),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,n){return Ns.setFromAxisAngle(t,n),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(pp,t)}rotateY(t){return this.rotateOnAxis(mp,t)}rotateZ(t){return this.rotateOnAxis(gp,t)}translateOnAxis(t,n){return dp.copy(t).applyQuaternion(this.quaternion),this.position.add(dp.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(pp,t)}translateY(t){return this.translateOnAxis(mp,t)}translateZ(t){return this.translateOnAxis(gp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?bl.copy(t):bl.set(t,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(Yo,bl,this.up):rr.lookAt(bl,Yo,this.up),this.quaternion.setFromRotationMatrix(rr),r&&(rr.extractRotation(r.matrixWorld),Ns.setFromRotationMatrix(rr),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xp),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Bg),Du.child=t,this.dispatchEvent(Du),Du.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rr.multiply(t.parent.matrixWorld)),t.applyMatrix4(rr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xp),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,t,Fg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,kg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(n){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};be.DEFAULT_UP=new B(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ei=new B,sr=new B,Uu=new B,or=new B,ks=new B,Bs=new B,vp=new B,Nu=new B,Fu=new B,ku=new B,Bu=new Ne,Ou=new Ne,zu=new Ne,ar=class e{constructor(t=new B,n=new B,i=new B){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),Ei.subVectors(t,n),r.cross(Ei);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,n,i,r,s){Ei.subVectors(r,n),sr.subVectors(i,n),Uu.subVectors(t,n);let o=Ei.dot(Ei),a=Ei.dot(sr),l=Ei.dot(Uu),c=sr.dot(sr),h=sr.dot(Uu),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(t,n,i,r,s,o,a,l){return this.getBarycoord(t,n,i,r,or)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,or.x),l.addScaledVector(o,or.y),l.addScaledVector(a,or.z),l)}static getInterpolatedAttribute(t,n,i,r,s,o){return Bu.setScalar(0),Ou.setScalar(0),zu.setScalar(0),Bu.fromBufferAttribute(t,n),Ou.fromBufferAttribute(t,i),zu.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Bu,s.x),o.addScaledVector(Ou,s.y),o.addScaledVector(zu,s.z),o}static isFrontFacing(t,n,i,r){return Ei.subVectors(i,n),sr.subVectors(t,n),Ei.cross(sr).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),sr.subVectors(this.a,this.b),Ei.cross(sr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,r,s){return e.getInterpolation(t,this.a,this.b,this.c,n,i,r,s)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,r=this.b,s=this.c,o,a;ks.subVectors(r,i),Bs.subVectors(s,i),Nu.subVectors(t,i);let l=ks.dot(Nu),c=Bs.dot(Nu);if(l<=0&&c<=0)return n.copy(i);Fu.subVectors(t,r);let h=ks.dot(Fu),u=Bs.dot(Fu);if(h>=0&&u<=h)return n.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(ks,o);ku.subVectors(t,s);let p=ks.dot(ku),g=Bs.dot(ku);if(g>=0&&p<=g)return n.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),n.copy(i).addScaledVector(Bs,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return vp.subVectors(s,r),a=(u-h)/(u-h+(p-g)),n.copy(r).addScaledVector(vp,a);let d=1/(m+x+f);return o=x*d,a=f*d,n.copy(i).addScaledVector(ks,o).addScaledVector(Bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Er={h:0,s:0,l:0},Sl={h:0,s:0,l:0};function Vu(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Et=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,n),this}setRGB(t,n,i,r=ge.workingColorSpace){return this.r=t,this.g=n,this.b=i,ge.colorSpaceToWorking(this,r),this}setHSL(t,n,i,r=ge.workingColorSpace){if(t=yf(t,1),n=ue(n,0,1),i=ue(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Vu(o,s,t+1/3),this.g=Vu(o,s,t),this.b=Vu(o,s,t-1/3)}return ge.colorSpaceToWorking(this,r),this}setStyle(t,n=Te){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Te){let i=Mm[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return ge.workingToColorSpace(An.copy(this),t),Math.round(ue(An.r*255,0,255))*65536+Math.round(ue(An.g*255,0,255))*256+Math.round(ue(An.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ge.workingColorSpace){ge.workingToColorSpace(An.copy(this),n);let i=An.r,r=An.g,s=An.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=ge.workingColorSpace){return ge.workingToColorSpace(An.copy(this),n),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Te){ge.workingToColorSpace(An.copy(this),t);let n=An.r,i=An.g,r=An.b;return t!==Te?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(Er),this.setHSL(Er.h+t,Er.s+n,Er.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Er),t.getHSL(Sl);let i=ea(Er.h,Sl.h,n),r=ea(Er.s,Sl.s,n),s=ea(Er.l,Sl.l,n);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Et;Et.NAMES=Mm;var Og=0,Pi=class extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=lr(),this.name="",this.type="Material",this.blending=jr,this.side=hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Wl,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==jr&&(i.blending=this.blending),this.side!==hr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Hl&&(i.blendSrc=this.blendSrc),this.blendDst!==Wl&&(i.blendDst=this.blendDst),this.blendEquation!==Ir&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Jr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Jr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(n){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},re=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var on=new B,wl=new Ut,zg=0,Je=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zg++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=ql,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=n.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)wl.fromBufferAttribute(this,n),wl.applyMatrix3(t),this.setXY(n,wl.x,wl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyMatrix3(t),this.setXYZ(n,on.x,on.y,on.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyMatrix4(t),this.setXYZ(n,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyNormalMatrix(t),this.setXYZ(n,on.x,on.y,on.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.transformDirection(t),this.setXYZ(n,on.x,on.y,on.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Ce(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Ci(n,this.array)),n}setX(t,n){return this.normalized&&(n=Ce(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Ci(n,this.array)),n}setY(t,n){return this.normalized&&(n=Ce(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Ci(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Ce(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Ci(n,this.array)),n}setW(t,n){return this.normalized&&(n=Ce(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Ce(n,this.array),i=Ce(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,r){return t*=this.itemSize,this.normalized&&(n=Ce(n,this.array),i=Ce(i,this.array),r=Ce(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t*=this.itemSize,this.normalized&&(n=Ce(n,this.array),i=Ce(i,this.array),r=Ce(r,this.array),s=Ce(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ql&&(t.usage=this.usage),t}};var ha=class extends Je{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var ua=class extends Je{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Wt=class extends Je{constructor(t,n,i){super(new Float32Array(t),n,i)}},Vg=0,li=new xe,Gu=new be,Os=new B,Kn=new Wi,Zo=new Wi,xn=new B,he=class e extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mf(t)?ua:ha)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ae().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,n,i){return li.makeTranslation(t,n,i),this.applyMatrix4(li),this}scale(t,n,i){return li.makeScale(t,n,i),this.applyMatrix4(li),this}lookAt(t){return Gu.lookAt(t),Gu.updateMatrix(),this.applyMatrix4(Gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{let i=Math.min(t.length,n.count);for(let r=0;r<i;r++){let s=t[r];n.setXYZ(r,s.x,s.y,s.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Kn.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fr);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){let a=n[s];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(Kn.min,Zo.min),Kn.expandByPoint(xn),xn.addVectors(Kn.max,Zo.max),Kn.expandByPoint(xn)):(Kn.expandByPoint(Zo.min),Kn.expandByPoint(Zo.max))}Kn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)xn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(xn));if(n)for(let s=0,o=n.length;s<o;s++){let a=n[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xn.fromBufferAttribute(a,c),l&&(Os.fromBufferAttribute(t,c),xn.add(Os)),r=Math.max(r,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new B,l[E]=new B;let c=new B,h=new B,u=new B,f=new Ut,p=new Ut,g=new Ut,x=new B,m=new B;function d(E,M,v){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),f.fromBufferAttribute(s,E),p.fromBufferAttribute(s,M),g.fromBufferAttribute(s,v),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let w=1/(p.x*g.y-g.x*p.y);isFinite(w)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(w),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(w),a[E].add(x),a[M].add(x),a[v].add(x),l[E].add(m),l[M].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,M=b.length;E<M;++E){let v=b[E],w=v.start,R=v.count;for(let L=w,N=w+R;L<N;L+=3)d(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let _=new B,y=new B,S=new B,T=new B;function A(E){S.fromBufferAttribute(r,E),T.copy(S);let M=a[E];_.copy(M),_.sub(S.multiplyScalar(S.dot(M))).normalize(),y.crossVectors(T,M);let w=y.dot(l[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,w)}for(let E=0,M=b.length;E<M;++E){let v=b[E],w=v.start,R=v.count;for(let L=w,N=w+R;L<N;L+=3)A(t.getX(L+0)),A(t.getX(L+1)),A(t.getX(L+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Je(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let r=new B,s=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=n.count;f<p;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)xn.fromBufferAttribute(t,n),xn.normalize(),t.setXYZ(n,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Je(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);n.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(n))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yp=new xe,$r=new la,Tl=new fr,_p=new B,Al=new B,El=new B,Cl=new B,Hu=new B,Rl=new B,Mp=new B,Il=new B,Yt=class extends be{constructor(t=new he,n=new re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Rl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Hu.fromBufferAttribute(u,t),o?Rl.addScaledVector(Hu,h):Rl.addScaledVector(Hu.sub(n),h))}n.add(Rl)}return n}raycast(t,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Tl.copy(i.boundingSphere),Tl.applyMatrix4(s),$r.copy(t.ray).recast(t.near),!(Tl.containsPoint($r.origin)===!1&&($r.intersectSphere(Tl,_p)===null||$r.origin.distanceToSquared(_p)>(t.far-t.near)**2))&&(yp.copy(s).invert(),$r.copy(t.ray).applyMatrix4(yp),!(i.boundingBox!==null&&$r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,$r)))}_computeIntersections(t,n,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,S=_;y<S;y+=3){let T=a.getX(y),A=a.getX(y+1),E=a.getX(y+2);r=Pl(this,d,t,i,c,h,u,T,A,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let b=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);r=Pl(this,o,t,i,c,h,u,b,_,y),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,S=_;y<S;y+=3){let T=y,A=y+1,E=y+2;r=Pl(this,d,t,i,c,h,u,T,A,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let b=m,_=m+1,y=m+2;r=Pl(this,o,t,i,c,h,u,b,_,y),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}};function Gg(e,t,n,i,r,s,o,a){let l;if(t.side===Xe?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===hr,a),l===null)return null;Il.copy(a),Il.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Il);return c<n.near||c>n.far?null:{distance:c,point:Il.clone(),object:e}}function Pl(e,t,n,i,r,s,o,a,l,c){e.getVertexPosition(a,Al),e.getVertexPosition(l,El),e.getVertexPosition(c,Cl);let h=Gg(e,t,n,i,Al,El,Cl,Mp);if(h){let u=new B;ar.getBarycoord(Mp,Al,El,Cl,u),r&&(h.uv=ar.getInterpolatedAttribute(r,a,l,c,u,new Ut)),s&&(h.uv1=ar.getInterpolatedAttribute(s,a,l,c,u,new Ut)),o&&(h.normal=ar.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};ar.getNormal(Al,El,Cl,f.normal),h.face=f,h.barycoord=u}return h}var Rn=class e extends he{constructor(t=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,i,n,t,o,s,0),g("z","y","x",1,-1,i,n,-t,o,s,1),g("x","z","y",1,1,t,i,n,r,o,2),g("x","z","y",1,-1,t,i,-n,r,o,3),g("x","y","z",1,-1,t,n,i,r,s,4),g("x","y","z",-1,-1,t,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function g(x,m,d,b,_,y,S,T,A,E,M){let v=y/A,w=S/E,R=y/2,L=S/2,N=T/2,G=A+1,H=E+1,et=0,q=0,W=new B;for(let k=0;k<H;k++){let tt=k*w-L;for(let ft=0;ft<G;ft++){let gt=ft*v-R;W[x]=gt*b,W[m]=tt*_,W[d]=N,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[d]=T>0?1:-1,h.push(W.x,W.y,W.z),u.push(ft/A),u.push(1-k/E),et+=1}}for(let k=0;k<E;k++)for(let tt=0;tt<A;tt++){let ft=f+tt+G*k,gt=f+tt+G*(k+1),Tt=f+(tt+1)+G*(k+1),bt=f+(tt+1)+G*k;l.push(ft,gt,bt),l.push(gt,Tt,bt),q+=6}a.addGroup(p,q,M),p+=q,f+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function hs(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let r=e[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function Pn(e){let t={};for(let n=0;n<e.length;n++){let i=hs(e[n]);for(let r in i)t[r]=i[r]}return t}function Hg(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function bf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var bm={clone:hs,merge:Pn},Wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wg,this.fragmentShader=Xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=Hg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},fa=class extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cr=new B,bp=new Ut,Sp=new Ut,vn=class extends fa{constructor(t=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Ks*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cr.x,Cr.y).multiplyScalar(-t/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cr.x,Cr.y).multiplyScalar(-t/Cr.z)}getViewSize(t,n){return this.getViewBounds(t,bp,Sp),n.subVectors(Sp,bp)}setViewOffset(t,n,i,r,s,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(ta*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},zs=-90,Vs=1,Kl=class extends be{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vn(zs,Vs,t,n);r.layers=this.layers,this.add(r);let s=new vn(zs,Vs,t,n);s.layers=this.layers,this.add(s);let o=new vn(zs,Vs,t,n);o.layers=this.layers,this.add(o);let a=new vn(zs,Vs,t,n);a.layers=this.layers,this.add(a);let l=new vn(zs,Vs,t,n);l.layers=this.layers,this.add(l);let c=new vn(zs,Vs,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(let c of n)this.remove(c);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(n,s),t.setRenderTarget(i,1,r),t.render(n,o),t.setRenderTarget(i,2,r),t.render(n,a),t.setRenderTarget(i,3,r),t.render(n,l),t.setRenderTarget(i,4,r),t.render(n,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(n,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},da=class extends Cn{constructor(t=[],n=ls,i,r,s,o,a,l,c,h){super(t,n,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jl=class extends Xn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new da(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Rn(5,5,5),s=new hn({name:"CubemapFromEquirect",uniforms:hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:dr});s.uniforms.tEquirect.value=n;let o=new Yt(r,s),a=n.minFilter;return n.minFilter===Ur&&(n.minFilter=Wn),new Kl(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,r);t.setRenderTarget(s)}},Ii=class extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}},qg={type:"move"},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=n.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qg)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Ii;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},Jn=class e{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=n}clone(){return new e(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var es=class extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},pa=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=ql,this.updateRanges=[],this.version=0,this.uuid=lr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=n.array[i+r];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=lr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=lr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new B,eo=class e{constructor(t,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)Fn.fromBufferAttribute(this,n),Fn.applyMatrix4(t),this.setXYZ(n,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Fn.fromBufferAttribute(this,n),Fn.applyNormalMatrix(t),this.setXYZ(n,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Fn.fromBufferAttribute(this,n),Fn.transformDirection(t),this.setXYZ(n,Fn.x,Fn.y,Fn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Ce(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=Ce(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=Ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=Ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=Ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Ci(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Ci(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Ci(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Ci(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=Ce(n,this.array),i=Ce(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=Ce(n,this.array),i=Ce(i,this.array),r=Ce(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=Ce(n,this.array),i=Ce(i,this.array),r=Ce(r,this.array),s=Ce(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new Je(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ui=class extends Pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gs,$o=new B,Hs=new B,Ws=new B,Xs=new Ut,Ko=new Ut,Sm=new xe,Ll=new B,Jo=new B,Dl=new B,wp=new Ut,Wu=new Ut,Tp=new Ut,Li=class extends be{constructor(t=new ui){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new he;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new pa(n,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new eo(i,3,0,!1)),Gs.setAttribute("uv",new eo(i,2,3,!1))}this.geometry=Gs,this.material=t,this.center=new Ut(.5,.5),this.count=1}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),Sm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Ws.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Ul(Ll.set(-.5,-.5,0),Ws,o,Hs,r,s),Ul(Jo.set(.5,-.5,0),Ws,o,Hs,r,s),Ul(Dl.set(.5,.5,0),Ws,o,Hs,r,s),wp.set(0,0),Wu.set(1,0),Tp.set(1,1);let a=t.ray.intersectTriangle(Ll,Jo,Dl,!1,$o);if(a===null&&(Ul(Jo.set(-.5,.5,0),Ws,o,Hs,r,s),Wu.set(0,1),a=t.ray.intersectTriangle(Ll,Dl,Jo,!1,$o),a===null))return;let l=t.ray.origin.distanceTo($o);l<t.near||l>t.far||n.push({distance:l,point:$o.clone(),uv:ar.getInterpolation($o,Ll,Jo,Dl,wp,Wu,Tp,new Ut),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ul(e,t,n,i,r,s){Xs.subVectors(e,n).addScalar(.5).multiply(i),r!==void 0?(Ko.x=s*Xs.x-r*Xs.y,Ko.y=r*Xs.x+s*Xs.y):Ko.copy(Xs),e.copy(t),e.x+=Ko.x,e.y+=Ko.y,e.applyMatrix4(Sm)}var no=class extends Cn{constructor(t=null,n=1,i=1,r,s,o,a,l,c=Hn,h=Hn,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var io=class extends Je{constructor(t,n,i,r=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new xe,Ap=new xe,Nl=[],Ep=new Wi,Yg=new xe,jo=new Yt,Qo=new fr,je=class extends Yt{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new io(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Yg)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,qs),Ep.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(Ep)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new fr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,qs),Qo.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Qo)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,n){let i=this.matrixWorld,r=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(i),t.ray.intersectsSphere(Qo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,qs),Ap.multiplyMatrices(i,qs),jo.matrixWorld=Ap,jo.raycast(t,Nl);for(let o=0,a=Nl.length;o<a;o++){let l=Nl[o];l.instanceId=s,l.object=this,n.push(l)}Nl.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new no(new Float32Array(r*this.count),r,this.count,po,Fi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xu=new B,Zg=new B,$g=new ae,ci=class{constructor(t=new B(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,r){return this.normal.set(t,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let r=Xu.subVectors(i,n).cross(Zg.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Xu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||$g.getNormalMatrix(t),r=this.coplanarPoint(Xu).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Kr=new fr,Kg=new Ut(.5,.5),Fl=new B,ro=class{constructor(t=new ci,n=new ci,i=new ci,r=new ci,s=new ci,o=new ci){this.planes=[t,n,i,r,s,o]}set(t,n,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ri,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],p=s[7],g=s[8],x=s[9],m=s[10],d=s[11],b=s[12],_=s[13],y=s[14],S=s[15];if(r[0].setComponents(c-o,p-h,d-g,S-b).normalize(),r[1].setComponents(c+o,p+h,d+g,S+b).normalize(),r[2].setComponents(c+a,p+u,d+x,S+_).normalize(),r[3].setComponents(c-a,p-u,d-x,S-_).normalize(),i)r[4].setComponents(l,f,m,y).normalize(),r[5].setComponents(c-l,p-f,d-m,S-y).normalize();else if(r[4].setComponents(c-l,p-f,d-m,S-y).normalize(),n===Ri)r[5].setComponents(c+l,p+f,d+m,S+y).normalize();else if(n===oa)r[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Kr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(t){Kr.center.set(0,0,0);let n=Kg.distanceTo(t.center);return Kr.radius=.7071067811865476+n,Kr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(t){let n=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Fl.x=r.normal.x>0?t.max.x:t.min.x,Fl.y=r.normal.y>0?t.max.y:t.min.y,Fl.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var so=class extends Pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cp=new xe,tf=new la,kl=new fr,Bl=new B,ma=class extends be{constructor(t=new he,n=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kl.copy(i.boundingSphere),kl.applyMatrix4(r),kl.radius+=s,t.ray.intersectsSphere(kl)===!1)return;Cp.copy(r).invert(),tf.copy(t.ray).applyMatrix4(Cp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let m=c.getX(g);Bl.fromBufferAttribute(u,m),Rp(Bl,m,l,r,t,n,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,x=p;g<x;g++)Bl.fromBufferAttribute(u,g),Rp(Bl,g,l,r,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Rp(e,t,n,i,r,s,o){let a=tf.distanceSqToPoint(e);if(a<n){let l=new B;tf.closestPointToPoint(e,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Di=class extends Cn{constructor(t,n,i,r,s,o,a,l,c){super(t,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ns=class extends Cn{constructor(t,n,i=Yi,r,s,o,a=Hn,l=Hn,c,h=$s,u=1){if(h!==$s&&h!==fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:n,depth:u};super(f,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},ga=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Pr=class e extends he{constructor(t=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let s=[],o=[],a=[],l=[],c=new B,h=new Ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=n;u++,f+=3){let p=i+u/n*r;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=n;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sn=class e extends he{constructor(t=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],p=[],g=0,x=[],m=i/2,d=0;b(),o===!1&&(t>0&&_(!0),n>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(p,2));function b(){let y=new B,S=new B,T=0,A=(n-t)/i;for(let E=0;E<=s;E++){let M=[],v=E/s,w=v*(n-t)+t;for(let R=0;R<=r;R++){let L=R/r,N=L*l+a,G=Math.sin(N),H=Math.cos(N);S.x=w*G,S.y=-v*i+m,S.z=w*H,u.push(S.x,S.y,S.z),y.set(G,A,H).normalize(),f.push(y.x,y.y,y.z),p.push(L,1-v),M.push(g++)}x.push(M)}for(let E=0;E<r;E++)for(let M=0;M<s;M++){let v=x[M][E],w=x[M+1][E],R=x[M+1][E+1],L=x[M][E+1];(t>0||M!==0)&&(h.push(v,w,L),T+=3),(n>0||M!==s-1)&&(h.push(w,R,L),T+=3)}c.addGroup(d,T,0),d+=T}function _(y){let S=g,T=new Ut,A=new B,E=0,M=y===!0?t:n,v=y===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,m*v,0),f.push(0,v,0),p.push(.5,.5),g++;let w=g;for(let R=0;R<=r;R++){let N=R/r*l+a,G=Math.cos(N),H=Math.sin(N);A.x=M*H,A.y=m*v,A.z=M*G,u.push(A.x,A.y,A.z),f.push(0,v,0),T.x=G*.5+.5,T.y=H*.5*v+.5,p.push(T.x,T.y),g++}for(let R=0;R<r;R++){let L=S+R,N=w+R;y===!0?h.push(N,N+1,L):h.push(N+1,N,L),E+=3}c.addGroup(d,E,y===!0?1:2),d+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xa=class e extends he{constructor(t=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(s.slice(),3)),this.setAttribute("uv",new Wt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let _=new B,y=new B,S=new B;for(let T=0;T<n.length;T+=3)p(n[T+0],_),p(n[T+1],y),p(n[T+2],S),l(_,y,S,b)}function l(b,_,y,S){let T=S+1,A=[];for(let E=0;E<=T;E++){A[E]=[];let M=b.clone().lerp(y,E/T),v=_.clone().lerp(y,E/T),w=T-E;for(let R=0;R<=w;R++)R===0&&E===T?A[E][R]=M:A[E][R]=M.clone().lerp(v,R/w)}for(let E=0;E<T;E++)for(let M=0;M<2*(T-E)-1;M++){let v=Math.floor(M/2);M%2===0?(f(A[E][v+1]),f(A[E+1][v]),f(A[E][v])):(f(A[E][v+1]),f(A[E+1][v+1]),f(A[E+1][v]))}}function c(b){let _=new B;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(b),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function h(){let b=new B;for(let _=0;_<s.length;_+=3){b.x=s[_+0],b.y=s[_+1],b.z=s[_+2];let y=m(b)/2/Math.PI+.5,S=d(b)/Math.PI+.5;o.push(y,1-S)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let _=o[b+0],y=o[b+2],S=o[b+4],T=Math.max(_,y,S),A=Math.min(_,y,S);T>.9&&A<.1&&(_<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),S<.2&&(o[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function p(b,_){let y=b*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){let b=new B,_=new B,y=new B,S=new B,T=new Ut,A=new Ut,E=new Ut;for(let M=0,v=0;M<s.length;M+=9,v+=6){b.set(s[M+0],s[M+1],s[M+2]),_.set(s[M+3],s[M+4],s[M+5]),y.set(s[M+6],s[M+7],s[M+8]),T.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),E.set(o[v+4],o[v+5]),S.copy(b).add(_).add(y).divideScalar(3);let w=m(S);x(T,v+0,b,w),x(A,v+2,_,w),x(E,v+4,y,w)}}function x(b,_,y,S){S<0&&b.x===1&&(o[_]=b.x-1),y.x===0&&y.z===0&&(o[_]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},va=class e extends xa{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,n),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),r=0,s=i.length,o;n?o=n:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let h=i[r],f=i[r+1]-h,p=(o-h)/f;return(r+p)/(s-1)}getTangent(t,n){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new Ut:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new B,r=[],s=[],o=[],a=new B,l=new xe;for(let p=0;p<=t;p++){let g=p/t;r[p]=this.getTangentAt(g,new B)}s[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ue(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(n===!0){let p=Math.acos(ue(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ya=class extends fi{constructor(t=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,n=new Ut){let i=n,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jl=class extends ya{constructor(t,n,i,r,s,o){super(t,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sf(){let e=0,t=0,n=0,i=0;function r(s,o,a,l){e=s,t=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,r(o,a,f,p)},calc:function(s){let o=s*s,a=o*s;return e+t*s+n*o+i*a}}}var Ol=new B,qu=new Sf,Yu=new Sf,Zu=new Sf,Xi=class extends fi{constructor(t=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=r}getPoint(t,n=new B){let i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(Ol.subVectors(r[0],r[1]).add(r[0]),c=Ol);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Ol.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Ol),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),qu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),Yu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),Zu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(qu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Yu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Zu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(qu.calc(l),Yu.calc(l),Zu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(new B().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ip(e,t,n,i,r){let s=(i-t)*.5,o=(r-n)*.5,a=e*e,l=e*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*e+n}function Jg(e,t){let n=1-e;return n*n*t}function jg(e,t){return 2*(1-e)*e*t}function Qg(e,t){return e*e*t}function na(e,t,n,i){return Jg(e,t)+jg(e,n)+Qg(e,i)}function t1(e,t){let n=1-e;return n*n*n*t}function e1(e,t){let n=1-e;return 3*n*n*e*t}function n1(e,t){return 3*(1-e)*e*e*t}function i1(e,t){return e*e*e*t}function ia(e,t,n,i,r){return t1(e,t)+e1(e,n)+n1(e,i)+i1(e,r)}var Ql=class extends fi{constructor(t=new Ut,n=new Ut,i=new Ut,r=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=r}getPoint(t,n=new Ut){let i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ia(t,r.x,s.x,o.x,a.x),ia(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oo=class extends fi{constructor(t=new B,n=new B,i=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=r}getPoint(t,n=new B){let i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ia(t,r.x,s.x,o.x,a.x),ia(t,r.y,s.y,o.y,a.y),ia(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tc=class extends fi{constructor(t=new Ut,n=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new Ut){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new Ut){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ec=class extends fi{constructor(t=new B,n=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new B){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new B){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nc=class extends fi{constructor(t=new Ut,n=new Ut,i=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new Ut){let i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(na(t,r.x,s.x,o.x),na(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends fi{constructor(t=new B,n=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new B){let i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(na(t,r.x,s.x,o.x),na(t,r.y,s.y,o.y),na(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ic=class extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new Ut){let i=n,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(Ip(a,l.x,c.x,h.x,u.x),Ip(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(new Ut().fromArray(r))}return this}},r1=Object.freeze({__proto__:null,ArcCurve:jl,CatmullRomCurve3:Xi,CubicBezierCurve:Ql,CubicBezierCurve3:oo,EllipseCurve:ya,LineCurve:tc,LineCurve3:ec,QuadraticBezierCurve:nc,QuadraticBezierCurve3:_a,SplineCurve:ic});var jn=class e extends xa{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}};var se=class e extends he{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};let s=t/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=n/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let b=d*f-o;for(let _=0;_<c;_++){let y=_*u-s;g.push(y,-b,0),x.push(0,0,1),m.push(_/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<a;b++){let _=b+c*d,y=b+c*(d+1),S=b+1+c*(d+1),T=b+1+c*d;p.push(_,y,T),p.push(y,S,T)}this.setIndex(p),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Qn=class e extends he{constructor(t=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],h=[],u=t,f=(n-t)/r,p=new B,g=new Ut;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let d=s+m/i*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/n+1)/2,g.y=(p.y/n+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<r;x++){let m=x*(i+1);for(let d=0;d<i;d++){let b=d+m,_=b,y=b+i+1,S=b+i+2,T=b+1;a.push(_,y,T),a.push(y,S,T)}}this.setIndex(a),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ui=class e extends he{constructor(t=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,f=new B,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let b=[],_=d/i,y=0;d===0&&o===0?y=.5/n:d===i&&l===Math.PI&&(y=-.5/n);for(let S=0;S<=n;S++){let T=S/n;u.x=-t*Math.cos(r+T*s)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(r+T*s)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+y,1-_),b.push(c++)}h.push(b)}for(let d=0;d<i;d++)for(let b=0;b<n;b++){let _=h[d][b+1],y=h[d][b],S=h[d+1][b],T=h[d+1][b+1];(d!==0||o>0)&&p.push(_,y,T),(d!==i-1||l<Math.PI)&&p.push(y,S,T)}this.setIndex(p),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var di=class e extends he{constructor(t=1,n=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new B,u=new B,f=new B;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){let x=g/r*s,m=p/i*Math.PI*2;u.x=(t+n*Math.cos(m))*Math.cos(x),u.y=(t+n*Math.cos(m))*Math.sin(x),u.z=n*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){let x=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,d=(r+1)*(p-1)+g,b=(r+1)*p+g;o.push(x,m,b),o.push(m,d,b)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var is=class e extends he{constructor(t=new _a(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(n,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new Ut,h=new B,u=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(p,2));function x(){for(let _=0;_<n;_++)m(_);m(s===!1?n:0),b(),d()}function m(_){h=t.getPointAt(_/n,h);let y=o.normals[_],S=o.binormals[_];for(let T=0;T<=r;T++){let A=T/r*Math.PI*2,E=Math.sin(A),M=-Math.cos(A);l.x=M*y.x+E*S.x,l.y=M*y.y+E*S.y,l.z=M*y.z+E*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let _=1;_<=n;_++)for(let y=1;y<=r;y++){let S=(r+1)*(_-1)+(y-1),T=(r+1)*_+(y-1),A=(r+1)*_+y,E=(r+1)*(_-1)+y;g.push(S,T,E),g.push(T,A,E)}}function b(){for(let _=0;_<=n;_++)for(let y=0;y<=r;y++)c.x=_/n,c.y=y/r,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new e(new r1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var In=class extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oh,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Se=class extends Pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oh,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},rs=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rc=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function s1(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var ss=class{constructor(t,n,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=n[++i],t<r)break t}o=n.length;break e}if(!(t>=s)){let a=n[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)n[o]=i[s+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sc=class extends ss{constructor(t,n,i,r){super(t,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ku,endingEnd:Ku}}intervalChanged_(t,n,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ju:s=t,a=2*n-i;break;case ju:s=r.length-2,a=n+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ju:o=t,l=2*i-n;break;case ju:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-n)/(r-n),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let S=0;S!==a;++S)s[S]=d*o[h+S]+b*o[c+S]+_*o[l+S]+y*o[u+S];return s}},oc=class extends ss{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-n)/(r-n),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},ac=class extends ss{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,n,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zl(n,this.TimeBufferType),this.values=zl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:zl(t.times,Array),values:zl(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case ra:n=this.InterpolantFactoryMethodDiscrete;break;case Xl:n=this.InterpolantFactoryMethodLinear;break;case Vl:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return Xl;case this.InterpolantFactoryMethodSmooth:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=t}return this}trim(t,n){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>n;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&s1(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Vl,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*i,f=u-i,p=u+i;for(let g=0;g!==i;++g){let x=n[u+g];if(x!==n[f+g]||x!==n[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)n[f+p]=n[u+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,t,n);return r.createInterpolant=this.createInterpolant,r}};ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Xl;var Lr=class extends ti{constructor(t,n,i){super(t,n,i)}};Lr.prototype.ValueTypeName="bool";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=ra;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends ti{constructor(t,n,i,r){super(t,n,i,r)}};lc.prototype.ValueTypeName="color";var cc=class extends ti{constructor(t,n,i,r){super(t,n,i,r)}};cc.prototype.ValueTypeName="number";var hc=class extends ss{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(r-n),c=t*a;for(let h=c+a;c!==h;c+=4)En.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ma=class extends ti{constructor(t,n,i,r){super(t,n,i,r)}InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends ti{constructor(t,n,i){super(t,n,i)}};Dr.prototype.ValueTypeName="string";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=ra;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends ti{constructor(t,n,i,r){super(t,n,i,r)}};uc.prototype.ValueTypeName="vector";var Gl={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},fc=class{constructor(t,n,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ah=new fc,ao=class{constructor(t){this.manager=t!==void 0?t:ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(r,s){i.load(t,r,n,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=new WeakMap,dc=class extends ao{constructor(t){super(t)}load(t,n,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Gl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){n&&n(o),s.manager.itemEnd(t)},0);else{let u=Ys.get(o);u===void 0&&(u=[],Ys.set(o,u)),u.push({onLoad:n,onError:r})}return o}let a=Js("img");function l(){h(),n&&n(this);let u=Ys.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}Ys.delete(this),s.manager.itemEnd(t)}function c(u){h(),r&&r(u),Gl.remove(`image:${t}`);let f=Ys.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(u)}Ys.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Gl.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var ei=class extends ao{constructor(t){super(t)}load(t,n,i,r){let s=new Cn,o=new dc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,n!==void 0&&n(s)},i,r),s}},ba=class extends be{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},ni=class extends ba{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},$u=new xe,Pp=new B,Lp=new B,ef=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Ni,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ro,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Pp.setFromMatrixPosition(t.matrixWorld),n.position.copy(Pp),Lp.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Lp),n.updateMatrixWorld(),$u.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($u,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($u)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var os=class extends fa{constructor(t=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},nf=class extends ef{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wn=class extends ba{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new nf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var pc=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var wf="\\[\\]\\.:\\/",o1=new RegExp("["+wf+"]","g"),Tf="[^"+wf+"]",a1="[^"+wf.replace("\\.","")+"]",l1=/((?:WC+[\/:])*)/.source.replace("WC",Tf),c1=/(WCOD+)?/.source.replace("WCOD",a1),h1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tf),u1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tf),f1=new RegExp("^"+l1+c1+h1+u1+"$"),d1=["material","materials","bones","map"],rf=class{constructor(t,n,i){let r=i||ke.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,r)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},ke=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(o1,"")}static parseTrackName(t){let n=f1.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);d1.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[n++]=i[r]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=rf;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I2=new Float32Array(1);function Af(e,t,n,i){let r=p1(i);switch(n){case pf:return e*t;case po:return e*t/r.components*r.byteLength;case Rc:return e*t/r.components*r.byteLength;case gf:return e*t*2/r.components*r.byteLength;case Ic:return e*t*2/r.components*r.byteLength;case mf:return e*t*3/r.components*r.byteLength;case pi:return e*t*4/r.components*r.byteLength;case Pc:return e*t*4/r.components*r.byteLength;case Ta:case Aa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ea:case Ca:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Dc:case Nc:return Math.max(e,16)*Math.max(t,8)/4;case Lc:case Uc:return Math.max(e,8)*Math.max(t,8)/2;case Fc:case kc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Bc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case qc:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case $c:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case jc:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Qc:case th:case eh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nh:case ih:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rh:case sh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function p1(e){switch(e){case Ni:case hf:return{byteLength:1,components:1};case co:case uf:case ho:return{byteLength:2,components:1};case Ec:case Cc:return{byteLength:2,components:4};case Yi:case Ac:case Fi:return{byteLength:4,components:1};case ff:case df:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ym(){let e=null,t=!1,n=null,i=null;function r(s,o){n(s,o),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function y1(e){let t=new WeakMap;function n(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(e.bindBuffer(c,a),u.length===0)e.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];e.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var _1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,b1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,E1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,R1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,D1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,U1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,G1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,H1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,W1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,X1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,q1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K1="gl_FragColor = linearToOutputTexel( gl_FragColor );",J1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Q1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ax=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ux=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,fx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,px=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,vx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_x=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Rx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$x=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,rv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ov=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,dv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,pv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,vv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_v=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Av=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ev=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Cv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Uv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Bv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ov=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Wv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Zv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$v=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,le={alphahash_fragment:_1,alphahash_pars_fragment:M1,alphamap_fragment:b1,alphamap_pars_fragment:S1,alphatest_fragment:w1,alphatest_pars_fragment:T1,aomap_fragment:A1,aomap_pars_fragment:E1,batching_pars_vertex:C1,batching_vertex:R1,begin_vertex:I1,beginnormal_vertex:P1,bsdfs:L1,iridescence_fragment:D1,bumpmap_pars_fragment:U1,clipping_planes_fragment:N1,clipping_planes_pars_fragment:F1,clipping_planes_pars_vertex:k1,clipping_planes_vertex:B1,color_fragment:O1,color_pars_fragment:z1,color_pars_vertex:V1,color_vertex:G1,common:H1,cube_uv_reflection_fragment:W1,defaultnormal_vertex:X1,displacementmap_pars_vertex:q1,displacementmap_vertex:Y1,emissivemap_fragment:Z1,emissivemap_pars_fragment:$1,colorspace_fragment:K1,colorspace_pars_fragment:J1,envmap_fragment:j1,envmap_common_pars_fragment:Q1,envmap_pars_fragment:tx,envmap_pars_vertex:ex,envmap_physical_pars_fragment:fx,envmap_vertex:nx,fog_vertex:ix,fog_pars_vertex:rx,fog_fragment:sx,fog_pars_fragment:ox,gradientmap_pars_fragment:ax,lightmap_pars_fragment:lx,lights_lambert_fragment:cx,lights_lambert_pars_fragment:hx,lights_pars_begin:ux,lights_toon_fragment:dx,lights_toon_pars_fragment:px,lights_phong_fragment:mx,lights_phong_pars_fragment:gx,lights_physical_fragment:xx,lights_physical_pars_fragment:vx,lights_fragment_begin:yx,lights_fragment_maps:_x,lights_fragment_end:Mx,logdepthbuf_fragment:bx,logdepthbuf_pars_fragment:Sx,logdepthbuf_pars_vertex:wx,logdepthbuf_vertex:Tx,map_fragment:Ax,map_pars_fragment:Ex,map_particle_fragment:Cx,map_particle_pars_fragment:Rx,metalnessmap_fragment:Ix,metalnessmap_pars_fragment:Px,morphinstance_vertex:Lx,morphcolor_vertex:Dx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Nx,morphtarget_vertex:Fx,normal_fragment_begin:kx,normal_fragment_maps:Bx,normal_pars_fragment:Ox,normal_pars_vertex:zx,normal_vertex:Vx,normalmap_pars_fragment:Gx,clearcoat_normal_fragment_begin:Hx,clearcoat_normal_fragment_maps:Wx,clearcoat_pars_fragment:Xx,iridescence_pars_fragment:qx,opaque_fragment:Yx,packing:Zx,premultiplied_alpha_fragment:$x,project_vertex:Kx,dithering_fragment:Jx,dithering_pars_fragment:jx,roughnessmap_fragment:Qx,roughnessmap_pars_fragment:tv,shadowmap_pars_fragment:ev,shadowmap_pars_vertex:nv,shadowmap_vertex:iv,shadowmask_pars_fragment:rv,skinbase_vertex:sv,skinning_pars_vertex:ov,skinning_vertex:av,skinnormal_vertex:lv,specularmap_fragment:cv,specularmap_pars_fragment:hv,tonemapping_fragment:uv,tonemapping_pars_fragment:fv,transmission_fragment:dv,transmission_pars_fragment:pv,uv_pars_fragment:mv,uv_pars_vertex:gv,uv_vertex:xv,worldpos_vertex:vv,background_vert:yv,background_frag:_v,backgroundCube_vert:Mv,backgroundCube_frag:bv,cube_vert:Sv,cube_frag:wv,depth_vert:Tv,depth_frag:Av,distanceRGBA_vert:Ev,distanceRGBA_frag:Cv,equirect_vert:Rv,equirect_frag:Iv,linedashed_vert:Pv,linedashed_frag:Lv,meshbasic_vert:Dv,meshbasic_frag:Uv,meshlambert_vert:Nv,meshlambert_frag:Fv,meshmatcap_vert:kv,meshmatcap_frag:Bv,meshnormal_vert:Ov,meshnormal_frag:zv,meshphong_vert:Vv,meshphong_frag:Gv,meshphysical_vert:Hv,meshphysical_frag:Wv,meshtoon_vert:Xv,meshtoon_frag:qv,points_vert:Yv,points_frag:Zv,shadow_vert:$v,shadow_frag:Kv,sprite_vert:Jv,sprite_frag:jv},Lt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Zi={basic:{uniforms:Pn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Pn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Et(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Pn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Pn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Pn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Et(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Pn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Pn([Lt.points,Lt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Pn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Pn([Lt.common,Lt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Pn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Pn([Lt.sprite,Lt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:Pn([Lt.common,Lt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:Pn([Lt.lights,Lt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Zi.physical={uniforms:Pn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var lh={r:0,b:0,g:0},us=new hi,Qv=new xe;function ty(e,t,n,i,r,s,o){let a=new Et(0),l=s===!0?0:1,c,h,u=null,f=0,p=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?n:t).get(y)),y}function x(_){let y=!1,S=g(_);S===null?d(a,l):S&&S.isColor&&(d(S,1),y=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(_,y){let S=g(y);S&&(S.isCubeTexture||S.mapping===Sa)?(h===void 0&&(h=new Yt(new Rn(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:hs(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),us.copy(y.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(us)),h.material.toneMapped=ge.getTransfer(S.colorSpace)!==Re,(u!==S||f!==S.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,p=e.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Yt(new se(2,2),new hn({name:"BackgroundMaterial",uniforms:hs(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ge.getTransfer(S.colorSpace)!==Re,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,p=e.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,y){_.getRGB(lh,bf(e)),i.buffers.color.setClear(lh.r,lh.g,lh.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(a,l)},render:x,addToRenderList:m,dispose:b}}function ey(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(v,w,R,L,N){let G=!1,H=u(L,R,w);s!==H&&(s=H,c(s.object)),G=p(v,L,R,N),G&&g(v,L,R,N),N!==null&&t.update(N,e.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(v,w,R,L),N!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return e.createVertexArray()}function c(v){return e.bindVertexArray(v)}function h(v){return e.deleteVertexArray(v)}function u(v,w,R){let L=R.wireframe===!0,N=i[v.id];N===void 0&&(N={},i[v.id]=N);let G=N[w.id];G===void 0&&(G={},N[w.id]=G);let H=G[L];return H===void 0&&(H=f(l()),G[L]=H),H}function f(v){let w=[],R=[],L=[];for(let N=0;N<n;N++)w[N]=0,R[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:R,attributeDivisors:L,object:v,attributes:{},index:null}}function p(v,w,R,L){let N=s.attributes,G=w.attributes,H=0,et=R.getAttributes();for(let q in et)if(et[q].location>=0){let k=N[q],tt=G[q];if(tt===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(tt=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(tt=v.instanceColor)),k===void 0||k.attribute!==tt||tt&&k.data!==tt.data)return!0;H++}return s.attributesNum!==H||s.index!==L}function g(v,w,R,L){let N={},G=w.attributes,H=0,et=R.getAttributes();for(let q in et)if(et[q].location>=0){let k=G[q];k===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(k=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(k=v.instanceColor));let tt={};tt.attribute=k,k&&k.data&&(tt.data=k.data),N[q]=tt,H++}s.attributes=N,s.attributesNum=H,s.index=L}function x(){let v=s.newAttributes;for(let w=0,R=v.length;w<R;w++)v[w]=0}function m(v){d(v,0)}function d(v,w){let R=s.newAttributes,L=s.enabledAttributes,N=s.attributeDivisors;R[v]=1,L[v]===0&&(e.enableVertexAttribArray(v),L[v]=1),N[v]!==w&&(e.vertexAttribDivisor(v,w),N[v]=w)}function b(){let v=s.newAttributes,w=s.enabledAttributes;for(let R=0,L=w.length;R<L;R++)w[R]!==v[R]&&(e.disableVertexAttribArray(R),w[R]=0)}function _(v,w,R,L,N,G,H){H===!0?e.vertexAttribIPointer(v,w,R,N,G):e.vertexAttribPointer(v,w,R,L,N,G)}function y(v,w,R,L){x();let N=L.attributes,G=R.getAttributes(),H=w.defaultAttributeValues;for(let et in G){let q=G[et];if(q.location>=0){let W=N[et];if(W===void 0&&(et==="instanceMatrix"&&v.instanceMatrix&&(W=v.instanceMatrix),et==="instanceColor"&&v.instanceColor&&(W=v.instanceColor)),W!==void 0){let k=W.normalized,tt=W.itemSize,ft=t.get(W);if(ft===void 0)continue;let gt=ft.buffer,Tt=ft.type,bt=ft.bytesPerElement,Z=Tt===e.INT||Tt===e.UNSIGNED_INT||W.gpuType===Ac;if(W.isInterleavedBufferAttribute){let K=W.data,ot=K.stride,_t=W.offset;if(K.isInstancedInterleavedBuffer){for(let xt=0;xt<q.locationSize;xt++)d(q.location+xt,K.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xt=0;xt<q.locationSize;xt++)m(q.location+xt);e.bindBuffer(e.ARRAY_BUFFER,gt);for(let xt=0;xt<q.locationSize;xt++)_(q.location+xt,tt/q.locationSize,Tt,k,ot*bt,(_t+tt/q.locationSize*xt)*bt,Z)}else{if(W.isInstancedBufferAttribute){for(let K=0;K<q.locationSize;K++)d(q.location+K,W.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let K=0;K<q.locationSize;K++)m(q.location+K);e.bindBuffer(e.ARRAY_BUFFER,gt);for(let K=0;K<q.locationSize;K++)_(q.location+K,tt/q.locationSize,Tt,k,tt*bt,tt/q.locationSize*K*bt,Z)}}else if(H!==void 0){let k=H[et];if(k!==void 0)switch(k.length){case 2:e.vertexAttrib2fv(q.location,k);break;case 3:e.vertexAttrib3fv(q.location,k);break;case 4:e.vertexAttrib4fv(q.location,k);break;default:e.vertexAttrib1fv(q.location,k)}}}}b()}function S(){E();for(let v in i){let w=i[v];for(let R in w){let L=w[R];for(let N in L)h(L[N].object),delete L[N];delete w[R]}delete i[v]}}function T(v){if(i[v.id]===void 0)return;let w=i[v.id];for(let R in w){let L=w[R];for(let N in L)h(L[N].object),delete L[N];delete w[R]}delete i[v.id]}function A(v){for(let w in i){let R=i[w];if(R[v.id]===void 0)continue;let L=R[v.id];for(let N in L)h(L[N].object),delete L[N];delete R[v.id]}}function E(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function ny(e,t,n){let i;function r(c){i=c}function s(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,u){u!==0&&(e.drawArraysInstanced(i,c,h,u),n.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];n.update(p,i,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];n.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function iy(e,t,n,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==pi&&i.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let E=A===ho&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ni&&i.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Fi&&!E)}function l(A){if(A==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,T=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:S,maxSamples:T}}function ry(e){let t=this,n=null,i=0,r=!1,s=!1,o=new ci,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||r;return r=f,i=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){n=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=e.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let b=s?0:i,_=b*4,y=d.clippingState||null;l.value=y,y=h(g,f,_,p);for(let S=0;S!==_;++S)y[S]=n[S];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,y=p;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function sy(e){let t=new WeakMap;function n(o,a){return a===Sc?o.mapping=ls:a===wc&&(o.mapping=cs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sc||a===wc)if(t.has(o)){let l=t.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Jl(l.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var go=4,wm=[.125,.215,.35,.446,.526,.582],ps=20,Ef=new os,Tm=new Et,Cf=null,Rf=0,If=0,Pf=!1,ds=(1+Math.sqrt(5))/2,mo=1/ds,Am=[new B(-ds,mo,0),new B(ds,mo,0),new B(-mo,0,ds),new B(mo,0,ds),new B(0,ds,-mo),new B(0,ds,mo),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],oy=new B,vo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,s={}){let{size:o=256,position:a=oy}=s;Cf=this._renderer.getRenderTarget(),Rf=this._renderer.getActiveCubeFace(),If=this._renderer.getActiveMipmapLevel(),Pf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cf,Rf,If),this._renderer.xr.enabled=Pf,t.scissorTest=!1,ch(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cf=this._renderer.getRenderTarget(),Rf=this._renderer.getActiveCubeFace(),If=this._renderer.getActiveMipmapLevel(),Pf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:ho,format:pi,colorSpace:ts,depthBuffer:!1},r=Em(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Em(t,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ay(s)),this._blurMaterial=ly(s,t,n)}return r}_compileMaterial(t){let n=new Yt(this._lodPlanes[0],t);this._renderer.compile(n,Ef)}_sceneToCubeUV(t,n,i,r,s){let l=new vn(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Tm),u.toneMapping=pr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new re({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new Yt(new Rn,x),d=!1,b=t.background;b?b.isColor&&(x.color.copy(b),t.background=null,d=!0):(x.color.copy(Tm),d=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[_],s.y,s.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[_]));let S=this._cubeSize;ch(r,y*S,_>2?S:0,S,S),u.setRenderTarget(r),d&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=b}_textureToCubeUV(t,n){let i=this._renderer,r=t.mapping===ls||t.mapping===cs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;ch(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Ef)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Am[(r-s-1)%Am.length];this._blur(t,s-1,s,o,a)}n.autoClear=i}_blur(t,n,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,n,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Yt(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ps-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):ps;m>ps&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ps}`);let d=[],b=0;for(let A=0;A<ps;++A){let E=A/x,M=Math.exp(-E*E/2);d.push(M),A===0?b+=M:A<m&&(b+=2*M)}for(let A=0;A<d.length;A++)d[A]=d[A]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let y=this._sizeLods[r],S=3*y*(r>_-go?r-_+go:0),T=4*(this._cubeSize-y);ch(n,S,T,3*y,2*y),l.setRenderTarget(n),l.render(u,Ef)}};function ay(e){let t=[],n=[],i=[],r=e,s=e-go+1+wm.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);n.push(a);let l=1/a;o>e-go?l=wm[o-e+go-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,b=new Float32Array(x*g*p),_=new Float32Array(m*g*p),y=new Float32Array(d*g*p);for(let T=0;T<p;T++){let A=T%3*2/3-1,E=T>2?0:-1,M=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];b.set(M,x*g*T),_.set(f,m*g*T);let v=[T,T,T,T,T,T];y.set(v,d*g*T)}let S=new he;S.setAttribute("position",new Je(b,x)),S.setAttribute("uv",new Je(_,m)),S.setAttribute("faceIndex",new Je(y,d)),t.push(S),r>go&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Em(e,t,n){let i=new Xn(e,t,n);return i.texture.mapping=Sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ch(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function ly(e,t,n){let i=new Float32Array(ps),r=new B(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:dr,depthTest:!1,depthWrite:!1})}function Cm(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:dr,depthTest:!1,depthWrite:!1})}function Rm(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dr,depthTest:!1,depthWrite:!1})}function Vf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function cy(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Sc||l===wc,h=l===ls||l===cs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return n===null&&(n=new vo(e)),u=c?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(n===null&&(n=new vo(e)),u=c?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function hy(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&js("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function uy(e,t,n,i){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(t.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,n.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],e.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let b=p.array;x=p.version;for(let _=0,y=b.length;_<y;_+=3){let S=b[_+0],T=b[_+1],A=b[_+2];f.push(S,T,T,A,A,S)}}else if(g!==void 0){let b=g.array;x=g.version;for(let _=0,y=b.length/3-1;_<y;_+=3){let S=_+0,T=_+1,A=_+2;f.push(S,T,T,A,A,S)}}else return;let m=new(Mf(f)?ua:ha)(f,1);m.version=x;let d=s.get(u);d&&t.remove(d),s.set(u,m)}function h(u){let f=s.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function fy(e,t,n){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){e.drawElements(i,p,s,f*o),n.update(p,i,1)}function c(f,p,g){g!==0&&(e.drawElementsInstanced(i,p,s,f*o,g),n.update(p,i,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];n.update(m,i,1)}function u(f,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,x,0,g);let d=0;for(let b=0;b<g;b++)d+=p[b]*x[b];n.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dy(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(s/3);break;case e.LINES:n.lines+=a*(s/2);break;case e.LINE_STRIP:n.lines+=a*(s-1);break;case e.LINE_LOOP:n.lines+=a*s;break;case e.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function py(e,t,n){let i=new WeakMap,r=new Ne;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let M=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*S*4*u),A=new aa(T,y,S,u);A.type=Fi,A.needsUpdate=!0;let E=_*4;for(let v=0;v<u;v++){let w=m[v],R=d[v],L=b[v],N=y*S*4*v;for(let G=0;G<w.count;G++){let H=G*E;p===!0&&(r.fromBufferAttribute(w,G),T[N+H+0]=r.x,T[N+H+1]=r.y,T[N+H+2]=r.z,T[N+H+3]=0),g===!0&&(r.fromBufferAttribute(R,G),T[N+H+4]=r.x,T[N+H+5]=r.y,T[N+H+6]=r.z,T[N+H+7]=0),x===!0&&(r.fromBufferAttribute(L,G),T[N+H+8]=r.x,T[N+H+9]=r.y,T[N+H+10]=r.z,T[N+H+11]=L.itemSize===4?r.w:1)}}f={count:u,texture:A,size:new Ut(y,S)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:s}}function my(e,t,n,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}var Zm=new Cn,Im=new ns(1,1),$m=new aa,Km=new $l,Jm=new da,Pm=[],Lm=[],Dm=new Float32Array(16),Um=new Float32Array(9),Nm=new Float32Array(4);function yo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let r=t*n,s=Pm[r];if(s===void 0&&(s=new Float32Array(r),Pm[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(s,a)}return s}function un(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function fn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function fh(e,t){let n=Lm[t];n===void 0&&(n=new Int32Array(t),Lm[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function gy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2fv(this.addr,t),fn(n,t)}}function vy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(un(n,t))return;e.uniform3fv(this.addr,t),fn(n,t)}}function yy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4fv(this.addr,t),fn(n,t)}}function _y(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),fn(n,t)}else{if(un(n,i))return;Nm.set(i),e.uniformMatrix2fv(this.addr,!1,Nm),fn(n,i)}}function My(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),fn(n,t)}else{if(un(n,i))return;Um.set(i),e.uniformMatrix3fv(this.addr,!1,Um),fn(n,i)}}function by(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),fn(n,t)}else{if(un(n,i))return;Dm.set(i),e.uniformMatrix4fv(this.addr,!1,Dm),fn(n,i)}}function Sy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function wy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2iv(this.addr,t),fn(n,t)}}function Ty(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;e.uniform3iv(this.addr,t),fn(n,t)}}function Ay(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4iv(this.addr,t),fn(n,t)}}function Ey(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Cy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2uiv(this.addr,t),fn(n,t)}}function Ry(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;e.uniform3uiv(this.addr,t),fn(n,t)}}function Iy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4uiv(this.addr,t),fn(n,t)}}function Py(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_2D_SHADOW?(Im.compareFunction=Ra,s=Im):s=Zm,n.setTexture2D(t||s,r)}function Ly(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||Km,r)}function Dy(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||Jm,r)}function Uy(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||$m,r)}function Ny(e){switch(e){case 5126:return gy;case 35664:return xy;case 35665:return vy;case 35666:return yy;case 35674:return _y;case 35675:return My;case 35676:return by;case 5124:case 35670:return Sy;case 35667:case 35671:return wy;case 35668:case 35672:return Ty;case 35669:case 35673:return Ay;case 5125:return Ey;case 36294:return Cy;case 36295:return Ry;case 36296:return Iy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Uy}}function Fy(e,t){e.uniform1fv(this.addr,t)}function ky(e,t){let n=yo(t,this.size,2);e.uniform2fv(this.addr,n)}function By(e,t){let n=yo(t,this.size,3);e.uniform3fv(this.addr,n)}function Oy(e,t){let n=yo(t,this.size,4);e.uniform4fv(this.addr,n)}function zy(e,t){let n=yo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Vy(e,t){let n=yo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Gy(e,t){let n=yo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Hy(e,t){e.uniform1iv(this.addr,t)}function Wy(e,t){e.uniform2iv(this.addr,t)}function Xy(e,t){e.uniform3iv(this.addr,t)}function qy(e,t){e.uniform4iv(this.addr,t)}function Yy(e,t){e.uniform1uiv(this.addr,t)}function Zy(e,t){e.uniform2uiv(this.addr,t)}function $y(e,t){e.uniform3uiv(this.addr,t)}function Ky(e,t){e.uniform4uiv(this.addr,t)}function Jy(e,t,n){let i=this.cache,r=t.length,s=fh(n,r);un(i,s)||(e.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)n.setTexture2D(t[o]||Zm,s[o])}function jy(e,t,n){let i=this.cache,r=t.length,s=fh(n,r);un(i,s)||(e.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)n.setTexture3D(t[o]||Km,s[o])}function Qy(e,t,n){let i=this.cache,r=t.length,s=fh(n,r);un(i,s)||(e.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)n.setTextureCube(t[o]||Jm,s[o])}function t_(e,t,n){let i=this.cache,r=t.length,s=fh(n,r);un(i,s)||(e.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(t[o]||$m,s[o])}function e_(e){switch(e){case 5126:return Fy;case 35664:return ky;case 35665:return By;case 35666:return Oy;case 35674:return zy;case 35675:return Vy;case 35676:return Gy;case 5124:case 35670:return Hy;case 35667:case 35671:return Wy;case 35668:case 35672:return Xy;case 35669:case 35673:return qy;case 5125:return Yy;case 36294:return Zy;case 36295:return $y;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return jy;case 35680:case 36300:case 36308:case 36293:return Qy;case 36289:case 36303:case 36311:case 36292:return t_}}var Df=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Ny(n.type)}},Uf=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=e_(n.type)}},Nf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,n[a.id],i)}}},Lf=/(\w+)(\])?(\[|\.)?/g;function Fm(e,t){e.seq.push(t),e.map[t.id]=t}function n_(e,t,n){let i=e.name,r=i.length;for(Lf.lastIndex=0;;){let s=Lf.exec(i),o=Lf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Fm(n,c===void 0?new Df(a,e,t):new Uf(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new Nf(a),Fm(n,u)),n=u}}}var xo=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(n,r),o=t.getUniformLocation(n,s.name);n_(s,o,this)}}setValue(t,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(t,i,r)}setOptional(t,n,i){let r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let s=0,o=n.length;s!==o;++s){let a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,n){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in n&&i.push(o)}return i}};function km(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var i_=37297,r_=0;function s_(e,t){let n=e.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Bm=new ae;function o_(e){ge._getMatrix(Bm,ge.workingColorSpace,e);let t=`mat3( ${Bm.elements.map(n=>n.toFixed(4))} )`;switch(ge.getTransfer(e)){case sa:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Om(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+s_(e.getShaderSource(t),a)}else return s}function a_(e,t){let n=o_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function l_(e,t){let n;switch(t){case em:n="Linear";break;case nm:n="Reinhard";break;case im:n="Cineon";break;case rm:n="ACESFilmic";break;case om:n="AgX";break;case am:n="Neutral";break;case sm:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var hh=new B;function c_(){ge.getLuminanceCoefficients(hh);let e=hh.x.toFixed(4),t=hh.y.toFixed(4),n=hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function u_(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function f_(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=e.getActiveAttrib(t,r),o=s.name,a=1;s.type===e.FLOAT_MAT2&&(a=2),s.type===e.FLOAT_MAT3&&(a=3),s.type===e.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Ia(e){return e!==""}function zm(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ff(e){return e.replace(d_,m_)}var p_=new Map;function m_(e,t){let n=le[t];if(n===void 0){let i=p_.get(t);if(i!==void 0)n=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ff(n)}var g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gm(e){return e.replace(g_,x_)}function x_(e,t,n,i){let r="";for(let s=parseInt(t);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Hm(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function v_(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===of?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===lo?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===qi&&(t="SHADOWMAP_TYPE_VSM"),t}function y_(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case Sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function __(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===cs&&(t="ENVMAP_MODE_REFRACTION"),t}function M_(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case bc:t="ENVMAP_BLENDING_MULTIPLY";break;case Qp:t="ENVMAP_BLENDING_MIX";break;case tm:t="ENVMAP_BLENDING_ADD";break}return t}function b_(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function S_(e,t,n,i){let r=e.getContext(),s=n.defines,o=n.vertexShader,a=n.fragmentShader,l=v_(n),c=y_(n),h=__(n),u=M_(n),f=b_(n),p=h_(n),g=u_(s),x=r.createProgram(),m,d,b=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ia).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ia).join(`
`),d.length>0&&(d+=`
`)):(m=[Hm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),d=[Hm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==pr?"#define TONE_MAPPING":"",n.toneMapping!==pr?le.tonemapping_pars_fragment:"",n.toneMapping!==pr?l_("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,a_("linearToOutputTexel",n.outputColorSpace),c_(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ia).join(`
`)),o=Ff(o),o=zm(o,n),o=Vm(o,n),a=Ff(a),a=zm(a,n),a=Vm(a,n),o=Gm(o),a=Gm(a),n.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",n.glslVersion===vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=b+m+o,y=b+d+a,S=km(r,r.VERTEX_SHADER,_),T=km(r,r.FRAGMENT_SHADER,y);r.attachShader(x,S),r.attachShader(x,T),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(w){if(e.debug.checkShaderErrors){let R=r.getProgramInfoLog(x)||"",L=r.getShaderInfoLog(S)||"",N=r.getShaderInfoLog(T)||"",G=R.trim(),H=L.trim(),et=N.trim(),q=!0,W=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,x,S,T);else{let k=Om(r,S,"vertex"),tt=Om(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+G+`
`+k+`
`+tt)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||et==="")&&(W=!1);W&&(w.diagnostics={runnable:q,programLog:G,vertexShader:{log:H,prefix:m},fragmentShader:{log:et,prefix:d}})}r.deleteShader(S),r.deleteShader(T),E=new xo(r,x),M=f_(r,x)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let v=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(x,i_)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=r_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}var w_=0,kf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Bf(t),n.set(t,i)),i}},Bf=class{constructor(t){this.id=w_++,this.code=t,this.usedTimes=0}};function T_(e,t,n,i,r,s,o){let a=new ca,l=new kf,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,w,R,L){let N=R.fog,G=L.geometry,H=M.isMeshStandardMaterial?R.environment:null,et=(M.isMeshStandardMaterial?n:t).get(M.envMap||H),q=et&&et.mapping===Sa?et.image.height:null,W=g[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let k=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,tt=k!==void 0?k.length:0,ft=0;G.morphAttributes.position!==void 0&&(ft=1),G.morphAttributes.normal!==void 0&&(ft=2),G.morphAttributes.color!==void 0&&(ft=3);let gt,Tt,bt,Z;if(W){let me=Zi[W];gt=me.vertexShader,Tt=me.fragmentShader}else gt=M.vertexShader,Tt=M.fragmentShader,l.update(M),bt=l.getVertexShaderID(M),Z=l.getFragmentShaderID(M);let K=e.getRenderTarget(),ot=e.state.buffers.depth.getReversed(),_t=L.isInstancedMesh===!0,xt=L.isBatchedMesh===!0,Vt=!!M.map,Jt=!!M.matcap,F=!!et,$t=!!M.aoMap,Nt=!!M.lightMap,Ct=!!M.bumpMap,Pt=!!M.normalMap,te=!!M.displacementMap,Rt=!!M.emissiveMap,jt=!!M.metalnessMap,we=!!M.roughnessMap,Le=M.anisotropy>0,D=M.clearcoat>0,C=M.dispersion>0,J=M.iridescence>0,P=M.sheen>0,U=M.transmission>0,O=Le&&!!M.anisotropyMap,j=D&&!!M.clearcoatMap,Q=D&&!!M.clearcoatNormalMap,rt=D&&!!M.clearcoatRoughnessMap,lt=J&&!!M.iridescenceMap,z=J&&!!M.iridescenceThicknessMap,st=P&&!!M.sheenColorMap,At=P&&!!M.sheenRoughnessMap,mt=!!M.specularMap,St=!!M.specularColorMap,Ft=!!M.specularIntensityMap,V=U&&!!M.transmissionMap,dt=U&&!!M.thicknessMap,vt=!!M.gradientMap,It=!!M.alphaMap,ht=M.alphaTest>0,at=!!M.alphaHash,Bt=!!M.extensions,ne=pr;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ne=e.toneMapping);let _e={shaderID:W,shaderType:M.type,shaderName:M.name,vertexShader:gt,fragmentShader:Tt,defines:M.defines,customVertexShaderID:bt,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:xt,batchingColor:xt&&L._colorsTexture!==null,instancing:_t,instancingColor:_t&&L.instanceColor!==null,instancingMorph:_t&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?e.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ts,alphaToCoverage:!!M.alphaToCoverage,map:Vt,matcap:Jt,envMap:F,envMapMode:F&&et.mapping,envMapCubeUVHeight:q,aoMap:$t,lightMap:Nt,bumpMap:Ct,normalMap:Pt,displacementMap:f&&te,emissiveMap:Rt,normalMapObjectSpace:Pt&&M.normalMapType===um,normalMapTangentSpace:Pt&&M.normalMapType===oh,metalnessMap:jt,roughnessMap:we,anisotropy:Le,anisotropyMap:O,clearcoat:D,clearcoatMap:j,clearcoatNormalMap:Q,clearcoatRoughnessMap:rt,dispersion:C,iridescence:J,iridescenceMap:lt,iridescenceThicknessMap:z,sheen:P,sheenColorMap:st,sheenRoughnessMap:At,specularMap:mt,specularColorMap:St,specularIntensityMap:Ft,transmission:U,transmissionMap:V,thicknessMap:dt,gradientMap:vt,opaque:M.transparent===!1&&M.blending===jr&&M.alphaToCoverage===!1,alphaMap:It,alphaTest:ht,alphaHash:at,combine:M.combine,mapUv:Vt&&x(M.map.channel),aoMapUv:$t&&x(M.aoMap.channel),lightMapUv:Nt&&x(M.lightMap.channel),bumpMapUv:Ct&&x(M.bumpMap.channel),normalMapUv:Pt&&x(M.normalMap.channel),displacementMapUv:te&&x(M.displacementMap.channel),emissiveMapUv:Rt&&x(M.emissiveMap.channel),metalnessMapUv:jt&&x(M.metalnessMap.channel),roughnessMapUv:we&&x(M.roughnessMap.channel),anisotropyMapUv:O&&x(M.anisotropyMap.channel),clearcoatMapUv:j&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Q&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:z&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:st&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(M.sheenRoughnessMap.channel),specularMapUv:mt&&x(M.specularMap.channel),specularColorMapUv:St&&x(M.specularColorMap.channel),specularIntensityMapUv:Ft&&x(M.specularIntensityMap.channel),transmissionMapUv:V&&x(M.transmissionMap.channel),thicknessMapUv:dt&&x(M.thicknessMap.channel),alphaMapUv:It&&x(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Pt||Le),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(Vt||It),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:L.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ft,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&w.length>0,shadowMapType:e.shadowMap.type,toneMapping:ne,decodeVideoTexture:Vt&&M.map.isVideoTexture===!0&&ge.getTransfer(M.map.colorSpace)===Re,decodeVideoTextureEmissive:Rt&&M.emissiveMap.isVideoTexture===!0&&ge.getTransfer(M.emissiveMap.colorSpace)===Re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ot,flipSided:M.side===Xe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Bt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&M.extensions.multiDraw===!0||xt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function d(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let w in M.defines)v.push(w),v.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(b(v,M),_(v,M),v.push(e.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function b(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function _(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let v=g[M.type],w;if(v){let R=Zi[v];w=bm.clone(R.uniforms)}else w=M.uniforms;return w}function S(M,v){let w;for(let R=0,L=h.length;R<L;R++){let N=h[R];if(N.cacheKey===v){w=N,++w.usedTimes;break}}return w===void 0&&(w=new S_(e,v,M,s),h.push(w)),w}function T(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:S,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:E}}function A_(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function r(o,a,l){e.get(o)[a]=l}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:s}}function E_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Wm(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Xm(){let e=[],t=0,n=[],i=[],r=[];function s(){t=0,n.length=0,i.length=0,r.length=0}function o(u,f,p,g,x,m){let d=e[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},e[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),t++,d}function a(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):n.push(d)}function l(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):n.unshift(d)}function c(u,f){n.length>1&&n.sort(u||E_),i.length>1&&i.sort(f||Wm),r.length>1&&r.sort(f||Wm)}function h(){for(let u=t,f=e.length;u<f;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function C_(){let e=new WeakMap;function t(i,r){let s=e.get(i),o;return s===void 0?(o=new Xm,e.set(i,[o])):r>=s.length?(o=new Xm,s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function R_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new B,color:new Et};break;case"SpotLight":n={position:new B,direction:new B,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new B,color:new Et,distance:0,decay:0};break;case"HemisphereLight":n={direction:new B,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":n={color:new Et,position:new B,halfWidth:new B,halfHeight:new B};break}return e[t.id]=n,n}}}function I_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var P_=0;function L_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function D_(e){let t=new R_,n=I_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let r=new B,s=new xe,o=new xe;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,b=0,_=0,y=0,S=0,T=0,A=0;c.sort(L_);for(let M=0,v=c.length;M<v;M++){let w=c[M],R=w.color,L=w.intensity,N=w.distance,G=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=R.r*L,u+=R.g*L,f+=R.b*L;else if(w.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(w.sh.coefficients[H],L);A++}else if(w.isDirectionalLight){let H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let et=w.shadow,q=n.get(w);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=w.shadow.matrix,b++}i.directional[p]=H,p++}else if(w.isSpotLight){let H=t.get(w);H.position.setFromMatrixPosition(w.matrixWorld),H.color.copy(R).multiplyScalar(L),H.distance=N,H.coneCos=Math.cos(w.angle),H.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),H.decay=w.decay,i.spot[x]=H;let et=w.shadow;if(w.map&&(i.spotLightMap[S]=w.map,S++,et.updateMatrices(w),w.castShadow&&T++),i.spotLightMatrix[x]=et.matrix,w.castShadow){let q=n.get(w);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,i.spotShadow[x]=q,i.spotShadowMap[x]=G,y++}x++}else if(w.isRectAreaLight){let H=t.get(w);H.color.copy(R).multiplyScalar(L),H.halfWidth.set(w.width*.5,0,0),H.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=H,m++}else if(w.isPointLight){let H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),H.distance=w.distance,H.decay=w.decay,w.castShadow){let et=w.shadow,q=n.get(w);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,q.shadowCameraNear=et.camera.near,q.shadowCameraFar=et.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=w.shadow.matrix,_++}i.point[g]=H,g++}else if(w.isHemisphereLight){let H=t.get(w);H.skyColor.copy(w.color).multiplyScalar(L),H.groundColor.copy(w.groundColor).multiplyScalar(L),i.hemi[d]=H,d++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==p||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==d||E.numDirectionalShadows!==b||E.numPointShadows!==_||E.numSpotShadows!==y||E.numSpotMaps!==S||E.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+S-T,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,E.directionalLength=p,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=d,E.numDirectionalShadows=b,E.numPointShadows=_,E.numSpotShadows=y,E.numSpotMaps=S,E.numLightProbes=A,i.version=P_++)}function l(c,h){let u=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,b=c.length;d<b;d++){let _=c[d];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function qm(e){let t=new D_(e),n=[],i=[];function r(h){c.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function U_(e){let t=new WeakMap;function n(r,s=0){let o=t.get(r),a;return o===void 0?(a=new qm(e),t.set(r,[a])):s>=o.length?(a=new qm(e),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:n,dispose:i}}var N_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function k_(e,t,n){let i=new ro,r=new Ut,s=new Ut,o=new Ne,a=new rs({depthPacking:hm}),l=new rc,c={},h=n.maxTextureSize,u={[hr]:Xe,[Xe]:hr,[Ot]:Ot},f=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:N_,fragmentShader:F_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new he;g.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Yt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=of;let d=this.type;this.render=function(T,A,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=e.getRenderTarget(),v=e.getActiveCubeFace(),w=e.getActiveMipmapLevel(),R=e.state;R.setBlending(dr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=d!==qi&&this.type===qi,N=d===qi&&this.type!==qi;for(let G=0,H=T.length;G<H;G++){let et=T[G],q=et.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let W=q.getFrameExtents();if(r.multiply(W),s.copy(q.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/W.x),r.x=s.x*W.x,q.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/W.y),r.y=s.y*W.y,q.mapSize.y=s.y)),q.map===null||L===!0||N===!0){let tt=this.type!==qi?{minFilter:Hn,magFilter:Hn}:{};q.map!==null&&q.map.dispose(),q.map=new Xn(r.x,r.y,tt),q.map.texture.name=et.name+".shadowMap",q.camera.updateProjectionMatrix()}e.setRenderTarget(q.map),e.clear();let k=q.getViewportCount();for(let tt=0;tt<k;tt++){let ft=q.getViewport(tt);o.set(s.x*ft.x,s.y*ft.y,s.x*ft.z,s.y*ft.w),R.viewport(o),q.updateMatrices(et,tt),i=q.getFrustum(),y(A,E,q.camera,et,this.type)}q.isPointLightShadow!==!0&&this.type===qi&&b(q,E),q.needsUpdate=!1}d=this.type,m.needsUpdate=!1,e.setRenderTarget(M,v,w)};function b(T,A){let E=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Xn(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(A,null,E,f,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(A,null,E,p,x,null)}function _(T,A,E,M){let v=null,w=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)v=w;else if(v=E.isPointLight===!0?l:a,e.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let R=v.uuid,L=A.uuid,N=c[R];N===void 0&&(N={},c[R]=N);let G=N[L];G===void 0&&(G=v.clone(),N[L]=G,A.addEventListener("dispose",S)),v=G}if(v.visible=A.visible,v.wireframe=A.wireframe,M===qi?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let R=e.properties.get(v);R.light=E}return v}function y(T,A,E,M,v){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===qi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let L=t.update(T),N=T.material;if(Array.isArray(N)){let G=L.groups;for(let H=0,et=G.length;H<et;H++){let q=G[H],W=N[q.materialIndex];if(W&&W.visible){let k=_(T,W,M,v);T.onBeforeShadow(e,T,A,E,L,k,q),e.renderBufferDirect(E,null,L,k,T,q),T.onAfterShadow(e,T,A,E,L,k,q)}}}else if(N.visible){let G=_(T,N,M,v);T.onBeforeShadow(e,T,A,E,L,G,null),e.renderBufferDirect(E,null,L,G,T,null),T.onAfterShadow(e,T,A,E,L,G,null)}}let R=T.children;for(let L=0,N=R.length;L<N;L++)y(R[L],A,E,M,v)}function S(T){T.target.removeEventListener("dispose",S);for(let E in c){let M=c[E],v=T.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var B_={[mc]:gc,[xc]:_c,[vc]:Mc,[Qr]:yc,[gc]:mc,[_c]:xc,[Mc]:vc,[yc]:Qr};function O_(e,t){function n(){let V=!1,dt=new Ne,vt=null,It=new Ne(0,0,0,0);return{setMask:function(ht){vt!==ht&&!V&&(e.colorMask(ht,ht,ht,ht),vt=ht)},setLocked:function(ht){V=ht},setClear:function(ht,at,Bt,ne,_e){_e===!0&&(ht*=ne,at*=ne,Bt*=ne),dt.set(ht,at,Bt,ne),It.equals(dt)===!1&&(e.clearColor(ht,at,Bt,ne),It.copy(dt))},reset:function(){V=!1,vt=null,It.set(-1,0,0,0)}}}function i(){let V=!1,dt=!1,vt=null,It=null,ht=null;return{setReversed:function(at){if(dt!==at){let Bt=t.get("EXT_clip_control");at?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),dt=at;let ne=ht;ht=null,this.setClear(ne)}},getReversed:function(){return dt},setTest:function(at){at?K(e.DEPTH_TEST):ot(e.DEPTH_TEST)},setMask:function(at){vt!==at&&!V&&(e.depthMask(at),vt=at)},setFunc:function(at){if(dt&&(at=B_[at]),It!==at){switch(at){case mc:e.depthFunc(e.NEVER);break;case gc:e.depthFunc(e.ALWAYS);break;case xc:e.depthFunc(e.LESS);break;case Qr:e.depthFunc(e.LEQUAL);break;case vc:e.depthFunc(e.EQUAL);break;case yc:e.depthFunc(e.GEQUAL);break;case _c:e.depthFunc(e.GREATER);break;case Mc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}It=at}},setLocked:function(at){V=at},setClear:function(at){ht!==at&&(dt&&(at=1-at),e.clearDepth(at),ht=at)},reset:function(){V=!1,vt=null,It=null,ht=null,dt=!1}}}function r(){let V=!1,dt=null,vt=null,It=null,ht=null,at=null,Bt=null,ne=null,_e=null;return{setTest:function(me){V||(me?K(e.STENCIL_TEST):ot(e.STENCIL_TEST))},setMask:function(me){dt!==me&&!V&&(e.stencilMask(me),dt=me)},setFunc:function(me,si,zn){(vt!==me||It!==si||ht!==zn)&&(e.stencilFunc(me,si,zn),vt=me,It=si,ht=zn)},setOp:function(me,si,zn){(at!==me||Bt!==si||ne!==zn)&&(e.stencilOp(me,si,zn),at=me,Bt=si,ne=zn)},setLocked:function(me){V=me},setClear:function(me){_e!==me&&(e.clearStencil(me),_e=me)},reset:function(){V=!1,dt=null,vt=null,It=null,ht=null,at=null,Bt=null,ne=null,_e=null}}}let s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,b=null,_=null,y=null,S=null,T=null,A=new Et(0,0,0),E=0,M=!1,v=null,w=null,R=null,L=null,N=null,G=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,et=0,q=e.getParameter(e.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=et>=2);let W=null,k={},tt=e.getParameter(e.SCISSOR_BOX),ft=e.getParameter(e.VIEWPORT),gt=new Ne().fromArray(tt),Tt=new Ne().fromArray(ft);function bt(V,dt,vt,It){let ht=new Uint8Array(4),at=e.createTexture();e.bindTexture(V,at),e.texParameteri(V,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(V,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Bt=0;Bt<vt;Bt++)V===e.TEXTURE_3D||V===e.TEXTURE_2D_ARRAY?e.texImage3D(dt,0,e.RGBA,1,1,It,0,e.RGBA,e.UNSIGNED_BYTE,ht):e.texImage2D(dt+Bt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ht);return at}let Z={};Z[e.TEXTURE_2D]=bt(e.TEXTURE_2D,e.TEXTURE_2D,1),Z[e.TEXTURE_CUBE_MAP]=bt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[e.TEXTURE_2D_ARRAY]=bt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Z[e.TEXTURE_3D]=bt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(e.DEPTH_TEST),o.setFunc(Qr),Ct(!1),Pt(sf),K(e.CULL_FACE),$t(dr);function K(V){h[V]!==!0&&(e.enable(V),h[V]=!0)}function ot(V){h[V]!==!1&&(e.disable(V),h[V]=!1)}function _t(V,dt){return u[V]!==dt?(e.bindFramebuffer(V,dt),u[V]=dt,V===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=dt),V===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=dt),!0):!1}function xt(V,dt){let vt=p,It=!1;if(V){vt=f.get(dt),vt===void 0&&(vt=[],f.set(dt,vt));let ht=V.textures;if(vt.length!==ht.length||vt[0]!==e.COLOR_ATTACHMENT0){for(let at=0,Bt=ht.length;at<Bt;at++)vt[at]=e.COLOR_ATTACHMENT0+at;vt.length=ht.length,It=!0}}else vt[0]!==e.BACK&&(vt[0]=e.BACK,It=!0);It&&e.drawBuffers(vt)}function Vt(V){return g!==V?(e.useProgram(V),g=V,!0):!1}let Jt={[Ir]:e.FUNC_ADD,[Fp]:e.FUNC_SUBTRACT,[kp]:e.FUNC_REVERSE_SUBTRACT};Jt[Bp]=e.MIN,Jt[Op]=e.MAX;let F={[zp]:e.ZERO,[Vp]:e.ONE,[Gp]:e.SRC_COLOR,[Hl]:e.SRC_ALPHA,[Zp]:e.SRC_ALPHA_SATURATE,[qp]:e.DST_COLOR,[Wp]:e.DST_ALPHA,[Hp]:e.ONE_MINUS_SRC_COLOR,[Wl]:e.ONE_MINUS_SRC_ALPHA,[Yp]:e.ONE_MINUS_DST_COLOR,[Xp]:e.ONE_MINUS_DST_ALPHA,[$p]:e.CONSTANT_COLOR,[Kp]:e.ONE_MINUS_CONSTANT_COLOR,[Jp]:e.CONSTANT_ALPHA,[jp]:e.ONE_MINUS_CONSTANT_ALPHA};function $t(V,dt,vt,It,ht,at,Bt,ne,_e,me){if(V===dr){x===!0&&(ot(e.BLEND),x=!1);return}if(x===!1&&(K(e.BLEND),x=!0),V!==Np){if(V!==m||me!==M){if((d!==Ir||y!==Ir)&&(e.blendEquation(e.FUNC_ADD),d=Ir,y=Ir),me)switch(V){case jr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case as:e.blendFunc(e.ONE,e.ONE);break;case af:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case lf:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case jr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case as:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case af:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,_=null,S=null,T=null,A.set(0,0,0),E=0,m=V,M=me}return}ht=ht||dt,at=at||vt,Bt=Bt||It,(dt!==d||ht!==y)&&(e.blendEquationSeparate(Jt[dt],Jt[ht]),d=dt,y=ht),(vt!==b||It!==_||at!==S||Bt!==T)&&(e.blendFuncSeparate(F[vt],F[It],F[at],F[Bt]),b=vt,_=It,S=at,T=Bt),(ne.equals(A)===!1||_e!==E)&&(e.blendColor(ne.r,ne.g,ne.b,_e),A.copy(ne),E=_e),m=V,M=!1}function Nt(V,dt){V.side===Ot?ot(e.CULL_FACE):K(e.CULL_FACE);let vt=V.side===Xe;dt&&(vt=!vt),Ct(vt),V.blending===jr&&V.transparent===!1?$t(dr):$t(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let It=V.stencilWrite;a.setTest(It),It&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Rt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?K(e.SAMPLE_ALPHA_TO_COVERAGE):ot(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(V){v!==V&&(V?e.frontFace(e.CW):e.frontFace(e.CCW),v=V)}function Pt(V){V!==Dp?(K(e.CULL_FACE),V!==w&&(V===sf?e.cullFace(e.BACK):V===Up?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ot(e.CULL_FACE),w=V}function te(V){V!==R&&(H&&e.lineWidth(V),R=V)}function Rt(V,dt,vt){V?(K(e.POLYGON_OFFSET_FILL),(L!==dt||N!==vt)&&(e.polygonOffset(dt,vt),L=dt,N=vt)):ot(e.POLYGON_OFFSET_FILL)}function jt(V){V?K(e.SCISSOR_TEST):ot(e.SCISSOR_TEST)}function we(V){V===void 0&&(V=e.TEXTURE0+G-1),W!==V&&(e.activeTexture(V),W=V)}function Le(V,dt,vt){vt===void 0&&(W===null?vt=e.TEXTURE0+G-1:vt=W);let It=k[vt];It===void 0&&(It={type:void 0,texture:void 0},k[vt]=It),(It.type!==V||It.texture!==dt)&&(W!==vt&&(e.activeTexture(vt),W=vt),e.bindTexture(V,dt||Z[V]),It.type=V,It.texture=dt)}function D(){let V=k[W];V!==void 0&&V.type!==void 0&&(e.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function C(){try{e.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{e.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function P(){try{e.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function U(){try{e.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function O(){try{e.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function j(){try{e.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Q(){try{e.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{e.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(){try{e.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function z(){try{e.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function st(V){gt.equals(V)===!1&&(e.scissor(V.x,V.y,V.z,V.w),gt.copy(V))}function At(V){Tt.equals(V)===!1&&(e.viewport(V.x,V.y,V.z,V.w),Tt.copy(V))}function mt(V,dt){let vt=c.get(dt);vt===void 0&&(vt=new WeakMap,c.set(dt,vt));let It=vt.get(V);It===void 0&&(It=e.getUniformBlockIndex(dt,V.name),vt.set(V,It))}function St(V,dt){let It=c.get(dt).get(V);l.get(dt)!==It&&(e.uniformBlockBinding(dt,It,V.__bindingPointIndex),l.set(dt,It))}function Ft(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},W=null,k={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,b=null,_=null,y=null,S=null,T=null,A=new Et(0,0,0),E=0,M=!1,v=null,w=null,R=null,L=null,N=null,gt.set(0,0,e.canvas.width,e.canvas.height),Tt.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:ot,bindFramebuffer:_t,drawBuffers:xt,useProgram:Vt,setBlending:$t,setMaterial:Nt,setFlipSided:Ct,setCullFace:Pt,setLineWidth:te,setPolygonOffset:Rt,setScissorTest:jt,activeTexture:we,bindTexture:Le,unbindTexture:D,compressedTexImage2D:C,compressedTexImage3D:J,texImage2D:lt,texImage3D:z,updateUBOMapping:mt,uniformBlockBinding:St,texStorage2D:Q,texStorage3D:rt,texSubImage2D:P,texSubImage3D:U,compressedTexSubImage2D:O,compressedTexSubImage3D:j,scissor:st,viewport:At,reset:Ft}}function z_(e,t,n,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,C){return p?new OffscreenCanvas(D,C):Js("canvas")}function x(D,C,J){let P=1,U=Le(D);if((U.width>J||U.height>J)&&(P=J/Math.max(U.width,U.height)),P<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let O=Math.floor(P*U.width),j=Math.floor(P*U.height);u===void 0&&(u=g(O,j));let Q=C?g(O,j):u;return Q.width=O,Q.height=j,Q.getContext("2d").drawImage(D,0,0,O,j),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+O+"x"+j+")."),Q}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),D;return D}function m(D){return D.generateMipmaps}function d(D){e.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?e.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(D,C,J,P,U=!1){if(D!==null){if(e[D]!==void 0)return e[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let O=C;if(C===e.RED&&(J===e.FLOAT&&(O=e.R32F),J===e.HALF_FLOAT&&(O=e.R16F),J===e.UNSIGNED_BYTE&&(O=e.R8)),C===e.RED_INTEGER&&(J===e.UNSIGNED_BYTE&&(O=e.R8UI),J===e.UNSIGNED_SHORT&&(O=e.R16UI),J===e.UNSIGNED_INT&&(O=e.R32UI),J===e.BYTE&&(O=e.R8I),J===e.SHORT&&(O=e.R16I),J===e.INT&&(O=e.R32I)),C===e.RG&&(J===e.FLOAT&&(O=e.RG32F),J===e.HALF_FLOAT&&(O=e.RG16F),J===e.UNSIGNED_BYTE&&(O=e.RG8)),C===e.RG_INTEGER&&(J===e.UNSIGNED_BYTE&&(O=e.RG8UI),J===e.UNSIGNED_SHORT&&(O=e.RG16UI),J===e.UNSIGNED_INT&&(O=e.RG32UI),J===e.BYTE&&(O=e.RG8I),J===e.SHORT&&(O=e.RG16I),J===e.INT&&(O=e.RG32I)),C===e.RGB_INTEGER&&(J===e.UNSIGNED_BYTE&&(O=e.RGB8UI),J===e.UNSIGNED_SHORT&&(O=e.RGB16UI),J===e.UNSIGNED_INT&&(O=e.RGB32UI),J===e.BYTE&&(O=e.RGB8I),J===e.SHORT&&(O=e.RGB16I),J===e.INT&&(O=e.RGB32I)),C===e.RGBA_INTEGER&&(J===e.UNSIGNED_BYTE&&(O=e.RGBA8UI),J===e.UNSIGNED_SHORT&&(O=e.RGBA16UI),J===e.UNSIGNED_INT&&(O=e.RGBA32UI),J===e.BYTE&&(O=e.RGBA8I),J===e.SHORT&&(O=e.RGBA16I),J===e.INT&&(O=e.RGBA32I)),C===e.RGB&&(J===e.UNSIGNED_INT_5_9_9_9_REV&&(O=e.RGB9_E5),J===e.UNSIGNED_INT_10F_11F_11F_REV&&(O=e.R11F_G11F_B10F)),C===e.RGBA){let j=U?sa:ge.getTransfer(P);J===e.FLOAT&&(O=e.RGBA32F),J===e.HALF_FLOAT&&(O=e.RGBA16F),J===e.UNSIGNED_BYTE&&(O=j===Re?e.SRGB8_ALPHA8:e.RGBA8),J===e.UNSIGNED_SHORT_4_4_4_4&&(O=e.RGBA4),J===e.UNSIGNED_SHORT_5_5_5_1&&(O=e.RGB5_A1)}return(O===e.R16F||O===e.R32F||O===e.RG16F||O===e.RG32F||O===e.RGBA16F||O===e.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function y(D,C){let J;return D?C===null||C===Yi||C===uo?J=e.DEPTH24_STENCIL8:C===Fi?J=e.DEPTH32F_STENCIL8:C===co&&(J=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Yi||C===uo?J=e.DEPTH_COMPONENT24:C===Fi?J=e.DEPTH_COMPONENT32F:C===co&&(J=e.DEPTH_COMPONENT16),J}function S(D,C){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Hn&&D.minFilter!==Wn?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function T(D){let C=D.target;C.removeEventListener("dispose",T),E(C),C.isVideoTexture&&h.delete(C)}function A(D){let C=D.target;C.removeEventListener("dispose",A),v(C)}function E(D){let C=i.get(D);if(C.__webglInit===void 0)return;let J=D.source,P=f.get(J);if(P){let U=P[C.__cacheKey];U.usedTimes--,U.usedTimes===0&&M(D),Object.keys(P).length===0&&f.delete(J)}i.remove(D)}function M(D){let C=i.get(D);e.deleteTexture(C.__webglTexture);let J=D.source,P=f.get(J);delete P[C.__cacheKey],o.memory.textures--}function v(D){let C=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(C.__webglFramebuffer[P]))for(let U=0;U<C.__webglFramebuffer[P].length;U++)e.deleteFramebuffer(C.__webglFramebuffer[P][U]);else e.deleteFramebuffer(C.__webglFramebuffer[P]);C.__webglDepthbuffer&&e.deleteRenderbuffer(C.__webglDepthbuffer[P])}else{if(Array.isArray(C.__webglFramebuffer))for(let P=0;P<C.__webglFramebuffer.length;P++)e.deleteFramebuffer(C.__webglFramebuffer[P]);else e.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&e.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&e.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let P=0;P<C.__webglColorRenderbuffer.length;P++)C.__webglColorRenderbuffer[P]&&e.deleteRenderbuffer(C.__webglColorRenderbuffer[P]);C.__webglDepthRenderbuffer&&e.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let J=D.textures;for(let P=0,U=J.length;P<U;P++){let O=i.get(J[P]);O.__webglTexture&&(e.deleteTexture(O.__webglTexture),o.memory.textures--),i.remove(J[P])}i.remove(D)}let w=0;function R(){w=0}function L(){let D=w;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),w+=1,D}function N(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function G(D,C){let J=i.get(D);if(D.isVideoTexture&&jt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&J.__version!==D.version){let P=D.image;if(P===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(J,D,C);return}}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,J.__webglTexture,e.TEXTURE0+C)}function H(D,C){let J=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){Z(J,D,C);return}n.bindTexture(e.TEXTURE_2D_ARRAY,J.__webglTexture,e.TEXTURE0+C)}function et(D,C){let J=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){Z(J,D,C);return}n.bindTexture(e.TEXTURE_3D,J.__webglTexture,e.TEXTURE0+C)}function q(D,C){let J=i.get(D);if(D.version>0&&J.__version!==D.version){K(J,D,C);return}n.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture,e.TEXTURE0+C)}let W={[Hi]:e.REPEAT,[Rr]:e.CLAMP_TO_EDGE,[kn]:e.MIRRORED_REPEAT},k={[Hn]:e.NEAREST,[lm]:e.NEAREST_MIPMAP_NEAREST,[wa]:e.NEAREST_MIPMAP_LINEAR,[Wn]:e.LINEAR,[Tc]:e.LINEAR_MIPMAP_NEAREST,[Ur]:e.LINEAR_MIPMAP_LINEAR},tt={[fm]:e.NEVER,[vm]:e.ALWAYS,[dm]:e.LESS,[Ra]:e.LEQUAL,[pm]:e.EQUAL,[xm]:e.GEQUAL,[mm]:e.GREATER,[gm]:e.NOTEQUAL};function ft(D,C){if(C.type===Fi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Wn||C.magFilter===Tc||C.magFilter===wa||C.magFilter===Ur||C.minFilter===Wn||C.minFilter===Tc||C.minFilter===wa||C.minFilter===Ur)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(D,e.TEXTURE_WRAP_S,W[C.wrapS]),e.texParameteri(D,e.TEXTURE_WRAP_T,W[C.wrapT]),(D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY)&&e.texParameteri(D,e.TEXTURE_WRAP_R,W[C.wrapR]),e.texParameteri(D,e.TEXTURE_MAG_FILTER,k[C.magFilter]),e.texParameteri(D,e.TEXTURE_MIN_FILTER,k[C.minFilter]),C.compareFunction&&(e.texParameteri(D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(D,e.TEXTURE_COMPARE_FUNC,tt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Hn||C.minFilter!==wa&&C.minFilter!==Ur||C.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");e.texParameterf(D,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function gt(D,C){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",T));let P=C.source,U=f.get(P);U===void 0&&(U={},f.set(P,U));let O=N(C);if(O!==D.__cacheKey){U[O]===void 0&&(U[O]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,J=!0),U[O].usedTimes++;let j=U[D.__cacheKey];j!==void 0&&(U[D.__cacheKey].usedTimes--,j.usedTimes===0&&M(C)),D.__cacheKey=O,D.__webglTexture=U[O].texture}return J}function Tt(D,C,J){return Math.floor(Math.floor(D/J)/C)}function bt(D,C,J,P){let O=D.updateRanges;if(O.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,C.width,C.height,J,P,C.data);else{O.sort((z,st)=>z.start-st.start);let j=0;for(let z=1;z<O.length;z++){let st=O[j],At=O[z],mt=st.start+st.count,St=Tt(At.start,C.width,4),Ft=Tt(st.start,C.width,4);At.start<=mt+1&&St===Ft&&Tt(At.start+At.count-1,C.width,4)===St?st.count=Math.max(st.count,At.start+At.count-st.start):(++j,O[j]=At)}O.length=j+1;let Q=e.getParameter(e.UNPACK_ROW_LENGTH),rt=e.getParameter(e.UNPACK_SKIP_PIXELS),lt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,C.width);for(let z=0,st=O.length;z<st;z++){let At=O[z],mt=Math.floor(At.start/4),St=Math.ceil(At.count/4),Ft=mt%C.width,V=Math.floor(mt/C.width),dt=St,vt=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(e.UNPACK_SKIP_ROWS,V),n.texSubImage2D(e.TEXTURE_2D,0,Ft,V,dt,vt,J,P,C.data)}D.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,Q),e.pixelStorei(e.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(e.UNPACK_SKIP_ROWS,lt)}}function Z(D,C,J){let P=e.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(P=e.TEXTURE_2D_ARRAY),C.isData3DTexture&&(P=e.TEXTURE_3D);let U=gt(D,C),O=C.source;n.bindTexture(P,D.__webglTexture,e.TEXTURE0+J);let j=i.get(O);if(O.version!==j.__version||U===!0){n.activeTexture(e.TEXTURE0+J);let Q=ge.getPrimaries(ge.workingColorSpace),rt=C.colorSpace===mr?null:ge.getPrimaries(C.colorSpace),lt=C.colorSpace===mr||Q===rt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let z=x(C.image,!1,r.maxTextureSize);z=we(C,z);let st=s.convert(C.format,C.colorSpace),At=s.convert(C.type),mt=_(C.internalFormat,st,At,C.colorSpace,C.isVideoTexture);ft(P,C);let St,Ft=C.mipmaps,V=C.isVideoTexture!==!0,dt=j.__version===void 0||U===!0,vt=O.dataReady,It=S(C,z);if(C.isDepthTexture)mt=y(C.format===fo,C.type),dt&&(V?n.texStorage2D(e.TEXTURE_2D,1,mt,z.width,z.height):n.texImage2D(e.TEXTURE_2D,0,mt,z.width,z.height,0,st,At,null));else if(C.isDataTexture)if(Ft.length>0){V&&dt&&n.texStorage2D(e.TEXTURE_2D,It,mt,Ft[0].width,Ft[0].height);for(let ht=0,at=Ft.length;ht<at;ht++)St=Ft[ht],V?vt&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,St.width,St.height,st,At,St.data):n.texImage2D(e.TEXTURE_2D,ht,mt,St.width,St.height,0,st,At,St.data);C.generateMipmaps=!1}else V?(dt&&n.texStorage2D(e.TEXTURE_2D,It,mt,z.width,z.height),vt&&bt(C,z,st,At)):n.texImage2D(e.TEXTURE_2D,0,mt,z.width,z.height,0,st,At,z.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){V&&dt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,It,mt,Ft[0].width,Ft[0].height,z.depth);for(let ht=0,at=Ft.length;ht<at;ht++)if(St=Ft[ht],C.format!==pi)if(st!==null)if(V){if(vt)if(C.layerUpdates.size>0){let Bt=Af(St.width,St.height,C.format,C.type);for(let ne of C.layerUpdates){let _e=St.data.subarray(ne*Bt/St.data.BYTES_PER_ELEMENT,(ne+1)*Bt/St.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,ne,St.width,St.height,1,st,_e)}C.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,0,St.width,St.height,z.depth,st,St.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ht,mt,St.width,St.height,z.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?vt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,0,St.width,St.height,z.depth,st,At,St.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ht,mt,St.width,St.height,z.depth,0,st,At,St.data)}else{V&&dt&&n.texStorage2D(e.TEXTURE_2D,It,mt,Ft[0].width,Ft[0].height);for(let ht=0,at=Ft.length;ht<at;ht++)St=Ft[ht],C.format!==pi?st!==null?V?vt&&n.compressedTexSubImage2D(e.TEXTURE_2D,ht,0,0,St.width,St.height,st,St.data):n.compressedTexImage2D(e.TEXTURE_2D,ht,mt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?vt&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,St.width,St.height,st,At,St.data):n.texImage2D(e.TEXTURE_2D,ht,mt,St.width,St.height,0,st,At,St.data)}else if(C.isDataArrayTexture)if(V){if(dt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,It,mt,z.width,z.height,z.depth),vt)if(C.layerUpdates.size>0){let ht=Af(z.width,z.height,C.format,C.type);for(let at of C.layerUpdates){let Bt=z.data.subarray(at*ht/z.data.BYTES_PER_ELEMENT,(at+1)*ht/z.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,at,z.width,z.height,1,st,At,Bt)}C.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,st,At,z.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,mt,z.width,z.height,z.depth,0,st,At,z.data);else if(C.isData3DTexture)V?(dt&&n.texStorage3D(e.TEXTURE_3D,It,mt,z.width,z.height,z.depth),vt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,st,At,z.data)):n.texImage3D(e.TEXTURE_3D,0,mt,z.width,z.height,z.depth,0,st,At,z.data);else if(C.isFramebufferTexture){if(dt)if(V)n.texStorage2D(e.TEXTURE_2D,It,mt,z.width,z.height);else{let ht=z.width,at=z.height;for(let Bt=0;Bt<It;Bt++)n.texImage2D(e.TEXTURE_2D,Bt,mt,ht,at,0,st,At,null),ht>>=1,at>>=1}}else if(Ft.length>0){if(V&&dt){let ht=Le(Ft[0]);n.texStorage2D(e.TEXTURE_2D,It,mt,ht.width,ht.height)}for(let ht=0,at=Ft.length;ht<at;ht++)St=Ft[ht],V?vt&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,st,At,St):n.texImage2D(e.TEXTURE_2D,ht,mt,st,At,St);C.generateMipmaps=!1}else if(V){if(dt){let ht=Le(z);n.texStorage2D(e.TEXTURE_2D,It,mt,ht.width,ht.height)}vt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,st,At,z)}else n.texImage2D(e.TEXTURE_2D,0,mt,st,At,z);m(C)&&d(P),j.__version=O.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function K(D,C,J){if(C.image.length!==6)return;let P=gt(D,C),U=C.source;n.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+J);let O=i.get(U);if(U.version!==O.__version||P===!0){n.activeTexture(e.TEXTURE0+J);let j=ge.getPrimaries(ge.workingColorSpace),Q=C.colorSpace===mr?null:ge.getPrimaries(C.colorSpace),rt=C.colorSpace===mr||j===Q?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let lt=C.isCompressedTexture||C.image[0].isCompressedTexture,z=C.image[0]&&C.image[0].isDataTexture,st=[];for(let at=0;at<6;at++)!lt&&!z?st[at]=x(C.image[at],!0,r.maxCubemapSize):st[at]=z?C.image[at].image:C.image[at],st[at]=we(C,st[at]);let At=st[0],mt=s.convert(C.format,C.colorSpace),St=s.convert(C.type),Ft=_(C.internalFormat,mt,St,C.colorSpace),V=C.isVideoTexture!==!0,dt=O.__version===void 0||P===!0,vt=U.dataReady,It=S(C,At);ft(e.TEXTURE_CUBE_MAP,C);let ht;if(lt){V&&dt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,It,Ft,At.width,At.height);for(let at=0;at<6;at++){ht=st[at].mipmaps;for(let Bt=0;Bt<ht.length;Bt++){let ne=ht[Bt];C.format!==pi?mt!==null?V?vt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,0,0,ne.width,ne.height,mt,ne.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,Ft,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?vt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,0,0,ne.width,ne.height,mt,St,ne.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,Ft,ne.width,ne.height,0,mt,St,ne.data)}}}else{if(ht=C.mipmaps,V&&dt){ht.length>0&&It++;let at=Le(st[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,It,Ft,at.width,at.height)}for(let at=0;at<6;at++)if(z){V?vt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,st[at].width,st[at].height,mt,St,st[at].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Ft,st[at].width,st[at].height,0,mt,St,st[at].data);for(let Bt=0;Bt<ht.length;Bt++){let _e=ht[Bt].image[at].image;V?vt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,0,0,_e.width,_e.height,mt,St,_e.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,Ft,_e.width,_e.height,0,mt,St,_e.data)}}else{V?vt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,mt,St,st[at]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Ft,mt,St,st[at]);for(let Bt=0;Bt<ht.length;Bt++){let ne=ht[Bt];V?vt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,0,0,mt,St,ne.image[at]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,Ft,mt,St,ne.image[at])}}}m(C)&&d(e.TEXTURE_CUBE_MAP),O.__version=U.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function ot(D,C,J,P,U,O){let j=s.convert(J.format,J.colorSpace),Q=s.convert(J.type),rt=_(J.internalFormat,j,Q,J.colorSpace),lt=i.get(C),z=i.get(J);if(z.__renderTarget=C,!lt.__hasExternalTextures){let st=Math.max(1,C.width>>O),At=Math.max(1,C.height>>O);U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?n.texImage3D(U,O,rt,st,At,C.depth,0,j,Q,null):n.texImage2D(U,O,rt,st,At,0,j,Q,null)}n.bindFramebuffer(e.FRAMEBUFFER,D),Rt(C)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,P,U,z.__webglTexture,0,te(C)):(U===e.TEXTURE_2D||U>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,P,U,z.__webglTexture,O),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _t(D,C,J){if(e.bindRenderbuffer(e.RENDERBUFFER,D),C.depthBuffer){let P=C.depthTexture,U=P&&P.isDepthTexture?P.type:null,O=y(C.stencilBuffer,U),j=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=te(C);Rt(C)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Q,O,C.width,C.height):J?e.renderbufferStorageMultisample(e.RENDERBUFFER,Q,O,C.width,C.height):e.renderbufferStorage(e.RENDERBUFFER,O,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,D)}else{let P=C.textures;for(let U=0;U<P.length;U++){let O=P[U],j=s.convert(O.format,O.colorSpace),Q=s.convert(O.type),rt=_(O.internalFormat,j,Q,O.colorSpace),lt=te(C);J&&Rt(C)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,lt,rt,C.width,C.height):Rt(C)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,lt,rt,C.width,C.height):e.renderbufferStorage(e.RENDERBUFFER,rt,C.width,C.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xt(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let P=i.get(C.depthTexture);P.__renderTarget=C,(!P.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),G(C.depthTexture,0);let U=P.__webglTexture,O=te(C);if(C.depthTexture.format===$s)Rt(C)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,U,0,O):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,U,0);else if(C.depthTexture.format===fo)Rt(C)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,U,0,O):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,U,0);else throw new Error("Unknown depthTexture format")}function Vt(D){let C=i.get(D),J=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let P=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),P){let U=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,P.removeEventListener("dispose",U)};P.addEventListener("dispose",U),C.__depthDisposeCallback=U}C.__boundDepthTexture=P}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let P=D.texture.mipmaps;P&&P.length>0?xt(C.__webglFramebuffer[0],D):xt(C.__webglFramebuffer,D)}else if(J){C.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(n.bindFramebuffer(e.FRAMEBUFFER,C.__webglFramebuffer[P]),C.__webglDepthbuffer[P]===void 0)C.__webglDepthbuffer[P]=e.createRenderbuffer(),_t(C.__webglDepthbuffer[P],D,!1);else{let U=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,O=C.__webglDepthbuffer[P];e.bindRenderbuffer(e.RENDERBUFFER,O),e.framebufferRenderbuffer(e.FRAMEBUFFER,U,e.RENDERBUFFER,O)}}else{let P=D.texture.mipmaps;if(P&&P.length>0?n.bindFramebuffer(e.FRAMEBUFFER,C.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=e.createRenderbuffer(),_t(C.__webglDepthbuffer,D,!1);else{let U=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,O=C.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,O),e.framebufferRenderbuffer(e.FRAMEBUFFER,U,e.RENDERBUFFER,O)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Jt(D,C,J){let P=i.get(D);C!==void 0&&ot(P.__webglFramebuffer,D,D.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),J!==void 0&&Vt(D)}function F(D){let C=D.texture,J=i.get(D),P=i.get(C);D.addEventListener("dispose",A);let U=D.textures,O=D.isWebGLCubeRenderTarget===!0,j=U.length>1;if(j||(P.__webglTexture===void 0&&(P.__webglTexture=e.createTexture()),P.__version=C.version,o.memory.textures++),O){J.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer[Q]=[];for(let rt=0;rt<C.mipmaps.length;rt++)J.__webglFramebuffer[Q][rt]=e.createFramebuffer()}else J.__webglFramebuffer[Q]=e.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer=[];for(let Q=0;Q<C.mipmaps.length;Q++)J.__webglFramebuffer[Q]=e.createFramebuffer()}else J.__webglFramebuffer=e.createFramebuffer();if(j)for(let Q=0,rt=U.length;Q<rt;Q++){let lt=i.get(U[Q]);lt.__webglTexture===void 0&&(lt.__webglTexture=e.createTexture(),o.memory.textures++)}if(D.samples>0&&Rt(D)===!1){J.__webglMultisampledFramebuffer=e.createFramebuffer(),J.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Q=0;Q<U.length;Q++){let rt=U[Q];J.__webglColorRenderbuffer[Q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,J.__webglColorRenderbuffer[Q]);let lt=s.convert(rt.format,rt.colorSpace),z=s.convert(rt.type),st=_(rt.internalFormat,lt,z,rt.colorSpace,D.isXRRenderTarget===!0),At=te(D);e.renderbufferStorageMultisample(e.RENDERBUFFER,At,st,D.width,D.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,J.__webglColorRenderbuffer[Q])}e.bindRenderbuffer(e.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=e.createRenderbuffer(),_t(J.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(O){n.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture),ft(e.TEXTURE_CUBE_MAP,C);for(let Q=0;Q<6;Q++)if(C.mipmaps&&C.mipmaps.length>0)for(let rt=0;rt<C.mipmaps.length;rt++)ot(J.__webglFramebuffer[Q][rt],D,C,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,rt);else ot(J.__webglFramebuffer[Q],D,C,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);m(C)&&d(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(j){for(let Q=0,rt=U.length;Q<rt;Q++){let lt=U[Q],z=i.get(lt),st=e.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(st=D.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(st,z.__webglTexture),ft(st,lt),ot(J.__webglFramebuffer,D,lt,e.COLOR_ATTACHMENT0+Q,st,0),m(lt)&&d(st)}n.unbindTexture()}else{let Q=e.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Q=D.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Q,P.__webglTexture),ft(Q,C),C.mipmaps&&C.mipmaps.length>0)for(let rt=0;rt<C.mipmaps.length;rt++)ot(J.__webglFramebuffer[rt],D,C,e.COLOR_ATTACHMENT0,Q,rt);else ot(J.__webglFramebuffer,D,C,e.COLOR_ATTACHMENT0,Q,0);m(C)&&d(Q),n.unbindTexture()}D.depthBuffer&&Vt(D)}function $t(D){let C=D.textures;for(let J=0,P=C.length;J<P;J++){let U=C[J];if(m(U)){let O=b(D),j=i.get(U).__webglTexture;n.bindTexture(O,j),d(O),n.unbindTexture()}}}let Nt=[],Ct=[];function Pt(D){if(D.samples>0){if(Rt(D)===!1){let C=D.textures,J=D.width,P=D.height,U=e.COLOR_BUFFER_BIT,O=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=i.get(D),Q=C.length>1;if(Q)for(let lt=0;lt<C.length;lt++)n.bindFramebuffer(e.FRAMEBUFFER,j.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,j.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer);let rt=D.texture.mipmaps;rt&&rt.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let lt=0;lt<C.length;lt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(U|=e.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(U|=e.STENCIL_BUFFER_BIT)),Q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,j.__webglColorRenderbuffer[lt]);let z=i.get(C[lt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,z,0)}e.blitFramebuffer(0,0,J,P,0,0,J,P,U,e.NEAREST),l===!0&&(Nt.length=0,Ct.length=0,Nt.push(e.COLOR_ATTACHMENT0+lt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Nt.push(O),Ct.push(O),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ct)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Nt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Q)for(let lt=0;lt<C.length;lt++){n.bindFramebuffer(e.FRAMEBUFFER,j.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.RENDERBUFFER,j.__webglColorRenderbuffer[lt]);let z=i.get(C[lt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,j.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.TEXTURE_2D,z,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let C=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[C])}}}function te(D){return Math.min(r.maxSamples,D.samples)}function Rt(D){let C=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function jt(D){let C=o.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function we(D,C){let J=D.colorSpace,P=D.format,U=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==ts&&J!==mr&&(ge.getTransfer(J)===Re?(P!==pi||U!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),C}function Le(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=et,this.setTextureCube=q,this.rebindTextures=Jt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Rt}function V_(e,t){function n(i,r=mr){let s,o=ge.getTransfer(r);if(i===Ni)return e.UNSIGNED_BYTE;if(i===Ec)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Cc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ff)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===df)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===hf)return e.BYTE;if(i===uf)return e.SHORT;if(i===co)return e.UNSIGNED_SHORT;if(i===Ac)return e.INT;if(i===Yi)return e.UNSIGNED_INT;if(i===Fi)return e.FLOAT;if(i===ho)return e.HALF_FLOAT;if(i===pf)return e.ALPHA;if(i===mf)return e.RGB;if(i===pi)return e.RGBA;if(i===$s)return e.DEPTH_COMPONENT;if(i===fo)return e.DEPTH_STENCIL;if(i===po)return e.RED;if(i===Rc)return e.RED_INTEGER;if(i===gf)return e.RG;if(i===Ic)return e.RG_INTEGER;if(i===Pc)return e.RGBA_INTEGER;if(i===Ta||i===Aa||i===Ea||i===Ca)if(o===Re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ta)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ta)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Aa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ea)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ca)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lc||i===Dc||i===Uc||i===Nc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Lc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fc||i===kc||i===Bc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Fc||i===kc)return o===Re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Bc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Oc||i===zc||i===Vc||i===Gc||i===Hc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===$c||i===Kc||i===Jc||i===jc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Oc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$c)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qc||i===th||i===eh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Qc)return o===Re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===th)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===eh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nh||i===ih||i===rh||i===sh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===nh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ih)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===uo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var G_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new ga(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new hn({vertexShader:G_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Yt(new se(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zf=class extends ur{constructor(t,n){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Of,d={},b=n.getContextAttributes(),_=null,y=null,S=[],T=[],A=new Ut,E=null,M=new vn;M.viewport=new Ne;let v=new vn;v.viewport=new Ne;let w=[M,v],R=new pc,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let K=S[Z];return K===void 0&&(K=new to,S[Z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Z){let K=S[Z];return K===void 0&&(K=new to,S[Z]=K),K.getGripSpace()},this.getHand=function(Z){let K=S[Z];return K===void 0&&(K=new to,S[Z]=K),K.getHandSpace()};function G(Z){let K=T.indexOf(Z.inputSource);if(K===-1)return;let ot=S[K];ot!==void 0&&(ot.update(Z.inputSource,Z.frame,c||o),ot.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",et);for(let Z=0;Z<S.length;Z++){let K=T[Z];K!==null&&(T[Z]=null,S[Z].disconnect(K))}L=null,N=null,m.reset();for(let Z in d)delete d[Z];t.setRenderTarget(_),p=null,f=null,u=null,r=null,y=null,bt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(_=t.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",H),r.addEventListener("inputsourceschange",et),b.xrCompatible!==!0&&await n.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,_t=null,xt=null;b.depth&&(xt=b.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ot=b.stencil?fo:$s,_t=b.stencil?uo:Yi);let Vt={colorFormat:n.RGBA8,depthFormat:xt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Vt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Xn(f.textureWidth,f.textureHeight,{format:pi,type:Ni,depthTexture:new ns(f.textureWidth,f.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ot={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,ot),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Xn(p.framebufferWidth,p.framebufferHeight,{format:pi,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),bt.setContext(r),bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(Z){for(let K=0;K<Z.removed.length;K++){let ot=Z.removed[K],_t=T.indexOf(ot);_t>=0&&(T[_t]=null,S[_t].disconnect(ot))}for(let K=0;K<Z.added.length;K++){let ot=Z.added[K],_t=T.indexOf(ot);if(_t===-1){for(let Vt=0;Vt<S.length;Vt++)if(Vt>=T.length){T.push(ot),_t=Vt;break}else if(T[Vt]===null){T[Vt]=ot,_t=Vt;break}if(_t===-1)break}let xt=S[_t];xt&&xt.connect(ot)}}let q=new B,W=new B;function k(Z,K,ot){q.setFromMatrixPosition(K.matrixWorld),W.setFromMatrixPosition(ot.matrixWorld);let _t=q.distanceTo(W),xt=K.projectionMatrix.elements,Vt=ot.projectionMatrix.elements,Jt=xt[14]/(xt[10]-1),F=xt[14]/(xt[10]+1),$t=(xt[9]+1)/xt[5],Nt=(xt[9]-1)/xt[5],Ct=(xt[8]-1)/xt[0],Pt=(Vt[8]+1)/Vt[0],te=Jt*Ct,Rt=Jt*Pt,jt=_t/(-Ct+Pt),we=jt*-Ct;if(K.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(we),Z.translateZ(jt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),xt[10]===-1)Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Le=Jt+jt,D=F+jt,C=te-we,J=Rt+(_t-we),P=$t*F/D*Le,U=Nt*F/D*Le;Z.projectionMatrix.makePerspective(C,J,P,U,Le,D),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function tt(Z,K){K===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(K.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let K=Z.near,ot=Z.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),R.near=v.near=M.near=K,R.far=v.far=M.far=ot,(L!==R.near||N!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,N=R.far),R.layers.mask=Z.layers.mask|6,M.layers.mask=R.layers.mask&3,v.layers.mask=R.layers.mask&5;let _t=Z.parent,xt=R.cameras;tt(R,_t);for(let Vt=0;Vt<xt.length;Vt++)tt(xt[Vt],_t);xt.length===2?k(R,M,v):R.projectionMatrix.copy(M.projectionMatrix),ft(Z,R,_t)};function ft(Z,K,ot){ot===null?Z.matrix.copy(K.matrixWorld):(Z.matrix.copy(ot.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(K.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ks*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(Z){return d[Z]};let gt=null;function Tt(Z,K){if(h=K.getViewerPose(c||o),g=K,h!==null){let ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let _t=!1;ot.length!==R.cameras.length&&(R.cameras.length=0,_t=!0);for(let F=0;F<ot.length;F++){let $t=ot[F],Nt=null;if(p!==null)Nt=p.getViewport($t);else{let Pt=u.getViewSubImage(f,$t);Nt=Pt.viewport,F===0&&(t.setRenderTargetTextures(y,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(y))}let Ct=w[F];Ct===void 0&&(Ct=new vn,Ct.layers.enable(F),Ct.viewport=new Ne,w[F]=Ct),Ct.matrix.fromArray($t.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray($t.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),F===0&&(R.matrix.copy(Ct.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),_t===!0&&R.cameras.push(Ct)}let xt=r.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let F=u.getDepthInformation(ot[0]);F&&F.isValid&&F.texture&&m.init(F,r.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let F=0;F<ot.length;F++){let $t=ot[F].camera;if($t){let Nt=d[$t];Nt||(Nt=new ga,d[$t]=Nt);let Ct=u.getCameraImage($t);Nt.sourceTexture=Ct}}}}for(let ot=0;ot<S.length;ot++){let _t=T[ot],xt=S[ot];_t!==null&&xt!==void 0&&xt.update(_t,K,c||o)}gt&&gt(Z,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let bt=new Ym;bt.setAnimationLoop(Tt),this.setAnimationLoop=function(Z){gt=Z},this.dispose=function(){}}},fs=new hi,W_=new xe;function X_(e,t){function n(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,bf(e)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,b,_,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),u(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,b,_):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,n(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Xe&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,n(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Xe&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,n(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,n(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=t.get(d),_=b.envMap,y=b.envMapRotation;_&&(m.envMap.value=_,fs.copy(y),fs.x*=-1,fs.y*=-1,fs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),m.envMapRotation.value.setFromMatrix4(W_.makeRotationFromEuler(fs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,b,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=_*.5,d.map&&(m.map.value=d.map,n(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xe&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let b=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function q_(e,t,n,i){let r={},s={},o=[],a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let y=_.program;i.uniformBlockBinding(b,y)}function c(b,_){let y=r[b.id];y===void 0&&(g(b),y=h(b),r[b.id]=y,b.addEventListener("dispose",m));let S=_.program;i.updateUBOMapping(b,S);let T=t.render.frame;s[b.id]!==T&&(f(b),s[b.id]=T)}function h(b){let _=u();b.__bindingPointIndex=_;let y=e.createBuffer(),S=b.__size,T=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,S,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let _=r[b.id],y=b.uniforms,S=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let T=0,A=y.length;T<A;T++){let E=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,v=E.length;M<v;M++){let w=E[M];if(p(w,T,M,S)===!0){let R=w.__offset,L=Array.isArray(w.value)?w.value:[w.value],N=0;for(let G=0;G<L.length;G++){let H=L[G],et=x(H);typeof H=="number"||typeof H=="boolean"?(w.__data[0]=H,e.bufferSubData(e.UNIFORM_BUFFER,R+N,w.__data)):H.isMatrix3?(w.__data[0]=H.elements[0],w.__data[1]=H.elements[1],w.__data[2]=H.elements[2],w.__data[3]=0,w.__data[4]=H.elements[3],w.__data[5]=H.elements[4],w.__data[6]=H.elements[5],w.__data[7]=0,w.__data[8]=H.elements[6],w.__data[9]=H.elements[7],w.__data[10]=H.elements[8],w.__data[11]=0):(H.toArray(w.__data,N),N+=et.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,R,w.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(b,_,y,S){let T=b.value,A=_+"_"+y;if(S[A]===void 0)return typeof T=="number"||typeof T=="boolean"?S[A]=T:S[A]=T.clone(),!0;{let E=S[A];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return S[A]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function g(b){let _=b.uniforms,y=0,S=16;for(let A=0,E=_.length;A<E;A++){let M=Array.isArray(_[A])?_[A]:[_[A]];for(let v=0,w=M.length;v<w;v++){let R=M[v],L=Array.isArray(R.value)?R.value:[R.value];for(let N=0,G=L.length;N<G;N++){let H=L[N],et=x(H),q=y%S,W=q%et.boundary,k=q+W;y+=W,k!==0&&S-k<et.storage&&(y+=S-k),R.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=et.storage}}}let T=y%S;return T>0&&(y+=S-T),b.__size=y,b.__cache={},this}function x(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){let _=b.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),e.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function d(){for(let b in r)e.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}var uh=class{constructor(t={}){let{canvas:n=ym(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,b=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1;this._outputColorSpace=Te;let T=0,A=0,E=null,M=-1,v=null,w=new Ne,R=new Ne,L=null,N=new Et(0),G=0,H=n.width,et=n.height,q=1,W=null,k=null,tt=new Ne(0,0,H,et),ft=new Ne(0,0,H,et),gt=!1,Tt=new ro,bt=!1,Z=!1,K=new xe,ot=new B,_t=new Ne,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function Jt(){return E===null?q:1}let F=i;function $t(I,Y){return n.getContext(I,Y)}try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",vt,!1),n.addEventListener("webglcontextrestored",It,!1),n.addEventListener("webglcontextcreationerror",ht,!1),F===null){let Y="webgl2";if(F=$t(Y,I),F===null)throw $t(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Nt,Ct,Pt,te,Rt,jt,we,Le,D,C,J,P,U,O,j,Q,rt,lt,z,st,At,mt,St,Ft;function V(){Nt=new hy(F),Nt.init(),mt=new V_(F,Nt),Ct=new iy(F,Nt,t,mt),Pt=new O_(F,Nt),Ct.reversedDepthBuffer&&f&&Pt.buffers.depth.setReversed(!0),te=new dy(F),Rt=new A_,jt=new z_(F,Nt,Pt,Rt,Ct,mt,te),we=new sy(y),Le=new cy(y),D=new y1(F),St=new ey(F,D),C=new uy(F,D,te,St),J=new my(F,C,D,te),z=new py(F,Ct,jt),Q=new ry(Rt),P=new T_(y,we,Le,Nt,Ct,St,Q),U=new X_(y,Rt),O=new C_,j=new U_(Nt),lt=new ty(y,we,Le,Pt,J,p,l),rt=new k_(y,J,Ct),Ft=new q_(F,te,Ct,Pt),st=new ny(F,Nt,te),At=new fy(F,Nt,te),te.programs=P.programs,y.capabilities=Ct,y.extensions=Nt,y.properties=Rt,y.renderLists=O,y.shadowMap=rt,y.state=Pt,y.info=te}V();let dt=new zf(y,F);this.xr=dt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=Nt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Nt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(I){I!==void 0&&(q=I,this.setSize(H,et,!1))},this.getSize=function(I){return I.set(H,et)},this.setSize=function(I,Y,nt=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=I,et=Y,n.width=Math.floor(I*q),n.height=Math.floor(Y*q),nt===!0&&(n.style.width=I+"px",n.style.height=Y+"px"),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(H*q,et*q).floor()},this.setDrawingBufferSize=function(I,Y,nt){H=I,et=Y,q=nt,n.width=Math.floor(I*nt),n.height=Math.floor(Y*nt),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(w)},this.getViewport=function(I){return I.copy(tt)},this.setViewport=function(I,Y,nt,it){I.isVector4?tt.set(I.x,I.y,I.z,I.w):tt.set(I,Y,nt,it),Pt.viewport(w.copy(tt).multiplyScalar(q).round())},this.getScissor=function(I){return I.copy(ft)},this.setScissor=function(I,Y,nt,it){I.isVector4?ft.set(I.x,I.y,I.z,I.w):ft.set(I,Y,nt,it),Pt.scissor(R.copy(ft).multiplyScalar(q).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(I){Pt.setScissorTest(gt=I)},this.setOpaqueSort=function(I){W=I},this.setTransparentSort=function(I){k=I},this.getClearColor=function(I){return I.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,nt=!0){let it=0;if(I){let $=!1;if(E!==null){let yt=E.texture.format;$=yt===Pc||yt===Ic||yt===Rc}if($){let yt=E.texture.type,Dt=yt===Ni||yt===Yi||yt===co||yt===uo||yt===Ec||yt===Cc,Gt=lt.getClearColor(),kt=lt.getClearAlpha(),Qt=Gt.r,ie=Gt.g,Zt=Gt.b;Dt?(g[0]=Qt,g[1]=ie,g[2]=Zt,g[3]=kt,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=Qt,x[1]=ie,x[2]=Zt,x[3]=kt,F.clearBufferiv(F.COLOR,0,x))}else it|=F.COLOR_BUFFER_BIT}Y&&(it|=F.DEPTH_BUFFER_BIT),nt&&(it|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",vt,!1),n.removeEventListener("webglcontextrestored",It,!1),n.removeEventListener("webglcontextcreationerror",ht,!1),lt.dispose(),O.dispose(),j.dispose(),Rt.dispose(),we.dispose(),Le.dispose(),J.dispose(),St.dispose(),Ft.dispose(),P.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",zn),dt.removeEventListener("sessionend",Uo),Mi.stop()};function vt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let I=te.autoReset,Y=rt.enabled,nt=rt.autoUpdate,it=rt.needsUpdate,$=rt.type;V(),te.autoReset=I,rt.enabled=Y,rt.autoUpdate=nt,rt.needsUpdate=it,rt.type=$}function ht(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function at(I){let Y=I.target;Y.removeEventListener("dispose",at),Bt(Y)}function Bt(I){ne(I),Rt.remove(I)}function ne(I){let Y=Rt.get(I).programs;Y!==void 0&&(Y.forEach(function(nt){P.releaseProgram(nt)}),I.isShaderMaterial&&P.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,nt,it,$,yt){Y===null&&(Y=xt);let Dt=$.isMesh&&$.matrixWorld.determinant()<0,Gt=W0(I,Y,nt,it,$);Pt.setMaterial(it,Dt);let kt=nt.index,Qt=1;if(it.wireframe===!0){if(kt=C.getWireframeAttribute(nt),kt===void 0)return;Qt=2}let ie=nt.drawRange,Zt=nt.attributes.position,fe=ie.start*Qt,Ie=(ie.start+ie.count)*Qt;yt!==null&&(fe=Math.max(fe,yt.start*Qt),Ie=Math.min(Ie,(yt.start+yt.count)*Qt)),kt!==null?(fe=Math.max(fe,0),Ie=Math.min(Ie,kt.count)):Zt!=null&&(fe=Math.max(fe,0),Ie=Math.min(Ie,Zt.count));let Ze=Ie-fe;if(Ze<0||Ze===1/0)return;St.setup($,it,Gt,nt,kt);let Fe,De=st;if(kt!==null&&(Fe=D.get(kt),De=At,De.setIndex(Fe)),$.isMesh)it.wireframe===!0?(Pt.setLineWidth(it.wireframeLinewidth*Jt()),De.setMode(F.LINES)):De.setMode(F.TRIANGLES);else if($.isLine){let Kt=it.linewidth;Kt===void 0&&(Kt=1),Pt.setLineWidth(Kt*Jt()),$.isLineSegments?De.setMode(F.LINES):$.isLineLoop?De.setMode(F.LINE_LOOP):De.setMode(F.LINE_STRIP)}else $.isPoints?De.setMode(F.POINTS):$.isSprite&&De.setMode(F.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))De.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Kt=$._multiDrawStarts,Ge=$._multiDrawCounts,Me=$._multiDrawCount,Yn=kt?D.get(kt).bytesPerElement:1,Ss=Rt.get(it).currentProgram.getUniforms();for(let Zn=0;Zn<Me;Zn++)Ss.setValue(F,"_gl_DrawID",Zn),De.render(Kt[Zn]/Yn,Ge[Zn])}else if($.isInstancedMesh)De.renderInstances(fe,Ze,$.count);else if(nt.isInstancedBufferGeometry){let Kt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Ge=Math.min(nt.instanceCount,Kt);De.renderInstances(fe,Ze,Ge)}else De.render(fe,Ze)};function _e(I,Y,nt){I.transparent===!0&&I.side===Ot&&I.forceSinglePass===!1?(I.side=Xe,I.needsUpdate=!0,Ja(I,Y,nt),I.side=hr,I.needsUpdate=!0,Ja(I,Y,nt),I.side=Ot):Ja(I,Y,nt)}this.compile=function(I,Y,nt=null){nt===null&&(nt=I),d=j.get(nt),d.init(Y),_.push(d),nt.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),I!==nt&&I.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),d.setupLights();let it=new Set;return I.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let yt=$.material;if(yt)if(Array.isArray(yt))for(let Dt=0;Dt<yt.length;Dt++){let Gt=yt[Dt];_e(Gt,nt,$),it.add(Gt)}else _e(yt,nt,$),it.add(yt)}),d=_.pop(),it},this.compileAsync=function(I,Y,nt=null){let it=this.compile(I,Y,nt);return new Promise($=>{function yt(){if(it.forEach(function(Dt){Rt.get(Dt).currentProgram.isReady()&&it.delete(Dt)}),it.size===0){$(I);return}setTimeout(yt,10)}Nt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let me=null;function si(I){me&&me(I)}function zn(){Mi.stop()}function Uo(){Mi.start()}let Mi=new Ym;Mi.setAnimationLoop(si),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(I){me=I,dt.setAnimationLoop(I),I===null?Mi.stop():Mi.start()},dt.addEventListener("sessionstart",zn),dt.addEventListener("sessionend",Uo),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(Y),Y=dt.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,Y,E),d=j.get(I,_.length),d.init(Y),_.push(d),K.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Tt.setFromProjectionMatrix(K,Ri,Y.reversedDepth),Z=this.localClippingEnabled,bt=Q.init(this.clippingPlanes,Z),m=O.get(I,b.length),m.init(),b.push(m),dt.enabled===!0&&dt.isPresenting===!0){let yt=y.xr.getDepthSensingMesh();yt!==null&&mn(yt,Y,-1/0,y.sortObjects)}mn(I,Y,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(W,k),Vt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Vt&&lt.addToRenderList(m,I),this.info.render.frame++,bt===!0&&Q.beginShadows();let nt=d.state.shadowsArray;rt.render(nt,I,Y),bt===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=m.opaque,$=m.transmissive;if(d.setupLights(),Y.isArrayCamera){let yt=Y.cameras;if($.length>0)for(let Dt=0,Gt=yt.length;Dt<Gt;Dt++){let kt=yt[Dt];No(it,$,I,kt)}Vt&&lt.render(I);for(let Dt=0,Gt=yt.length;Dt<Gt;Dt++){let kt=yt[Dt];bn(m,I,kt,kt.viewport)}}else $.length>0&&No(it,$,I,Y),Vt&&lt.render(I),bn(m,I,Y);E!==null&&A===0&&(jt.updateMultisampleRenderTarget(E),jt.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(y,I,Y),St.resetDefaultState(),M=-1,v=null,_.pop(),_.length>0?(d=_[_.length-1],bt===!0&&Q.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function mn(I,Y,nt,it){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)nt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Tt.intersectsSprite(I)){it&&_t.setFromMatrixPosition(I.matrixWorld).applyMatrix4(K);let Dt=J.update(I),Gt=I.material;Gt.visible&&m.push(I,Dt,Gt,nt,_t.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Tt.intersectsObject(I))){let Dt=J.update(I),Gt=I.material;if(it&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),_t.copy(I.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),_t.copy(Dt.boundingSphere.center)),_t.applyMatrix4(I.matrixWorld).applyMatrix4(K)),Array.isArray(Gt)){let kt=Dt.groups;for(let Qt=0,ie=kt.length;Qt<ie;Qt++){let Zt=kt[Qt],fe=Gt[Zt.materialIndex];fe&&fe.visible&&m.push(I,Dt,fe,nt,_t.z,Zt)}}else Gt.visible&&m.push(I,Dt,Gt,nt,_t.z,null)}}let yt=I.children;for(let Dt=0,Gt=yt.length;Dt<Gt;Dt++)mn(yt[Dt],Y,nt,it)}function bn(I,Y,nt,it){let $=I.opaque,yt=I.transmissive,Dt=I.transparent;d.setupLightsView(nt),bt===!0&&Q.setGlobalState(y.clippingPlanes,nt),it&&Pt.viewport(w.copy(it)),$.length>0&&bi($,Y,nt),yt.length>0&&bi(yt,Y,nt),Dt.length>0&&bi(Dt,Y,nt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function No(I,Y,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[it.id]===void 0&&(d.state.transmissionRenderTarget[it.id]=new Xn(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?ho:Ni,minFilter:Ur,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));let yt=d.state.transmissionRenderTarget[it.id],Dt=it.viewport||w;yt.setSize(Dt.z*y.transmissionResolutionScale,Dt.w*y.transmissionResolutionScale);let Gt=y.getRenderTarget(),kt=y.getActiveCubeFace(),Qt=y.getActiveMipmapLevel();y.setRenderTarget(yt),y.getClearColor(N),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),Vt&&lt.render(nt);let ie=y.toneMapping;y.toneMapping=pr;let Zt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),d.setupLightsView(it),bt===!0&&Q.setGlobalState(y.clippingPlanes,it),bi(I,nt,it),jt.updateMultisampleRenderTarget(yt),jt.updateRenderTargetMipmap(yt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Ie=0,Ze=Y.length;Ie<Ze;Ie++){let Fe=Y[Ie],De=Fe.object,Kt=Fe.geometry,Ge=Fe.material,Me=Fe.group;if(Ge.side===Ot&&De.layers.test(it.layers)){let Yn=Ge.side;Ge.side=Xe,Ge.needsUpdate=!0,Ka(De,nt,it,Kt,Ge,Me),Ge.side=Yn,Ge.needsUpdate=!0,fe=!0}}fe===!0&&(jt.updateMultisampleRenderTarget(yt),jt.updateRenderTargetMipmap(yt))}y.setRenderTarget(Gt,kt,Qt),y.setClearColor(N,G),Zt!==void 0&&(it.viewport=Zt),y.toneMapping=ie}function bi(I,Y,nt){let it=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,yt=I.length;$<yt;$++){let Dt=I[$],Gt=Dt.object,kt=Dt.geometry,Qt=Dt.group,ie=Dt.material;ie.allowOverride===!0&&it!==null&&(ie=it),Gt.layers.test(nt.layers)&&Ka(Gt,Y,nt,kt,ie,Qt)}}function Ka(I,Y,nt,it,$,yt){I.onBeforeRender(y,Y,nt,it,$,yt),I.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),$.onBeforeRender(y,Y,nt,it,I,yt),$.transparent===!0&&$.side===Ot&&$.forceSinglePass===!1?($.side=Xe,$.needsUpdate=!0,y.renderBufferDirect(nt,Y,it,$,I,yt),$.side=hr,$.needsUpdate=!0,y.renderBufferDirect(nt,Y,it,$,I,yt),$.side=Ot):y.renderBufferDirect(nt,Y,it,$,I,yt),I.onAfterRender(y,Y,nt,it,$,yt)}function Ja(I,Y,nt){Y.isScene!==!0&&(Y=xt);let it=Rt.get(I),$=d.state.lights,yt=d.state.shadowsArray,Dt=$.state.version,Gt=P.getParameters(I,$.state,yt,Y,nt),kt=P.getProgramCacheKey(Gt),Qt=it.programs;it.environment=I.isMeshStandardMaterial?Y.environment:null,it.fog=Y.fog,it.envMap=(I.isMeshStandardMaterial?Le:we).get(I.envMap||it.environment),it.envMapRotation=it.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,Qt===void 0&&(I.addEventListener("dispose",at),Qt=new Map,it.programs=Qt);let ie=Qt.get(kt);if(ie!==void 0){if(it.currentProgram===ie&&it.lightsStateVersion===Dt)return fd(I,Gt),ie}else Gt.uniforms=P.getUniforms(I),I.onBeforeCompile(Gt,y),ie=P.acquireProgram(Gt,kt),Qt.set(kt,ie),it.uniforms=Gt.uniforms;let Zt=it.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Zt.clippingPlanes=Q.uniform),fd(I,Gt),it.needsLights=q0(I),it.lightsStateVersion=Dt,it.needsLights&&(Zt.ambientLightColor.value=$.state.ambient,Zt.lightProbe.value=$.state.probe,Zt.directionalLights.value=$.state.directional,Zt.directionalLightShadows.value=$.state.directionalShadow,Zt.spotLights.value=$.state.spot,Zt.spotLightShadows.value=$.state.spotShadow,Zt.rectAreaLights.value=$.state.rectArea,Zt.ltc_1.value=$.state.rectAreaLTC1,Zt.ltc_2.value=$.state.rectAreaLTC2,Zt.pointLights.value=$.state.point,Zt.pointLightShadows.value=$.state.pointShadow,Zt.hemisphereLights.value=$.state.hemi,Zt.directionalShadowMap.value=$.state.directionalShadowMap,Zt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Zt.spotShadowMap.value=$.state.spotShadowMap,Zt.spotLightMatrix.value=$.state.spotLightMatrix,Zt.spotLightMap.value=$.state.spotLightMap,Zt.pointShadowMap.value=$.state.pointShadowMap,Zt.pointShadowMatrix.value=$.state.pointShadowMatrix),it.currentProgram=ie,it.uniformsList=null,ie}function ud(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=xo.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function fd(I,Y){let nt=Rt.get(I);nt.outputColorSpace=Y.outputColorSpace,nt.batching=Y.batching,nt.batchingColor=Y.batchingColor,nt.instancing=Y.instancing,nt.instancingColor=Y.instancingColor,nt.instancingMorph=Y.instancingMorph,nt.skinning=Y.skinning,nt.morphTargets=Y.morphTargets,nt.morphNormals=Y.morphNormals,nt.morphColors=Y.morphColors,nt.morphTargetsCount=Y.morphTargetsCount,nt.numClippingPlanes=Y.numClippingPlanes,nt.numIntersection=Y.numClipIntersection,nt.vertexAlphas=Y.vertexAlphas,nt.vertexTangents=Y.vertexTangents,nt.toneMapping=Y.toneMapping}function W0(I,Y,nt,it,$){Y.isScene!==!0&&(Y=xt),jt.resetTextureUnits();let yt=Y.fog,Dt=it.isMeshStandardMaterial?Y.environment:null,Gt=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ts,kt=(it.isMeshStandardMaterial?Le:we).get(it.envMap||Dt),Qt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ie=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Zt=!!nt.morphAttributes.position,fe=!!nt.morphAttributes.normal,Ie=!!nt.morphAttributes.color,Ze=pr;it.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ze=y.toneMapping);let Fe=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,De=Fe!==void 0?Fe.length:0,Kt=Rt.get(it),Ge=d.state.lights;if(bt===!0&&(Z===!0||I!==v)){let Un=I===v&&it.id===M;Q.setState(it,I,Un)}let Me=!1;it.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Ge.state.version||Kt.outputColorSpace!==Gt||$.isBatchedMesh&&Kt.batching===!1||!$.isBatchedMesh&&Kt.batching===!0||$.isBatchedMesh&&Kt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Kt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Kt.instancing===!1||!$.isInstancedMesh&&Kt.instancing===!0||$.isSkinnedMesh&&Kt.skinning===!1||!$.isSkinnedMesh&&Kt.skinning===!0||$.isInstancedMesh&&Kt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Kt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Kt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Kt.instancingMorph===!1&&$.morphTexture!==null||Kt.envMap!==kt||it.fog===!0&&Kt.fog!==yt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==Q.numPlanes||Kt.numIntersection!==Q.numIntersection)||Kt.vertexAlphas!==Qt||Kt.vertexTangents!==ie||Kt.morphTargets!==Zt||Kt.morphNormals!==fe||Kt.morphColors!==Ie||Kt.toneMapping!==Ze||Kt.morphTargetsCount!==De)&&(Me=!0):(Me=!0,Kt.__version=it.version);let Yn=Kt.currentProgram;Me===!0&&(Yn=Ja(it,Y,$));let Ss=!1,Zn=!1,Fo=!1,He=Yn.getUniforms(),oi=Kt.uniforms;if(Pt.useProgram(Yn.program)&&(Ss=!0,Zn=!0,Fo=!0),it.id!==M&&(M=it.id,Zn=!0),Ss||v!==I){Pt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),He.setValue(F,"projectionMatrix",I.projectionMatrix),He.setValue(F,"viewMatrix",I.matrixWorldInverse);let Vn=He.map.cameraPosition;Vn!==void 0&&Vn.setValue(F,ot.setFromMatrixPosition(I.matrixWorld)),Ct.logarithmicDepthBuffer&&He.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&He.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),v!==I&&(v=I,Zn=!0,Fo=!0)}if($.isSkinnedMesh){He.setOptional(F,$,"bindMatrix"),He.setOptional(F,$,"bindMatrixInverse");let Un=$.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),He.setValue(F,"boneTexture",Un.boneTexture,jt))}$.isBatchedMesh&&(He.setOptional(F,$,"batchingTexture"),He.setValue(F,"batchingTexture",$._matricesTexture,jt),He.setOptional(F,$,"batchingIdTexture"),He.setValue(F,"batchingIdTexture",$._indirectTexture,jt),He.setOptional(F,$,"batchingColorTexture"),$._colorsTexture!==null&&He.setValue(F,"batchingColorTexture",$._colorsTexture,jt));let ai=nt.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&z.update($,nt,Yn),(Zn||Kt.receiveShadow!==$.receiveShadow)&&(Kt.receiveShadow=$.receiveShadow,He.setValue(F,"receiveShadow",$.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(oi.envMap.value=kt,oi.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&Y.environment!==null&&(oi.envMapIntensity.value=Y.environmentIntensity),Zn&&(He.setValue(F,"toneMappingExposure",y.toneMappingExposure),Kt.needsLights&&X0(oi,Fo),yt&&it.fog===!0&&U.refreshFogUniforms(oi,yt),U.refreshMaterialUniforms(oi,it,q,et,d.state.transmissionRenderTarget[I.id]),xo.upload(F,ud(Kt),oi,jt)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(xo.upload(F,ud(Kt),oi,jt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&He.setValue(F,"center",$.center),He.setValue(F,"modelViewMatrix",$.modelViewMatrix),He.setValue(F,"normalMatrix",$.normalMatrix),He.setValue(F,"modelMatrix",$.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let Un=it.uniformsGroups;for(let Vn=0,Uh=Un.length;Vn<Uh;Vn++){let Hr=Un[Vn];Ft.update(Hr,Yn),Ft.bind(Hr,Yn)}}return Yn}function X0(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function q0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,Y,nt){let it=Rt.get(I);it.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),Rt.get(I.texture).__webglTexture=Y,Rt.get(I.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:nt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Y){let nt=Rt.get(I);nt.__webglFramebuffer=Y,nt.__useDefaultFramebuffer=Y===void 0};let Y0=F.createFramebuffer();this.setRenderTarget=function(I,Y=0,nt=0){E=I,T=Y,A=nt;let it=!0,$=null,yt=!1,Dt=!1;if(I){let kt=Rt.get(I);if(kt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(F.FRAMEBUFFER,null),it=!1;else if(kt.__webglFramebuffer===void 0)jt.setupRenderTarget(I);else if(kt.__hasExternalTextures)jt.rebindTextures(I,Rt.get(I.texture).__webglTexture,Rt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Zt=I.depthTexture;if(kt.__boundDepthTexture!==Zt){if(Zt!==null&&Rt.has(Zt)&&(I.width!==Zt.image.width||I.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(I)}}let Qt=I.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Dt=!0);let ie=Rt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ie[Y])?$=ie[Y][nt]:$=ie[Y],yt=!0):I.samples>0&&jt.useMultisampledRTT(I)===!1?$=Rt.get(I).__webglMultisampledFramebuffer:Array.isArray(ie)?$=ie[nt]:$=ie,w.copy(I.viewport),R.copy(I.scissor),L=I.scissorTest}else w.copy(tt).multiplyScalar(q).floor(),R.copy(ft).multiplyScalar(q).floor(),L=gt;if(nt!==0&&($=Y0),Pt.bindFramebuffer(F.FRAMEBUFFER,$)&&it&&Pt.drawBuffers(I,$),Pt.viewport(w),Pt.scissor(R),Pt.setScissorTest(L),yt){let kt=Rt.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Y,kt.__webglTexture,nt)}else if(Dt){let kt=Y;for(let Qt=0;Qt<I.textures.length;Qt++){let ie=Rt.get(I.textures[Qt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Qt,ie.__webglTexture,nt,kt)}}else if(I!==null&&nt!==0){let kt=Rt.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,kt.__webglTexture,nt)}M=-1},this.readRenderTargetPixels=function(I,Y,nt,it,$,yt,Dt,Gt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Rt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Dt!==void 0&&(kt=kt[Dt]),kt){Pt.bindFramebuffer(F.FRAMEBUFFER,kt);try{let Qt=I.textures[Gt],ie=Qt.format,Zt=Qt.type;if(!Ct.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-it&&nt>=0&&nt<=I.height-$&&(I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Gt),F.readPixels(Y,nt,it,$,mt.convert(ie),mt.convert(Zt),yt))}finally{let Qt=E!==null?Rt.get(E).__webglFramebuffer:null;Pt.bindFramebuffer(F.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(I,Y,nt,it,$,yt,Dt,Gt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Rt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Dt!==void 0&&(kt=kt[Dt]),kt)if(Y>=0&&Y<=I.width-it&&nt>=0&&nt<=I.height-$){Pt.bindFramebuffer(F.FRAMEBUFFER,kt);let Qt=I.textures[Gt],ie=Qt.format,Zt=Qt.type;if(!Ct.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,fe),F.bufferData(F.PIXEL_PACK_BUFFER,yt.byteLength,F.STREAM_READ),I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Gt),F.readPixels(Y,nt,it,$,mt.convert(ie),mt.convert(Zt),0);let Ie=E!==null?Rt.get(E).__webglFramebuffer:null;Pt.bindFramebuffer(F.FRAMEBUFFER,Ie);let Ze=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await _m(F,Ze,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,fe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,yt),F.deleteBuffer(fe),F.deleteSync(Ze),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Y=null,nt=0){let it=Math.pow(2,-nt),$=Math.floor(I.image.width*it),yt=Math.floor(I.image.height*it),Dt=Y!==null?Y.x:0,Gt=Y!==null?Y.y:0;jt.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,nt,0,0,Dt,Gt,$,yt),Pt.unbindTexture()};let Z0=F.createFramebuffer(),$0=F.createFramebuffer();this.copyTextureToTexture=function(I,Y,nt=null,it=null,$=0,yt=null){yt===null&&($!==0?(js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=$,$=0):yt=0);let Dt,Gt,kt,Qt,ie,Zt,fe,Ie,Ze,Fe=I.isCompressedTexture?I.mipmaps[yt]:I.image;if(nt!==null)Dt=nt.max.x-nt.min.x,Gt=nt.max.y-nt.min.y,kt=nt.isBox3?nt.max.z-nt.min.z:1,Qt=nt.min.x,ie=nt.min.y,Zt=nt.isBox3?nt.min.z:0;else{let ai=Math.pow(2,-$);Dt=Math.floor(Fe.width*ai),Gt=Math.floor(Fe.height*ai),I.isDataArrayTexture?kt=Fe.depth:I.isData3DTexture?kt=Math.floor(Fe.depth*ai):kt=1,Qt=0,ie=0,Zt=0}it!==null?(fe=it.x,Ie=it.y,Ze=it.z):(fe=0,Ie=0,Ze=0);let De=mt.convert(Y.format),Kt=mt.convert(Y.type),Ge;Y.isData3DTexture?(jt.setTexture3D(Y,0),Ge=F.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(jt.setTexture2DArray(Y,0),Ge=F.TEXTURE_2D_ARRAY):(jt.setTexture2D(Y,0),Ge=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Y.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Y.unpackAlignment);let Me=F.getParameter(F.UNPACK_ROW_LENGTH),Yn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ss=F.getParameter(F.UNPACK_SKIP_PIXELS),Zn=F.getParameter(F.UNPACK_SKIP_ROWS),Fo=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Fe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Fe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Qt),F.pixelStorei(F.UNPACK_SKIP_ROWS,ie),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Zt);let He=I.isDataArrayTexture||I.isData3DTexture,oi=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let ai=Rt.get(I),Un=Rt.get(Y),Vn=Rt.get(ai.__renderTarget),Uh=Rt.get(Un.__renderTarget);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,Vn.__webglFramebuffer),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Uh.__webglFramebuffer);for(let Hr=0;Hr<kt;Hr++)He&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(I).__webglTexture,$,Zt+Hr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(Y).__webglTexture,yt,Ze+Hr)),F.blitFramebuffer(Qt,ie,Dt,Gt,fe,Ie,Dt,Gt,F.DEPTH_BUFFER_BIT,F.NEAREST);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if($!==0||I.isRenderTargetTexture||Rt.has(I)){let ai=Rt.get(I),Un=Rt.get(Y);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,Z0),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,$0);for(let Vn=0;Vn<kt;Vn++)He?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ai.__webglTexture,$,Zt+Vn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ai.__webglTexture,$),oi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Un.__webglTexture,yt,Ze+Vn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Un.__webglTexture,yt),$!==0?F.blitFramebuffer(Qt,ie,Dt,Gt,fe,Ie,Dt,Gt,F.COLOR_BUFFER_BIT,F.NEAREST):oi?F.copyTexSubImage3D(Ge,yt,fe,Ie,Ze+Vn,Qt,ie,Dt,Gt):F.copyTexSubImage2D(Ge,yt,fe,Ie,Qt,ie,Dt,Gt);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else oi?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(Ge,yt,fe,Ie,Ze,Dt,Gt,kt,De,Kt,Fe.data):Y.isCompressedArrayTexture?F.compressedTexSubImage3D(Ge,yt,fe,Ie,Ze,Dt,Gt,kt,De,Fe.data):F.texSubImage3D(Ge,yt,fe,Ie,Ze,Dt,Gt,kt,De,Kt,Fe):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,yt,fe,Ie,Dt,Gt,De,Kt,Fe.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,yt,fe,Ie,Fe.width,Fe.height,De,Fe.data):F.texSubImage2D(F.TEXTURE_2D,yt,fe,Ie,Dt,Gt,De,Kt,Fe);F.pixelStorei(F.UNPACK_ROW_LENGTH,Me),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Yn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ss),F.pixelStorei(F.UNPACK_SKIP_ROWS,Zn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Fo),yt===0&&Y.generateMipmaps&&F.generateMipmap(Ge),Pt.unbindTexture()},this.initRenderTarget=function(I){Rt.get(I).__webglFramebuffer===void 0&&jt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?jt.setTextureCube(I,0):I.isData3DTexture?jt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?jt.setTexture2DArray(I,0):jt.setTexture2D(I,0),Pt.unbindTexture()},this.resetState=function(){T=0,A=0,E=null,Pt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),n.unpackColorSpace=ge._getUnpackColorSpace()}};function _o(e,t,n){let i=t.id==="red"||t.id==="mesa",r=t.id==="fjord"||t.id==="falls",s=new hn({side:Xe,depthWrite:!1,uniforms:{tex:{value:n},haze:{value:e.fog.color},cold:{value:+r},summit:{value:new Et(i?4273758:r?2248583:475768)},origin:{value:new Ut(t.wing?.54:.596,t.wing?i?.526:.529:.468)}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
   uniform sampler2D tex;
   uniform vec2 origin;
   uniform vec3 haze,summit;
   uniform float cold;
   void main(){
    vec3 v=normalize(ray);
    vec2 uv=origin+vec2(atan(v.x,-v.z)/3.14159265,asin(clamp(v.y,-1.,1.))*.72);
    vec3 c=texture2D(tex,clamp(uv,vec2(-2.,.005),vec2(2.,.999))).rgb;
    c=mix(c,c*vec3(.52,.84,1.18)+vec3(.009,.038,.073),cold);
    c=mix(c,summit,smoothstep(.85,1.19,uv.y));
    c=mix(haze,c,smoothstep(-.135,.053,v.y));
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`}),o=new Yt(new Ui(t.wing?4900:1300,64,48),s);return o.renderOrder=-5,e.add(o),o}function dh(e,t,n){let i=e.id==="fjord",r={ridge:[34710,5304282],falls:[31602,6354377],red:[24940,2347694],sky:[33949,8778708],fjord:[346473,1226143],mesa:[25456,3266732]},[s,o]=r[e.id],a=new re({map:t,side:Ot});return a.userData.sunWater=!0,a.onBeforeCompile=l=>{Object.assign(l.uniforms,{clock:n,deep:{value:new Et(s)},shallow:{value:new Et(o)},rapids:{value:i?.13:e.wing?.84:1}}),l.fragmentShader=`uniform float clock,rapids;uniform vec3 deep,shallow;
`+l.fragmentShader.replace("#include <map_fragment>",`
    vec2 flow=vec2(vMapUv.x*.72,vMapUv.y*.017);
    vec3 swirl=texture2D(map,flow*1.76+vec2(.0,.043*clock)).rgb;
    vec3 base=texture2D(map,flow+vec2(.08*swirl.g,.024*clock)).rgb;
    float edge=abs(vMapUv.x)+.24*base.g;
    float bar=smoothstep(.35,.94,.46*sin(flow.y*5.6+1.7*flow.x+swirl.g)+base.g+.23);
    float sand=smoothstep(.62,1.2,edge);
    vec3 tint=mix(deep,shallow,clamp(.56*base.g+.58*swirl.g+.51*sand+.24*bar,0.,1.));
    float foam=smoothstep(.28,.65,swirl.r+base.r+.18*bar+.15*sand);
    float chop=texture2D(map,flow*4.31+vec2(base.g*.07,.085*clock)).g;
    diffuseColor.rgb=mix(tint*(.54+base.g*1.41+.54*chop),vec3(.85,1.,.98),rapids*foam*(.64+.36*chop));
   `)},a}var ph=`
 vec3 stratum(vec3 p,vec3 albedo){
  float h=p.y+.035*p.x+4.1*sin(p.z*.021+p.x*.014)+1.8*sin(.063*p.z)+albedo.r*5.6;
  float s=.63*sin(.137*h+1.64*sin(.065*h))+.37*sin(h*.57)+.21*sin(h*1.65)+.52*cos(.054*h);
  vec3 pigment=mix(vec3(.64,.39,.55),vec3(1.46,1.17,.87),smoothstep(-1.12,.94,s));
  pigment=mix(pigment,vec3(1.42,1.78,1.54),smoothstep(.95,1.32,s)*.68);
  return pigment*albedo;
 }`;function Mo(e,t,n){let i=[],r=[],s=[],o=[];for(let[l,c,h,u,f]of n){let x=i.length/3;for(let m=0;m<=27;m++){let d=m/27,b=1.01-.41*d+.55*(1-d)**7+.1*Math.sin(d*25+h)+.12*Math.cos(d*42)+.29*(d>.86)-.16*(d>.97);for(let _=0;_<=16;_++){let y=2*Math.PI*_/16,S=b*(1+.11*Math.sin(5*y+l)+.17*Math.sin(3*y+h)+.076*Math.cos(7*y+d*15)),T=i.length/3;i.push(l+u*(Math.cos(y)*S+.13*d),c+f*d+1.2*Math.sin(y*3+d),h+u*Math.sin(y)*S*.78),r.push(_*1.67/16,d*f/62);let A=.67+.4*d+.12*Math.cos(d*19);o.push(A,A*(.69+.26*d),A*(.85+.15*d)),_&&m&&s.push(T-16-2,T-1,T,T,T-16-1,T-16-2)}}for(let m=1;m<15;m++){let d=x+459;s.push(d,d+m+1,d+m)}}let a=new he;a.setIndex(s),a.setAttribute("position",new Wt(i,3)),a.setAttribute("uv",new Wt(r,2)),a.setAttribute("color",new Wt(o,3)),a.computeVertexNormals(),e.add(new Yt(a,new Se({map:t,vertexColors:!0,side:Ot})))}function ms(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),s={},o={},a=e[0].morphTargetsRelative,l=new he,c=0;for(let h=0;h<e.length;++h){let u=e[h],f=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(n)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(n){let h=0,u=[];for(let f=0;f<e.length;++f){let p=e[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=e[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=jm(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][f]);let g=jm(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function jm(e){let t,n,i,r=-1,s=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*n}let o=new t(s),a=new Je(o,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let u=l/n;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<n;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*n}return r!==void 0&&(a.gpuType=r),a}var ee=(e,t=.06,n=.68)=>new In({color:e,metalness:t,roughness:n}),Y_=new Ui(1,24,16),Z_=new Rn,$_=new Sn(1,1,1,10),Nr=(...e)=>new B(...e);function zt(e,t=0,n=0,i=0){let r=new Ii;return e.add(r),r.position.set(t,n,i),r}function gs(e,t,n,i=0,r=0,s=0){let o=new Yt(t,n);return o.position.set(i,r,s),e.add(o),o}function Qm(e,t,n,i,r,s,o,a,l){let c=gs(e,t,n,i,r,s);return c.scale.set(o,a,l),c}var qt=(e,...t)=>Qm(e,Y_,...t),wt=(e,...t)=>Qm(e,Z_,...t);function Xt(e,t,n,i,r){let s=Nr(...i),o=Nr(...r),a=gs(e,$_,t);return a.scale.set(n,s.distanceTo(o),n),a.position.lerpVectors(s,o,.5),a.quaternion.setFromUnitVectors(Nr(0,1,0),o.sub(s).normalize()),a}function de(e,t,n,i=.002){let r=[],s=[],a=(u,f)=>u*f>0?2*u*f/(u+f):0,l=(u,f)=>n[Mt(u,0,n.length-1)][f]||0,c=n.length-1;for(let u=0;u<=3*c;u++){let f=Math.min(c-1,Math.floor(u/3)),p=u/3-f,[g,x,m,d]=[0,1,2,3].map(b=>{let _=l(f,b),y=l(f+1,b),S=y-_,T=a(_-l(f-1,b),S),A=a(S,l(f+2,b)-y);return _+p*(S*p*(3-2*p)+(1-p)*((1-p)*T-p*A))});for(let b=0;b<32;b++){let _=b*Math.PI*2/32,y=u*32+b,S=u*32+(b+1)%32,T=Math.min(i,x*.05,m*.05)*(.6*Math.cos(6*_+g*11)+Math.sin(79*g+1.7*Math.sin(3*_+11*g)));r.push(Math.sin(_)*(x+T),g+T*.38,Math.cos(_)*(m+T)+d),u&&s.push(y-32,S-32,y,y,S-32,S)}}let h=new he;return h.setAttribute("position",new Wt(r,3)),h.setIndex(s),h.computeVertexNormals(),gs(e,h,t)}function gr(e,t,n,i,r=Nr(1,0,0)){let s=new Xi(n.map(h=>Nr(...h))),o=n.length*4,a=new se(1,1,2,o),l=Nr(),c=Nr();for(let h=0;h<=o;h++){let u=s.getPoint(h/o),f=s.getTangent(h/o);l.crossVectors(r,f).normalize(),c.crossVectors(f,l).normalize();for(let p=-1;p<=1;p++){let g=u.clone().addScaledVector(c,p*i*.5).addScaledVector(l,p===0?.002:0);a.attributes.position.setXYZ(h*3+p+1,...g.toArray())}}return a.computeVertexNormals(),gs(e,a,t)}function K_(e){let t=zt(e,0,.568,-.009);t.name="helmet";let n=ee(16775400,.21,.33),i=ee(1451060,.21,.38),r=ee(8885921,.55,.27),s=ee(401977,.45,.13),o=ee(16733712,.23,.31);s.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 ref=reflect(-normalize(vViewPosition),normal);
     float h=(vec4(ref,0.)*viewMatrix).y;
     vec3 sky=mix(vec3(.24,.78,1.),vec3(.013,.097,.19),smoothstep(.0,.88,h));
     outgoingLight+=mix(vec3(.008,.041,.062),sky,smoothstep(-.07,.07,h))
       +vec3(.91,.83,.56)*exp(-abs(h)*24.);
     #include <opaque_fragment>
   `)},s.customProgramCacheKey=()=>"flight-visor",qt(t,i,0,.075,-.018,.119,.123,.137),de(t,n,[[.016,.091,.103,-.01],[.044,.114,.134,-.008],[.107,.133,.15,-.009],[.168,.13,.144,-.008],[.207,.118,.129,-.007],[.245,.082,.092],[.263,.043,.048],[.268,0,0]],0),n.onBeforeCompile=l=>{l.vertexShader=`varying float stripeX;
`+l.vertexShader.replace("#include <begin_vertex>",`stripeX=position.x;
#include <begin_vertex>`),l.fragmentShader=`varying float stripeX;
`+l.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     float xBand=abs(stripeX), aa=max(.0001,.62*fwidth(stripeX));
     vec3 paint=mix(vec3(1.,.085,.004),vec3(.014,.024,.048),smoothstep(.022-aa,.022+aa,xBand));
     diffuseColor.rgb=mix(paint,diffuseColor.rgb,smoothstep(.032-aa,.032+aa,xBand));
   `)},n.customProgramCacheKey=()=>"helmet-stripe";function a(l,c,h){let u=new se(1,1,40,12);for(let f=0;f<=40;f++)for(let p=0;p<=12;p++){let g=(f/20-1)*(1.47+c),x=p/12,m=.062+.009*Math.cos(g*3)+(.121-.038*Math.sin(g)**2+.02*c)*x,d=1-.075*(x*2-1)**2+h;u.attributes.position.setXYZ(p*41+f,.141*d*Math.sin(g),m+c*(x-.5)*.25,-.021-.168*d*Math.cos(g))}u.computeVertexNormals(),gs(t,u,l)}a(i,.095,0),a(s,0,.023),de(t,i,[[-.012,.071,.083,-.044],[.007,.102,.13,-.04],[.037,.116,.147,-.034],[.065,.113,.143,-.024]],0);for(let l of[-1,1])qt(t,i,l*.124,.101,-.016,.02,.043,.045),qt(t,r,l*.142,.105,-.019,.006,.018,.018),qt(t,i,l*.147,.105,-.019,.004,.009,.009),qt(t,i,l*.058,.122,.126,.025,.009,.008).rotation.y=l*.45,Xt(t,o,.006,[l*.048,.026,-.17],[l*.006,.026,-.181]);return de(t,i,[[.024,.105,.12],[.044,.122,.139],[.057,.12,.139]],0),t}function mh(e){let t=zt(e,0,0,.112);t.name="pack";let n=ee(1055010),i=ee(2635590),r=ee(16732427),s=ee(16642516);for(let o of[n,i,r,s])o.side=Ot;de(t,n,[[.013,0,0],[.032,.137,.048,.031],[.078,.158,.074,.043],[.19,.158,.076,.046],[.315,.151,.075,.044],[.374,.139,.055,.037],[.398,.089,.029,.02],[.4,0,0]],.0015),de(t,i,[[.137,.09,.024,.08],[.189,.132,.047,.089],[.32,.134,.045,.086],[.364,.111,.04,.075],[.386,.051,.016,.067],[.39,0,0,.06]],.0012);for(let o of[-1,1])gr(t,n,[[o*.128,.36,.081],[o*.125,.315,.111],[o*.085,.212,.131],[o*.009,.143,.125]],.037),gr(t,r,[[o*.134,.35,.084],[o*.134,.313,.11],[o*.098,.211,.131],[o*.047,.161,.126]],.009),gr(t,s,[[o*.042,.304,.134],[o*.002,.264,.138]],.016),gr(t,n,[[o*.084,.039,.085],[o*.078,.089,.112],[o*.069,.144,.123]],.027);return t}function Fr(e){let t=zt(e),n=zt(t),i=[],r=[];t.name="athlete";let s=ee(16734221),o=ee(11809293),a=ee(2437184),l=ee(1120547),c=ee(13028306,.5,.3),h=ee(856857),u=ee(16774370),f=ee(16754231,.24);l.side=u.side=s.side=Ot,qt(t,a,0,-.014,0,.175,.122,.122),de(n,s,[[-.045,.135,.1],[.028,.177,.127],[.1,.16,.121],[.143,.169,.131],[.166,.162,.124],[.232,.172,.12,-.006],[.34,.202,.139,-.004],[.393,.209,.131],[.434,.201,.109],[.463,.171,.102],[.5,.11,.082],[.514,.08,.068]],.003),de(n,l,[[.043,.167,.131],[.052,.183,.138],[.105,.179,.135],[.113,.16,.127]],0),wt(n,c,0,.079,-.142,.081,.048,.012),wt(n,l,0,.079,-.149,.06,.032,.009),gr(n,l,[[0,.108,-.129],[0,.15,-.135],[0,.224,-.129],[0,.342,-.148],[0,.446,-.111],[0,.5,-.087]],.009),qt(n,l,0,.553,0,.081,.12,.078),de(n,o,[[.451,.13,.107],[.486,.121,.105],[.51,.109,.096],[.525,.098,.089]],.002),de(n,s,[[.483,.119,.109],[.502,.119,.107],[.521,.105,.095],[.527,.092,.082]],.001);let p=K_(n);for(let _ of[-1,1]){let y=_*.1;gr(n,l,[[1.34*y,.062,-.094],[1.24*y,.19,-.104],[1.21*y,.338,-.124],[1.29*y,.417,-.103],[1.35*y,.481,-.061],[1.33*y,.493,.005],[1.33*y,.47,.076],[1.21*y,.41,.114],[.14*y,.269,.144],[-1.28*y,.087,.106]],.048),gr(n,l,[[y*.05,.034,.135],[y*.43,.002,.135],[y*1.38,-.032,.113]],.037);let S=gs(n,new di(.028,.005,8,20),_===1?c:f,y*1.78,.046,.035);S.scale.y=1.52,S.rotation.set(.26,1.05*_,_*.13);let T=zt(n,1.23*y,.316,-.127);T.rotation.y=-_*.35,wt(T,c,0,0,0,.055,.042,.012),wt(T,l,0,0,-.008,.044,.025,.01);let A=zt(n,y*1.99,.408,0),E=zt(A,0,-.308,0),M=zt(E,0,-.258,0);r.push({arm:A,elbow:E,hand:M,side:_}),de(A,s,[[-.368,0,0],[-.339,.052,.056],[-.306,.065,.067],[-.267,.062,.066],[-.239,.068,.071],[-.207,.065,.072],[-.117,.077,.088],[-.055,.086,.092],[0,.083,.085],[.046,.063,.068],[.075,0,0]],.0024),de(A,l,[[-.169,.071,.079],[-.166,.077,.085],[-.125,.081,.091],[-.12,.076,.08]],5e-4),de(A,u,[[-.159,.076,.084],[-.157,.08,.089],[-.148,.08,.089],[-.146,.076,.084]],0),de(E,s,[[-.263,.039,.041],[-.225,.054,.056],[-.195,.053,.054],[-.17,.058,.063],[-.087,.069,.074],[-.04,.066,.07],[.004,.064,.065],[.056,0,0]],.0025),de(E,l,[[-.275,.037,.041],[-.262,.052,.055],[-.211,.059,.061],[-.207,.054,.058]],0),_<0&&(de(E,l,[[-.206,.056,.057],[-.2,.061,.062],[-.153,.064,.069],[-.148,.059,.063]],0),qt(E,c,0,-.176,.063,.04,.041,.011),qt(E,u,0,-.176,.074,.031,.031,.006),Xt(E,h,.003,[0,-.177,.081],[.014,-.159,.079])),qt(M,a,0,-.052,0,.032,.071,.049);for(let L=0;L<4;L++){let N=qt(M,h,-_*.009,-.117+Math.abs(L-1)*.008,(L-1.5)*.02,.019,.045,.012);N.rotation.z=-_*.25}qt(M,l,-_*.025,-.06,-.038,.019,.045,.021).rotation.x=.44;let v=zt(t,y*.92,0,0),w=zt(v,0,-.425,0),R=zt(w,0,-.418,0);i.push({hip:v,knee:w,boot:R,side:_}),de(v,a,[[-.489,0,0],[-.455,.065,.068],[-.413,.074,.08],[-.361,.075,.082],[-.333,.079,.09],[-.294,.078,.091],[-.192,.088,.105],[-.107,.096,.116],[0,.094,.112],[.061,.072,.078]],.0028),de(v,l,[[-.164,.087,.102],[-.153,.099,.118],[-.098,.101,.123],[-.093,.094,.117]],0),wt(v,c,y,-.127,.014,.013,.032,.045),gr(v,s,[[_*.071,-.158,.084],[_*.065,-.228,.076],[_*.056,-.319,.071]],.015),de(w,a,[[-.385,.051,.055],[-.312,.055,.057,.005],[-.275,.06,.06,.009],[-.224,.063,.068,.015],[-.145,.073,.081,.019],[-.077,.075,.078,.009],[-.033,.07,.074],[.008,.074,.076],[.068,0,0]],.0027),qt(w,l,0,-.007,-.048,.063,.082,.039),de(w,l,[[-.411,.054,.054],[-.378,.066,.074],[-.317,.071,.075,.007],[-.299,.06,.064,.007]],0),de(w,u,[[-.293,.061,.064,.006],[-.29,.065,.066,.008],[-.271,.066,.07,.009],[-.268,.06,.064,.009]],0),de(R,l,[[-.094,.051,.108,-.054],[-.071,.068,.139,-.065],[-.048,.069,.138,-.064],[-.026,.065,.12,-.048],[.011,.065,.082,-.009],[.057,.064,.067],[.074,.05,.048]],8e-4),de(R,h,[[-.103,0,0,-.066],[-.101,.059,.128,-.066],[-.094,.071,.145,-.066],[-.072,.072,.146,-.066],[-.068,.065,.137,-.066]],0);for(let L=0;L<6;L++)wt(R,a,0,-.103,.032-L*.039,L===2?.084:.099,.01,.019);wt(R,s,0,-.018,.073,.024,.049,.006)}gr(n,l,[[-.129,.277,-.111],[-.07,.277,-.135],[0,.277,-.145],[.07,.277,-.135],[.129,.277,-.111]],.03,Nr(0,1,0)),wt(n,c,0,.276,-.149,.056,.038,.012),wt(n,l,0,.276,-.156,.04,.024,.007),wt(n,l,0,.246,.146,.066,.082,.018),wt(n,c,0,.25,.158,.052,.048,.011),wt(n,l,0,.25,.165,.039,.033,.009);let g=zt(i[0].knee,.092,-.336,.124),x=gs(i[0].knee,new di(.038,.008,8,20),c,.092,-.337,.106);x.rotation.x=.68;let m=wt(i[0].knee,l,.092,-.337,.082,.19,.045,.028),d=new B;function b(_,y,S,T=!0){let A=_.t,E=_.tuck,M=A===0,v=A||S,w=X(0,.25,A),R=X(0,.68,A)*(1-E),L=(1-w)*(.13+(M?y:_.power)*.45),N=X(_.length*.54,_.length*1.21,-_.y),G=_.locked?A-_.firstPull:0,H=X(.36,2.48,_.load)*X(0,.37,G),et=X(0,11,_.vy)*X(.04,.5,_.stretch),q=Math.sin(7.4*G)*Math.exp(-1.45*G),W=Mt(_.speed/112),k=Mt(.64*_.roll+.39*_.rate,-1,1),tt=(T?1:.25)*Math.sin(v*2.3),ft=-(1.39*X(0,1.1,A)+1.72*N+.1*Math.sin(A*2)*N+_.turn),gt=L+.085*R*(1-H)+.048*et;t.position.set(_.x,_.y-.85*(1-Math.cos(L)),_.z),t.rotation.set(ft+.153*q,.084*k*w,-_.roll*.74,"ZXY"),n.rotation.set(-.065-.75*L-.75*E+.12*H-.23*et+.2*q+.026*tt,.104*(1-w)+.135*k+.063*tt*R,-.12*k*R),p.rotation.set(-.28+.7*w-.66*E-.27*H+.093*et+.046*tt,(-.1+.16*Math.sin(v*.87))*(1-w)-.34*k,.12*_.rate);for(let{arm:Tt,elbow:bt,hand:Z,side:K}of r){let ot=(T?1:.32)*Math.sin(A*4.1+K*.9),_t=R*(1.27-.59*H+.17*W+.14*ot)+.17;Tt.rotation.set(-.18-1.56*L+.85*E-.21*W+.33*et+.32*q+.13*ot*R,0,K*_t+.43*k*R,"ZXY"),bt.rotation.set(.47-.36*R+E*.95+.33*H+.21*et-.19*q,0,K*(.23*R-.075+.12*ot*W)),Z.rotation.set(.11+.19*W*ot+.15*H,0,K*(.096+.16*R))}for(let{hip:Tt,knee:bt,boot:Z}of i)Tt.rotation.x=gt+E*1.49+.11*q,bt.rotation.x=-2*gt-E*1.81-.14*q,Z.rotation.x=gt-.38*R+.21*H-.16*et;return g.getWorldPosition(d),d}return{root:t,pose:b,head:p,arms:r,legs:i,body:n,link:m,ring:x}}var t0=2*Math.PI,J_=`
 float bandIntegral(float t,float w){return floor(t)*w+min(fract(t),w);}
 float stripe(float t,float w,float arc){
  float halfSpan=max(.0002,arc*.5);
  return (bandIntegral(t+halfSpan,w)-bandIntegral(t-halfSpan,w))/(2.*halfSpan);
 }`;function Pa(e,t,n){return e.onBeforeCompile=i=>{i.uniforms.wheelArc=t,i.vertexShader=`varying vec3 wheelP;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wheelP=position;`),i.fragmentShader=`varying vec3 wheelP; uniform float wheelArc;
`+J_+`
`+i.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   {
    float t=atan(wheelP.z,wheelP.y)/6.2831853;
    float shutter=max(wheelArc,.7*length(fwidth(normalize(wheelP.yz)))/6.2831853);
    ${n}
   }
  `)},e.customProgramCacheKey=()=>n,e}var j_=`
 float enamel=stripe(t,.23,shutter)+stripe(t-.285,.048,shutter);
 float white=stripe(t-.246,.021,shutter);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.116,.006),enamel);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.94,.91,.78),white);
`,Q_=`
 float radius=length(wheelP.yz);
 float band=smoothstep(.251,.258,radius)*(1.-smoothstep(.29,.296,radius));
 float label=stripe(t-.07,.16,shutter)+stripe(t-.27,.035,shutter);
 float tick=stripe(t-.237,.022,shutter);
 diffuseColor.rgb+=band*(vec3(.016)+label*vec3(.98,.215,.014)+tick*vec3(.85,.79,.62));
`,e0=`
 float knobs=stripe((t+.015*abs(wheelP.x)*15.)*36.,.55,36.*shutter);
 float clay=stripe(t-.09,.085,shutter)+.5*stripe(t+.28,.141,shutter);
 diffuseColor.rgb*=.72+.47*knobs;
 diffuseColor.rgb+=clay*vec3(.18,.106,.051);
`;function Gf(e,t,n,{black:i,alloy:r,steel:s,paint:o}){let a=zt(e,0,tl,t),l=zt(a);a.name=n?"front axle":"rear axle",l.name=n?"front wheel":"rear wheel";let c=n?.053:.068,h={value:0};function u(S,T,A=0){let E=new Yt(S,T);return l.add(E),E.position.x=A,E}function f(S,T,A,E=0){let M=new di(S,T,10,64);return M.scale(1,1,c/.059),M.rotateY(Math.PI/2),u(M,A,E)}f(.281,.059,Pa(i.clone(),h,Q_)),f(.229,.019,Pa(ee(4408919,.45,.32),h,j_)),f(.238,.005,o),f(.113,.014,r,.051),f(.088,.009,s,-.052),Xt(l,r,.041,[-.096,0,0],[.096,0,0]);let p=[],g=[],x=new B(0,1,0);for(let S=0;S<36;S++){let T=S*t0/36;for(let R=-1;R<=1;R++){let L=R?.318:tl-.0135,N=new Rn(c*.78,.027,.035);N.rotateZ(-R*.68),N.translate(R*c*.74,L,0),N.rotateX(T+(R?.075:0)),p.push(N)}let A=S%2?1:-1,E=T+A*.42,M=new B(A*.038,.03*Math.cos(E),.03*Math.sin(E)),v=new B(0,.229*Math.cos(T),.229*Math.sin(T)),w=new Sn(.0024,.0024,M.distanceTo(v),5);w.applyQuaternion(new En().setFromUnitVectors(x,v.clone().sub(M).normalize())),w.translate(...M.lerp(v,.5).toArray()),g.push(w)}let m=u(ms(p),Pa(ee(2499880,.02,.88),h,e0)),d=u(ms(g),r.clone()),b=u(new Qn(.039,.227,56).rotateY(Math.PI/2),Pa(new re({color:13814205,side:Ot}),h,`
    float r=length(wheelP.yz);
    float sweep=stripe(t-.17+.021/r,.138,shutter)+stripe(t+.34-.013/r,.086,shutter);
    diffuseColor.a*=min(.56,.028/r)*(.82+.63*sweep);`)),_=f(.298,.054,Pa(ee(2171175,.03,.86),h,e0));for(let S of[d,m,b,_])S.material.transparent=!0,S.material.depthWrite=!1,S.material.forceSinglePass=!0;function y(S,T,A){l.rotation.x=(n?2.1:0)-S;let E=T*A/t0;h.value=E+(1-E)*X(.18,.25,E);let M=X(.18,1.05,h.value*36);for(let v of[d,m])v.visible=M<1,v.material.opacity=1-M;for(let v of[b,_])v.visible=M>0,v.material.opacity=M}return{axle:a,rotate:y}}var xr=(...e)=>new B(...e);function Da(e,t,n,i=0,r=0,s=0){let o=new Yt(t,n);return o.position.set(i,r,s),e.add(o),o}function tM(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.fillStyle="#f8f3da",t.beginPath(),t.roundRect(2,2,252,252,28),t.fill(),t.textAlign="center",t.fillStyle="#f05216",t.font="bold 36px sans-serif",t.fillText("VERTIGO",128,49),t.fillStyle="#091429",t.font="italic 900 190px sans-serif",t.fillText("05",118,218);let n=new Di(e);return n.colorSpace=Te,n.anisotropy=4,new In({map:n,alphaTest:.4})}function La(e,t,n){let i=[],r=[];for(let[o,a,l,c]of n)for(let h=0;h<=12;h++){let u=h*Math.PI/6,f=i.length/3;i.push(Math.sin(u)*l,a+c*Math.cos(u),o),h&&f>12&&r.push(f-14,f-13,f,f,f-1,f-14)}let s=new he;s.setAttribute("position",new Wt(i,3)),s.setIndex(r),s.computeVertexNormals(),t.side=Ot,Da(e,s,t)}var n0=xr(0,-1,0);function i0(e,t,n,i,r,s,o,a){let l=i.sub(n),c=Mt(l.length(),.001,s+o-.001);l.normalize();let h=(c*c+s*s-o*o)/(2*c);r.addScaledVector(l,-r.dot(l)).normalize();let u=l.clone().multiplyScalar(h).addScaledVector(r,Math.sqrt(Math.max(0,s*s-h*h))),f=l.multiplyScalar(c).sub(u),p=new En().setFromUnitVectors(n0,u.normalize());e.quaternion.copy(p),a&&e.quaternion.premultiply(a.clone().invert()),t.quaternion.setFromUnitVectors(n0,f.normalize()).premultiply(p.invert())}function r0(e,t=tM()){let n=zt(e),i=zt(n),r=zt(i,0,1,-.445),s=ee(16729606,.14,.32),o=ee(1119002),a=ee(14868691,.73,.26),l=ee(3686482,.74,.39),c=ee(16362804,.58,.3),h=ee(16709868,.08,.41),u={paint:s,black:o,alloy:a,steel:l},f=Gf(n,.718,!1,u),p=Gf(n,-.726,!0,u),g=[],x=[];La(i,s,[[-.52,.88,0,0],[-.37,.849,.156,.132],[-.16,.768,.175,.15],[.1,.79,.123,.095],[.62,.9,.093,.034],[.98,.922,.099,.018],[1.02,.92,0,0]]),La(i,o,[[-.375,.954,0,0],[-.18,.882,.114,.06],[.04,.87,.118,.055],[.37,.918,.146,.044],[.63,.938,.118,.036],[.68,.93,0,0]]),La(r,s,[[-.67,-.071,0,0],[-.6,-.065,.089,.023],[-.23,-.119,.115,.037],[-.057,-.131,.109,.032],[.085,-.325,.084,.013],[.092,-.33,0,0]]),qt(i,l,0,.497,.005,.156,.155,.207),wt(i,l,0,.63,-.175,.25,.22,.17).rotation.x=-.32;for(let M=0;M<8;M++)wt(i,a,0,.544+M*.022,-.148-M*.009,.271,.009,.186);wt(i,o,0,.72,-.32,.257,.273,.074).rotation.x=-.42,Xt(i,a,.12,[-.17,.494,.02],[.17,.494,.02]);for(let M of[-1,1]){let v=M*.105;Xt(i,s,.021,[v,.41,.136],[v,.86,.435]),Xt(i,a,.029,[v,.412,.135],[v,.91,-.377]),Xt(i,a,.022,[v,.91,-.377],[v,.365,-.198]),Xt(i,a,.023,[v,.365,-.198],[v,.387,.142]),Xt(i,o,.017,[0,.335,.054],[M*.255,.335,.054]),Xt(i,l,.024,[v,.419,.085],[v,.825,-.05]);let w=zt(i,M*.163,.815,.318);w.rotation.set(.12,M*Math.PI/2,0),Da(w,new se(.289,.167),t);let R=zt(i,M*.125,.805,-.226);R.rotation.x=-.29,La(R,s,[[-.211,.044,0,0],[-.137,.007,.044,.097],[-.076,-.014,.054,.131],[.098,.02,0,0]]);for(let G=0;G<3;G++)wt(R,o,.05*M,.046-.041*G,-.062,.01,.013,.096-.012*G).rotation.x=.18;let L=M*.092,N=zt(r);g.push(N),Xt(N,a,.024,[L,-.6465,-.281],[L,-.175,-.06]),Xt(r,c,.034,[L,-.39,-.162],[L,.064,.033]),Xt(N,s,.034,[L,-.671,-.283],[L,-.459,-.2]),Xt(r,l,.017,[0,.066,0],[M*.167,.16,.02]),Xt(r,a,.015,[M*.165,.16,.02],[M*.45,.163,.062]),Xt(r,o,.022,[M*.313,.161,.048],[M*.46,.164,.063]),qt(r,s,M*.37,.169,-.04,.116,.045,.033),Xt(r,o,.008,[M*.28,.16,.04],[M*.346,.13,-.041])}let m=zt(i,0,.45,.106);for(let M of[-1,1])Xt(m,a,.036,[M*.109,0,0],[M*.094,-.1,.612]);for(let M of[-1,1])Xt(m,l,.009,[-.107,M*.036,0],[-.107,-.1+M*.097,.612]);Xt(i,l,.051,[.143,.545,-.12],[.16,.66,.429]),Xt(i,a,.065,[.16,.66,.42],[.154,.831,.868]),Xt(i,o,.045,[.154,.827,.858],[.154,.846,.901]),Xt(r,o,.095,[0,.05,-.024],[0,.157,.026]),wt(r,h,0,.012,-.092,.246,.227,.038).rotation.x=.28,Da(r,new se(.21,.203),t,0,.014,-.126).rotation.set(-.27,Math.PI,0);for(let M of[-1,1]){let v=new Xi([xr(.305*M,.158,.044),xr(.154*M,.238,-.045),xr(-.084*M,.096,-.07),xr(.06*M,-.216,0)]);Da(r,new is(v,20,.005,6,!1),o)}let d=wt(r,l,0,.165,.106,.173,.074,.055);d.rotation.x=-.52,wt(r,s,0,.18,.134,.132,.04,.008).rotation.x=-.52;let b=zt(r);for(let M of[-1,1]){let v=zt(b,M*.376,.164,.055);x.push({hand:v,side:M}),qt(v,o,0,.009,0,.068,.058,.075),qt(v,h,0,.045,.018,.064,.028,.056);for(let w=0;w<4;w++)qt(v,o,(w-1.5)*.029,-.012,-.039,.017,.039,.027);Xt(v,o,.06,[0,.01,.04],[M*.041,.01,.118]),Xt(v,s,.068,[M*.041,.01,.115],[M*.22,.03,.41]),Xt(v,h,.072,[M*.046,.011,.124],[M*.057,.012,.142]),Xt(v,o,.071,[M*.058,.012,.143],[M*.09,.016,.195]);for(let w=-1;w<=1;w++)qt(v,s,w*.026,.069,.009,.009,.004,.019);qt(v,o,-M*.05,.001,.014,.027,.027,.051)}let _=Fr(i);i.name="sprung frame",r.name="steering head";let{head:y,body:S,arms:T,legs:A}=_;for(let{side:M,hand:v}of T)v.name=M>0?"right glove":"left glove";for(let{side:M,boot:v}of A)v.name=M>0?"right boot":"left boot";_.ring.visible=_.link.visible=!1,La(y,h,[[-.278,.227,0,0],[-.248,.225,.123,.008],[-.117,.202,.147,.011],[.044,.217,0,0]]);let E=new se(.266,.261,12,2);for(let M=0;M<E.attributes.position.count;M++){let v=E.attributes.position.getX(M);E.attributes.position.setZ(M,-v*v*2.1)}E.computeVertexNormals(),Da(S,E,t,0,.288,.17);for(let{knee:M,boot:v}of A){de(M,h,[[-.417,.06,.068],[-.378,.066,.073],[-.29,.076,.081],[-.202,.082,.09],[-.16,.077,.087]],0);for(let w of[-.244,-.325])de(M,l,[[w,.081,.09],[w+.015,.081,.09]],0);qt(v,h,0,-.034,-.063,.073,.049,.152)}return(M,v,w=M.t,R=!0,L=1/120)=>{let{susp:N,steer:G,roll:H,spin:et,frontSpin:q,site:W,d:k,x:tt,y:ft,yaw:gt}=M,Tt=Math.sin(gt),bt=Math.cos(gt),Z=F=>Ue(W,k+F*bt,tt+F*Tt-ze(W,k+F*bt)),K=Z(.726),ot=Z(-.718),_t=ft-Ue(W,k,M.offset),xt=M.air?X(0,.39,_t):0,Vt=ct(Math.atan2(K-ot,Oh),M.pitch,xt);n.position.set(tt,ct((K+ot)*.5,ft,xt)+.003,M.z),n.rotation.set(Vt,-gt,-H,"YXZ"),i.rotation.x=Math.atan2(M.shockTravel-M.forkTravel,Oh),i.position.y=-N,m.rotation.x=-Math.asin(Mt(M.shockTravel/.612,-1,1)),r.rotation.y=-G*(.18-.09*X(4,27,M.v));for(let F of g)F.position.y=M.forkTravel;p.axle.rotation.y=r.rotation.y,p.axle.position.x=-.281*Math.sin(r.rotation.y),p.axle.position.z=-.445-.281*Math.cos(r.rotation.y),f.rotate(et,M.rearRate,L),p.rotate(q,M.frontRate,L);let Jt=vd(M,w,R);if(_.root.visible=!v,b.visible=v,v){for(let{hand:F,side:$t}of x)F.rotation.x=$t>0?Jt.wrist*.64:-.093*M.brace,F.rotation.y=.15*M.shift;return Jt}_.root.position.set(Jt.x,Jt.y,Jt.z),S.rotation.set(-Jt.lean,Jt.twist,Jt.counter,"YXZ"),y.rotation.set(Jt.nod,Jt.look,.16*H-.06*M.shift);for(let{arm:F,elbow:$t,hand:Nt,side:Ct}of T){let Pt=F.position.clone().applyQuaternion(S.quaternion).add(_.root.position),te=xr(.38*Ct,.162,.052).applyQuaternion(r.quaternion).add(r.position);i0(F,$t,Pt,te,xr(1.12*Ct,Jt.elbow+Ct*.24*M.shift,.73),.308,.323,S.quaternion),Nt.rotation.y=Ct===1?Jt.wrist:-.08*M.brace}for(let{hip:F,knee:$t,boot:Nt,side:Ct}of A){let Pt=xr(Ct*Jt.knees-.18*M.shift,0,-1);i0(F,$t,F.position.clone().add(_.root.position),xr(.203*Ct,.443,.06),Pt,.425,.418),Nt.quaternion.copy(F.quaternion).multiply($t.quaternion).invert()}return Jt}}var{sin:yn,cos:bo,abs:So}=Math;function gh(e,t,n){let i=new Yt(t,n);return e.add(i),i}function wo(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"),e,t);let r=new Di(i);return r.colorSpace=Te,r.anisotropy=8,r}function eM(e){let t=wo(768,1536,(n,i,r)=>{let s=n.createImageData(i,r),o=s.data,a=Float32Array.from({length:65536},()=>e()-.5);function l(c,h,u){let f=Math.floor(c),p=Math.floor(h),g=c-f,x=h-p,m=p%u*128+f,d=(p+1)%u*128+f;return ct(ct(a[m],a[m+1],g),ct(a[d],a[d+1],g),x)}for(let c=0;c<r;c++){let h=c/r,u=.02*yn(h*6.283)+.008*bo(h*18.85);for(let f=0;f<i;f++){let p=f/i,g=(c*i+f)*4,x=l(p*121,h*248,248),m=Math.min(So(p-.28-u),So(p-.71-u)),d=1-X(.012,.085,m+.02*x),b=e()-.5,_=l(p*126,h*17,17)*31+l(p*64,h*9,9)*29,y=205+l(p*6,h*14,14)*32+l(p*31,h*73,73)*36+_+b*49+x*41-d*45-33*X(.38,.5,So(p-.5));o[g]=y,o[g+1]=y-6-d*5,o[g+2]=y-10-d*12,o[g+3]=255}}n.putImageData(s,0,0);for(let c=0;c<28500;c++){let h=e()*i,u=e()*r,f=.4+e()**4*3;n.fillStyle="rgba(50,22,15,.35)",n.fillRect(h,u,f*1.4,f*.94),n.fillStyle="rgba(255,248,223,.43)",n.fillRect(h,u-f*.35,f,f*.56)}for(let c of[-1,1])for(let h=0;h<128;h++){let u=h/128,f=i*(.5+c*.215+.02*yn(u*6.283)+.008*bo(u*18.85));n.fillStyle="rgba(31,12,4,.21)";for(let p=-1;p<=1;p++)n.fillRect(f+p*4,u*r+So(p)*3,3,5)}});return t.wrapT=Hi,t}function Hf(e,t,n,i,r){let s=[],o=[],a=[],l=[];for(let h=-32;h<=t.length+90;h++)for(let u=0;u<n.length;u++){let f=n[u],p=s.length/3,g=n.length,[x,m,d,b]=r(h,f);s.push(ze(t,h)+f,x,-h),l.push(m,d),a.push(b.r,b.g,b.b),h>-32&&u&&o.push(p-g-1,p-g,p,p,p-1,p-g-1)}let c=new he;c.setIndex(o);for(let[h,u,f]of[["position",s,3],["color",a,3],["uv",l,2]])c.setAttribute(h,new Wt(u,f));return c.computeVertexNormals(),gh(e,c,i)}function vr(e,t,n){let i=new Map,r=new be;return{put(s,o,a,l,c,h,u,f=0,p=0,g=0){let x=Math.floor(-a/175);i.has(x)||i.set(x,[]),r.position.set(s,o,a),r.scale.set(l,c,h),r.rotation.set(p,f,g,"YXZ"),r.updateMatrix(),i.get(x).push([r.matrix.clone(),new Et(u)])},finish(){for(let s of i.values()){let o=new je(t,n,s.length);s.forEach(([a,l],c)=>{o.setMatrixAt(c,a),o.setColorAt(c,l)}),e.add(o)}}}}function nM(e){let t=[];for(let i=0;i<13;i++){let r=e()-.5,s=e()-.5,o=.24+.76*e();t.push(r-.06,0,s,r+.06,0,s,r*1.55,o,s*1.45)}let n=new he;return n.setAttribute("position",new Wt(t,3)),n.computeVertexNormals(),n}function s0(e,t,n,i,r){let{soil:s,stone:o,pine:a,water:l}=n,c=t.id==="badlands",h=t.id==="summit",u=t.width,f=-t.drop-(h?14:5),p=new Et(c?16752470:h?13613217:14852458),g=new Et(c?16767634:h?9344678:8806216),x=Array.from({length:17},(T,A)=>u*(A/8-1));Hf(e,t,x,new Se({map:eM(i),vertexColors:!0}),(T,A)=>{let E=(tr(t,T)?g:p).clone().multiplyScalar(1+.09*yn(.149*T+.62*A)+.08*yn(A*.4-T*.053)+i()*.06);return[Ue(t,T,A),.5+A/(2*u),T/21,E]});function m(T,A){let E=So(A)-u,M=Ue(t,T,Math.sign(A)*u),v=yn(.027*T-.12*A)+.52*yn(.057*T+A*.29)+.22*bo(.31*T+.45*A),w=yn(.012*T+.025*A)+.43*yn(T*.025-A*.047),R=.34*X(0,1.3,E)+v*Math.min(.13*E,3.5),L=A<0&&!c,N=R+Math.min(7,E*.28)*w;if(L){let G=h?3:7+4*yn(T*.017);N=N*.43-Math.min(19,E*.28),N-=X(G,63,E)*(h?90:45),h&&(N-=X(57,204,E)*213)}else c?A<0?N=.43*N-X(3,68,E)*(18+w*5):N+=X(4,84,E)*(11+w*8):N+=X(2,74,E)*(23+w*11)+X(45,270,E)*(40+w*49);return ct(M,il(t,T),X(0,11,E))+N}let d=[0,.55,1.3,2,3.4,5,7,9,12,15,19,23,29,37,47,60,78,99,130,174,218,275,340];for(let T of[-1,1]){let A=d.map(E=>T*(E+u)).sort((E,M)=>E-M);Hf(e,t,A,new Se({map:s,vertexColors:!0}),(E,M)=>{let v=So(M)-u,w=m(E,M),R=new Et(c?16093266:h?11650775:14417820),L=yn(E*.078+.51*M)+yn(E*.17-M*.671);if(!c&&!h&&R.lerp(new Et(4285520),.38+.26*L),h){let N=X(1,6,.105*v+2.6*L+1.7*yn(.03*E));R.lerp(new Et(14412543),N).multiplyScalar(1.33+N*5)}return R.multiplyScalar(1+.17*L+.17*i()).lerp(new Et(c?11886902:9855805),1-X(0,1.7,v)),[w,M/(c?32:15),E/(c?32:15),R]})}if(c){let T=[];for(let A of[-1,1])for(let E=10;E<t.length+450;E+=62+i()*190){let M=A*(117+i()*155);for(let v=0;v<4;v++)T.push([M+40*i(),il(t,E)-24,-E+63*i(),9+i()*22,40+i()*61])}Mo(e,o,T)}else{let A=function(v,w){let R=-w+29*yn(.024*v)+42*yn(.013*v)+11*bo(.061*v),L=1+.28*yn(.022*v+.048*w)+.26*yn(.064*v-.013*w)+.21*bo(v*.043+.044*w),N=2.1*yn(.173*v+.259*w)+1.4*yn(.347*v-.245*w);return f-13+X(158,375,R)*(h?72:31)*L+N},T=gh(e,new se(900,t.length+950),new re({map:l,color:h?2926079:4325375}));T.rotation.x=-Math.PI/2,T.position.set(-241,f,-t.length/2),l.repeat.set(10,52),T.userData.level=f,T.material.userData.sunWater=!0,T.material.onBeforeCompile=v=>{v.vertexShader=`varying vec3 lakePos;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lakePos=(modelMatrix*vec4(position,1.)).xyz;`),v.fragmentShader=`varying vec3 lakePos;
`+v.fragmentShader.replace("#include <map_fragment>",`
     {
     float ripple=texture2D(map,vMapUv).g;
     float glint=texture2D(map,vMapUv*vec2(1.7,5.1)+ripple*.06).g;
     vec3 aqua=mix(vec3(.001,.052,.098),vec3(.006,.382,.415),.47+.32*sin(lakePos.z*.021)+ripple*.45);
     diffuseColor.rgb=aqua+
        vec3(.75,.85,.9)*smoothstep(.46,.76,glint+.13*ripple)*.36;
     }
    `)};let E=Array.from({length:44},(v,w)=>-542+w*10);Hf(e,t,E,new Se({map:o,vertexColors:!0}),(v,w)=>{let R=A(v,w),L=new Et(h?7440792:4416330);return h&&L.multiplyScalar(1+2*X(45,96,R-f)),[R,w/26,v/26,L]});let M=vr(e,new se,new re({map:a,alphaTest:.34,side:Ot}));for(let v=-22;v<t.length+62;v++)for(let w=0;w<3+r;w++){let R=v+i(),L=-170-i()*265,N=A(R,L);if(N<=f||N>f+42)continue;let G=7+12*i();M.put(ze(t,R)+L,N+G*.32,-R,G*.79,G,1,i()<.23?16035415:8766637,-1.2)}M.finish()}let b=vr(e,new va(1,0),new Se({map:o})),_=vr(e,nM(i),new Se({side:Ot})),y=a&&vr(e,new se(1,1),new re({map:a,alphaTest:.48,side:Ot})),S=[.6,.9,1.2][r];for(let T=-24;T<t.length+82;T++)for(let A of[-1,1]){for(let E=0;E<6*S;E++){let M=i()**2*17+.16,v=T+i(),w=A*(u+M),R=m(v,w),L=ze(t,v)+w,N=.07+i()**3*Math.min(1.6,M*.18);(E<2||h)&&(b.put(L,R-N*.17,-v,N*1.2,N*(.54+i()),N,c?16761999:11118241,i()*6,i()),h&&M>5&&N>.44&&b.put(L,R+N*.44,-v,N,N*.47,N,16186879,i()*4));let G=(.21+i()*.58)*(c?.73:1);(!h||i()<.24)&&_.put(L,R-.09,-v,G,G,G,c?15114304:i()<.4?14857272:8627748,i()*6)}if(y&&i()<(h?.42:1))for(let E=0;E<(h?2:5)*S;E++){let M=T+i(),v=2+i()**1.5*92,w=A*(u+v),R=m(M,w);if(R<f||A<0&&(h||bo(M*.029)>-.36||t.jumps.some(G=>M>G-5&&M<G+80)))continue;let L=4+i()*13,N=i()<(h?.05:.35)?new Et(16754445).multiplyScalar(1.7):9942688;for(let G=0;G<2;G++)y.put(ze(t,M)+w,R+L*.43,-M,L*.63,L,1,N,G*Math.PI/2+M)}}y?.finish(),b.finish(),_.finish()}function iM(e,t){let s=vr(e,new Rn,new Se),o=wo(256,128,f=>{f.fillStyle="#101927",f.fillRect(0,0,256,128);for(let p=0;p<3;p++){f.fillStyle=p===2?"#fff8dc":"#ff6719";let g=p*76+9;f.beginPath(),f.moveTo(g,8),f.lineTo(g+43,8),f.lineTo(g+83,64),f.lineTo(g+43,120),f.lineTo(g,120),f.lineTo(g+40,64),f.fill()}}),a=vr(e,new se,new re({map:o,side:Ot})),l=wo(128,512,f=>{f.fillStyle="#ff5011",f.fillRect(0,0,128,512),f.translate(94,490),f.rotate(-Math.PI/2),f.font="italic 900 86px sans-serif",f.fillStyle="#fff",f.fillText("VERTIGO",0,0,449)}),c=vr(e,new se,new re({map:l,side:Ot})),h=t.width,u=(f,p,g,x,m=.087)=>{s.put(ze(t,f)+p,Ue(t,f,p)+g*.5-.08,-f,m,g+.17,m,x)};for(let f=0;f<=t.length;f+=8)for(let p of[-1,1]){let g=(h+.13)*p,x=ze(t,f)+g,m=Ue(t,f,g);if(u(f,g,.91,1054502),s.put(x,m+.805,-f,.114,.28,.114,f%16?16774874:16734229),f%160<48||Math.abs(Ts(t,f))>.045){let d=ze(t,f+8)-ze(t,f),b=Ue(t,f+8,g)-m;s.put(x+d*.5,m+.72+b*.5,-f-4,.027,.076,Math.hypot(8,b,d),f%16?16774874:16734229,-Math.atan2(d,8),Math.atan2(b,Math.hypot(8,d)))}f%80===0&&(u(f,g,4.6,1054502),c.put(x+.42*p,m+2.8,-f,.86,3.47,1,16774874,-p*.21))}for(let[f,p]of t.gates){let g=ze(t,f),x=Ue(t,f),m=Math.ceil(h/.74);for(let d=0;d<m;d++){let b=-p*((d+.5)*h/m-.28);s.put(g+b,Ue(t,f,b)+.449,-f,h/m-.015,.94,.76,d%2?1054502:16734229),s.put(g+b,Ue(t,f,b)+.675,-f+.388,h/m-.019,.128,.024,16774874)}u(f,-p*1.32,1.72,1054502),a.put(g-p*1.32,x+1.66,-f+.1,2.35,1.175,1,16774874,p>0?0:Math.PI)}for(let f of t.jumps)for(let p of[-1,1])for(let g of[11,8,5,2,0]){let x=p*(h-.085),m=f-g,d=Ue(t,m,x);u(m,x,1.14,60105,.126),s.put(ze(t,m)+x,d+1.04,-m,.15,.17,.15,16774874)}for(let f of[!1,!0]){let p=wo(1024,128,x=>{x.fillStyle=f?"#f65316":"#0e1928",x.fillRect(0,0,1024,128),x.fillStyle="#fff",x.textAlign="center",x.font="italic 900 85px sans-serif",x.fillText(f?"FINISH":"CHECKPOINT",512,97);for(let m=0;m<4;m++)for(let d=0;d<4;d++)if((m+d)%2)for(let b of[0,896])x.fillRect(b+m*32,d*32,32,32)}),g=vr(e,new se,new re({map:p,side:Ot}));for(let x of f?[t.length]:t.checks){let m=Ue(t,x),d=ze(t,x),b=t.jumps.some(_=>x>_&&x-_<61)?10:5.9;for(let _ of[-1,1])u(x,(h+.43)*_,b+.53,1054502,.5),u(x,(h+.43)*_,2.2,16734229,.64);if(g.put(d,m+b,-x,2*h+1.4,1.4,1,16774874),f)for(let _=0;_<22;_++)for(let y=0;y<2;y++){let S=h*((_+.5)/11-1);s.put(d+S,m+Ts(t,x)*S,-x+y*.43,h/11,.06,.43,(_+y)%2?1054502:16774874,0,Qi(t,x),Ts(t,x))}}g.finish()}a.finish(),c.finish(),s.finish()}function rM(e,t,n){let i=wo(96,96,l=>{let c=l.createRadialGradient(48,48,0,48,48,48);c.addColorStop(0,"#fff"),c.addColorStop(.48,"#ffffff98"),c.addColorStop(1,"#ffffff00"),l.fillStyle=c,l.fillRect(0,0,96,96)}),r=gh(e,new se(1.42,3.1),new re({map:i,color:2035734,transparent:!0,depthWrite:!1})),s=new je(new se,new re({map:i,color:t.rank===2?16757350:t.rank===3?14933202:15183473,transparent:!0,depthWrite:!1,opacity:.21}),54);e.add(s),s.frustumCulled=!1;let o=Array.from({length:s.count},()=>[n(),n()-.5,n()]),a=new be;return(l,c)=>{let h=Ue(t,l.d,l.offset),u=l.y-h;if(r.position.set(l.x,h+.048,l.z),r.rotation.set(-Math.PI/2+Qi(t,l.d,l.offset),0,Ts(t,l.d),"ZXY"),r.material.opacity=.85/(1+u),s.visible=l.v>2&&(!l.air||l.air<.34),!s.visible)return;let f=Mt(l.v/22)*X(.35,0,l.air)*(tr(t,l.d)?1.45:1);s.material.opacity=.2*f;for(let p=0;p<s.count;p++){let[g,x,m]=o[p],d=(g+2.8*l.t)%1,b=d*5.8+.78;a.position.set(l.x-b*Math.sin(l.yaw)+x*d*2.5,h+.09+d*m*1.1,l.z+b*Math.cos(l.yaw)),a.scale.setScalar((.18+1.3*d*m)*f),a.quaternion.copy(c.quaternion),a.updateMatrix(),s.setMatrixAt(p,a.matrix)}s.instanceMatrix.needsUpdate=!0}}async function o0(e,t,n){let i=8476+t.rank,r=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,s=t.id==="badlands",o=t.id==="summit";e.background=new Et(s?15381153:o?10406114:8830678),e.fog=new Jn(e.background,s?.0023:o?.0019:.0027),e.add(new ni,new wn);let a=new ei,[l,c,h,u,f]=await Promise.all([s?"desert":"vista",s?"sand":"cliff",s||o?null:"meadow",s?null:"pine",s?null:"water"].map(async m=>{if(!m)return null;let d=await a.loadAsync("media/"+m+".png");return d.colorSpace=Te,d.anisotropy=4,m!=="pine"&&(d.wrapS=d.wrapT=kn),d})),p=_o(e,{id:s?"red":o?"fjord":"ridge"},l);s0(e,t,{stone:c,soil:h||c,pine:u,water:f},r,n),iM(e,t);let g=r0(e),x=rM(e,t,r);return(m,d,b,_,y,S,T)=>{let{x:A,y:E,z:M,d:v,v:w,offset:R}=m,L=b===1,N=g(m,L,_,y,T),G=Math.atan(ws(t,v+3)),H=Math.atan((Ue(t,v+11,R)-Ue(t,v-4,R))/15),et=Mt(E-Ue(t,v,R),0,6),q=y?.12*(m.shockTravel-m.forkTravel)+.034*m.impact*Math.sin(m.impact*7):0,W=y?m.roll:0;if(L){let k=m.yaw+S,tt=1.2*Math.sin(m.roll)+(y?N.x*.57:0),ft=y?.48*(N.y-1.08)-.12*(N.lean-.74):0;d.position.set(A-Math.sin(m.yaw)*.165+tt*Math.cos(m.yaw),E+1.53+ft-.64*m.susp+q-1.3*(1-Math.cos(m.roll)),M+Math.cos(m.yaw)*.165+tt*Math.sin(m.yaw)),d.rotation.set(-.195+(y?.67:.32)*m.pitch,-k+(y?.12*N.look:0),-W*.42,"YXZ"),d.fov=76}else{let k=b===2,tt=G+S-(k?1.1+.39*Math.sin(.6*m.t):0),ft=k?4.12:5.04,gt=k?1.78:2.54-1.55*H;d.position.set(A-Math.sin(tt)*ft,E+gt+q,M+Math.cos(tt)*ft);let Tt=k?.32:Math.max(0,3.2*Math.cos(S)),bt=ct(A,ze(t,v+Tt)+R*.84,k?.4:1);d.lookAt(bt,E+(k?.89:.56)+Tt*H*.47-et*(k?.02:.17),M-Tt),d.rotateZ(-W*.084),d.fov=k?43:54+(y?4*X(6,33,w):0)}d.updateProjectionMatrix(),p.position.copy(d.position),f&&(f.offset.y=.011*m.t),x(m,d)}}function a0(){let t=new Uint8Array(65536),n=new Float32Array(256*256),i=7351,r=1;for(let o=4;o<=128;o*=2){let a=new Float32Array(o*o);for(let c=0;c<a.length;c++)i=Math.imul(1664525,i)+1013904223>>>0,a[c]=i/4294967296-.5;let l=(c,h)=>a[h%o*o+c%o];for(let c=0;c<256;c++)for(let h=0;h<256;h++){let u=h*o/256,f=c*o/256,p=Math.floor(u),g=Math.floor(f),x=u-p,m=f-g;x*=x*(3-2*x),m*=m*(3-2*m);let d=l(p,g)*(1-x)+l(p+1,g)*x,b=l(p,g+1)*(1-x)+l(p+1,g+1)*x;n[c*256+h]+=r*(d*(1-m)+b*m)}r*=.61}for(let o=0;o<t.length;o++)t[o]=Math.round(255*_f.clamp(.55+n[o],0,1));let s=new no(t,256,256,po);return s.wrapS=s.wrapT=Hi,s.minFilter=s.magFilter=Wn,s.needsUpdate=!0,s}function l0(e,t,n,i,r,s){let o=t.wing,a=o?t.length*.54+324:t.sky?735:t.park||t.moto?t.length*.7+75:408,l=new B(0,0,0);o?l.set(0,t.height*.46,-t.length*.5):t.sky?l.set(t.x,0,-t.d):t.park||t.moto?l.set(0,-(t.drop||0)*.5,-t.length*.5):l.set(0,-t.height*.46,-42);let c=new os(-a,a,a,-a,1,6*a);c.position.copy(l).addScaledVector(i,a*3),c.lookAt(l),c.updateMatrixWorld();let h=new xe().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),u=Math.min(n.capabilities.maxTextureSize,[1024,2048,3072][r]),f=new ns(u,u,Yi);f.compareFunction=Ra,f.magFilter=f.minFilter=Wn;let p=new Xn(u,u,{depthTexture:f}),g=n.getRenderTarget(),x=n.shadowMap.enabled,m=new rs({side:Ot}),d=new rs({side:Ot,alphaTest:.51}),b=[];c.layers.set(7);try{for(let _ of s)b.push([_,_.material,_.layers.mask]),_.layers.enable(7),_.material.alphaTest>.1&&_.material.map?(d.map=_.material.map,_.material=d):_.material=m;n.shadowMap.enabled=!1,n.setRenderTarget(p),n.clear(),n.render(e,c)}finally{n.setRenderTarget(g),n.shadowMap.enabled=x;for(let[_,y,S]of b)_.material=y,_.layers.mask=S;m.dispose(),d.dispose()}return{target:p,uniforms:{sunMap:{value:f},sunMatrix:{value:h},sunTexel:{value:2*a/u},toSun:{value:i}}}}var c0=`
uniform highp sampler2DShadow sunMap;
uniform mat4 sunMatrix;
uniform vec3 toSun;
uniform vec3 beamTint;
uniform float sunTexel;
uniform sampler2D cloudGaps;
uniform vec2 cloudScale;
uniform float sunTime;
vec3 sunUV(vec3 p){return (sunMatrix*vec4(p,1.)).xyz*.5+.5;}
float openness(vec3 p){
  vec3 q=sunUV(p);
  float bound=max(abs(q.x-.5),abs(q.y-.5));
  float valid=(1.-smoothstep(.46,.497,bound))*step(0.,q.z)*step(q.z,1.);
  vec2 cloudUV=q.xy*cloudScale.x+vec2(.0021,-.00057)*sunTime;
  float cloud=1.-smoothstep(.28,.63,textureLod(cloudGaps,cloudUV,0.).r);
  return (1.-cloud*cloudScale.y)*mix(1.,texture(sunMap,q),valid);
}
float directSun(vec3 positionWS,vec3 normWS){
  vec3 offset=normWS*(1.25-abs(dot(normWS,toSun))*.84)+toSun*.56;
  return openness(positionWS+offset*sunTexel);
}
`,h0=`
vec3 sunAir(vec3 rgb,vec3 pointWS){
  vec3 ray=pointWS-cameraPosition;
  float len=min(length(ray),airRange*1.5);
  vec3 v=normalize(ray);
  float forward=max(0.,dot(v,toSun));
  float phase=.18+pow(forward,3.)*1.14+pow(forward,12.)*2.1;
  float distanceFog=1.-exp(-len/airRange);
  float scatter=0.;
  #ifdef LIGHT_STEPS
    float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    for(int j=0;j<LIGHT_STEPS;j++){
      float t=(float(j)+mix(.18,.82,noise))/float(LIGHT_STEPS);
      scatter+=openness(cameraPosition+v*len*t);
    }
    scatter/=float(LIGHT_STEPS);
  #else
    scatter=openness(cameraPosition+v*len*.56);
  #endif
  // Apply a soft shoulder in display space so the distant snow retains texture.
  float air=phase*distanceFog*scatter*(.42+.85*scatter);
  return rgb+(1.-rgb)*(1.-exp(-beamTint*2.65*air));
}
`;function u0(e,t,n,i,r){let s=[0,576,896][r],o=s?new Xn(s,Math.round(s*.625)):null,a=new vn,l=new xe,c=new B,h=new ci,u=new Ne,f=new Ne,p={mirrorMatrix:{value:l},mirrorTex:{value:o?.texture}};function g(x){if(!o||x.position.y<=i)return;x.updateMatrixWorld(),a.position.copy(x.position),a.position.y=2*i-x.position.y,x.getWorldDirection(c),c.y*=-1,a.up.set(0,1,0).applyQuaternion(x.quaternion),a.up.y*=-1,a.lookAt(c.add(a.position)),a.updateMatrixWorld(),a.projectionMatrix.copy(x.projectionMatrix);let m=a.projectionMatrix.elements;h.setComponents(0,1,0,-i+.09).applyMatrix4(a.matrixWorldInverse),u.set(...h.normal.toArray(),h.constant),f.set(Math.sign(u.x)/m[0],Math.sign(u.y)/m[5],-1,(1+m[10])/m[14]),u.multiplyScalar(2/u.dot(f)),m[2]=u.x,m[6]=u.y,m[10]=u.z+1,m[14]=u.w,l.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);let d=e.getRenderTarget();n.position.copy(a.position);try{e.setRenderTarget(o),e.render(t,a)}finally{e.setRenderTarget(d)}}return{uniforms:p,render:g,dispose:()=>o?.dispose()}}var f0=`
 // Two differently scaled trains of ripples move across the reflection.
 vec2 st=worldP.xz/waveSize;
 float r1=texture2D(map,st+vec2(.017,.051)*sunTime).g;
 float r2=texture2D(map,mat2(.65,1.69,-1.69,.65)*st+vec2(.038,-.024)*sunTime).g;
 float wave=r1-r2;
 // Capillary waves break up the glint path. Fade the high frequencies
 // with screen footprint so they do not crawl at high altitude.
 float detail=1.-smoothstep(.005,.042,length(fwidth(st)));
 vec2 ripple=texture2D(map,st*4.3+vec2(.09,-.11)*sunTime).rg;
 wave+=(ripple.g-ripple.r-.14)*.48*detail;
 vec2 micro=sin(st.yx*vec2(47.,61.)+vec2(1.7,1.2)*sunTime+ripple*17.);
 vec3 waterN=normalize(vec3(wave*.74+.036*detail*micro.x,1.,
    (r1+r2-.39)*.46+.044*detail*micro.y));
 vec3 eye=normalize(cameraPosition-worldP);
 float facing=clamp(dot(eye,waterN),0.,1.);
 vec3 refl=reflect(-eye,waterN);
 vec3 reflected=mix(waterSky*.46,vec3(.14,.37,.68),smoothstep(.05,.78,refl.y));
 #ifdef PLANAR
   vec4 projected=mirrorMatrix*vec4(worldP,1.);
   vec2 mirrorUV=projected.xy/projected.w*.5+.5+waterN.xz*vec2(.073,.12);
   reflected=texture2D(mirrorTex,clamp(mirrorUV,vec2(.002),vec2(.998))).rgb;
 #endif
 float fresnel=.095+.67*pow(1.-facing,3.);
 vec3 halfAngle=normalize(eye+toSun);
 float align=max(dot(halfAngle,waterN),0.);
 float spark=pow(align,315.)*5.7+pow(align,29.)*.33;
 float sunlight=directSun(worldP,vec3(0.,1.,0.));
 vec3 body=outgoingLight*mix(vec3(.42,.66,.73),vec3(1.24,1.14,1.),sunlight);
 float skyGlint=pow(max(0.,dot(refl,toSun)),8.)*max(0.,ripple.g-.12)*.75;
 outgoingLight=mix(body,reflected*1.28,fresnel)+sunTint*(sunlight*spark+skyGlint);
`;var d0={timber:[[-.78,.72,-.37],16770232,4.1,465],badlands:[[.8,.43,-.92],16760962,5.4,610],summit:[[-.75,.59,-.53],16771020,4.25,560],sky:[[.41,.56,-1],16770228,5.35,570],fjord:[[.123,.52,-1],16767916,4.85,490],mesa:[[.49,.51,-1],16760183,5.65,555],ridge:[[.31,.213,-1],16765594,5.4,168],falls:[[.24,.49,-1],16772555,4.2,143],red:[[.52,.36,-1],16758122,5.45,184],lagoon:[[.4,.86,-.81],16770494,4.48,2160],glacier:[[.39,.54,-.87],16772307,4.53,2420],dunes:[[.56,.51,-.92],16759676,5.2,2370],port:[[16,17,-13],16765591,3.98,125],yard:[[16,30,-13],16771798,3.8,140],spire:[[16,17,-13],7853823,2.35,230]};function sM(e,t,n){let i=e.onBeforeCompile,r=e.customProgramCacheKey();e.onBeforeCompile=function(s,o){i.call(this,s,o),n(s)},e.customProgramCacheKey=()=>r+"|sun-"+t,e.needsUpdate=!0}function oM(e,t,n){if(n)return;let i=e.material;i.uniforms.baseSun&&(i.uniforms.baseSun.value=0),Object.assign(i.uniforms,{toSun:t.toSun,sunTint:t.sunTint}),i.vertexShader=`varying vec3 skyRay;
`+i.vertexShader.replace("void main(){","void main(){skyRay=position;"),i.fragmentShader=`varying vec3 skyRay;uniform vec3 toSun,sunTint;
`+i.fragmentShader.replace("#include <colorspace_fragment>",`
   vec3 skyView=normalize(skyRay);
   float gap=length(skyView-toSun);
   vec3 fringe=vec3(1.,.78,.51);
   gl_FragColor.rgb+=sunTint*(.21*exp(-gap*4.4)+.64*exp(-gap*17.));
   gl_FragColor.rgb+=fringe*(1.35*exp(-gap*63.)+11.*(1.-smoothstep(.006,.0095,gap)));
   #include <colorspace_fragment>
 `)}var p0=`
 varying vec3 worldP;
`,aM=`
 // Soft shoulder above diffuse white. Preserve micro-contrast in the fabric.
 vec3 peak=max(vec3(0.),outgoingLight-.65);
 outgoingLight=min(outgoingLight,vec3(.65))+.35*peak/(peak+.35);
`,lM=`
 vec3 sunNormal=inverseTransformDirection(normal,viewMatrix);
 vec3 sunEye=normalize(cameraPosition-worldP);
 float visibility=directSun(worldP,sunNormal);
 float incidence=clamp(dot(sunNormal,toSun),0.,1.);
 float edge=pow(1.-clamp(dot(sunNormal,sunEye),0.,1.),3.);
`,cM=`
 // Sky on the silhouette, warm forward scattering along the sunward fibres.
 float softness=smoothstep(.25,.62,roughness);
 float wrap=pow(max(dot(sunNormal,toSun)*.5+.5,0.),2.);
 float spec=clamp(dot(sunNormal,normalize(toSun+sunEye)),0.,1.);
 float lacquer=pow(spec,94.)*(1.-softness);
 outgoingLight+=sunTint*visibility*(.61*lacquer+edge*wrap*.36);
 vec3 glint=mix(vec3(.09,.17,.28),sunTint*.58,visibility*wrap);
 outgoingLight+=edge*glint*(.24+softness*.66);
 outgoingLight+=sunTint*visibility*pow(max(0.,dot(normalize(toSun+sunEye),sunNormal)),18.)*.114*softness;
`,hM=`
 float sheen=pow(max(0.,dot(normalize(toSun+sunEye),sunNormal)),20.);
 outgoingLight+=sunTint*visibility*incidence*(.095*sheen+.16*edge);
`,uM=`
 vec3 V=normalize(cameraPosition-worldP);
 vec3 N=normalize(cross(dFdx(worldP),dFdy(worldP)));
 vec3 R=reflect(-V,N);
 vec2 pane=floor(vMapUv*vec2(12.,36.));
 float tilt=.004*sin(dot(pane,vec2(31.1,7.32)));
 vec2 skyUV=vec2(.55+atan(R.x,-R.z)/2.45,.43+asin(clamp(R.y,-1.,1.))*.84)+tilt;
 vec3 mirror=texture2D(skyline,skyUV).rgb;
 float reflection=.16+.53*pow(1.-clamp(abs(dot(N,V)),0.,1.),2.);
 if(facadeLight<.5){
   vec3 district=mix(vec3(.006,.032,.164),vec3(.145,.012,.113),.5+.5*sin(worldP.x*.2+worldP.z*.13));
   outgoingLight*=mix(.53,1.04,smoothstep(.08,.39,max(outgoingLight.r,outgoingLight.g)));
   outgoingLight+=reflection*(mirror*vec3(.044,.13,.27)+district);
 }else{
   float gleam=pow(max(dot(toSun,R),0.),48.);
   vec3 reflectedSky=mix(vec3(.027,.084,.136),mirror*vec3(.83,1.04,1.13),.84);
   outgoingLight=mix(outgoingLight,reflectedSky,reflection);
   outgoingLight+=sunTint*gleam*1.23;
 }
`;function fM(e,t,n,i,r){let s=t==="water",o=t==="pbr"||t==="rock",a=t==="rock"||t==="pine"||s,l=t==="pine"?3:i===2?12:7;sM(e,t+"-"+i+"-"+r,c=>{Object.assign(c.uniforms,n),c.vertexShader=p0+c.vertexShader.replace("#include <project_vertex>",`
     #include <project_vertex>
     vec4 placed=vec4(transformed,1.);
     #ifdef USE_INSTANCING
       placed=instanceMatrix*placed;
     #endif
     worldP=(modelMatrix*placed).xyz;
   `);let h=p0+c0+`
    uniform vec3 sunTint,waterSky;
    uniform float airRange,waveSize,facadeLight;
    uniform mat4 mirrorMatrix;
    uniform sampler2D mirrorTex;
   `+(t==="windows"?`uniform sampler2D skyline;
`:"")+(a?(i?"#define LIGHT_STEPS "+l+`
`:"")+h0:"")+(s&&r?`#define PLANAR
`:""),u=c.fragmentShader;o&&(u=u.replace("#include <lights_fragment_end>",`
       #include <lights_fragment_end>
       ${lM}
       reflectedLight.directDiffuse*=mix(.085,1.,visibility);
       reflectedLight.directSpecular*=mix(.036,1.,visibility);
       reflectedLight.indirectDiffuse*=mix(vec3(.79,.87,1.),vec3(1.),visibility);
     `));let f=t==="pbr"?cM:t==="rock"?hM:s?f0:t==="windows"?uM:`
     // Trees use paired cutouts. Their illumination depends on world position
     // and height in the crown, not the orientations of the cutout planes.
     float light=openness(worldP+toSun*sunTexel*1.5);
     outgoingLight*=mix(vec3(.37,.53,.74),vec3(.64,.72,.83)+sunTint*1.88,light);
     outgoingLight*=.66+.66*vMapUv.y;
   `,p=a?le.fog_fragment.replace("fogColor, fogFactor","fogColor, fogFactor * .81")+`
gl_FragColor.rgb=sunAir(gl_FragColor.rgb,worldP);`:"#include <fog_fragment>";c.fragmentShader=h+u.replace("#include <opaque_fragment>",f+aM+`
#include <opaque_fragment>`).replace("#include <fog_fragment>",p)})}function dM(e,t,n,i,r,s,o,a,l){let c=new es,h=i.clone();c.fog=t.fog,c.add(h,o.clone());let u=new wn(s.color,s.intensity);u.position.copy(a),c.add(u);for(let p of r){if(p.isInstancedMesh)continue;let g=new Yt(p.geometry,p.material);g.matrixAutoUpdate=!1,g.matrix.copy(p.matrixWorld),c.add(g)}n.park?h.position.set(0,5,-28):n.sky?h.position.set(0,n.height*.72,0):n.wing?h.position.set(0,n.height*.76,-n.length*.23):h.position.set(0,1,-15);let f;if(e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float")){let p=new vo(e);try{f=p.fromScene(c,0,.2,n.sky?12500:n.wing?5650:1750,{size:[64,128,256][l],position:h.position}),t.environment=f.texture,t.environmentIntensity=n.id==="spire"?.54:n.park?.48:.77}finally{p.dispose()}}return{env:c,dome:h,probe:f}}function m0(e,t,n,i){let r=n.id==="spire",[s,o,a,l]=d0[n.id]||d0.sky,c=new B(...s).normalize();e.userData.trackingShadow=!n.park&&i>0;let h=e.children.find(v=>v.isDirectionalLight),u=e.children.find(v=>v.isHemisphereLight),f=e.children.find(v=>v.isMesh&&v.material.isShaderMaterial&&v.material.side===Xe),p=[],g=[],x=new Map,m;if(h.position.copy(c).multiplyScalar(38),h.color.setHex(o),h.intensity=a,!r){let v=["red","mesa","dunes","badlands"].includes(n.id);u.color.setHex(v?10863103:n.id==="fjord"?9950463:11918335),u.groundColor.setHex(v?15111314:9153741),u.intensity=n.park?1.33:1.36}e.traverse(v=>{if(n.wing&&v.isSprite&&(v.material.opacity*=.68,v.material.color.lerp(h.color,.22)),!v.isMesh)return;let w=v.material;w.userData.sunWater?(m=v,x.set(w,"water")):w.userData.sunGlass?(x.set(w,"windows"),r||g.push(v)):w.isMeshLambertMaterial?(x.set(w,"rock"),(!w.emissiveIntensity||w.emissive.getHex()===0)&&(p.push(v),g.push(v)),v.receiveShadow=i>0):w.isMeshStandardMaterial?(x.set(w,"pbr"),!n.park&&!v.isInstancedMesh&&(v.receiveShadow=i>0,v.geometry.boundingSphere||v.geometry.computeBoundingSphere(),v.geometry.boundingSphere.radius*Math.max(v.scale.x,v.scale.y,v.scale.z)>.096&&v.geometry.attributes.position.count>32&&(v.castShadow=i>0))):v.isInstancedMesh&&w.isMeshBasicMaterial&&w.map&&w.alphaTest>.1&&(x.set(w,"pine"),g.push(v))});let{target:d,uniforms:b}=l0(e,n,t,c,i,g),_=a0();b.sunTime={value:0},b.cloudGaps={value:_},b.cloudScale={value:new Ut(n.wing?2.58:n.sky?1.61:1.2,r?0:n.park?.18:n.rank===3?.34:.58)},b.waterSky={value:e.fog.color},b.sunTint={value:h.color},b.airRange={value:l},b.beamTint={value:h.color.clone().multiplyScalar(n.id==="fjord"?.27:n.sky?.14:.23)},b.waveSize={value:n.sky?162:n.wing?31:n.park?39:15},b.facadeLight={value:r?.095:1},n.park&&(b.skyline=f.material.uniforms.tex),oM(f,b,r);let{env:y,dome:S,probe:T}=dM(t,e,n,f,p,h,u,c,i),A=m&&u0(t,y,S,m.userData.level,n.sky||n.park?0:i);A&&Object.assign(b,A.uniforms);for(let[v,w]of x)fM(v,w,b,i,!!A?.uniforms.mirrorTex.value);let E=e.userData.trackingShadow;E&&(t.shadowMap.enabled=!0,t.shadowMap.type=lo,e.add(h.target),h.castShadow=!0,h.shadow.mapSize.setScalar(i===2?1024:512),h.shadow.bias=-8e-5,h.shadow.normalBias=.006,h.shadow.intensity=.83);let M=0;return{update(v){if(b.sunTime.value=v.t,!E)return;let w=n.sky&&v.t<2?8:2.8+(v.opening||0)*5.4;M!==w&&(M=w,Object.assign(h.shadow.camera,{left:-w,right:w,bottom:-w,top:w,near:1,far:145}),h.shadow.camera.updateProjectionMatrix()),h.target.position.set(v.x,v.y+.38+2*(v.opening||0),v.z),h.position.copy(h.target.position).addScaledVector(c,38)},reflect(v){A?.render(v)},dispose(){A?.dispose(),d.dispose(),_.dispose(),T?.dispose(),e.environment=null}}}function xh(e,t=!0){let{opening:n,t:i,roll:r,wind:s}=e,o=e.opened?i-e.opened:0,a=Math.sin(Math.PI*n),l=Math.max(0,o-(e.site.wing?.96:1.32)),c=Math.sin(4.76*l)*Math.exp(-1.22*l)*X(0,.18,l),h=(t?1:.3)*Math.sin(2.3*i+.11*s),u=Mt(e.vx/16,-1,1),f=n*X(8,.1,Math.max(0,e.agl??e.y)),p=e.command??e.pitch;return{swing:n*(.29*c+.046*h+.083*p)+a*.18,lateral:n*(.15*(u-r)+.042*h),kick:n*(.32*c+.086*h+.13*p)+a*.58,pull:a,landing:f,brake:Mt((e.flare||0)+n*(.17-.29*p)+f*.19),search:n*(.13*h-.34*r-.12*u)}}var{sin:ii,cos:g0,PI:yr}=Math,Wf=e=>new In({color:e,roughness:.64,side:Ot}),Xf=16731403,qf=1909547,x0=16774889;function Yf(e,t,n,i){let r=new se(1,1,t,n),s=[];for(let c=0;c<=n;c++)for(let h=0;h<=t;h++)s.push(...new Et(i(h/t,c/n)).toArray());r.setAttribute("color",new Wt(s,3));let o=Wf(16777215);o.vertexColors=!0;let a=new Yt(r,o);a.frustumCulled=!1,e.add(a);let l=r.attributes.position;return c=>{for(let h=0;h<=n;h++)for(let u=0;u<=t;u++)c(l,h*(t+1)+u,u/t,h/n);l.needsUpdate=!0,r.computeVertexNormals()}}function Zf(e,t,n,i){let r=zt(e);r.name="canopy";let s=(_,y,S)=>{let T=_*2-1,A=Math.pow(Math.abs(ii(yr*13*_)),.48),E=5.78-1.53*T*T+.43*ii(y*yr)+S*(.12+A*.22)*(.22+.78*g0(y*1.44));return[T*(4.04-.25*y),E,(y-.42)*2.38+T*T*.68]},o=(_,y)=>{let S=Math.abs(2*_-1);return y>.94||y<.034||S>.85||S<.112||Math.abs(y-.23-.49*S)<.067?qf:Math.abs(y-.34-.49*S)<.043||S>.76?x0:Xf};for(let _ of[0,1])Yf(r,104,32,o)((y,S,T,A)=>y.setXYZ(S,...s(T,A,_)));let a=Wf(5775628),l=Wf(3160392),c=[];for(let _=0;_<=13;_++){let y=_/13;for(let S of[0,.5,1])Xt(r,a,.013,s(y,S,0),s(y,S,1));if(_%2===0||_===13)for(let S of[.09,.82])c.push({side:y>.5?1:-1,eye:new B(...s(y,S,0))})}let h=zt(e),u=(_,y)=>{let S=Xt(h,l,_,[0,0,0],[0,1,0]);return{...y,mesh:S}},f=i.map(({side:_,hand:y})=>({anchor:zt(n,_*.155,.456,.04),grip:zt(y,0,-.089,0),riser:u(.011,{side:_}),brake:u(.006,{eye:new B(...s(_<0?.12:.88,.95,0))}),cords:c.filter(S=>S.side===_).map(S=>u(.0046,S))})),p=new B,g=p.clone(),x=p.clone(),m=p.clone(),d=new B(0,1,0);function b({mesh:_},y,S){m.subVectors(S,y),_.scale.y=m.length(),_.position.lerpVectors(y,S,.5),_.quaternion.setFromUnitVectors(d,m.normalize())}return(_,y,S,T,A)=>{if(r.visible=h.visible=!A&&_>1e-4,!r.visible)return;let E=X(0,.46,Math.sqrt(_)),M=X(.075,.91,_),v=.018+.982*M,w=.093+.907*M,R=.038+.962*M;r.scale.set(v,w,R),r.rotation.set(.13*M-.24*T,-y,S,"YZX"),r.position.set(0,.56+4.94*E-5.5*w,-.16*(1-E)).applyQuaternion(r.quaternion).add(t.position),r.updateMatrixWorld();for(let{anchor:L,grip:N,riser:G,brake:H,cords:et}of f){L.getWorldPosition(p),x.set(G.side*(.06+.21*M),.31+.39*E,0).applyQuaternion(r.quaternion).add(p),b(G,p,x);for(let q of et)b(q,x,g.copy(q.eye).applyMatrix4(r.matrixWorld));H.mesh.visible=_>.21,H.mesh.visible&&b(H,N.getWorldPosition(p),g.copy(H.eye).applyMatrix4(r.matrixWorld))}}}function $f({arm:e,elbow:t,hand:n,side:i},r,s,o){let a=X(.03,.75,r),l=Math.min(1,o+Math.max(0,i*s)*.61);e.rotation.set(ct(e.rotation.x,.19,a),0,ct(e.rotation.z,i*(1.98-1.14*l),a),"ZXY"),t.rotation.set(ct(t.rotation.x,.21,a),0,ct(t.rotation.z,i*(1.29+.56*l),a),"ZXY"),n.rotation.set(.1,.2*i,i*ct(-.12,.18,a))}function v0(e){let{root:t,head:n,arms:i,legs:r,body:s,link:o,ring:a}=Fr(e);o.visible=a.visible=!1;let l=mh(s),c=zt(t),h=i.map(()=>Yf(c,48,32,(M,v)=>v<.102||v>.958||M>.961?qf:v<.15||M<.064?x0:Xf)),u=Yf(c,40,40,(M,v)=>M<.04||M>.96||v>.967?qf:Xf),f=Zf(e,t,s,i),p=i.map(({elbow:M})=>zt(M,0,-.327,0)),g=new xe,x=()=>new B,m=i.map(({arm:M,elbow:v,hand:w},R)=>[M,v,w,r[R].hip,r[R].knee,r[R].boot].map(L=>({node:L,p:x()}))),d=x(),b=x(),_=x(),y=x(),S=x();function T(M,v,w){let[,,,R,L,N]=m[M];return v<.5?w.lerpVectors(R.p,L.p,2*v):w.lerpVectors(L.p,N.p,2*v-1)}function A(M,v){let w=1-X(.06,.57,M);if(w){t.updateMatrixWorld(),g.copy(t.matrixWorld).invert();for(let R of m)for(let{node:L,p:N}of R)N.setFromMatrixPosition(L.matrixWorld).applyMatrix4(g);for(let[R,L]of h.entries()){let[{p:N},{p:G},{p:H},{p:et}]=m[R];L((q,W,k,tt)=>{tt<.33?b.lerpVectors(N,et,tt/.33):T(R,(tt-.33)/.67,b);let ft=k*w;ft<.54?d.lerpVectors(N,G,ft/.54):d.lerpVectors(G,H,(ft-.54)/.46),S.subVectors(d,N).multiplyScalar((1-tt)*(1-.44*ii(yr*tt))).add(b);let gt=ii(yr*tt)*w;S.z+=.021+.051*gt+.029*gt*Math.abs(ii(yr*8*k))+.006*g0(19*v+21*k)*tt,q.setXYZ(W,S.x,S.y,S.z)})}u((R,L,N,G)=>{T(0,G,_),T(1,G,y),S.lerpVectors(_,y,N),S.z+=.022+w*ii(yr*N)*(.08*G+.032*Math.abs(ii(yr*N*7))),R.setXYZ(L,S.x,S.y+.058*G*ii(yr*N),S.z)})}}function E(M,v,w,R=!0){let{opening:L,roll:N,t:G}=M,H=G||v,et=xh(M,R),{swing:q,lateral:W,kick:k,pull:tt,landing:ft,brake:gt,search:Tt}=et,bt=1-L,Z=M.command,K=(R?1:.34)*bt,ot=Math.sin(H*3.41+M.wind*.24)+.45*Math.sin(H*6.52),_t=.145*Z+.055*ot*K,xt=(N-.59*M.yaw)*bt,Vt=-N*(1-.7*L),Jt=ct(-yr/2-M.gamma+.225,.105,L)+.018*K*ii(H*4.6)+q;t.position.set(M.x,M.y+ct(.26,.94,L),M.z),t.rotation.set(Jt,-M.yaw,Vt+W,"YZX"),s.rotation.set((.058-.73*_t)*bt-.085*L-.13*tt-.16*ft,-.16*xt+.033*K*ot,.09*xt-.14*W),n.rotation.set((.73+.68*_t)*bt-.15*L-.23*ft,-.36*N+.076*K*ii(H*2)+Tt,.13*N),n.position.z=.029*bt,l.scale.z=1-.52*L;let F=.381-.32*L-bt*Z*.058;for(let{hip:Nt,knee:Ct,boot:Pt,side:te}of r){let Rt=te*xt,jt=.049*K*ii(H*3.82+te);Nt.rotation.set(L*(.36+te*.07)+k+bt*(.121*Z+.149*Rt+jt)+ft*(.1+.14*te),-.08*xt,F*te+.108*xt-.32*W),Ct.rotation.x=-.112-.49*L-.57*k-.14*tt+bt*(.068*Z-.14*Rt-jt)-.11*ft,Pt.rotation.set(-.96*bt+.11*L+.16*ft+.1*k,-te*.077+.066*xt,.14*Rt)}let $t=1.37+.067*K*ii(H*4.5)-.085*Z*bt;for(let Nt=0;Nt<2;Nt++){let{side:Ct,arm:Pt,elbow:te}=i[Nt],Rt=xt*Ct;Pt.rotation.set(-.035-.22*Rt-.78*_t,.09*xt,Ct*($t-.17*Rt),"ZXY"),te.rotation.set(.085+.16*Rt+.42*_t,0,Ct*(.051*K*ot-.122*Rt)),$f(i[Nt],L,N,gt)}w||A(L,H),t.visible=!w,c.visible=L<.57,f(L,M.yaw,Vt*.6,gt,w)}return{pose:E,root:t,wingtip:p,head:n,body:s,arms:i,legs:r}}function y0(e,t){let n=t.wingtip.map(i=>{let r=new se(1,1,1,24),s=new hn({side:Ot,transparent:!0,depthWrite:!1,uniforms:{strength:{value:0}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;uniform float strength;
       void main(){float a=pow(max(0.,1.-abs(st.x*2.-1.)),3.)*st.y*st.y;
       gl_FragColor=vec4(.85,.95,1.,a*strength);}`}),o=new Yt(r,s);return o.frustumCulled=!1,e.add(o),{o,tip:i,position:new B}});return(i,r)=>{for(let[s,{o,tip:a,position:l}]of n.entries()){if(o.visible=!!r&&i.t>.01&&!i.opened,!o.visible)continue;a.getWorldPosition(l);let c=o.geometry.attributes.position;o.material.uniforms.strength=.13+.23*X(135,210,i.speed);for(let h=0;h<=24;h++){let u=h/24,f=u*.15;for(let p=0;p<=1;p++)c.setXYZ(h*2+p,l.x+(p-.5)*(.045+.24*u)-(i.vx-i.wind)*f+(s-.5)*u*.42,l.y-i.vy*f+.033*u*ii(16*i.t-8*u),l.z-i.vz*f)}c.needsUpdate=!0}}}function pM(e){let t=new Map;e.updateMatrixWorld(),e.traverse(n=>{if(!n.isMesh)return;let i=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();i.applyMatrix4(n.matrixWorld),t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(i)}),e.clear();for(let[n,i]of t)e.add(new Yt(ms(i),n)),i.forEach(r=>r.dispose())}function _0(e){let t=new Ii,n=ee(1515561,.38,.4),i=ee(3423040,.4,.3),r=ee(10856873,.55,.25),s=ee(16732689,.16,.31),o=ee(16316135),a=ee(1192004,.32,.16),l=new re({color:16720896}),c=new re({color:16774843});wt(t,n,0,.42,1.06,3.24,.3,1.93),wt(t,s,0,.54,1.06,3.3,.19,1.98),wt(t,i,0,.652,1.07,3.14,.035,1.95),wt(t,n,0,1.45,1.98,2.7,1.67,.12),wt(t,s,-.1,2.27,1.05,3.32,.21,1.99),wt(t,n,0,2.14,1.05,3.03,.106,1.9);for(let d of[-1,1]){let b=d*.84;wt(t,n,b,1.41,1,.13,1.55,1.89),wt(t,s,b,1.45,.089,.095,1.62,.087),Xt(t,r,.024,[b,.8,.02],[b,2.11,.02]);let _=zt(t,d*.398,.75,1.45);wt(_,i,0,.54,.04,.67,.96,.18).rotation.x=.096,wt(_,i,0,.23,-.17,.68,.21,.59),wt(_,n,0,1,.07,.48,.28,.22);for(let y of[-1,1])wt(_,n,y*.135,.66,-.076,.06,.59,.025).rotation.z=y*.24}for(let d=0;d<9;d++)wt(t,n,d*.19-.76,.538,.061,.093,.16,.012).rotation.z=-.41;let h=(d,b)=>{let _=new se(1,1,48,d.length-1);d.forEach(([S,T,A,E],M)=>{for(let v=0;v<=48;v++){let w=Math.PI*2*v/48;_.attributes.position.setXYZ(M*49+v,S,T+A*Math.sin(w),1.05+E*Math.cos(w))}}),_.computeVertexNormals();let y=b.clone();y.side=Ot,t.add(new Yt(_,y))},u=[[-3.13,1.29,.01,.01],[-3.092,1.305,.24,.303],[-2.95,1.35,.47,.565],[-2.68,1.385,.698,.816],[-2.38,1.421,.869,.935],[-2.04,1.42,.962,1.009],[-1.62,1.407,1.005,1.044],[-1.22,1.39,.992,1.042],[-.84,1.364,.953,.98]];h(u,s),h([[.839,1.366,.951,.98],[1.27,1.407,1.04,1.031],[1.74,1.433,1.026,.977],[2.07,1.466,.886,.832],[2.47,1.49,.611,.658],[2.84,1.515,.415,.407]],s),((d,b,_,y)=>{let S=new se(1,1,46,d.length-1);d.forEach(([A,E,M,v],w)=>{for(let R=0;R<=46;R++){let L=_+(y-_)*R/46;S.attributes.position.setXYZ(w*47+R,A,E+(M+.014)*Math.sin(L),1.05+(v+.014)*Math.cos(L))}}),S.computeVertexNormals();let T=b.clone();T.side=Ot,T.onBeforeCompile=A=>{A.fragmentShader=A.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 v=reflect(normalize(vViewPosition),normal);
       outgoingLight+=vec3(.065,.16,.24)*smoothstep(-.55,.73,-v.y)+vec3(.11,.16,.19)*exp(-abs(v.y)*10.);
       #include <opaque_fragment>
     `)},T.customProgramCacheKey=()=>"windshield",t.add(new Yt(S,T))})(u.slice(0,-1),a,-.32,Math.PI+.32);for(let d of[-1,1]){let b=1.05+d*1.035;wt(t,n,1.339,1.587,b,.7,.759,.09),wt(t,a,1.339,1.587,b+.05*d,.613,.665,.04),wt(t,o,1.348,1.022,b,.74,.053,.035),wt(t,n,1.338,.94,b,.74,.035,.035)}qt(t,n,-1.93,.704,1.05,.97,.308,.794),qt(t,s,-1.815,.813,1.05,1.221,.38,.975),qt(t,c,-3.026,1.019,.82,.049,.077,.077);for(let d of[-1,1]){let b=1.05+d*1.084;for(let _ of[4,6]){let[y,S,T,A]=u[_],E=Array.from({length:21},(M,v)=>{let w=-.326+(Math.PI/2+.326)*v/20;return new B(y,S+(T+.027)*Math.sin(w),1.05+d*(A+.027)*Math.cos(w))});t.add(new Yt(new is(new Xi(E),22,.033,8),n))}wt(t,n,-1.072,1.129,b,.199,.042,.036),wt(t,o,-1.46,.667,b-d*.243,.88,.058,.051)}qt(t,i,.27,2.373,1.05,1.533,.388,.768),qt(t,s,.14,2.432,1.05,1.216,.501,.871);for(let d=0;d<10;d++)wt(t,n,-.38+d*.087,2.584,.198,.049,.214,.025).rotation.z=-.34;for(let d of[-1,1]){let b=1.05+d*.472;Xt(t,r,.201,[1,2.506,b],[1.938,2.46,b]),Xt(t,n,.166,[1.93,2.46,b],[1.961,2.46,b])}let p=new Yt(new Sn(.146,.53,5.644,24),s);p.position.set(4.763,1.754,1.05),p.rotation.z=-1.472,t.add(p);for(let d=0;d<3;d++)Xt(t,d===1?n:o,.27-d*.017,[5.87+d*.219,1.867+d*.021,1.05],[6.09+d*.219,1.889+d*.021,1.05]);wt(t,n,7.29,2.312,1.05,.61,2.21,.149).rotation.z=-.36,wt(t,s,7.41,2.363,1.05,.464,2.18,.17).rotation.z=-.36,wt(t,o,7.666,3.165,1.05,.568,.147,.19).rotation.z=-.36,wt(t,n,5.839,1.896,1.05,.59,.087,2.88),qt(t,l,7.789,3.446,1.05,.087,.077,.073);for(let d of[-.018,2.118]){Xt(t,n,.059,[-2.12,-.06,d],[2.03,-.06,d]),Xt(t,n,.058,[-2.12,-.06,d],[-2.437,.15,d]);for(let b of[-1,1])Xt(t,i,.068,[b*1.126,-.06,d],[b*1.042,.49,1.05+(d-1.05)*.54]),Xt(t,r,.064,[b*1.126-.118,-.06,d],[b*1.126+.118,-.06,d])}wt(t,i,0,-.04,-.031,1.69,.071,.304);for(let d=0;d<22;d++)wt(t,r,-.79+d*.075,.006,-.03,.018,.01,.265);for(let d=0;d<31;d++)qt(t,r,-1.594+d*.105,2.217,.048,.014,.014,.01);Xt(t,r,.092,[0,2.59,1.05],[0,3.32,1.05]),Xt(t,n,.31,[0,3.081,1.05],[0,3.21,1.05]),pM(t),e.add(t);function g(d,b,_,y,S,T){let A=zt(t,_,y,S),E=zt(A);T&&(A.rotation.x=-Math.PI/2),qt(E,r,0,0,0,d*.071,d*.022,d*.071);let M=new re({color:2304305,transparent:!0,opacity:.13,depthWrite:!1,side:Ot});for(let v=0;v<b;v++){let w=zt(E);w.rotation.y=Math.PI*2*v/b,wt(w,n,d*.518,0,0,d*.928,d*.01,d*(T?.139:.044)),wt(w,o,d*.96,.002,0,d*.06,d*.011,d*(T?.143:.046));let R=new Yt(new Qn(d*.094,d*.99,24,1,0,.54),M);R.rotation.x=Math.PI/2,w.add(R)}return E}let x=g(6.13,4,0,3.313,1.05,!1),m=g(.874,3,7.263,2.11,.786,!0);return(d,b,_)=>{t.visible=d.t<11,t.position.set(-d.t*1.38,d.site.height+_*.019*Math.sin(b*2.69),d.t*.44),t.rotation.z=_*.009*Math.sin(b*1.87),x.rotation.y=b*25.6,m.rotation.y=b*69}}var{floor:Kf,sin:To,cos:mM,hypot:gM,abs:vh,max:M0,min:b0}=Math;function yh(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Qe(e,t){let n=Kf(e),i=Kf(t),r=X(0,1,e-n),s=X(0,1,t-i);return ct(ct(yh(n,i),yh(n+1,i),r),ct(yh(n,i+1),yh(n+1,i+1),r),s)}var Ua=-11;function S0(e,t,n){let i=gM(t,n);if(i<=586)return 0;let r=Qe(t/835+3,n/835+1),s=Qe(t/348,n/348+11),o=Qe(t/144+5,n/144),a=Qe(t/61,n/61),l=Qe(t/25,n/25),c=(o-.5)*124+(a-.5)*54+(l-.5)*19;if(e==="lagoon"){let _=608+316*s*s+115*r+c+51*To(n*.009+t*.006),y=i-M0(612,_),S=220*(.54-r)+204*(.48-s)+c+76*X(860,1420,i),T=b0(y,S*2.76+350*(1-X(776,1040,i))),A=X(15,318,-T)*(33+256*s+c*.41),E=X(0,178,T),M=X(76,10,vh(T-130-76*o))*(.48+.52*a),v=Ua+M0(-20,b0(23,-T*.24))+A-E*(92+91*o)+M*112-114*X(201,342,T);return ct(0,v,X(586,652,i))}if(e==="glacier"){let _=t-991-289*To(n*.0025)+n*.41+c*.77,y=vh(_)-(407+161*s+85*mM(n*.004)),S=1-vh(2*r-1),T=92+793*S*S+395*s+c*1.64+104*To((t-n)*.007),A=X(-47,985,y+106*(s-.5))*X(578,1650,i);return(-117+X(-296,31,y)*120+(12+89*o)*X(0,312,y)+T*A)*X(586,683+319*X(-18,119,y),i)}let h=.89*t+.46*n,u=.89*n-.46*t,f=h/336+.22*To(u*.007)+.17*To(u*.012+h*.004)+.45*s+.098*o,p=f-Kf(f),g=p<.72?(p/.72)**1.7:(1-p)/.28,x=8+(42+61*r)*g+26*s+13*o+5*a,m=X(1320,2310,i)*X(.45,.69,r*.73+.27*s)*(274+c*.51+67*o),d=vh(t-1150-202*To(.004*n)-.19*n+c*.62);return ct(-66+36*o,x+m,X(42,192,d))*X(586,920,i)}var{hypot:w0}=Math;function xM(e,t,n){let{position:i,normal:r}=t.geometry.attributes,s=new be,o=new Et,a=n?24e3:6800,l=new je(n?new se(.7,1):new jn(.5),n?new re({map:n,alphaTest:.51,side:Ot}):new Se,a),c=0,h=t.geometry.index.array;for(let u=0;u<h.length&&c<a;u+=3){let f=h[u],p=h[u+1],g=h[u+2],x=i.getX(f),m=i.getZ(f),d=w0(x,m);if(d<586||d>2120||r.getY(f)<.72||i.getY(f)>290||i.getY(f)<(n?0:4))continue;let b=Qe(x/102+5,m/105);if(Qe(u*.29,17)>X(.32,.81,b)*(n?.51:.32))continue;let y=.15+.52*Qe(u,5),S=.1+(1-y-.1)*Qe(u,6),T=E=>E.call(i,f)*(1-y-S)+E.call(i,p)*y+E.call(i,g)*S,A=11+13*Qe(u,3);s.position.set(T(i.getX),T(i.getY)+A*(n?.42:.25),T(i.getZ)),s.scale.set(A,A*(n?1:.82),A),o.setHex(n?10147818:4817721).multiplyScalar(.47+1.1*Qe(u,9));for(let E=0;E<(n?2:1);E++)s.rotation.y=u+E*Math.PI/2,s.updateMatrix(),l.setMatrixAt(c,s.matrix),l.setColorAt(c++,o)}l.count=c,l.position.copy(t.position),e.add(l)}function T0(e,t,n,i,r,s){let o=t.id==="lagoon",a=t.id==="glacier",l=416,c=new se(1,1,l,l),h=[],u=[],{position:f,uv:p}=c.attributes,g=M=>{let v=M*2/l-1;return 1540*v+6e3*v**5},x=new Et(o?6722355:a?9743689:16759151),m=new Et(o?481600:a?2511683:11355699),d=new Et,b=new Et(16039500);for(let M=0;M<=l;M++)for(let v=0;v<=l;v++){let w=g(v),R=g(M),L=w0(w,R),N=M*(l+1)+v,G=S0(t.id,w,R);f.setXYZ(N,w,G,R),p.setXY(N,w/86,R/86),u.push(Ua-G);let H=Qe(w/320,R/270+3),et=Qe(w/108+5,R/108),q=Qe(w/34,R/34);if(o||a){let W=H*.5+et*.34+q*.16,k=X(330,570,L)*X(.23,.77,W)+X(23,a?255:137,G);if(d.copy(x).lerp(m,Math.min(1,k)).multiplyScalar(.66+.64*et+.28*q),a&&L>104){let tt=Qe(Math.floor((w+.25*R)/79),Math.floor((R-.09*w)/133));d.lerp(b,X(.51,.98,tt)*.61*(1-X(330,572,L)))}}else d.copy(x).lerp(m,.27*H+.19*q+.47*X(150,413,G)),d.multiplyScalar(.84+.29*et+.15*q);h.push(d.r,d.g,d.b)}c.computeVertexNormals(),c.setAttribute("color",new Wt(h,3));let _=new Se({map:n,vertexColors:!0,side:Ot});_.customProgramCacheKey=()=>t.id,r&&(_.userData.detailMap=r),_.onBeforeCompile=M=>{r&&(M.uniforms.cliffMap={value:r}),M.vertexShader=`varying vec3 localP,localN;
`+M.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    localP=position;
    localN=normal;
   `),M.fragmentShader=`varying vec3 localP,localN; uniform sampler2D cliffMap;
`+M.fragmentShader.replace("#include <color_fragment>","").replace("#include <map_fragment>",`{
    vec3 n=abs(normalize(localN));
    vec2 p=localP.xz;
    float r=length(p);
    float y=localP.y;
    vec3 grain=texture2D(map,vMapUv).rgb;
    float detail=texture2D(map,vMapUv*.273+grain.rg*.075).g;
    vec3 land=vColor.rgb;
    ${o||a?`
      land*=.41+grain.g*2.31+detail*1.05;
      float edge=abs(r-109.-4.*sin(.06*p.y)-6.*sin(p.x*.033));
      float path=(1.-smoothstep(1.25,2.85,edge+grain.g*2.));
      float spur=abs(p.x+5.*sin(p.y*.057)+14.*sin(p.y*.018));
      path=max(path,(1.-smoothstep(1.9,3.4,spur+grain.r))*smoothstep(103.,109.,r)*(1.-smoothstep(300.,309.,r)));
      land=mix(land,vec3(.52,.34,.149)*(.64+grain.g),path*.71);
      float grass=1.-smoothstep(34.,108.,r);
      land*=1.+.055*grass*cos(p.x*1.34);
      ${o?`
       float sand=(1.-smoothstep(-5.,7.,y+8.*(detail-.19)+3.*grain.r))*smoothstep(580.,621.,r);
       land=mix(land,vec3(.99,.82,.52)*(.86+.46*grain.g),sand);
       land*=.61+.39*smoothstep(-11.,-7.,y);
      `:`
       vec3 front=texture2D(cliffMap,vec2(p.x+.13*p.y,y)/181.).rgb;
       vec3 side=texture2D(cliffMap,vec2(p.y-.08*p.x,y)/196.).rgb;
       vec3 cliff=mix(front,side,n.x/(n.z+n.x+.001));
       float slope=smoothstep(.12,.64,1.-n.y+.4*detail);
       float stone=max(slope,smoothstep(163.,446.,y+detail*167.));
       land=mix(land,cliff*vec3(.74,.89,1.12)*(.55+detail*2.),stone);
       float drift=y+382.*(n.y-.68)+275.*(detail-.17)+317.*(cliff.r-.18);
       float snow=smoothstep(503.,612.,drift);
       land=mix(land,vec3(.78,.89,.99)*(.61+.42*n.y+.36*grain.g),snow);
       land=mix(land,vec3(.28,.29,.22)*(.68+grain.g),1.-smoothstep(-9.,-4.,y));
      `}
    `:`
      vec2 wind=mat2(.89,-.46,.46,.89)*p;
      float ridge=wind.x+sin(wind.y*.14+detail*2.)*1.7+sin(wind.y*.032)*3.;
      float ripples=cos(ridge*4.7)*.053*(1.-smoothstep(.15,.7,fwidth(ridge)));
      float streak=sin(ridge*.22+grain.g)*.034;
      float basin=1.-smoothstep(125.,590.,r);
      land*=.83+grain.r*.3+detail*.49+ripples+streak;
      land=mix(land,vec3(.72,.456,.23)*(.64+grain.r),basin*.67);
      land*=mix(vec3(.69,.42,.6),vec3(1.12,1.14,1.),smoothstep(-.3,.34,localN.x-.36*localN.z+.11));
      land=mix(land,grain*vec3(1.,.83,.97),smoothstep(151.,232.,y));
      land=mix(land,vec3(.22,.36,.08)*(.44+grain.r),1.-smoothstep(-9.,-1.,y));
      float track=abs(r-147.-16.*sin(p.x*.016)-6.*cos(p.y*.04));
      land*=1.-.26*(1.-smoothstep(.27,1.24,abs(track-1.08)+grain.g));
    `}
    diffuseColor.rgb*=land;
   }`)};let y=new Yt(c,_);y.position.set(t.x,0,-t.d),e.add(y),(a||o)&&xM(e,y,s);let S=new he;S.setIndex(c.index);let T=f.clone();for(let M=0;M<f.count;M++)T.setY(M,Ua);S.setAttribute("position",T),S.setAttribute("uv",p),S.setAttribute("depthM",new Wt(u,1));let A=new re({map:i,side:Ot});A.userData.sunWater=!0,A.customProgramCacheKey=()=>t.id,A.onBeforeCompile=M=>{M.uniforms.deep={value:new Et(o?14213:a?155017:420205)},M.uniforms.shelf={value:new Et(o?54476:a?2145729:4178583)},M.uniforms.reef={value:new Et(o?7929051:a?8841431:10208667)},M.vertexShader=`attribute float depthM; varying float waterDepth;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
waterDepth=depthM;`),M.fragmentShader=`varying float waterDepth;uniform vec3 deep,shelf,reef;
`+M.fragmentShader.replace("#include <map_fragment>",`{
     vec3 chop=texture2D(map,vMapUv*.53).rgb;
     float eddy=texture2D(map,vMapUv*.147+chop.rg*.07).g;
     float d=waterDepth+(chop.g+eddy-.39)*43.*smoothstep(.0,37.,waterDepth);
     vec3 tint=mix(reef,shelf,smoothstep(3.,38.,d));
     tint=mix(tint,deep,smoothstep(22.,${o?"143.":a?"110.":"37."},d));
     float surf=(1.-smoothstep(.75,5.,d+chop.g*3.))*(.37+.63*chop.g);
     diffuseColor.rgb=mix(tint*(.76+.46*chop.g+.67*eddy),vec3(.96,1.,.94),surf);
   }`)};let E=new Yt(S,A);E.userData.level=Ua,E.position.copy(y.position),e.add(E)}function _h(){let e=[],t=[],n=[],i=(s,o,a,l,c=1)=>{let h=new Et(l).multiplyScalar(c);return e.push(s,o,a),t.push(h.r,h.g,h.b),e.length/3-1};for(let s=0;s<=5;s++){let o=s/5,a=.019-.01*o;for(let l=0;l<6;l++){let c=Math.PI*l/3,h=i(.094*o*o+a*Math.cos(c),o*.83,a*Math.sin(c),10052165,.74+o*.46),u=l===5?h-5:h+1;s&&n.push(h-6,h,u,u,u-6,h-6)}}for(let s=0;s<13;s++){let o=s*2.4,a=Math.cos(o),l=Math.sin(o),c=s/12;for(let h=0;h<=5;h++){let u=h/5,f=u*(.49-.18*c),p=.83+u*(.31+c*.43)-u*u*.55,g=(.005+.083*Math.sin(u*Math.PI)**.68)*(h%2?.81:1),x=s%3===0?11851577:s%3===1?5282096:2132044;for(let m=-1;m<=1;m++){let d=i(.094+a*f-l*m*g,p-Math.abs(m)*g*.52,l*f+a*m*g,x,.53+.6*u+.15*m);h&&m>-1&&n.push(d-4,d-1,d,d,d-3,d-4)}}}let r=new he;return r.setIndex(n),r.setAttribute("position",new Wt(e,3)),r.setAttribute("color",new Wt(t,3)),r.computeVertexNormals(),r}var{sin:xs,cos:Jf,PI:kr,abs:Na,hypot:A0,min:vM,floor:yM}=Math,_M=kr*2,MM=e=>new re({color:e,side:Ot});function Fa(e,t,n,i=0,r=0,s=0){let o=new Yt(t,n);return e.add(o),o.position.set(i,r,s),o}function bM(e,t,n){let i=document.createElement("canvas"),r=256;i.width=i.height=r;let s=i.getContext("2d"),o=s.createImageData(r,r);for(let c=0;c<r*r;c++){let h=c%r/r,u=yM(c/r)/r,f=.55*Qe(h*7,u*7)+.27*Qe(h*15,u*15)+.13*Qe(h*37,u*37)+.05*Qe(h*83,u*83),p=X(.08,.72,1-A0(h-.5,u-.5)*2+.72*(f-.5)),g=255*(.65+.52*f+.42*(.5-u));o.data.set([g,g+10,g+23,255*p*(.54+.51*f)],c*4)}s.putImageData(o,0,0);let a=new Di(i);a.colorSpace=Te;let l=[];for(let c=0;c<87;c++){let h=c*2.4,u=240+n()**1.46*4300,f=Jf(h)*u,p=xs(h)*u-120,g=t.height*(.28+.79*n()),x=vM(.46*u,132+490*n()),m=new ui({map:a,transparent:!0,depthWrite:!1,color:t.rank===3?16765103:16776447,opacity:t.rank===3?.34:.69});for(let d=0;d<5;d++){let b=new Li(m),_=f+(n()-.5)*x*.87,y=p+(n()-.5)*x*.69;b.scale.set(x*(.56+.73*n()),x*(.26+n()*.43),1),b.position.set(_,g+(n()-.5)*.21*x,y),e.add(b),l.push([b,_])}}return c=>{for(let[h,u]of l)h.position.x=u+t.wind*c*.51}}function SM(e,t,n,i){let r=zt(e,t.x,0,-t.d),s=v=>new Se({color:v,emissive:v,emissiveIntensity:.42,side:Ot}),o=s(16775649),a=s(16732941),l=MM(2108470),c=t.radius;for(let[v,w,R]of[[0,2,a],[2,3,o],[5,6,o],[6,8,a],[.32*c,.349*c,o],[.64*c,.67*c,o],[c-2.6,c,a],[c,c+1,o]])Fa(r,new Qn(v,w,128),R,0,.066,0).rotation.x=-kr/2;for(let v=0;v<32;v++){let w=zt(r);if(w.rotation.y=_M*v/32,wt(w,o,0,.085,c-5,v%4?.48:1.33,.02,v%4?2:4.6),v%8===0)for(let R of[-1,1])wt(w,a,R*1.65,.09,c+9,1,.04,5.8).rotation.y=R*.65}let h=zt(r,c+13,6,7);Xt(r,l,.082,[c+13,0,7],[c+13,6,7]);for(let v=0;v<6;v++)Fa(h,new Sn(.53-.056*v,.586-.056*v,.68,16),v%2?o:a,0,.31+v*.68,0);let u=ee(5987158);u.polygonOffset=!0,u.polygonOffsetFactor=-2,u.polygonOffsetUnits=-2,o.polygonOffset=!0,o.polygonOffsetFactor=-3,o.polygonOffsetUnits=-3,wt(r,u,-211,.02,-43,32,.036,587);for(let v=0;v<30;v++)wt(r,o,-211,.052,-329+v*19,.58,.015,9);for(let v of[-1,1]){wt(r,o,-211+v*14.9,.055,-43,.26,.011,582);for(let w=0;w<9;w++)wt(r,o,-221.4+w*2.6,.055,-43+v*270,1.56,.01,26)}let f=t.id==="lagoon",p=t.id==="glacier",g=new je(p?new se(.68,1):f?_h():new jn(.5),p?new re({map:i,alphaTest:.51,side:Ot}):new Se({vertexColors:f,side:Ot}),p?14800:7400),x=new je(new Rn,new Se,2200),m=new je(new Pr(1,9),new re({color:1318936,transparent:!0,depthWrite:!1,opacity:.29}),7400),d=new be,b=new Et,_=0,y=0;for(let v=0;v<182;v++){let w=v*2.399,R=135+395*n(),L=R*Jf(w),N=R*xs(w);for(let G=0;G<40;G++){let H=L+(n()-.5)*97,et=N+(n()-.5)*92,q=A0(H,et);if(q>565||q<122||Na(H+211)<30||Na(Na(et)-305)<48||Na(H)<22&&Na(et)<306||f&&n()>.13+.49*X(180,540,q)||!f&&!p&&n()>.18)continue;let W=f?7+12*n():p?6+16*n():.6+3*n();d.position.set(H,p?W*.475:f?-.18:.06*W,et),d.rotation.set(0,n()*kr,0),p||f?d.scale.setScalar(W):d.scale.set(W,W*.51,W*.77),b.setHex(f?15661823:p?xs(et*.055)+Jf(H*.038)>1.12?16750393:10413044:11686966),b.multiplyScalar((p?.85:.56)+n()*.82);let k=p?2:1;for(let tt=0;tt<k;tt++)d.rotation.y+=kr*.5,d.updateMatrix(),g.setMatrixAt(_*k+tt,d.matrix),g.setColorAt(_*k+tt,b);d.position.set(H-W*.31,.097,et+W*.26),d.rotation.set(-kr/2,0,.68),d.scale.set(W*.68,W*(f?.22:.34),1),d.updateMatrix(),m.setMatrixAt(_++,d.matrix)}}m.count=_,g.count=_*(p?2:1),r.add(g,m);let S=(v,w,R,L,N,G,H,et=0)=>{d.position.set(v,w,R),d.rotation.set(0,0,et),d.scale.set(L,N,G),d.updateMatrix(),x.setMatrixAt(y,d.matrix),x.setColorAt(y++,b.setHex(H))};for(let v of[-1,1]){S(79,.026,v*305,574,.04,7,9405812);for(let w=0;w<36;w++){let R=-165+14.3*w,L=v*305;if(S(R,.053,L,5,.011,.19,16776170),!(n()<.35))for(let N of[-1,1]){let G=n()>.43?10236964:4084318,H=3.5+3*n(),et=L+N*(15+6*n());S(R,H*.5,et,9,H,12,14930619);for(let q of[-1,1])S(R+q*2.35,H+.72,et,5.12,.38,13,G,-q*.33),S(R+q*2,H*.59,et-N*6,2,1.48,.17,2506834)}}}x.count=y,r.add(x);let T=Fa(e,new Pr(1,32),new re({color:1515821,transparent:!0,opacity:.33,depthWrite:!1}));T.rotation.x=-kr/2;let A=zt(r),E=new re({color:16735510,transparent:!0,depthWrite:!1,side:Ot});Fa(A,new Sn(2,1.1,126,12),E,0,63,0);let M=zt(A,0,134,0);for(let v=0;v<4;v++){let w=zt(M);w.rotation.z=v*kr/2+kr*.25,wt(w,a,0,10,0,22.9,3.6,2),wt(w,o,0,12.1,0,25,.86,2)}return(v,w,R)=>{h.rotation.z=-Math.sign(v.wind)*(1.96+.08*xs(5*R)),h.rotation.x=xs(3*R)*.13,T.visible=!e.userData.trackingShadow&&v.opening>.7&&v.y<101,T.position.set(v.x-v.y*.18,.142,v.z+v.y*.12),T.scale.set(3.51,1.38,1),T.material.opacity=.41*X(101,4,v.y),A.visible=v.y>110,A.scale.setScalar(X(110,376,v.y)*(1+.025*xs(R*3))),E.opacity=.44+.14*xs(R*4),M.quaternion.copy(w.quaternion)}}async function E0(e,t){let n=new ei,i=t.rank===3,r=t.rank===2,[s,o,a,l]=await Promise.all([i?"sand":"meadow","water",...r?["cliff","pine"]:[]].map(async m=>{let d=await n.loadAsync("media/"+m+".png");return d.colorSpace=Te,d.anisotropy=4,m!=="pine"&&(d.wrapS=d.wrapT=kn),d})),c=i?16035979:r?9616610:8769775;e.fog=new Jn(c,i?186e-6:208e-6),e.background=new Et(c);let h=Fa(e,new Ui(10300,48,32),new hn({side:Xe,depthWrite:!1,uniforms:{baseSun:{value:1},mist:{value:new Et(c)},zenith:{value:new Et(i?2381946:1207227)}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform float baseSun;uniform vec3 mist,zenith;
    void main(){
      vec3 n=normalize(dir);float sun=max(0.,dot(n,normalize(vec3(.58,.4,-.63))));
      vec3 sky=mix(mist,zenith,pow(smoothstep(-.08,.66,n.y),.58));
      gl_FragColor=vec4(sky+baseSun*vec3(1.,.86,.65)*(.46*pow(sun,17.)+pow(sun,970.)),1.);
      #include <colorspace_fragment>
    }`}));h.renderOrder=-5,e.add(new ni(i?16773091:15529471,12896718,1.74));let u=new wn(i?16760195:16773849,2.42);u.position.set(45,56,-39),e.add(u);let f=t.height,p=()=>((f=Math.imul(1664525,f)+1013904223|0)>>>0)/4294967296;T0(e,t,s,o,a,l);let g=SM(e,t,p,l),x=bM(e,t,p);return(m,d,b)=>{h.position.copy(d.position),g(m,d,b),x(b),o.offset.x=b*.004}}var{PI:C0,cos:Ao,sin:_n}=Math;function wM(e){let{root:t,head:n,arms:i,legs:r,body:s,ring:o,link:a}=Fr(e);o.visible=a.visible=!1;let l=Zf(e,t,s,i),c=mh(s);return(h,u,f,p=!0)=>{let{t:g,opening:x,roll:m,pitch:d,spin:b,flare:_}=h,y=X(.06,1.54,g),S=y*(1-x),T=-m*(.38-.19*x),{swing:A,lateral:E,kick:M,pull:v,landing:w,search:R,brake:L}=xh(h,p),N=1-X(0,.25,g),G=_n(u*2.24)*p,H=(1-Ao(b))*.5,et=S*(.16*d+.065*p*_n(2.63*g)),q=h.trick?X(0,.23,g-h.trick)*X(.81,.26,g-h.trick)*h.dir:0,W=S*(.34*m+.68*q),k=X(0,.22,g)*(1-X(.22,1.04,g)),tt=(1-y)*(.22+.19*_n(C0*y)),ft=S*(-C0/2+.092-d*.28)+.125*x-.02*_+A,gt=x*X(2.4,0,h.y),Tt=N*(.019*p*_n(u*2.69)-.85*(1-Ao(tt)));t.position.set(h.x,h.y+.957-.69*S+Tt-.061*gt,h.z-.049*(1-y)),t.rotation.set(ft,-h.yaw,T+E+N*.009*p*_n(u*1.87),"YZX"),t.rotateY(b),s.rotation.set(-tt+.165*S+.018*G*(1-y)-.085*x-.16*gt-.121*v-et,-.135*N+.085*S*_n(g*2.1)-.18*q,.037*N-.115*m-.19*E),n.rotation.set(-.154+.754*S-.24*H-.113*gt+.045*G+.64*et-.085*w,(.235+.21*_n(u*1.37)*p)*N-.31*m+.092*S*_n(1.83*g)+R-.23*q,-.087*m),n.position.z=.021*S-.009,c.scale.z=1-.48*x;for(let{hip:bt,knee:Z,boot:K,side:ot}of r)bt.rotation.z=ot*(.071+.254*S-.148*H+.024*N)+.117*W-.41*E,bt.rotation.x=tt+S*(-.09+d*.13+ot*(.081*_n(g*3.34)+.064))+.33*H+x*(.55+.089*ot-.11*_)-.073*gt+M+.31*k*ot+.19*W*ot+w*(.17*ot-.075),Z.rotation.x=-2*tt-S*(.84+ot*.139*Ao(g*3.6)-d*.22)-.36*H-x*(.81-.26*_)-.185*gt-.7*M-.31*k*(1-ot*.53)-.16*W*ot,K.rotation.set(tt-.36*S+.085*x+.246*gt+.18*M,-ot*(.114+.102*S),-.166*W);for(let bt of i){let{arm:Z,elbow:K,side:ot}=bt,_t=X(0,.82,g),xt=.193+1.12*_t+.26*y+S*(.086*_n(3.31*g+ot)+ot*.18*m);Z.rotation.set(-.087+.15*ot*(1-_t)-.182*S+.69*et-.27*W*ot+.14*H,0,ot*(xt-.79*H-.55*W*ot),"ZXY"),K.rotation.set(.42+.12*ot*(1-_t)-.586*S+.48*H+.29*W*ot,0,ot*(-.101+.148*_t+.91*S+.074*_n(2.67*g+ot)*S-.45*H),"ZXY"),$f(bt,x,m,L)}return l(x,h.yaw,T*.85,L,f),t.visible=!f,n}}function TM(e,t,n,i,r,s,o){let{x:a,y:l,z:c,t:h,roll:u,opening:f}=e,p=+s,g=X(0,s?2.55:3.42,h),x=X(1.1,5.5,h)*(1-f),m=o-e.yaw*.34;if(i===1)n.position.copy(t.getWorldPosition(new B)),n.rotation.set(-.58-.67*g+.68*f,o-e.yaw,-u*.21*p,"YXZ"),n.rotateZ(p*e.spin),n.fov=83+6*x*p;else{let d=i===2,b=X(.32,1.12,e.dist/Math.max(l,1)),_=X(0,.42,Math.sqrt(f)),y=X(.05,.91,f),S=d?-2.38+.73*_n(.33*h)-.66*e.yaw-.76*y:(-.92+.45*b+.077*p*_n(h*.51))*(1-y)*(1-.82*_),T=m+ct(d?-2.36:-2.66,S,g),E=ct(ct(d?9.8:4.72,d?6.72:3.06,g),d?11.85:10.87,.45*_+.55*y),M=ct(.214,d?ct(.56+.17*_n(.44*h),.26,_):ct(1.29-.21*b,.37+.23*y,_),g),v=l+ct(1.05,.31,g)+.96*_+1.37*y;n.position.set(a+_n(T)*Ao(M)*E,v+_n(M)*E+.028*p*_n(r*2.36),c+Ao(T)*Ao(M)*E),n.lookAt(a,v+(d?0:.23*g+.39*y),c),n.rotateZ(p*(-u*.124+.004*_n(r*52)*(1-g))),n.fov=d?49:54+p*10*x}n.updateProjectionMatrix()}async function R0(e,t){let n=await E0(e,t),i=_0(e),r=wM(e);return(s,o,a,l,c,h)=>{let u=s.t||l;i(s,u,+c);let f=r(s,u,a===1,c);TM(s,f,o,a,u,c,h),n(s,o,u)}}var{sin:Br,cos:Eo,PI:ka,acos:AM,atan2:EM,hypot:CM}=Math,vs=[[0,.11,-.39,-.04],[.1,.115,.01,0],[.21,.17,.43,-.65],[.32,.42,.58,-1.09],[.49,.62,.34,-1.22],[.65,.51,-.07,-.77],[.76,.43,-.37,-.44],[.9,.24,-.59,-.19],[1,.11,-.39,-.04]];function RM(e,t){let n=2*t/(1.62+.216*t),i=Math.min(.22,.7/Math.max(.1,n)),r=-i*n*.5,s=e>.8?e-1:e;if(s>=0&&s<=i){let g=X(.64,1,s/i);return[.11+.034*g,r+s*n,-.175*g]}let a=0;for(;vs[a+1][0]<e;)a++;let l=vs[a],c=vs[a+1],h=(e-l[0])/(c[0]-l[0]),u=vs[a===0?vs.length-2:a-1],f=vs[a===vs.length-2?1:a+2],p=[1,2,3].map(g=>ct(l[g],c[g],h*h*(3-2*h))+.5*h*(1-h)*((1-h)*(c[g]-u[g])-h*(f[g]-l[g])));if(s<0){let g=X(-.092,0,s);p[2]=ct(p[2],0,g),p[1]=ct(p[1],r+s*n,g)}else if(s<.29){let g=X(i,.29,s);p[0]=ct(.144,p[0],g),p[1]=ct(-r+(s-i)*n*.56,p[1],g),p[2]=ct(-.175,p[2],g)}return p}function jf(e,t,n,i,r,s){let o=new B(0,-1,0),a=e.worldToLocal(r).sub(t.position),l=Mt(a.length(),.12,.693),c=(l*l+.312**2-.382**2)/(2*l),h=a.normalize(),u=new B(i*.6,0,1);u.addScaledVector(h,-h.dot(u)).normalize();let f=h.clone().multiplyScalar(c).addScaledVector(u,Math.sqrt(Math.max(0,.312**2-c**2))),p=new En().setFromUnitVectors(o,f.clone().normalize()),g=h.multiplyScalar(l).sub(f).normalize().applyQuaternion(p.clone().invert());t.quaternion.slerp(p,s),n.quaternion.slerp(new En().setFromUnitVectors(o,g),s)}function I0(e){let t=zt(e),n=zt(t),i=zt(n,0,.543,-.022),r=ee(16732167),s=ee(10955526),o=ee(2432544),a=ee(2104089),l=ee(2238775),c=ee(1185564),h=ee(16182240),u=ee(12482129),f=ee(16757836);qt(t,l,0,0,0,.185,.137,.139),de(n,r,[[-.09,.09,.08],[-.052,.185,.144],[-.022,.202,.16],[.013,.202,.158],[.08,.183,.136],[.1,.19,.148],[.135,.176,.141],[.2,.179,.13],[.26,.199,.15],[.33,.213,.154],[.39,.216,.143],[.443,.205,.121],[.48,.17,.1],[.505,.105,.078]],.004),de(n,o,[[-.059,.178,.145],[-.052,.195,.149],[-.03,.199,.154]],.004),wt(n,o,0,.255,-.145,.008,.458,.014),qt(n,u,0,.518,-.024,.073,.123,.077),de(n,s,[[.304,.034,.027,.125],[.345,.117,.052,.14],[.41,.154,.061,.133],[.47,.142,.068,.096],[.505,.112,.063,.063]],.003),de(n,r,[[.323,0,0,.137],[.35,.091,.043,.154],[.398,.147,.057,.151],[.435,.157,.068,.124],[.459,.157,.063,.109],[.494,.144,.079,.059],[.523,.11,.077,.028],[.527,.072,.061,.017]],.004),qt(n,s,0,.503,.094,.098,.022,.049);for(let x of[-1,1])wt(n,f,x*.064,.257,.161,.135,.018,.01).rotation.z=x*.33,wt(n,o,x*.034,.196,.157,.074,.023,.011).rotation.z=x*.42;de(i,u,[[-.019,0,0,-.097],[-.01,.043,.046,-.089],[.022,.073,.079,-.057],[.065,.091,.099,-.04],[.098,.098,.112,-.029],[.134,.098,.113,-.027],[.185,.093,.109,-.027],[.224,.073,.08,-.019],[.248,0,0]],0),qt(i,u,0,.091,-.139,.014,.035,.016).rotation.x=.32,qt(i,ee(8734004),0,.042,-.136,.027,.004,.005),de(i,a,[[.027,.058,.035,.048],[.056,.084,.051,.047],[.12,.103,.077,.029],[.166,.11,.122,-.009],[.205,.104,.128,-.019],[.247,.082,.099,-.015],[.272,0,0]],.001);for(let x=0;x<11;x++){let m=x/5-1;qt(i,a,.084*m,.243-.041*m*m,-.025,.028,.039,.116-.038*m*m).rotation.set(.17+.06*Br(x),-.22,-.32*m)}let p=[];for(let x of[-1,1]){qt(i,u,x*.095,.085,-.008,.015,.029,.019),qt(i,a,x*.093,.144,-.052,.012,.045,.033),qt(i,a,x*.041,.132,-.129,.024,.005,.006).rotation.y=-x*.41,qt(i,a,x*.041,.111,-.131,.015,.006,.005).rotation.y=-x*.41;let m=zt(t,.096*x,0,0),d=zt(m,0,-.427,0),b=zt(d,0,-.424,0);de(m,l,[[-.48,.038,.038],[-.436,.08,.085],[-.41,.089,.095],[-.383,.085,.093],[-.347,.086,.09],[-.3,.09,.102],[-.24,.094,.105],[-.12,.102,.127],[-.046,.11,.134],[.024,.101,.121],[.065,.048,.065]],.004),qt(m,c,.085*x,-.182,.016,.022,.102,.07).rotation.x=.09,qt(m,l,.096*x,-.126,.014,.014,.031,.065).rotation.x=.09,de(d,l,[[-.378,.056,.059],[-.35,.068,.072],[-.31,.063,.067],[-.28,.072,.067],[-.22,.076,.075,.01],[-.16,.083,.09,.018],[-.085,.087,.086,.012],[-.04,.078,.08],[0,.087,.088],[.05,.052,.064]],.004),qt(d,c,0,-.368,0,.061,.074,.064),wt(d,h,0,-.307,.069,.048,.012,.009),qt(b,c,0,-.018,0,.077,.084,.08),qt(b,l,0,-.046,-.057,.074,.05,.145),qt(b,h,0,-.079,-.055,.078,.027,.153),qt(b,c,0,-.098,-.053,.076,.012,.149),wt(b,r,0,-.007,.077,.03,.064,.011);for(let S=0;S<3;S++)wt(b,c,0,-.003-.006*S,-.084-S*.021,.096,.009,.011);let _=zt(n,.213*x,.409,-.004),y=zt(_,0,-.312,0);de(_,r,[[-.364,.041,.049],[-.327,.069,.072],[-.284,.065,.071],[-.25,.07,.074],[-.196,.069,.074],[-.117,.081,.09],[-.047,.091,.099],[0,.088,.094],[.053,.067,.073],[.077,0,0]],.003),qt(_,o,x*.076,-.11,0,.013,.042,.043),wt(_,h,x*.089,-.11,.002,.004,.009,.037).rotation.x=-.59,qt(_,s,0,-.3,.052,.054,.069,.032),de(y,r,[[-.251,.039,.05],[-.219,.054,.059],[-.19,.053,.055],[-.167,.059,.063],[-.14,.061,.063],[-.093,.071,.072],[-.043,.069,.071],[.013,.067,.071],[.059,.033,.04]],.003),qt(y,o,0,-.247,0,.05,.042,.056),qt(y,u,0,-.316,0,.035,.081,.047);for(let S=0;S<4;S++)qt(y,u,0,-.377+Math.abs(S-1)*.008,(S-1.5)*.019,.021,.045,.012);qt(y,u,-x*.026,-.328,-.039,.021,.045,.021).rotation.x=.43,p.push({side:x,upper:_,lower:y,hip:m,knee:d,foot:b})}t.traverse(x=>{x.isMesh&&(x.castShadow=!0)});function g(x,m){let{move:d,d:b,x:_,y,t:S,steps:T}=x,A=S-x.since,E=!S,M=Br((S||m)*2.6),v=X(0,4.5,x.v),w=Ke(x)?.drop||0,R=y+(w&&b>=Ke(x).d?w:0),L=X(0,.23,A),N=(x.vy+Math.sqrt(x.vy*x.vy+22.4*Math.max(0,R)))/11.2,G=X(.49,.086,N),H=d==="jump"?L*X(0,.165,N):0,et=Math.cos(ka*(T-A*(1.62+.216*x.v)+.24))<0?1:-1,q=X(4,0,x.vy)*(1-G),W=X(-.8,-6.2,x.vy),tt=(Ke(x)?.hole?X(5.1,1.5,Ke(x).d-(d==="run"?b:x.takeD)):0)*(d==="run"?1:d==="jump"||d==="wall"?1-X(0,.16,A):0),ft=Mt((S-(x.rollAt??-1))/.52),gt=X(0,.24,ft)*(1-X(.76,1,ft)),Tt=d==="vault"?X(0,.64,y):0,bt=Tt?X(-.5,1.76,b-Ke(x).d):0,Z=d==="wall"?X(0,.29,A)*(1-X(.92,1.52,A)):0,K=Z*(Ke(x)?.side||0),ot=S-x.land,_t=S-(x.impactAt??-1)<.45,xt=X(0,.078,ot)*X(_t?.44:.29,.078,ot)*(_t?1.34:1),Vt=X(.43,.1,ot)*X(.05,.16,ot),Jt=d==="miss"&&Ke(x)?.hole&&b>=Ke(x).end&&Ke(x).kind!=="pad",F=d==="miss"&&Ke(x)?.hole&&!Jt,$t=d==="miss"&&!F&&!Jt,Nt=$t?X(0,.18,A):0,Ct=Jt?X(0,.2,A):d==="miss"?0:x.slide,Pt=Mt(x.vx/5,-1,1),te=ka*T,Rt=(d==="run"?1:d==="jump"?1-H:0)*(1-Ct)*(1-gt),jt=ct(.908+.006*M,.869-.032*Eo(te*2-.99)*(1-H),v)-.046*tt,we=ct(jt-.164*xt-.075*Tt-.61*Ct-.16*Nt,.53,gt),Le=$t?Ke(x).d-.55-.14*Nt:b,D=F?Math.max(0,5.6*A*A-x.vy*A):0;t.position.set(_+.025*Rt*v*Eo(te-.41),y+we-D,-Le),t.rotation.set(-ka*2*X(.02,.98,ft),-Pt*.37-.22*Tt+.063*Rt*v*Eo(te),.45*K-.115*Pt+.28*Tt+.15*Ct+.035*Rt*v*Br(te),"YXZ"),n.rotation.set(ct(-.16-.012*M,-.27-.086*X(5,10,x.v),v)-.57*Tt+H*(-.24+.29*W-.26*G)-.14*tt-.29*xt+.98*Ct+.23*Nt,(E?.11:.22*Eo(te)*(1-H))*(1-Ct)-Tt*.49+.22*et*H*(1-2*G),-Pt*.09+.21*Tt+.066*Rt*Br(te+.49)+H*.11*Pt),i.rotation.set(-n.rotation.x*.81-.083-.17*H*W-.14*tt-.15*xt,E?.15*Br(m*.81):-.23*Pt-.116*Rt*Eo(te),-.085*K),n.rotation.x=ct(n.rotation.x,-1.14,gt),i.rotation.x=ct(i.rotation.x,-.68,gt);for(let{side:C,hip:J,knee:P,foot:U,upper:O,lower:j}of p){let Q=C===1?0:.5,rt=(T*.5+Q)%1,[lt,z,st]=RM(rt,x.v),At=$t?0:v;lt=ct(.11,lt,At),z=ct(C*.184,z,At),st*=At;let mt=we-lt,St=AM(Mt(CM(mt,z)/.851,.05,.999)),Ft=EM(-z,mt)+St,V=-2*St,dt=C===1,vt=C===et;if(Ft=ct(Ft,vt?1.38+.39*q-.82*G:-.64+1.23*q+.91*G,H),V=ct(V,vt?-1.27-.48*q+.72*G:-1.08-.88*q+.43*G,H),Ft=ct(Ft,dt?2.13-.72*bt:1.12+.84*bt,Tt),V=ct(V,dt?-1.95+.68*bt:-1.35-.46*bt,Tt),Z){let at=X(.72,1.1,A);Ft=ct(Ft,K*C>0?1.15-at*1.48:1.39+.32*Br(te),Z),V=ct(V,-1.72+.98*at,Z)}Ft=ct(Ft,dt?1.46:2.33,Ct),V=ct(V,dt?-.19:-1.81,Ct),Ft=ct(Ft,1.86,gt),V=ct(V,-2.41,gt),J.rotation.set(Ft,0,C*(.045+Tt*.27+Ct*.14)+.12*K-.42*Tt,"ZXY"),P.rotation.x=V,U.rotation.x=ct(st,ct(-.76,-.11,G),H)-Ft-V-.54*Tt+.65*Ct;let It=ct(-.33+C*.165,-.31-(.86+.15*v)*Eo(rt*ka*2+.63),At),ht=ct(.61,1.37+.29*Br(rt*ka*2),At);if(It=ct(It,vt?-1.3+.59*q+1.63*G:1.49-.56*q-.92*G,H),It+=.29*Vt-.26*tt,It=ct(It,dt?1.01:-.43,Tt),It=ct(It,-1.14,Ct),ht=ct(ht,.36,Math.max(Ct,H,Tt,Z)),O.rotation.set(ct(It,1.46,gt),0,C*(.14+H*(.32+.73*q+.25*G)+.31*Vt+Z*1.29+.39*Ct+(dt?.15:1.03)*Tt),"ZXY"),j.rotation.set(ct(ht,1.21,gt),0,-C*.15),$t){let at=Ke(x);jf(n,O,j,C,new B(_+.28*C,y+(at.kind==="vault"?.98:1.32),-at.d+.085),1)}if(Tt&&C===-1){let at=Ke(x).d,Bt=X(-1.48,-.47,b-at)*(1-X(.38,1.16,b-at));jf(n,O,j,C,new B(_-.51,1.035,-at-.31),Bt)}C*K>0&&jf(n,O,j,C,new B(C*3.795,y+1.29,-b-.32-.24*Br(te)),Z)}}return{root:t,pose:g,neck:i,chest:n,limbs:p}}var{sin:Ba}=Math;function P0(e){e.onBeforeCompile=t=>{t.vertexShader=`varying vec3 slab;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
slab=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=`varying vec3 slab;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 look=normalize(slab-cameraPosition);
     float shine=pow(1.-abs(look.y),2.);
     vec2 grit=texture2D(map,vMapUv*1.75).rg;
     float grain=grit.g*1.48+grit.r-.56;
     float bank=abs(slab.x+look.x*.44/max(.13,-look.y)+.33*grain);
     float rail=exp(-6.*abs(bank-5.1))+exp(-2.1*abs(bank-4.27))*.61;
     float lamps=.5+.5*sin(slab.z*.47+grain*2.);
     vec3 signs=mix(vec3(.028,.44,.98),vec3(.96,.012,.32),smoothstep(.48,.9,lamps));
     outgoingLight*=.77+.29*grit.r;
     outgoingLight+=(vec3(.055,.045,.16)+signs*rail)*(.32+shine)*(.52+grit.g);
     #include <opaque_fragment>
   `)}}function L0({port:e,night:t,add:n,box:i,glow:r,shade:s}){let o=e?_h():null,a=e?new jn(1,0):null,l=e?new Se({vertexColors:!0,side:Ot}):null;function c(f,p,g,x){let m=x*1.25;i(7754056,f,p+.32,g,.86,.64,m),i(14199425,f,p+.6,g,.92,.11,m+.08),n(o,l,16777215,f,p+.4,g,x,x,x,0,g*7,0,!1);for(let d=0;d<16;d++){let b=g+m*(d/16-.47),_=.23*Ba(d*29+g);n(a,s,d%3===1?2388789:5674040,f+_,p+.76,b,.32,.24+.12*Ba(d*41),.35,0,d*3,0,!1),d%3!==0&&n(a,s,d%2?16209761:16755833,f+_,p+.96+.07*Ba(d*2),b,.14,.13,.15,0,d,0,!1)}}function h(f,p,g,x,m,d){let b=t?1253950:e?2312027:6648186;if(d%4===1){i(b,f,p+3.8,g,x*.67,7.6,m*.69,0,0,0,!1);for(let _=0;_<3;_++)r(t?16761960:11980247,f,p+5+_,g,x*.69,.19,m*.71)}if(d%3!==0)for(let _ of[-1,1])i(b,f+_*x*.482,p-34,g,.28,71,m+.31,0,0,0,!1),i(b,f,p-34,g+_*m*.478,x+.38,70,.19,0,0,0,!1);if(e&&d%4!==1&&f>-55)for(let _=-1;_<2;_++)c(f+x*.414,p+.21,g+_*m*.31,4.1+Ba(_+g));if(t&&d%4!==2){let _=d%2?15881657:6470399;for(let y=0;y<5;y++){let S=p-y*14;i(b,f,S,g,x+.62,.82,m+.62,0,0,0,!1),r(y%2?16761722:_,f,S+.31,g,x+.65,.13,m+.65)}}}function u(f,p,g){if(e)for(let x=p+6+(f+1)*3.1;x<g-3.1;x+=15.8)x<8||(i(6715270,f*5.67,-.17,x,1.64,.35,4.8),c(f*5.97,0,x,3.09+.49*Ba(x)));else for(let x=p+6;x<g-1;x+=12)i(2107957,f*5.23,.52,x,.16,.99,.28,0,0,0,!1),r(t?7792895:16756518,f*5.23,1.05,x,.18,.26,.34)}return{crown:h,roadside:u}}function Mh(e,t){let n=[];for(let[a,l,c,h,u]of t)for(let f=0;f<u;f++)n.push({cx:a,cy:l+Math.sin(f*4)*2,cz:c+f*1.65,r:h+f*.63,phase:c+f*.21});let i=new Je(new Float32Array(n.length*12*3),3),r=new he,s=[];for(let a=0;a<i.count;a+=6)s.push(a,a+1,a+2,a+1,a+3,a+2,a+2,a+3,a+4,a+3,a+5,a+4);r.setIndex(s),r.setAttribute("position",i.setUsage(xf));let o=new Yt(r,new re({color:1713968,side:Ot}));return o.frustumCulled=!1,e.add(o),a=>{let l=0;for(let{cx:c,cy:h,cz:u,r:f,phase:p}of n){let g=p+a*6.4/f,x=Math.cos(g),m=Math.sin(g),d=Math.max(0,Math.sin(a*1.14+p*5)),b=a*13+p*18,_=c+f*x,y=h+Math.sin(.77*a+p),S=u+f*m;for(let T of[-1,1]){let A=.23+.24*d*Math.sin(b)-.11*T,E=.19+.59*d*Math.sin(b-.66)-.2*T;for(let M=0;M<3;M++){let v=T*(M===0?0:M===1?.56:1.19),w=y+(M===0?0:M===1?A:E),R=M===0?.18:M===1?.23:-.11,L=M===0?-.32:M===1?-.095:-.17;i.setXYZ(l++,_+x*v-m*R,w,S+m*v+x*R),i.setXYZ(l++,_+x*v-m*L,w,S+m*v+x*L)}}}i.needsUpdate=!0}}var{PI:Mn,sin:ys,cos:Qf}=Math,Ln=16732686,dn=16775401,an=2107957,Bn=6715270,$i=55758;function Co(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"),e,t);let r=new Di(i);return r.colorSpace=Te,r.anisotropy=8,r}function IM(e,t,n){return Co(512,1536,(i,r,s)=>{let o=n===1;i.fillStyle=t?"#17243e":o?"#234760":n?"#938f87":"#415767",i.fillRect(0,0,r,s);for(let a=0;a<12;a++)for(let l=0;l<36;l++){let c=r/12,h=s/36,u=a*c,f=l*h;i.fillStyle=t?"#05102b":"#0b2432",i.fillRect(u,f,c-1,h*(o?.98:.78));let p=e()<(t?.43:.055);if(i.fillStyle=p?e()<.63?"#ffad50":t?"#b7edff":"#fff7cc":"#77bdcb",i.globalAlpha=p?.66+.34*e():(.035+e()*.51+.18*(1-l/36))*(t?.37:1),i.fillRect(u+2,f+3,c-5,h*(o?.91:.63)),i.globalAlpha=1,p){i.fillStyle="#140a257a";let g=(a*23+l*17)%16;i.fillRect(u+2,f+4,c-5,g),i.fillRect(u+6,f+h*.51,5+g,h*.17),i.fillStyle="#fffccebf",i.fillRect(u+7,f+6+g,c-22,1.8)}i.fillStyle="#00122cb3",i.fillRect(u,f,c,3),i.fillStyle="#0814256e",i.fillRect(u+c*.65,f,1,h*.78),o||(i.fillStyle="#ffffff4d",i.fillRect(u,f+h*.77,c,2),e()<.12&&(i.fillStyle="#8e9ca9",i.fillRect(u+5,f+h*.74,15,8)))}})}function Oa(e,t,n,i=!1){return Co(1024,192,(r,s,o)=>{r.fillStyle=t,r.fillRect(0,0,s,o),r.fillStyle=n,r.textBaseline="middle",r.textAlign="center",r.font="italic 900 "+(i?112:133)+"px Inter, sans-serif",r.fillText(e,s/2,o*.52,s*.92)})}function PM(e){return Co(512,160,(t,n,i)=>{t.fillStyle=e==="slide"?"#007977":e==="pass"?"#192536":"#f04b0d",t.fillRect(0,0,n,i),t.lineWidth=25,t.lineJoin="miter",t.strokeStyle="#fff";for(let r=0;r<3;r++)t.save(),t.translate(108+r*148,80),e==="slide"&&t.rotate(Mn),e==="pass"&&t.rotate(Mn*.5),t.beginPath(),t.moveTo(-57,27),t.lineTo(0,-27),t.lineTo(57,27),t.stroke(),t.restore()})}function LM(e,t){let n=new Ui(680,80,48),i=new Yt(n,new hn({side:Xe,depthWrite:!1,uniforms:{tex:{value:e},rank:{value:t}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray; uniform sampler2D tex; uniform float rank;
   void main(){
     vec3 v=normalize(ray);
     float a=atan(v.x,-v.z);
     vec2 uv=vec2(0.55+a/2.45,0.43+asin(v.y)/1.04);
     vec3 c=texture2D(tex,uv).rgb;
     float sky=smoothstep(.43,.62,uv.y);
     if(rank>2.5){
       vec3 dusk=mix(vec3(.37,.054,.15),vec3(.008,.034,.134),smoothstep(.45,.71,uv.y));
       vec3 city=c*vec3(.053,.12,.32)+vec3(.001,.004,.018);
       city+=vec3(.91,.37,.059)*smoothstep(.59,1.,c.r)*(1.-sky);
       c=mix(city,dusk*(.21+1.3*c.g),sky);
       c*=1.-.72*smoothstep(.66,1.,uv.y);
     }else if(rank>1.5){
       float cloud=smoothstep(.16,.66,c.r);
       vec3 blue=mix(vec3(.23,.57,.89),vec3(.008,.16,.54),smoothstep(.42,.81,uv.y));
       c=mix(c*vec3(.67,.95,1.2),mix(blue,vec3(1.,.98,.89),cloud),sky);
     }else{
       c*=vec3(1.08,.89,.94);
       c=mix(c,vec3(.48,.08,.12)*c.r,.34*(1.-smoothstep(.46,.69,uv.y)));
     }
     c=mix(c,rank>2.5?vec3(.002,.003,.025):vec3(.015,.113,.32),smoothstep(.85,1.13,uv.y));
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`}));return i.frustumCulled=!1,i.renderOrder=-10,i}async function D0(e,t,n,i){let{rank:r,length:s,obstacles:o}=t,a=r===3,l=new ei,[c,h]=await Promise.all(["skyline","concrete"].map(P=>l.loadAsync("parkour/"+P+".png"))),u=3771*r,f=()=>(u=Math.imul(1664525,u)+1013904223>>>0)/4294967296;c.colorSpace=h.colorSpace=Te,c.wrapS=kn,h.wrapS=h.wrapT=Hi,h.anisotropy=8;let p=LM(c,r);e.add(p),e.fog=new Jn(a?2699627:r===1?14588812:8893656,r===2?.0044:.0052);let g=new ni(a?9027583:13821951,a?6714532:11574929,a?1.19:1.73),x=new wn(a?7853823:r===1?16768688:16774108,a?2.3:3.05);e.add(g,x,x.target),n.shadowMap.enabled=!0,n.shadowMap.type=lo,x.castShadow=!0,x.shadow.mapSize.setScalar([512,1024,2048][i.quality]),Object.assign(x.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.3,far:77}),x.shadow.camera.updateProjectionMatrix(),x.shadow.bias=-32e-5,x.shadow.normalBias=.018;let m=new wn(a?16745567:16767944,a?1.8:.44);m.position.set(-.2,.53,1),e.add(m);let d=new Rn,b=new Sn(1,1,1,12),_=new se,y=new In({roughness:.83}),S=new re,T=new Map,A=new be,E=[],M=r===1&&t.version,v=r===2&&t.version,w=o.filter(P=>P.hole),R=P=>w.find(U=>U.end>P)?.floor??-(t.totalDrop||0),L=null,N=0,G=[],H=[],et,q;function W(P,U,O,j,Q,rt,lt,z,st,At=0,mt=0,St=0,Ft=!0){A.position.set(j,Q+N,-rt),A.scale.set(lt,z,st),A.rotation.set(At,mt,St),A.updateMatrix(),T.has(U)||T.set(U,new Map);let V=Math.floor(rt/100),dt=[P.id,Ft,L?.d,V].join("-"),vt=T.get(U);vt.has(dt)||vt.set(dt,{geo:P,cast:Ft,items:[],beam:L,chunk:V}),vt.get(dt).items.push([A.matrix.clone(),O])}let k=(P,...U)=>W(d,y,P,...U),tt=(P,...U)=>W(d,S,P,...U),ft=(P,U,O,j,Q,rt,lt=0,z=0)=>W(b,y,P,U,O,j,Q,rt,Q,lt,0,z),gt=P=>new re({map:P}),Tt=gt(Oa("VERTIGO","#162331","#f6f4e8")),bt=gt(Oa("PARKOUR","#f55111","#ffffff")),Z=Object.fromEntries(["pass","slide","vault"].map(P=>[P,gt(PM(P))])),K=(P,U,O,j,Q,rt,lt=0,z=0)=>W(_,P,16777215,U,O,j,Q,rt,1,0,z,lt,!1),ot=[0,1,2].map(P=>new re({map:IM(f,a,P)}));for(let P of ot)P.userData.sunGlass=!0;let _t=new In({color:a?6647180:M?13285025:10464181,map:h,roughness:a?.37:M?.64:.82});a&&P0(_t);let xt=new re({map:Co(128,128,P=>{let U=P.createRadialGradient(64,64,0,64,64,64);U.addColorStop(0,"#060d19ca"),U.addColorStop(.54,"#05091466"),U.addColorStop(1,"#01041100"),P.fillStyle=U,P.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}),Vt=(P,U,O,j)=>W(_,xt,dn,P,.009,U,O,j,1,-Mn/2,0,0,!1),{crown:Jt,roadside:F}=L0({port:M,night:a,add:W,box:k,glow:tt,shade:y}),$t=(P,U,O,j,Q,rt)=>{let lt=a?16772351:[8899048,14933707,9491929,16759952][rt%4];if(W(d,ot[rt%3],lt,P,U-57,O,j,114,Q,0,0,0,!1),k(Bn,P,U,O,j+.23,.45,Q+.23,0,0,0,!1),Math.abs(P)>6){Jt(P,U,O,j,Q,rt),k(an,P,U+.96,O,j*.51,2,Q*.35,0,0,0,!1);for(let z=-1;z<2;z++)k(12239558,P+z*j*.18,U+2,O,1,1.7,1.5,0,0,0,!1);rt%2===0&&(ft(Bn,P,U+4,O,.13,8),tt(16729088,P,U+8,O,.33,.46,.33)),a&&rt%3===1&&tt(6615039,P,U-.28,O-Q/2-.06,j,.18,.12)}};for(let P of[-1,1])for(let U=0;U<4;U++)if(!(M&&P===1))for(let O=-40;O<s+126;O+=25+f()*9){N=R(O);let j=P*((v?28:18)+U*26+f()*9),Q=11+f()*9,rt=U===0?-31+f()*(r===1?36:54):-23+f()*62,lt=a?rt+U*6:rt,z=13+f()*10;if($t(j,lt,O,Q,z,Math.floor(f()*12)),a&&U<2&&t.version){let st=f()<.43?16728212:3337215;for(let At of[-1,1])tt(st,j+At*(Q*.5+.03),lt-32,O,.14,64,1.2);for(let At=1;At<5;At++)tt(st,j,lt-At*4,O,Q+.13,.16,z+.13)}}if(N=0,M){let P=-t.totalDrop-12;q=Mh(e,Array.from({length:7},(O,j)=>{let Q=87+116*j;return[45,R(Q)+7,-Q,16,5]}));let U=await l.loadAsync("media/water.png");U.colorSpace=Te,U.wrapS=U.wrapT=kn,U.repeat.set(5.7,12.4),et=gt(U),et.userData.sunWater=!0,et.onBeforeCompile=O=>{O.uniforms.bayView={value:c},O.fragmentShader=`uniform sampler2D bayView;
`+O.fragmentShader.replace("#include <map_fragment>",`{
       vec3 wavelet=texture2D(map,vMapUv).rgb;
       vec2 uv=vec2(.57+vMapUv.x*.058,.24+vMapUv.y*.013);
       vec3 sunset=texture2D(bayView,uv+wavelet.gb*.026).rgb;
       diffuseColor.rgb=mix(vec3(.008,.117,.176)*(.58+wavelet.g),sunset,.48+.27*wavelet.g);
     }`)},et.fog=!1,W(_,et,dn,110,P,s/2,450,s+440,1,-Mn/2,0,0,!1);for(let O=12;O<s+100;O+=42){let j=42+22*ys(O*.183);k(1585474,j,P+.54,O,4,1.46,12),k(dn,j,P+1.39,O,4.1,.51,12.1),k(dn,j,P+2,O,2.81,1.22,5.4),ft(Bn,j,P+9,O,.09,18);for(let Q=0;Q<20;Q++)k(Q<4?Ln:dn,j,P+3.4+Q*.68,O-3+Q*.15,.16,.71,6-Q*.29)}for(let O=50;O<s;O+=163){k(5656665,26,P+1,O,51,2,4);for(let j=0;j<12;j++)ft(dn,j*4,P+1,O+1.7,.18,4.6);for(let j=0;j<3;j++){let Q=18+j*13;k(9130294,Q,P+.79,O+11,2.6,1.2,21);for(let rt of[-1,1])k(rt===1?2325138:11876640,Q+3.8*rt,P+.31,O+15,3.2,1.41,9),k(dn,Q+3.8*rt,P+1.09,O+15,3.21,.34,9.01),k(dn,Q+3.8*rt,P+1.69,O+15,2.58,.94,4)}}}function Nt(P,U,O){N=R(U);let j=(r===2?14:22)*P,Q=15630371;for(let rt of[-1,1])k(Q,j+rt*.89,(O-33)/2,U,.27,O+33,1.8),k(Q,j-P*3,O+rt*.74,U,29,.24,1.86);for(let rt=0;rt<24;rt++)k(Q,j,O-1-rt*1.84,U-.82,.16,2.53,.16,0,0,rt%2?-.76:.76);for(let rt=0;rt<19;rt++)k(Q,j-P*3-13.51+rt*1.5,O,U-.86,.13,2.09,.14,0,0,rt%2?.78:-.78);if(k(Bn,j+9*P,O-.62,U,4,2.6,2.2),k(16762456,j,O+1.42,U,2.3,3.66,2.15),k(an,j,O+1.44,U-1.1,1.9,1.23,.12),k(an,j-P*10,O-4.5,U,.06,8,.06),k(Q,j-P*10,O-9,U,.55,1,.4),v){for(let rt of[9,-15]){let lt=Math.atan2(6.1,Math.abs(rt));k(an,j+rt*P*.5,O+3.94,U,Math.hypot(rt,6.1),.084,.09,0,0,-Math.sign(rt)*P*lt,!1)}k(Q,j,O+3.58,U,.51,7.12,.53),tt(16730406,j,O+7.42,U,.29,.45,.29);for(let rt=0;rt<4;rt++)k(Bn,j+P*9,O-2.32-rt*.52,U,3.9,.44,2.23)}}if(!t.version||v)for(let P=0;P<s/(r===2?42:112);P++)Nt(P%2?1:-1,31+P*(r===2?42:112),10+f()*8);if(v)for(let P=4;P<s;P+=9){N=R(P);for(let U of[-1,1]){let O=Math.floor(f()*6)+1;for(let j=0;j<O;j++){let Q=[14785830,9714992,2315368,12960687][Math.floor(f()*4)],rt=j*2.7-7;k(Q,U*9,rt,P,3.6,2.64,8.6);for(let z=-4;z<4.3;z+=.54)k(Q,U*7.18,rt,P+z,.16,2.61,.2);for(let z of[-1,1])k(Bn,U*9+z,rt,P-4.33,.11,2.59,.11);let lt=U*7.065;for(let z of[-1,1])k(2570560,lt,rt+z*1.22,P,.12,.14,8.6,0,0,0,!1),k(3425358,lt,rt,P+z*4.17,.17,2.54,.16,0,0,0,!1),k(16762184,lt-U*.09,rt+1.02,P+z*4.17,.04,.17,.25,0,0,0,!1);k(14866869,lt-U*.04,rt+.65,P-2.94,.08,.53,1.51,0,0,0,!1);for(let z=0;z<3;z++)k(1648435,lt-U*.09,rt+.5+z*.137,P-3,.056,.088,1.18,0,0,0,!1)}}}let Ct=gt(Co(256,256,(P,U,O)=>{P.fillStyle="#485158",P.fillRect(0,0,U,O),P.fillStyle="#16222d",P.beginPath(),P.arc(128,128,114,0,2*Mn),P.fill(),P.strokeStyle="#6f7a82",P.lineWidth=4;for(let j=12;j<121;j+=11)P.beginPath(),P.arc(128,128,j,0,2*Mn),P.stroke();P.translate(128,128);for(let j=0;j<6;j++)P.rotate(Mn/3),P.fillStyle="#3f505b",P.fillRect(-4,0,9,117)}));function Pt(P,U){Vt(P,U,3,4),k(an,P,.12,U,1.12,.24,1.68),k(11975618,P,.69,U,1.22,1.03,1.62),k(Bn,P,1.18,U,1.25,.1,1.67),K(Ct,P,.69,U-.816,.89,.89);for(let O=0;O<6;O++)k(4213847,P-Math.sign(P)*.616,.46+O*.09,U,.015,.046,1.3);ft(Bn,P,.22,U+1.56,.135,1.8,Mn*.5),ft(Bn,P,.14,U+2.46,.139,.46)}function te(P,U,O){if(N=O?.landing??0,O?.kind==="pad"){let st=O.target,At=2*O.radius+.4,mt=P+2.25;k(an,st,-.31,mt,At,.6,4.5),k(1478294,st,.002,mt,At,.02,4.5);for(let St of[-1,1])tt($i,st+St*(At/2-.05),.035,mt,.1,.045,4.5),k(Bn,st+St*At*.36,-1.68,mt,.09,.21,5.24,.57);tt(dn,st,.032,P+.08,At,.04,.16);for(let St=1;St<=3;St++)tt(dn,st,.03,P+St,At*.52,.03,.13);P+=4.5}let j=U-P,Q=P+j*.5;$t(0,-.64,Q,10.6,j-.31,r),k(7964819,0,-.252,Q,10.8,.48,j);let rt=_.clone(),lt=rt.attributes.uv;for(let st=0;st<4;st++)lt.setXY(st,lt.getX(st)*1.69,lt.getY(st)*j/6.4);let z=new Yt(rt,_t);if(z.scale.set(10.8,j,1),z.rotation.x=-Mn/2,z.position.set(0,N,-Q),z.receiveShadow=!0,e.add(z),v){for(let st=P+.4;st<U;st+=1.1)k(4541266,0,.003,st,10.6,.004,.047,0,0,0,!1);for(let st of[-1,1]){k(16031757,st*3.64,.006,Q,.33,.008,j);for(let At=P+.4;At<U-.4;At+=.7)k(an,st*3.64,.012,At,.39,.005,.27,0,.54,0,!1)}}for(let st=P+3;st<U;st+=4.6)k(8750206,0,.001,st,10.6,.002,.016,0,0,0,!1);for(let st of[-1,1]){let At=st*3.87;k(8622234,5.27*st,.14,Q,.23,.28,j),k(dn,At,.005,Q,.092,.008,j),tt(a?16730268:v?16758054:Ln,At+st*.15,.006,Q,.15,.009,j);for(let mt=P+.5;mt<U-.3;mt+=2.1)k(dn,st*3.54,.006,mt,.1,.01,.65,0,0,0,!1);for(let mt=P+1;mt<U;mt+=4.5)k(Bn,5.24*st,.64,mt,.062,1.26,.062);for(let mt of[.61,1.21])ft(mt===1.21?a?3509928:v?15968802:Ln:Bn,st*5.24,mt,Q,.044,j,Mn/2);a&&tt(8452863,st*5.09,.36,Q,.062,.046,j),F(st,P,U);for(let mt=P+4+f()*7;mt<U-3;mt+=11+f()*8)f()<.6?Pt(st*4.56,mt):(k(Bn,st*4.97,1.84,mt,.068,3.78,.069),K(st===1?Tt:bt,st*4.55,2.34,mt-.05,2.68,.74,-Mn/2))}}let Rt=-12,jt=null;for(let P of w)te(Rt,P.d,jt),Rt=P.end,jt=P;te(Rt,s+22,jt),N=0;function we(P,U,O=dn,j=0){for(let Q of[-1,1]){let rt=Q*.43,lt=-.26;k(O,P+rt*Qf(j)-lt*ys(j),.015,U+rt*ys(j)+lt*Qf(j),1.08,.015,.21,0,j-Q*.52,0,!1)}}for(let P of[3.3,4.52,5.74])we(0,P);for(let P of[-1,1]){k(an,P*4.59,1.92,5,.14,3.9,.14),K(P<0?Tt:bt,P*4.39,2.05,4.9,3.35,.78,-Mn/2);for(let U=0;U<3;U++)k(an,P*4.33,.08,U*1.4,.47,.13,.47),ft(Ln,P*4.33,.42,U*1.4,.11,.79),ft(dn,P*4.33,.58,U*1.4,.118,.13)}k(dn,0,.006,1.68,7.69,.012,.11);for(let[P,U]of(t.checks??[]).entries()){if(!P)continue;N=U.floor;let O=gt(Oa("CP  "+String(P+1).padStart(2,"0"),"#05474b","#7dffff"));for(let j of[-1,1])tt($i,j*3.86,1.85,U.d,.08,3.7,.08),K(O,j*3.9,3.34,U.d-.07,1.96,.66);tt($i,0,.012,U.d,7.8,.016,.1)}let Le=new Map;for(let P of o){N=P.floor??0;let{d:U,side:O,end:j,kind:Q}=P,rt=j-U,lt=(U+j)/2;if(P.hole){for(let z of[-2.5,0,2.5])for(let st of[1.3,2.37])we(z,U-st,dn);if(k(Ln,0,.012,U-.29,10.8,.023,.56),k(dn,0,.008,U-3.65,7.6,.014,.082),P.drop){Le.has(P.drop)||Le.set(P.drop,gt(Oa("\u2193  "+P.drop+" M","#ec460b","#ffffff")));for(let z of[-1,1])k(an,z*3.87,1.21,U-.7,.1,2.42,.1),K(Le.get(P.drop),z*3.87,2.08,U-.78,1.94,.76)}if(N=P.landing??0,Q==="pad"){for(let z of[-1,1])tt($i,P.target+z*(P.radius+.2),.48,j+.12,.075,.94,.075);N=P.floor;for(let z of[6,7.2,8.4])we(P.target,U-z,$i,-P.side*.46);continue}k(Ln,0,-.35,j+.025,10.8,.67,.083),k(dn,0,.009,j+.24,10.7,.014,.44);for(let z of[-3.48,3.48])k(an,z,.88,j+.45,.13,1.76,.13),tt(Ln,z,1.39,j+.45,.16,.88,.16);if(P.drop){for(let z of[-1,1])tt($i,z*3.37,.024,j+2.48,.1,.024,4.65);for(let z of[1.25,2.73,4.21])for(let st of[-2,0,2])we(st,j+z,$i)}if(Q==="wall"){k(an,O*4.25,1.4,lt,.7,5,rt+3);for(let z=-1;z<=3;z++)k(z===1?Ln:Bn,O*3.88,z+.34,lt,.091,.96,rt+2.9);for(let z=-1;z<=1;z++)K(Z.pass,O*3.82,1.32,lt+3*z,2.7,.82,O===1?Mn:0,-O*Mn/2);for(let z of[6,7.2,8.4])we(2*O,U-z,Ln,-O*.67)}}else if(Q==="vault"){Vt(0,lt,10,2.6),k(an,0,.46,lt,7.72,.91,rt),k(Ln,0,.92,lt,7.84,.16,rt+.088);for(let z of[-2.52,0,2.52])K(Z.vault,z,.498,U-.018,2.14,.52);for(let z of[-3.8,-1.26,1.26,3.8])k(Bn,z,.46,lt,.09,.95,rt+.07);k(Ln,0,.009,U-4.5,7.61,.015,.22),we(0,U-3.14)}else if(Q==="slide"){for(let z of[-1,1])k(an,z*3.77,1.15,lt,.32,2.3,rt),tt($i,z*3.77,1.16,U-.028,.138,2.27,.075);L=P,k(an,0,1.68,lt,7.73,1.12,rt);for(let z of[-2.51,0,2.51])K(Z.slide,z,1.68,U-.016,2.29,.78);tt($i,0,1.135,U-.03,7.7,.081,.074),L=null,k($i,0,.01,U-4.76,7.56,.016,.24)}else if(Q==="load"){k(16100649,0,8,lt,10,.6,.8);for(let z of[-1,1])k(15376925,z*4.22,3.9,lt,.44,7.8,.64),k(an,0,8+z*.33,lt,10.1,.15,1.3);for(let z=-3.5;z<=3.5;z+=.58)k(Ln,z,.014,U-.3,.26,.022,.5,0,.47);L=P,k(11875094,0,1.85,lt,4.68,3.15,rt);for(let z=-2.19;z<=2.2;z+=.23)k(14635041,z,1.85,U-.036,.14,3.08,.1);for(let z of[-1,1])k(an,z*1.92,5.65,lt,.075,4.6,.075),k(an,z*2.28,1.86,U-.11,.12,3.19,.18),tt(16761388,z*2.27,1.91,U-.21,.075,3.04,.06),K(Z.pass,z*1.06,1.9,U-.16,1.93,.76,z===1?0:Mn);k(an,0,.4,U-.11,4.62,.25,.17);for(let z=-2.1;z<2.23;z+=.42)tt(16761388,z,.4,U-.21,.22,.23,.03,0,0,.62);L=null}else{L=P;let z=-1.63*O;k(2441555,z,1.46,lt,4.88,2.92,rt);for(let st=-2.3;st<2.44;st+=.24)k(3166565,z+st,1.46,U-.044,.13,2.82,.11);for(let st of[.14,2.86])k(Ln,z,st,U-.081,4.86,.15,.16);tt(Ln,O*.8,1.44,U-.074,.12,2.81,.16),K(Z.pass,z,1.49,U-.121,3.7,1.23,O===1?0:Mn),L=null,we(1.28*O,U-5.5,Ln,-O*.87),we(2.21*O,U-3.35)}}N=-(t.totalDrop||0);for(let P of[-1,1])k(Ln,P*3.94,2.42,s,.34,4.84,.46);K(gt(Oa("FINISH","#fa520f","#ffffff")),0,4.22,s-.28,8.3,1.53);for(let P=0;P<24;P++)for(let U=0;U<3;U++)k((P+U)%2?an:dn,(P-11.5)*.32,.011,s+U*.32,.32,.02,.32);for(let[P,U]of T)for(let{geo:O,cast:j,items:Q,beam:rt,chunk:lt}of U.values()){let z=new je(O,P,Q.length);z.castShadow=j&&P===y,z.receiveShadow=P===y,Q.forEach(([st,At],mt)=>{z.setMatrixAt(mt,st),z.setColorAt(mt,new Et(At))}),rt?(E.push({mesh:z,beam:rt}),rt.kind==="load"&&H.push({mesh:z,beam:rt})):P!==et&&G.push({mesh:z,chunk:lt}),e.add(z)}let D=I0(e),C=new Yt(_,xt.clone());C.rotation.x=-Mn/2,e.add(C);let J=new Li(new ui({map:Co(256,256,P=>{let U=P.createRadialGradient(128,128,0,128,128,128);U.addColorStop(0,"#ffcc80bb"),U.addColorStop(.43,"#ff99383b"),U.addColorStop(1,"#f7832200"),P.fillStyle=U,P.fillRect(0,0,256,256)}),blending:as,transparent:!0,depthWrite:!1,fog:!1}));return J.scale.setScalar(39),J.visible=!a,e.add(J),(P,U,O,j,Q,rt)=>{let{x:lt,d:z,y:st,slide:At,t:mt,speed:St}=P,Ft=+Q,V=Mt(St/34),dt=P.move==="miss";D.pose(P,Q?j:0),D.root.visible=O!==1;let vt=P.floor??0,It=o[P.i-1],ht=Ke(P);D.root.position.y+=vt;for(let{mesh:mn,chunk:bn}of G)mn.visible=z>=bn*100-340&&z<bn*100+175;for(let{mesh:mn,beam:bn}of H)mn.position.x=Vo(bn,mt);let at=ht?.drop?X(-11,-1,z-ht.d)*(.44+ht.drop*.048):0,Bt=It?.drop?(1-X(0,8,z-It.end))*(.44+It.drop*.048):0,ne=Math.max(at*(1-.74*X(.56,1,Math.max(0,-st)/(ht?.drop||1))),Bt*.26),_e=vt+Math.min(st,st*.43),me=Ft*(dt?ys((mt-P.since)*40)*.061*(1-X(0,.41,mt-P.since)):0),si=Ft*.085*Math.max(0,1-(mt-P.land)*5),zn=Mt(rt,-1.25,1.25);if(O===1)U.position.set(lt,vt+1.614+st-At*.97-si-(mt-P.rollAt<.52?.55*ys((mt-P.rollAt)*Mn/.52):0),-z-.21),U.rotation.set(-.155-ne*.67,zn,-.025*P.vx*Ft,"YXZ"),U.fov=80+5*V*Ft;else{let mn=O===0,bn=mn?zn+.134:zn+.84+Ft*.15*ys(mt*.8),No=mn?4.89:5.18;U.position.set(lt*.91+ys(bn)*No,(mn?2.54:1.93)+_e-si+me-At*.39+ne*(mn?4.67:3.6),-z+Qf(bn)*No);for(let bi of[It,ht]){if(!bi)continue;let Ka=z-bi.end;bi.kind==="wall"&&z>bi.d-6&&Ka<5&&U.position.x*bi.side>3.69&&(U.position.x=3.69*bi.side)}U.position.x=Mt(U.position.x,-3.84,3.84),U.lookAt(lt*.73,(mn?.46:1.04)+_e-At*.21-ne*(mn?2.75:1.1),-z-(mn?3.78:1.1)),U.rotateZ(Ft*(.006*P.vx+me*.52)),U.fov=mn?54+Ft*V*6:53}for(let{mesh:mn,beam:bn}of E)mn.visible=bn.d<z+220&&bn.end>z-13&&(O===1||z<(bn.kind==="slide"?bn.d-.1:bn.end+.18)||z>bn.end+6);U.updateProjectionMatrix(),p.position.copy(U.position),et&&(et.map.offset.y=mt*.011,q(mt)),x.position.set(16,_e+(r===2?30:17),-z-17),x.target.position.set(0,_e,-z-4),J.position.set(12,_e+5,-z-23),J.material.opacity=r===1?.39:.08;let Uo=ht?.hole&&z>=ht.end?ht.landing??0:vt,Mi=Math.max(0,vt+st-Uo);C.position.set(lt,Uo+.044,D.root.position.z),C.scale.set(.89+Mi*.31,1.44+Mi*.26+At*.58,1),C.material.opacity=.79/(1+Mi*2),C.visible=!dt&&!(ht?.hole&&z>ht.d&&z<ht.end),n.render(e,U)}}var{sin:Be,cos:za,PI:td,abs:ed,pow:bh}=Math;var Sh=(e,t=.28,n=.64)=>new In({color:e,metalness:t,roughness:n});function wh(e,t,n){let i=new Yt(t,n);return e.add(i),i}function DM(e){return()=>((e=Math.imul(e,1664525)+1013904223|0)>>>0)/4294967296}function UM(e){let t=new Map;for(let n of e.children)t.has(n.material)||t.set(n.material,[]),n.updateMatrix(),t.get(n.material).push(n.geometry.clone().applyMatrix4(n.matrix));e.clear();for(let[n,i]of t)wh(e,ms(i),n)}function NM(e){let t=zt(e),n=Sh(4606294),i=Sh(8618626,.56),r=Sh(1645857),s=Sh(16759062);for(let o of[-1,1]){wt(t,n,o*.56,-.08,2.87,.099,.16,5.8),wt(t,i,o*.56,-.01,2.87,.08,.023,5.8);for(let a=0;a<14;a++)Xt(t,r,.017,[o*.564,0,a*.38+.22],[o*.564,.01,a*.38+.22]);for(let a=0;a<4;a++){let l=1.38+a*1.32;Xt(t,n,.033,[o*.56,0,l],[o*.56,1,l])}for(let a of[.52,1])Xt(t,s,.029,[o*.56,a,1.38],[o*.56,a,5.5]);Xt(t,n,.071,[o*.5,-.11,.06],[o*.5,-1.6,4.8]);for(let a of[4.9,6.9]){Xt(t,n,.095,[-130,.09,a],[130,.09,a]);for(let l=0;l<90;l++){let c=l*3-135,h=u=>1.9+.0017*u*u;Xt(t,r,.064,[c,h(c),a],[c+3,h(c+3),a]),Xt(t,n,.016,[c,0,a],[c,h(c),a])}}}wt(t,r,0,-.12,6,260,.22,2.3);for(let o=-7;o<=7;o++)wt(t,i,o*.07,-.03,2.55,.009,.058,5.12);for(let o=0;o<85;o++)wt(t,n,0,-.03,.06*o,1.1,.054,.009);wt(t,r,0,-.057,0,1.23,.116,.15);for(let o=-4;o<=4;o++)wt(t,s,o*.13,.003,0,.068,.007,.148).rotation.y=-.4;UM(t)}async function U0(e,t){let n=t.id==="red",i=t.id==="falls",r=t.height,s=DM(t.seed),o=n?12942214:i?7581123:7575732;e.background=new Et(o),e.fog=new Jn(o,i?.00253:n?.0017:.00199),e.add(new ni(i?13756159:16775149,7834790,i?1.85:1.45));let a=new wn(i?16775402:16768430,i?1.2:2.38);a.position.set(100,82,-70),e.add(a);let l=new wn(12704767,.6);l.position.set(-30,50,40),e.add(l);let c=new ei,[h,u,f,p]=await Promise.all([n?"sand":"cliff","water",n?"desert":"vista",n?null:"pine"].map(async W=>{if(!W)return null;let k=await c.loadAsync("media/"+W+".png");return k.colorSpace=Te,k.anisotropy=4,W!=="pine"&&(k.wrapS=k.wrapT=kn),k})),g=_o(e,t,f);NM(e);let x=W=>(Be(W*.022)*30+Be(W*.011)*43+Be(W*.052)*7)*X(20,180,ed(W)),m=W=>md(t,W),d=i?[[-1,-94,18,77],[1,-125,22,69],[-1,-215,29,89],[1,89,17,75],[1,-54,9,73],[-1,52,13,68]]:[];function b(W,k){return x(k)+W*(m(k)+10)}function _(W,k,tt){let ft=tt*2+t.seed,gt=r*(.93+.13*za(.024*W+ft)+.04*Be(W*.065+ft)+.23*Be(W*.011+tt))+8,Tt=k*gt,bt=9*Be(.1*W+.018*Tt+ft)+5*Be(W*.27-.015*Tt)+3*Be(.58*W+.054*Tt)+1.6*Be(W*1.31+.18*Tt)+.65*Be(3.4*W-.64*Tt),Z=n?bt*.54+3.1*Be(Tt*.22)+1.4*Be(Tt*.65):bt,K=m(W)+32*X(0,.22,k)+k*r*.12+(20+15*Be(.038*W+ft)+Z)*X(.03,.32,k)+60*X(.76,1.07,k)+X(1,1.35,k)*123,ot=-r+Math.min(k,1)*gt+Math.max(0,k-1)*95+3*Be(W*.18+Tt*.07)*X(0,.4,k),_t=x(W)+tt*K,xt=ot;for(let[Vt,Jt,F,$t]of d)if(Vt===tt){let Nt=1-X(.54*F,F+24,ed(W-Jt)),Ct=10*X(.04,.21,k)+10*X(.06,.32,k)-12*X(.49,.76,k)+142*X(.89,1.23,k);_t=ct(_t,b(Vt,Jt)+tt*(Ct-10+Z*.18),Nt),xt=ct(xt,-r+Math.min(1,k/.84)*$t+138*Math.max(0,k-.88)+Be(W*2)*.65,Nt)}return[_t,xt,W]}let y=Mh(e,[[-18,-17,-112,17,5],[18,-.51*r,87,18,3]]);if(n){let W=[];for(let[k,tt]of[[-181,-1],[-246,1],[-353,1],[146,-1],[212,1]])for(let[ft,gt,Tt]of[[0,94,19],[24,65,15],[-19,74,11]]){let[bt,Z,K]=_(k+ft,1.015,tt);W.push([bt,Z-37,K,Tt,gt])}Mo(e,h,W)}let S=[],T=[],A=new Se({map:h,vertexColors:!0,side:Ot});A.onBeforeCompile=W=>{W.uniforms.arid={value:+n},W.vertexShader=`varying vec3 faceP;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
faceP=position;`),W.fragmentShader=ph+`varying vec3 faceP; uniform float arid;
`+W.fragmentShader.replace("#include <map_fragment>",`
     vec3 rock=texture2D(map,vMapUv).rgb;
     vec3 seam=texture2D(map,vMapUv*2.19+.11*rock.rg).rgb;
     if(arid>.5){
       diffuseColor.rgb*=stratum(faceP,rock)*(.83+seam.r*.68);
     }else{
       float moss=smoothstep(.006,.068,rock.g-rock.r+.4*(seam.g-seam.r));
       vec3 stone=rock*mix(vec3(.76,.91,1.13),vec3(.56,1.83,.54),moss);
       diffuseColor.rgb*=stone*(.66+seam.g*1.8);
     }
   `)};for(let W of[-1,1]){let ft=[],gt=[],Tt=[],bt=[];for(let K=0;K<=490;K++){let ot=(K/490-.5)*2,_t=210*ot+550*ot*ot*ot;for(let xt=0;xt<=76;xt++){let Vt=xt/76*1.36-.04,[Jt,F]=_(_t,Vt,W),$t=K*77+xt;ft.push(Jt+(s()-.5)*1.85,F+(s()-.5)*2.05,_t);let Nt=(.46+.63*X(.1,.89,Vt)+.12*Be(_t*.044+Vt*7+W))*(W===1?.76:1)*(.77+s()*.32),Ct=n?0:(.6+.28*Be(_t*.09+Vt*17))*Math.max(X(.65,1,Vt),1-X(.1,.29,Vt));bt.push(Nt*(1-Ct*.81),Nt*(1-Ct*.33),Nt*(1-Ct*.82)),gt.push(_t/(n?119:67)+.06*Be(F*.045),F/(n?104:76)+Be(_t*.023)*.06),xt&&K&&Tt.push($t,$t-1,$t-76-2,$t,$t-76-2,$t-76-1)}}let Z=new he;Z.setIndex(Tt);for(let[K,ot,_t]of[["position",ft,3],["uv",gt,2],["color",bt,3]])Z.setAttribute(K,new Wt(ot,_t));if(Z.computeVertexNormals(),wh(e,Z,A),p)for(let K=0;K<7100;K++){let ot=(s()-.5)*1230,_t=s()>.31?.68+s()*.63:.045+s()*.18,xt=_(ot,_t,W),Vt=(5+bh(s(),1.6)*13)*(_t>.4?1:.69);d.some(([Jt,F,$t])=>Jt===W&&ed(ot-F)<$t*.55)||S.push([xt[0],xt[1]-1.86,ot,Vt])}for(let K=0;K<1600;K++){let ot=(s()-.5)*775,_t=Math.pow(s(),3)*.16,[xt,Vt]=_(ot,_t,W),Jt=.43+bh(s(),1.58)*4.2;T.push([xt+W*(s()-.65)*5,Vt-.85,ot,Jt])}}let E=new be,M=new Et;if(p){let W=new je(new se(.66,1),new re({map:p,alphaTest:.51,side:Ot}),S.length*2);for(let k=0;k<S.length;k++){let[tt,ft,gt,Tt]=S[k];E.position.set(tt,ft+Tt*.5,gt),E.scale.setScalar(Tt),E.rotation.set(0,s()*td,0);let bt=(.15+.85*s())*(.73+.25*Be(gt*.13+.1*ft)),K=!i&&Be(.042*gt+.038*tt)+za(.097*gt-.061*ft)+.34*Be(k*3)>1.06?[bt*3.7,bt*.94,bt*.22]:i?[bt*.58,bt*1.41,bt*1.37]:[bt*.78,bt*1.29,bt*1.08];for(let ot=0;ot<2;ot++)E.rotation.y+=td*.5,E.updateMatrix(),W.setMatrixAt(k*2+ot,E.matrix),W.setColorAt(k*2+ot,M.setRGB(...K))}e.add(W)}let v=new je(new jn(1,0),new Se({map:h}),T.length);T.forEach(([W,k,tt,ft],gt)=>{E.position.set(W,k,tt),E.scale.set(ft*1.22,ft*.65,ft),E.rotation.set(s(),s()*td,s()),E.updateMatrix(),v.setMatrixAt(gt,E.matrix),v.setColorAt(gt,M.setScalar(.25+s()*.36))}),e.add(v);let w={value:0},R=dh(t,u,w),L=new se(1,1,32,320);for(let W=0;W<=320;W++){let k=(W/320-.5)*1520;for(let tt=0;tt<=32;tt++){let ft=(tt/32-.5)*2,gt=W*33+tt;L.attributes.position.setXYZ(gt,x(k)+(m(k)+12)*ft,-r,k),L.attributes.uv.setXY(gt,ft*(1+12/m(k)),k)}}wh(e,L,R).userData.level=-r;let N=[];function G(W,k,tt,ft,gt,Tt,bt){let Z=new ui({color:bt,opacity:Tt,transparent:!0,depthWrite:!1,fog:!1});Z.defines={USE_UV:1},Z.onBeforeCompile=ot=>{ot.uniforms.clock=w,ot.uniforms.detail={value:u},ot.fragmentShader=`uniform float clock;uniform sampler2D detail;
`+ot.fragmentShader.replace("#include <map_fragment>",`
      vec2 q=vUv-.5;
      float cloud=texture2D(detail,vUv*1.15+vec2(clock*.012,0.)).g;
      diffuseColor.a*=pow(1.-smoothstep(.02,.49,length(q)),1.68)*(.63+cloud);
    `)};let K=new Li(Z);K.position.set(W,k,tt),K.scale.set(ft,gt,1),e.add(K),N.push([K,W,k,s()*6])}for(let[W,k,tt,ft]of d){let gt=new se(tt,ft,48,96),Tt=b(W,k);for(let Z=0;Z<=96;Z++)for(let K=0;K<=48;K++){let ot=K/48-.5,_t=1-Z/96,xt=Z*49+K,Vt=1+bh(1-_t,3)*.85,Jt=14*bh(1-_t,.52)+3-18*X(.95,1,_t),F=Be(K*.67+k)+.44*za(K*2.3);gt.attributes.position.setXYZ(xt,Tt+W*(-Jt+F*(.65+2*(1-_t))),-r+(ft+1.2)*_t+F*.45,k+ot*tt*Vt)}let bt=new re({color:13036790,side:Ot,transparent:!0,depthWrite:!1});bt.onBeforeCompile=Z=>{Z.uniforms.clock=w,Z.uniforms.detail={value:u},Z.vertexShader=`varying vec2 v;
`+Z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
v=uv;`),Z.fragmentShader=`varying vec2 v;uniform sampler2D detail;uniform float clock;
`+Z.fragmentShader.replace("#include <color_fragment>",`
       float d=1.-sqrt(1.02-v.y)+clock*.28;
       vec3 foam=texture2D(detail,vec2(v.x*2.37,d*.54)).rgb;
       float spray=texture2D(detail,vec2(v.x*1.05,d*2.)).g;
       float streak=sin(v.x*132.+foam.g*3.)*.14+cos(v.x*43.+spray)*.22+foam.g*.9;
       float veil=smoothstep(.01,.42,streak+.12);
       diffuseColor.rgb*=.47+spray*.69+streak*.68;
       diffuseColor.a=(.36+.57*veil+.07*spray)*(1.-smoothstep(.27,.5,abs(v.x-.5)))*smoothstep(.0,.15,v.y);
     `)},wh(e,gt,bt);for(let Z=0;Z<14;Z++)G(Tt-W*(16+6*s()),-r+ft*.42*s(),k+(s()-.5)*tt*1.8,35+s()*25,26+s()*14,.34,15136255)}for(let W=0;W<34;W++){let k=(s()-.59)*730;G(x(k)+(s()-.5)*115,r*(s()*.64-.79),k,86+s()*123,23+s()*49,i?.165:.096,n?16765855:14806257)}let H=[],et=new he;for(let W=0;W<950;W++)H.push((s()-.5)*49,-r*s(),(s()-.5)*52);et.setAttribute("position",new Wt(H,3));let q=new ma(et,new so({size:.026,opacity:.57,transparent:!0,depthWrite:!1,color:16774105}));return e.add(q),(W,k)=>{y(W);for(let[tt,ft,gt,Tt]of N)tt.position.x=ft+4*Be(.19*W+Tt),tt.position.y=gt+1.7*za(.22*W+Tt);w.value=W,g.position.copy(k.position),q.position.set(Be(.53*W)*4,W%5,za(W*.3)*2)}}var{PI:gi,sin:ki,cos:Or,abs:N0,pow:tT}=Math,FM=2*gi;function mi(e,t,n,i=0,r=0,s=0){let o=new Yt(t,n);return o.position.set(i,r,s),e.add(o),o}var Ro=e=>new re({color:e,side:Ot});function kM(e,t){let n=zt(e,t.x,t.y,-t.d),i=Ro(16733709),r=Ro(16776414),s=t.r;i.transparent=r.transparent=!0;let o=new re({transparent:!0,opacity:.23,color:16750876,depthWrite:!1,blending:as});mi(n,new di(s,1.93,8,96),o),mi(n,new di(s,.91,8,96),i);for(let a=0;a<8;a++){let l=a*gi/4,c=zt(n);if(c.rotation.z=l,mi(c,new di(s,1.015,10,8,.126),r).rotation.z=-.063,a%2===0)for(let h of[-1,1])wt(c,r,s+3,h*1.55,0,1.03,4,.78).rotation.z=-h*.62}return{center:n,rim:i,white:r,glow:o}}function BM(e,t){let n=zt(e,0,.18,-t.length),i=a=>new Se({color:a,emissive:a,emissiveIntensity:.37,side:Ot}),r=i(16731154),s=i(16776158),o=i(1910578);for(let[a,l,c]of[[0,4,r],[4,6,s],[10,12,r],[12,13,s],[24,25.5,s],[44,45,r],[88,89.5,s]])mi(n,new Qn(a,l,96),c).rotation.x=-gi/2;for(let a=0;a<12;a++){let l=Or(a*gi/6)*84,c=ki(a*gi/6)*84;Xt(n,o,.115,[l,0,c],[l,7,c]),wt(n,r,l,5.4,c,1.25,3.5,.1),wt(n,s,l,6.55,c,1.26,.29,.11)}for(let a of[-1,1]){Xt(n,s,.092,[a*33,0,0],[a*33,8,0]);let l=zt(n,a*33,8,0);l.rotation.z=-Math.sign(t.wind)*1.88;for(let c=0;c<5;c++)mi(l,new Sn(.57-.067*c,.64-.067*c,1,14),c%2?s:r,0,c+.44,0)}return n}function OM(e,t,n){let i=new Se({map:n,side:Ot}),r=new se(1,1,80,20);for(let s=0;s<=20;s++)for(let o=0;o<=80;o++){let a=gi*o/80,l=FM*s/20,c=1+.081*ki(a*43+3*l)+.047*Or(a*17-4*l),h=(88.5+20.5*Or(l)*c)*Or(a),u=(75+18*Or(l)*c)*ki(a);r.attributes.position.setXYZ(s*81+o,h,u,16*c*ki(l)),r.attributes.uv.setXY(s*81+o,o/17,s/19)}r.computeVertexNormals(),mi(e,r,i,t.x,t.y,-t.d);for(let s of[-1,1]){let o=new Sn(22,39,t.y+20,18,12),a=o.attributes.position;for(let l=0;l<a.count;l++){let c=1+.096*ki(a.getY(l)*.37+a.getX(l)*.31);a.setX(l,a.getX(l)*c),a.setZ(l,a.getZ(l)*c),o.attributes.uv.setY(l,o.attributes.uv.getY(l)*4)}o.computeVertexNormals(),mi(e,o,i,t.x+s*88.5,t.y/2-10,-t.d)}}var Th=[[324,-1,435,47,13],[416,1,510,64,15],[455,1,443,79,7],[593,-1,382,30,11],[897,1,349,65,12],[1012,-1,290,52,10],[1198,1,232,42,9],[1383,-1,190,32,10]],zM=`
 uniform sampler2D whitewater;
 uniform float clock;
 float spillway(vec3 p,float d,float bank,float source,float foot,float width){
   float f=clamp((p.y-foot)/(source-foot),0.,1.);
   float offset=-p.z-d+6.*sin(p.x*.051)+2.*cos(p.y*.033);
   float rim=width*(1.32-.54*f);
   float thread=abs(offset)/rim;
   float veil=abs(offset+.98*rim)/rim;
   float sheet=max(1.-smoothstep(.38,1.,thread),.66*(1.-smoothstep(.02,.32,veil)));
   return step(60.,bank*p.x)*sheet*smoothstep(0.,.11,f)*(1.-smoothstep(.84,1.,f));
 }
`;function VM(e,t,n,i,r,s,o){let a=t.rank===3,l=t.rank===2,c=240,h=Math.ceil((t.length+1940)/7),u=new se(1,1,c,h),{position:f,uv:p}=u.attributes,g=[];for(let d=0;d<=h;d++)for(let b=0;b<=c;b++){let _=(b/c-.5)*2,y=d*7-716,S=_*(481+570*_*_*_*_),T=br(t,S,y),A=d*(c+1)+b;f.setXYZ(A,S,T,-y),p.setXY(A,S/78,y/78);let E=.85+.12*ki(.013*S+.031*y)+.08*Or(.014*y-.076*S)+.065*r(),v=(.69+.41*X(-.24,.56,ki(.012*y+.003*S+.005*T)+.26*Or(.031*y+.009*S)))*E*(.84+.43*X(8,435,T))*(1-.3*X(-12,214,S));g.push(v,v,v*(a?.96:1.08))}u.computeVertexNormals(),u.setAttribute("color",new Wt(g,3));let x=new Se({map:n,vertexColors:!0,side:Ot});x.customProgramCacheKey=()=>t.id+"-valley",x.onBeforeCompile=d=>{d.uniforms.stone={value:i},d.uniforms.snow={value:a?5e3:t.height*(l?.72:.61)},d.uniforms.desert={value:a?1:0},l&&Object.assign(d.uniforms,{whitewater:{value:s},clock:o}),d.vertexShader=`varying vec3 pos;varying vec3 surf;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pos=position;surf=normal;`),d.fragmentShader=(l?zM:"")+ph+`varying vec3 pos;varying vec3 surf;uniform sampler2D stone;uniform float snow;uniform float desert;
`+d.fragmentShader.replace("#include <map_fragment>",`
     vec3 n=abs(normalize(surf));
     vec3 top=texture2D(map,vMapUv).rgb;
     vec3 side=texture2D(stone,vec2(pos.z+.15*pos.x,pos.y)/120.).rgb;
     vec3 front=texture2D(stone,vec2(pos.x+.24*pos.z,pos.y)/124.).rgb;
     vec3 cliff=mix(front,side,n.x/(.001+n.x+n.z));
     float turf=smoothstep(.36,.78,n.y+.22*side.g);
     float grain=texture2D(map,vMapUv*3.41).g;
     vec3 col;
     if(desert>.5){
       col=stratum(pos,mix(cliff,top*vec3(1.32,1.26,1.06),turf))*(.89+grain*1.4);
     }else{
       float clump=sin(pos.x*.038+pos.z*.031+grain*2.)+cos(pos.z*.077+side.r*2.);
       vec3 grass=top*mix(vec3(.46,1.19,.82),vec3(1.48,1.62,.72),smoothstep(-1.,1.,clump));
       float moss=smoothstep(.014,.091,cliff.g-cliff.r+.022*clump)*smoothstep(.18,.51,n.y);
       cliff*=mix(vec3(.67,.83,1.08),vec3(.65,1.75,.58),moss);
       col=mix(cliff,grass,turf)*(.76+grain*1.42);
       float line=pos.y+173.*(n.y-.65)+136.*(side.g+front.g-.28)+clump*13.;
       float ice=smoothstep(snow-48.,snow+28.,line);
       vec3 frost=mix(vec3(.4,.56,.74),vec3(.95,.98,1.),clamp(n.y+cliff.g,0.,1.));
       col=mix(col,frost*(.75+grain),ice);
     }
     diffuseColor.rgb*=col;
     ${l?`
       float flow=0.;
       ${Th.map(b=>"flow+=spillway(pos,"+b.map(_=>_.toFixed(1)).join(",")+");").join(`
`)}
       vec2 sprayUV=vec2((pos.z-6.*sin(pos.x*.051))*.059,pos.y*.008+.36*clock);
       float spray=texture2D(whitewater,sprayUV).g;
       float ribbon=texture2D(whitewater,sprayUV*vec2(.79,.27)).g;
       float mask=clamp(flow*(.62+1.13*ribbon),0.,1.);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.48,.69,.84)*(.68+spray),mask);
       totalEmissiveRadiance+=vec3(.29,.47,.54)*mask*(.65+spray);
     `:""}
   `)},mi(e,u,x);let m=new se(1,1,8,h);for(let d=0;d<=h;d++)for(let b=0;b<=8;b++){let _=d*7-716,[y,S]=yu(t,_);m.attributes.position.setXYZ(d*9+b,y+(S+7)*(b/4-1),-2,-_),m.attributes.uv.setXY(d*9+b,(b/4-1)*(1+7/S),_)}return m}function GM(e,t,n,i,r){let s=t.id==="fjord",o=new be,a=new Et,l=i?new je(new se(.66,1),new re({map:i,alphaTest:.55,side:Ot}),38e3):null,c=new je(new jn(1,0),new Se({map:r}),2200),h=0,u=0;for(let f=0;f<480;f++){let p=n()*(t.length+770)-150,g=Rs(t,p)+(n()-.5)*722;for(let x=0;x<54;x++){let m=p+(n()-.5)*147,d=g+(n()-.5)*125,b=br(t,d,m);if(b<1||b>t.height*(s?.75:.66)||Math.hypot(d,(t.length-m)*.47)<128||s&&Th.some(([y,S,T,A,E])=>S*d>60&&N0(m-y)<E*1.65&&b<T&&b>A-7)||N0(br(t,d+3,m)-b)>4)continue;let _=.24+n()*.67;if(l&&h<l.count&&n()>.108){let y=6+n()*17;o.position.set(d,b+y*.5-2,-m),o.scale.setScalar(y),o.rotation.set(0,n()*gi,0);for(let S=0;S<2;S++)o.rotation.y+=gi/2,o.updateMatrix(),l.setMatrixAt(h,o.matrix),l.setColorAt(h++,a.setRGB(_*(s?.48:.88),_*1.28,_*(s?1.69:.91)))}else if(u<c.count&&n()<(i?1:.16)){let y=2+n()*6;o.position.set(d,b,-m),o.scale.set(y,y*.63,y*1.51),o.rotation.set(.1,n()*gi,.37),o.updateMatrix(),c.setMatrixAt(u++,o.matrix)}}}l&&(l.count=h,e.add(l)),c.count=u,e.add(c)}function HM(e,t,n){let i=new Se({color:12956314}),r=new Se({color:7747874}),s=Ro(2502455);for(let o of[-1,1])for(let a=0;a<5;a++){let l=o*(105+17*n()),c=t.length+(a-2)*32+18*n(),h=br(t,l,c),u=zt(e,l,h,-c);u.rotation.y=(n()-.5)*.94,u.scale.setScalar(.7+.57*n()),wt(u,i,0,1.6,0,8,6,11),wt(u,r,1.8,5.8,3,.84,2.75,.8),wt(u,s,0,1.45,5.51,1.6,2.9,.02);for(let f of[-1,1])wt(u,r,f*2.2,5.42,0,5.2,.42,12.8).rotation.z=-f*.39;for(let f=-1;f<=1;f++)wt(u,s,-o*4.01,2.69,f*3,.03,1.6,1.5)}}async function F0(e,t){let n=t.rank===3,i=t.rank===2,r=t.rank*407,s=()=>((r=Math.imul(r,1664525)+1013904223|0)>>>0)/4294967296,o=new ei,[a,l,c,h,u]=await Promise.all([n?"desert":"vista",n?"sand":"meadow",n?"sand":"cliff","water",n?null:"pine"].map(async w=>{if(!w)return null;let R=await o.loadAsync("media/"+w+".png");return R.colorSpace=Te,R.anisotropy=4,w!=="pine"&&(R.wrapS=R.wrapT=kn),R})),f=n?14453382:i?8366778:8957906;e.fog=new Jn(f,i?81e-5:71e-5),e.add(new ni(i?14412543:16775667,11978983,1.54));let p=new wn(n?16765338:16773844,i?1.9:2.46);p.position.set(65,49,-38),e.add(p);let g=_o(e,t,a),x={value:0},m=VM(e,t,l,c,s,h,x),d=mi(e,m,dh(t,h,x));if(d.userData.level=-2,GM(e,t,s,u,c),n){let w=[];for(let R=0;R<11;R++)for(let L=0;L<3;L++){let N=345+194*R+L*41,G=Rs(t,N)+(R%2?1:-1)*(327+24*ki(N));w.push([G,br(t,G,N)-108,-N,27+7*Or(N),206+71*ki(L+R*2)])}Mo(e,c,w)}n||HM(e,t,s);for(let w of Su(t))OM(e,w,c);BM(e,t);let b=t.gates.map(w=>kM(e,w)),_=zt(e),y=Ro(6619106),S=Ro(1588802);for(let w of[y,S])w.transparent=!0,w.depthTest=!1,w.depthWrite=!1;for(let[w,R,L]of[[0,.85,y],[2.55,3.9,S],[2.84,3.58,y]]){let N=mi(_,new Qn(w,R,48),L);N.rotation.x=-gi/2,N.renderOrder=L===S?9:10}for(let w=0;w<4;w++){let R=zt(_);R.rotation.y=w*gi/2,wt(R,y,0,.1,4.4,.44,.1,1.98).renderOrder=10}let T=new re({color:1185309,opacity:.28,transparent:!0,depthWrite:!1}),A=mi(e,new Pr(1,48),T);A.rotation.x=-gi/2;let E=zt(e),M=Ro(16777215);mi(E,new Qn(.25,.35,36),M);for(let w of[-1,1])wt(E,M,w*.51,0,0,.38,.073,.035);wt(E,M,0,.456,0,.069,.26,.035);let v=[];for(let w=0;w<66;w++){let R=new ui({color:n?16764074:15135999,opacity:i?.34:.18,transparent:!0,depthWrite:!1});R.defines={USE_UV:1},R.onBeforeCompile=G=>{G.uniforms.mistMap={value:h},G.fragmentShader=`uniform sampler2D mistMap;
`+G.fragmentShader.replace("#include <map_fragment>",`
      vec2 q=vUv-.5;
      float cloud=texture2D(mistMap,vUv).g;
      diffuseColor.a*=pow(1.-smoothstep(.04,.5,length(q)),1.6)*(.52+cloud);
    `)};let L=new Li(R),N=s()*t.length;if(L.position.set((s()<.5?1:-1)*(97+245*s()),(t.height-N/3)*(.65+.77*s()),-N),L.scale.set(215+s()*240,44+s()*74,1),i&&w<Th.length){let[G,H,,et]=Th[w];L.position.set(Rs(t,G)+H*92,et+21,-G),L.scale.set(142,84,1),R.opacity=.57}e.add(L),v.push([L,L.position.x])}return(w,R,L)=>{let N=pl(w),G=w.x+w.y/5*w.wind*.47+Math.sin(w.yaw)*5;E.visible=!w.opened&&L!==2,E.position.set(w.x+w.vx*.6,w.y+w.vy*.6,w.z+w.vz*.6),E.quaternion.copy(R.quaternion),_.visible=w.opening>.96&&w.y>2&&Math.hypot(G,t.length+w.z-N)<93,_.position.set(G,.32,w.z-N),_.scale.setScalar(Mt(w.y*.026,.37,2.5)),A.visible=!e.userData.trackingShadow&&w.y<54&&w.dist<90,T.opacity=.37*(1-X(5,54,w.y)),A.position.set(w.x-w.y*.18,.235,w.z+w.y*.12),A.scale.set(4+w.y*.026,1.28+w.y*.041,1),g.position.copy(R.position),x.value=w.t;for(let[H,et]of v)H.position.x=et+13*ki(.15*w.t+et);for(let H=0;H<b.length;H++){let{center:et,rim:q,glow:W,white:k}=b[H],tt=t.gates[H].d+w.z;if(et.visible=tt>-22&&tt<720&&!w.opened,!et.visible)continue;let ft=H===w.gate,gt=H<w.gate,Tt=L===2?1:X(-1,17,tt);q.opacity=k.opacity=Tt,q.color.setHex(gt?w.mask&1<<H?6487999:16728880:ft?16732946:16762235),k.color.setHex(ft?16777215:16768693),W.opacity=Tt*(ft?.21+.08*ki(w.t*6):.05)}}}globalThis.vertigoImages&&ah.setURLModifier(zi);function WM(e){let i=new Float32Array(2511),r=[],s=[];for(let d=0;d<=92;d++)for(let b=0;b<9;b++){let _=d*9+b,y=d*9+(b+1)%9,S=new Et(d<4||d>88?16751144:d%6===0?8814964:2304048);s.push(...S.toArray()),d>0&&r.push(_-9,_,y,y,y-9,_-9)}let o=new he;o.setIndex(r),o.setAttribute("position",new Je(i,3)),o.setAttribute("color",new Wt(s,3));let a=new Yt(o,new In({vertexColors:!0,side:Ot}));a.frustumCulled=!1,e.add(a);let l=new B(0,-.08,-.09),c=new B,h=c.clone(),u=c.clone(),f=c.clone(),p=new B(1,0,0),g=c.clone(),x=c.clone(),m=c.clone();return(d,b)=>{let _=l.distanceTo(d),y=Mt(1-_/b.length),S=y*b.length*.48,T=Math.min(1,y*6);c.copy(l),h.lerpVectors(l,d,.3),u.lerpVectors(l,d,.7),f.copy(d),u.y-=S*1.27,h.y-=S*1.27,h.z-=T*.35,u.z-=T*(.26+b.t*.14),u.x+=T*.7*Math.sin(b.t*2);let A=new oo(c,h,u,f);for(let E=0;E<=92;E++){let M=E/92,v=A.getPoint(M),w=(.027+.008*(E%2))*(1-b.stretch*.31);A.getTangent(M,g),x.crossVectors(g,p).normalize(),m.crossVectors(g,x).normalize();for(let R=0;R<9;R++){let L=R/9*2*Math.PI,N=Math.cos(L)*w,G=Math.sin(L)*w;o.attributes.position.setXYZ(E*9+R,v.x+x.x*N+m.x*G,v.y+x.y*N+m.y*G,v.z+x.z*N+m.z*G)}}o.attributes.position.needsUpdate=!0,o.computeVertexNormals()}}var Ah=class{constructor(t){this.renderer=new uh({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.camera=new vn(60,1,.035,1700)}resize(t){let n=[11e5,25e5,55e5][t];this.renderer.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(n/(innerWidth*innerHeight)))),this.renderer.setSize(innerWidth,innerHeight,!1),this.camera.aspect=innerWidth/innerHeight}async load(t,n){if(this.resize(n.quality),!(this.site===t&&this.lightQuality===n.quality)){if(this.lighting?.dispose(),this.lighting=null,this.lightQuality=n.quality,this.site=null,this.scene){let i=new Set;this.scene.traverse(r=>{r.isInstancedMesh&&r.dispose(),r.shadow&&r.shadow.dispose(),r.geometry&&i.add(r.geometry),r.material&&(i.add(r.material),r.material.map&&i.add(r.material.map),r.material.userData.detailMap&&i.add(r.material.userData.detailMap),r.material.uniforms?.tex&&i.add(r.material.uniforms.tex.value))}),i.forEach(r=>r.dispose())}if(this.scene=new es,this.renderer.shadowMap.enabled=!!t.park,this.camera.near=t.sky?.18:.035,t.moto||t.sky){this.camera.far=t.moto?1700:12500,this.tick=t.moto?await o0(this.scene,t,n.quality):await R0(this.scene,t),this.human=this.rope=null,this.lightScene(t);return}if(t.park){this.camera.far=930,this.tick=await D0(this.scene,t,this.renderer,n),this.lightScene(t);return}if(this.camera.far=t.wing?5600:1700,t.wing){this.tick=await F0(this.scene,t),this.human=v0(this.scene),this.trails=y0(this.scene,this.human),this.rope=null,this.lightScene(t);return}this.tick=await U0(this.scene,t),this.trails=null,this.human=Fr(this.scene),this.rope=WM(this.scene),this.lightScene(t)}}lightScene(t){this.lighting=m0(this.scene,this.renderer,t,this.lightQuality),this.site=t}draw(t,n,i,r,s,o,a){if(this.lighting.update(t),t.site.moto||t.site.sky){this.tick(t,this.camera,n,i,s,o,a),t.site.moto&&this.lighting.reflect(this.camera),this.renderer.render(this.scene,this.camera);return}if(t.site.park)return this.tick(t,this.camera,n,i,s,o);if(t.site.wing)return XM(this,t,n,i,s,o);let l=this.camera,{x:c,y:h,z:u,t:f,speed:p,roll:g}=t,x=this.human.pose(t,r,f||i,s);this.rope(x,t),this.human.root.visible=n!==1;let m=X(.16,2.4,f),d=X(t.length*.54,t.length,-h),b=Mt(p/129),_=s?1:0,y=Math.sin((f||i)*.83)*_;if(n===0){let S=X(.05,1.26,f),T=X(t.length*.29,t.length*1.04,-h),A=.24+o+S*(.77+.14*Math.sin(f*.64)+1.48*T)+.71*t.tuck,E=3.21+1.17*m+.25*d,M=.3+(.62*b+.11*m)*(.72+.28*_)*(1-T)-.34*T-.42*g*S-.19*t.tuck,v=Math.sin(A)*Math.cos(M)*E,w=Math.cos(A)*Math.cos(M)*E;l.position.set(c+v+.039*y,h+Math.sin(M)*E+.019*_*Math.sin((f||i)*1.47),u+w),l.lookAt(c,h+.02+(1-m)*.083,u),l.rotateZ(g*-.068*_),l.fov=57+12*b*_}else if(n===1){let S=this.human.head.getWorldPosition(new B);l.position.copy(S),l.rotation.set(-.46-1.01*m+.41*d+.18*Math.sin(f*1.8)*d,o,-g*.33*_,"YXZ"),l.fov=82+13*b*_}else{let S=1.68+o+Math.sin(f*.31)*(.93-.41*d)+.86*d,T=5.2+6.8*m;l.position.set(c+Math.sin(S)*T,h+1.21+2.48*Math.cos(f*.9)*m-d*(3.8+3.1*g),u+Math.cos(S)*T),l.lookAt(c,h,u),l.fov=43+5*b}s&&t.load>1.6&&l.rotateZ((t.load-1.6)*Math.sin(f*31)*.005),l.updateProjectionMatrix(),this.tick(f||i,l),this.lighting.reflect(l),this.renderer.render(this.scene,l)}};function XM(e,t,n,i,r,s){let{human:o,camera:a}=e,{x:l,y:c,z:h,t:u,roll:f,opening:p}=t,g=u||i;o.pose(t,g,n===1,r),e.trails(t,r&&n!==1);let x=s-t.yaw*.6,m=r?1:0,d=.016*m*Math.sin(g*2.5),b=Mt((t.speed-105)/108);if(n===0){let _=ct(3.77,11.4,p),y=ct(.703+(t.gamma-.32)*.75,.44+X(55,12,t.y)*.28,p),S=Math.sin(x)*Math.cos(y)*_,T=Math.cos(x)*Math.cos(y)*_;a.position.set(l+S+.37*(1-p),c+.29+Math.sin(y)*_+p*3.12+d,h+T),a.lookAt(l,c+1.23+p*2.05,h),a.rotateZ(-t.roll*.178*m),a.fov=58+6*b*m}else if(n===1)a.position.copy(o.head.getWorldPosition(new B)),a.rotation.set(-ct(t.gamma,.49,p),s-t.yaw,-f*.53*m,"YXZ"),a.fov=75+10*b*m;else{let _=6.1+6*p,y=s-t.yaw+2.04+.86*Math.sin(.36*u)+.95*p;a.position.set(l+Math.sin(y)*_,c+2.67+Math.sin(u*.69)*.71+p*3.4,h+Math.cos(y)*_),a.lookAt(l,c+.34+p*3.22,h),a.fov=46}a.updateProjectionMatrix(),e.tick(t,a,n),e.lighting.reflect(a),e.renderer.render(e.scene,a)}var Eh=class{constructor(t){this.p=t,this.beat=0}begin(){if(!this.ctx){let t=this.ctx=new AudioContext;this.out=t.createGain(),this.out.connect(t.destination);let n=t.createBuffer(2,t.sampleRate*5,t.sampleRate);for(let g=0;g<2;g++){let x=n.getChannelData(g);for(let m=0;m<x.length;m++)x[m]=Math.random()*2-1}this.noise=n;let i=t.createBufferSource();i.buffer=n,i.loop=!0,this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.Q.value=.65,this.g=t.createGain(),this.g.gain.value=0,i.connect(this.filter),this.filter.connect(this.g),this.g.connect(this.out),i.start(),this.motor=t.createOscillator();let r=new Float32Array([0,1,.67,.42,.21,.34,.24,.17,.08,.16,.09,.13,.1]);this.motor.setPeriodicWave(t.createPeriodicWave(new Float32Array(r.length),r)),this.exhaust=t.createBiquadFilter(),this.exhaust.Q.value=.82,this.throttle=t.createGain(),this.throttle.gain.value=0,this.motor.connect(this.exhaust).connect(this.throttle).connect(this.out),this.motor.start();let s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=1250,s.Q.value=.41,this.water=t.createGain(),this.water.gain.value=0;let o=t.createDelay();o.delayTime.value=.087,i.connect(o).connect(s).connect(this.water).connect(this.out);let a=t.createBiquadFilter();a.type="bandpass",a.Q.value=5,this.whistle=a,this.swell=t.createGain(),this.swell.gain.value=0,i.connect(a).connect(this.swell).connect(this.out);let l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=375;let c=t.createGain(),h=t.createOscillator(),u=t.createGain();h.frequency.value=16.3,u.gain.value=.84,h.connect(u).connect(c.gain),h.start();let f=t.createOscillator(),p=t.createGain();f.frequency.value=81.5,p.gain.value=.085,f.connect(p).connect(c),f.start(),this.rotor=t.createGain(),this.rotor.gain.value=0,i.connect(l).connect(c).connect(this.rotor).connect(this.out)}this.ctx.resume(),this.level()}level(){this.ctx&&this.out.gain.setTargetAtTime(this.p.mute?0:this.p.volume,this.ctx.currentTime,.03)}tone(t,n,i,r,s=0){if(!this.ctx)return;let o=this.ctx,a=o.createGain(),l=o.createOscillator(),c=o.currentTime+s;l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(n,c+r),a.gain.setValueAtTime(1e-4,c),a.gain.exponentialRampToValueAtTime(i,c+.012),a.gain.exponentialRampToValueAtTime(1e-4,c+r),l.connect(a),a.connect(this.out),l.start(c),l.stop(c+r+.01)}footfall(t){if(!this.ctx||this.p.mute)return;let n=this.ctx,i=n.currentTime,r=n.createBufferSource(),s=n.createBiquadFilter(),o=n.createGain();r.buffer=this.noise,s.type="lowpass",s.frequency.value=t?2350:1240,o.gain.setValueAtTime(.37,i),o.gain.exponentialRampToValueAtTime(1e-4,i+.14),r.connect(s).connect(o).connect(this.out),r.start(i,i%4,.15)}tick(t,n,i){if(!this.ctx)return;let r=this.ctx.currentTime,s=t?.site.sky,o=(t?.speed||0)/(s||t?.site.wing?210:140),a=i||n==="home";if(a&&this.quiet)return;this.quiet=a;let l=!a&&t?.site.moto;this.throttle.gain.setTargetAtTime(l?t.drive>0?.42:.22:0,r,.043),l&&(this.motor.frequency.setTargetAtTime(t.rpm/120+1.4*Math.sin(r*37),r,.035),this.exhaust.frequency.setTargetAtTime((t.drive>0?480:150)+t.rpm*.072,r,.05)),this.rotor.gain.setTargetAtTime(!a&&s?1.3*Math.exp(-t.t*1.07):0,r,.09),this.g.gain.setTargetAtTime(a?0:.16+o*.61,r,.1),this.filter.frequency.setTargetAtTime(300+o*1700+Math.sin(r*3)*70,r,.1),this.water.gain.setTargetAtTime(a?0:l?t.air?0:.085*o:t?.site.park?.013+.13*t.slide:((t?.site.id==="falls"?.075:.018)+.39*Math.exp(-.068*(t?.height||134)))*(.9+.1*Math.sin(r*4)),r,.085),this.whistle.frequency.setTargetAtTime(185+o*370+Math.sin(r*12)*35,r,.07),this.swell.gain.setTargetAtTime(a?0:.35*o*o,r,.1),!l&&!s&&!t?.site.wing&&!i&&n==="ready"&&r>this.beat&&(this.beat=r+.84,this.tone(75,43,.33,.29),this.tone(61,44,.2,.24,.18))}finish(){[392,494,587,784].forEach((t,n)=>this.tone(t,t*1.008,.14,.8,n*.095))}};var oe=e=>document.getElementById(e),bs=e=>[...document.querySelectorAll(e)],Ae=(e,t)=>{oe(e).textContent!==String(t)&&(oe(e).textContent=t)},Xa=window.webkit?.messageHandlers?.game,ce={site:0,mute:!1,volume:.56,motion:!0,quality:1,cam:0,logs:[],best:[0,0,0],count:0};try{Object.assign(ce,JSON.parse(window.vertigoData||localStorage.getItem("vertigo-v1")||"{}"))}catch{}var qa=()=>{let e=JSON.stringify(ce);if(Xa)Xa.postMessage({save:e});else try{localStorage.setItem("vertigo-v1",e)}catch{}},Mr=[],_r=0,Ht,ye="home",pn="",Ki;bs("[data-icon]").forEach(e=>e.innerHTML=ln(e.dataset.icon));ce.flight??={site:0,best:[0,0,0],count:0,logs:[]};ce.parkour?.version!==2&&(ce.parkour?.count&&(ce.parkourV1=ce.parkour),ce.parkour={version:2,site:ce.parkour?.site??0,best:[0,0,0],count:0,logs:[]});ce.skydive??={site:0,best:[0,0,0],count:0,logs:[]};ce.moto??={site:0,best:[0,0,0],count:0,logs:[]};qd();yd(Gh);var nn,Dn,Oe,pe,ve,ri,Ye,Oi,tn=!1,Ih=!1;function ld(e){if(nn=e===4,Oe=e===3,Dn=nn||Oe,pe=e===1,ve=e===2,ri=pe||ve,ce.sport=e,Oi=nn?Gh:Oe?Vd:ve?Cd:pe?tp:dd,Ye=nn?ce.moto:Oe?ce.parkour:ve?ce.skydive:pe?ce.flight:ce,document.body.classList.toggle("wing",ri),document.body.classList.toggle("sky",ve),bs(".sports button").forEach((t,n)=>t.setAttribute("aria-pressed",e===+t.dataset.id)),Yd(Oe,Oi),document.body.classList.toggle("moto",nn),nn&&_d(Oi),Dn){Io(Ye.site);return}Ae("discipline",ve?"HELI SKYDIVING":pe?"WINGSUIT FLYING":"BUNGEE JUMPING"),Ae("sportTitle",ve?"\u76F4\u5347\u673A\u8DF3\u4F1E":pe?"\u7FFC\u88C5\u98DE\u884C":"\u9AD8\u7A7A\u8E66\u6781"),Ae("heightLabel",ve?"\u79BB\u673A\u9AD8\u5EA6":pe?"\u8D77\u98DE\u9AD8\u5EA6":"\u8DF3\u53F0\u9AD8\u5EA6"),Ae("midLabel",ve?"\u9776\u533A\u534A\u5F84":pe?"\u822A\u7EBF\u8DDD\u79BB":"\u81EA\u7531\u843D\u4F53"),Ae("midUnit",ve?"m":pe?"km":"s"),Ae("siteLabel",ve?"\u9009\u62E9\u8DF3\u533A":pe?"\u9009\u62E9\u822A\u7EBF":"\u9009\u62E9\u8DF3\u70B9"),bs(".pickerTitle button").forEach((t,n)=>t.setAttribute("aria-label",(n?"\u4E0B\u4E00\u4E2A":"\u4E0A\u4E00\u4E2A")+(ve?"\u8DF3\u533A":pe?"\u822A\u7EBF":"\u8DF3\u70B9"))),oe("midLabel").previousElementSibling.innerHTML=ln(ve?"bullseye":pe?"route":"time"),oe("sites").innerHTML=Oi.map((t,n)=>`<button data-action="site" data-id="${n}" style="--pic:url(${zi("media/"+(ri||n?t.id:"hero")+".png")})" class="site"><i>${ln("check")}</i>${t.name}<small>${t.height} m</small></button>`).join(""),Io(Ye.site)}function Io(e){let t=(e+Oi.length)%Oi.length;Ye.site=t,Ht=Oi[t],bs(".site").forEach((n,i)=>n.setAttribute("aria-pressed",i===t)),bs("#backdrop img").forEach((n,i)=>{let r=!Oe&&i===t+(nn?9:ve?6:pe?3:0);r&&!n.hasAttribute("src")&&(n.src=zi(n.dataset.src)),n.classList.toggle("shown",r)}),Ae("address",Ht.country+"  \xB7  "+Ht.name),oe("difficulty").innerHTML=[1,2,3].map(n=>'<span class="'+(Ht.rank>=n?"on":"")+'"></span>').join("")+Ht.level,nn?Md(Ht):Oe?Zd(Ht):(Ae("height",Ht.height),Ae("fall",ve?Ht.radius:pe?(Ht.length/1e3).toFixed(2):pd(Ht).toFixed(1)),Ae("wind",Math.abs(Ht.wind).toFixed(1))),Ae("place",Ht.name),qa()}window.__GA__??={};window.__GA__.phase=()=>Oe&&Ht?.version===2?Ht.id:null;var k0=["#bungee","#wingsuit","#skydive","#parkour","#moto"].indexOf(location.hash);ld(k0>=0?k0:ce.sport??2);var Ee=new Eh(ce),nd=["\u8DDF\u968F\u89C6\u89D2","\u7B2C\u4E00\u4EBA\u79F0","\u73AF\u7ED5\u89C6\u89D2"],Vr,qe=new Set,pt,Gr=0,Lo=!1,Ga=0,Ch=0,_i=0,Po=null,Bi=ce.cam,qn=[],en=[],On=null,Ji=!1,yi=0,_s=.5,id=!1,Ha=!1,Wa="",Rh=0;function ji(e){ye=e,document.body.dataset.mode=e,oe("home").hidden=e!=="home",oe("hud").hidden=e==="home",oe("ready").hidden=e!=="ready",oe("fly").hidden=e!=="fly"||Dn||ri,oe("airControls").hidden=e!=="fly"||!ri,oe("replay").hidden=e!=="replay",document.querySelector("[data-action=pause]").hidden=e==="replay",Ae("toast",""),Wa=""}function Za(){tn=Ih=!1,qe.clear(),Lo=!1,Gr=0,Po=null,bs(".held").forEach(e=>e.classList.remove("held"))}function rd(){bs("[data-icon=sound]").forEach(e=>e.innerHTML=ln(ce.mute?"mute":"sound")),Ee.level()}rd();function xi(e,t,n,i=!0){Za(),oe("sheet").innerHTML=(i?'<button data-action="close" class="close" aria-label="\u5173\u95ED">'+ln("close")+"</button>":"")+'<div class="kicker"><span class="stripes"></span>'+e+'</div><h2 id="heading">'+t+"</h2>"+n,oe("modal").hidden=!1,oe("home").inert=!0,oe("hud").inert=!0}function $a(){pn="",oe("modal").hidden=!0,oe("home").inert=!1,oe("hud").inert=!1,document.activeElement instanceof HTMLElement&&document.activeElement.blur()}var Pe=(e,t,n=!1,i="")=>`<button class="${n?"primary":"secondary"}" data-action="${e}">${i?"<i>"+ln(i)+"</i>":""}<span>${t}</span></button>`,vi=(...e)=>'<div class="actions">'+e.join("")+"</div>";function Ya(){$a(),Za(),ji("home"),pt=null,On=null,Ki&&Ki.renderer.clear(),Io(Ye.site)}function qM(){if(pn="guide",nn){xi("MOTOCROSS CONTROLS","\u9A91\u884C\u6307\u5357",Sd+vi(Pe("close","\u8FD4\u56DE"),Pe("start","\u5F00\u59CB\u6311\u6218",!0)));return}if(ve){xi("SKYDIVING CONTROLS","\u8DF3\u4F1E\u6307\u5357",Id+vi(Pe("close","\u8FD4\u56DE"),Pe("start","\u5F00\u59CB\u6311\u6218",!0)));return}if(Oe){xi("PARKOUR CONTROLS","\u8DD1\u9177\u6307\u5357",$d+vi(Pe("close","\u8FD4\u56DE"),Pe("start","\u5F00\u59CB\u6311\u6218",!0)));return}if(pe){xi("FLIGHT CONTROLS","\u98DE\u884C\u6307\u5357",np+vi(Pe("close","\u8FD4\u56DE"),Pe("start","\u5F00\u59CB\u6311\u6218",!0)));return}xi("CONTROLS","\u64CD\u4F5C\u6307\u5357",`
 <div class="row"><div><kbd>\u7A7A\u683C</kbd> \u6309\u4F4F\u540E\u677E\u5F00</div><span>\u6A59\u8272\u533A\u8D77\u8DF3\uFF0C\u6700\u9AD8 300 \u5206</span></div>
 <div class="row"><div><kbd>A</kbd><kbd>D</kbd> \u6216 <kbd>\u2190</kbd><kbd>\u2192</kbd></div><span>\u9006\u98CE\u5FAE\u8C03\uFF0C\u4FDD\u6301\u5C45\u4E2D\u5F97 450 \u5206</span></div>
 <div class="row"><div>\u7A7A\u4E2D\u518D\u6309 <kbd>\u7A7A\u683C</kbd></div><span>\u6536\u8EAB\u7FFB\u8F6C\uFF0C\u677E\u5F00\u5C55\u4F53</span></div>
 <div class="row"><div><kbd>C</kbd> \u5207\u6362\u955C\u5934</div><span>\u62D6\u52A8\u753B\u9762\u53EF\u73AF\u987E\u5CE1\u8C37</span></div>
 <div class="row"><div><kbd>Esc</kbd> \u6682\u505C</div><span>R \u91CD\u8BD5\u3000M \u9759\u97F3\u3000F \u5168\u5C4F</span></div>
 <p>\u9996\u6B21\u62C9\u7EF3\u524D\u5B8C\u6210\u8F6C\u4F53\u5E76\u5C55\u76F4\u8EAB\u4F53\u3002\u76F4\u4F53\u8DF3\u53EF\u5F97 135 \u5206\uFF0C\u4E00\u5468\u6700\u9AD8 200 \u5206\uFF0C\u4E24\u5468\u53CA\u4EE5\u4E0A\u6700\u9AD8 250 \u5206\u3002\u5B8C\u6210\u5EA6\u8D8A\u9AD8\uFF0C\u5F97\u5206\u8D8A\u9AD8\u3002</p>
 <p>\u4E5F\u53EF\u7528\u9F20\u6807\u6309\u4F4F\u753B\u9762\u4E0B\u65B9\u7684\u6309\u94AE\u64CD\u4F5C\u3002\u4EC5\u4F9B\u6E38\u620F\u5A31\u4E50\uFF0C\u8BF7\u52FF\u7167\u505A\u3002</p>
 ${vi(Pe("close","\u8FD4\u56DE"),Pe("start","\u5F00\u59CB\u6311\u6218",!0))}`)}function sd(){pn="settings";let e=(t,n,i)=>'<div class="options">'+n.map((r,s)=>`<button data-action="option" data-key="${t}" data-id="${s}" aria-pressed="${i===s}">${r}</button>`).join("")+"</div>";xi("PREFERENCES","\u6E38\u620F\u8BBE\u7F6E",`
 <div class="row">\u58F0\u97F3${e("mute",["\u5F00\u542F","\u9759\u97F3"],+ce.mute)}</div>
 <div class="row">\u97F3\u91CF <input type="range" id="volume" min="0" max="1" step=".01" value="${ce.volume}" aria-label="\u97F3\u91CF"></div>
 <div class="row">\u753B\u9762\u7CBE\u5EA6${e("quality",["\u6D41\u7545","\u5747\u8861","\u9AD8\u6E05"],ce.quality)}</div>
 <div class="row">\u955C\u5934\u52A8\u6001${e("motion",["\u51CF\u5F31","\u6807\u51C6"],+ce.motion)}</div>
 <div class="row">\u521D\u59CB\u89C6\u89D2${e("cam",["\u8DDF\u968F","\u7B2C\u4E00\u4EBA\u79F0","\u73AF\u7ED5"],ce.cam)}</div>
 <p>\u51CF\u5F31\u955C\u5934\u52A8\u6001\u53EF\u964D\u4F4E\u89C6\u89D2\u53D8\u5316\u548C\u9707\u52A8\u5E45\u5EA6\u3002\u8BBE\u7F6E\u4E0E\u6311\u6218\u8BB0\u5F55\u81EA\u52A8\u4FDD\u5B58\u5728${Xa?"\u8FD9\u53F0 Mac \u4E0A":"\u5F53\u524D\u6D4F\u89C8\u5668\u4E2D"}\u3002</p>
 ${vi(Pe("full","\u5207\u6362\u5168\u5C4F",!1,"full"),Pe("close","\u5B8C\u6210",!0))}`),oe("volume").oninput=t=>{ce.volume=+t.target.value,Ee.level(),qa()},oe("volume").onchange=()=>Ee.tone(620,660,.2,.25)}function od(e=!1){let t=e?ce.parkourV1:Ye,n=Oe&&ce.parkourV1?Pe(e?"history":"legacy",e?"\u957F\u8D5B\u9053\u8BB0\u5F55":"\u65E7\u7248\u8BB0\u5F55"):"";pn="history";let i=Oi.map((s,o)=>`<div>${s.name}<strong>${t.best[o]?Dn?t.best[o].toFixed(2)+" s":t.best[o]:"\u2014"}</strong></div>`).join(""),r=t.logs.map((s,o)=>`<button class="row" data-action="historyReplay" data-id="${o}" data-old="${+e}" title="\u56DE\u653E"><span>${new Date(s.date).toLocaleString("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"})}</span>${Oi[s.site].name}<b>${Dn?s.won?s.time.toFixed(2)+" s":"\u8D85\u65F6":s.points}</b><em>${s.grade}</em>${ln("replay")}</button>`).join("");xi("PERSONAL BEST",nn?"\u8D8A\u91CE\u6469\u6258\u8F66\u8BB0\u5F55":ve?"\u8DF3\u4F1E\u8BB0\u5F55":Oe?e?"\u8DD1\u9177\u8BB0\u5F55 \xB7 \u65E7\u7248":"\u8DD1\u9177\u8BB0\u5F55":pe?"\u98DE\u884C\u8BB0\u5F55":"\u8E66\u6781\u8BB0\u5F55",`<h3>\u4E2A\u4EBA\u6700\u4F73</h3><div class="results">${i}</div><h3>\u7D2F\u8BA1\u6311\u6218 ${t.count} \u6B21</h3>${r?'<div class="history">'+r+"</div><p>\u70B9\u51FB\u8BB0\u5F55\u89C2\u770B\u56DE\u653E\uFF0C\u4FDD\u7559\u6700\u8FD1 30 \u6B21\u6311\u6218\u3002</p>":"<p>\u5B8C\u6210\u7B2C\u4E00\u6B21\u6311\u6218\u540E\uFF0C\u8FD9\u91CC\u4F1A\u663E\u793A\u4F60\u7684\u6210\u7EE9\u548C\u5168\u7A0B\u56DE\u653E\u3002</p>"}${vi(Pe("close","\u8FD4\u56DE"),n,Pe("start","\u5F00\u59CB\u6311\u6218",!0))}`)}function Ph(){pn||!["ready","fly"].includes(ye)||(pn="pause",xi("PAUSED","\u5DF2\u6682\u505C",`<div class="row">${Ht.name}<span>${Dn?Ht.length:Ht.height} m \xB7 ${Ht.level}</span></div>
 <p>${nn?bd:ve?Pd:Oe?"W \u51B2\u523A\uFF0CA / D \u79FB\u52A8\uFF0C\u7A7A\u683C\u8DF3\u8DC3\u6216\u7FFB\u8D8A\u3002S \u6ED1\u94F2\uFF0C\u98DE\u964D\u65F6\u7B49\u63D0\u793A\u53D8\u9752\u518D\u6309 S \u7FFB\u6EDA\u3002\u5931\u8BEF\u9000\u56DE\u672C\u6BB5\u8D77\u70B9\uFF0C\u8BA1\u65F6\u7EE7\u7EED\u3002":pe?"A / D \u8F6C\u5411\uFF0CW \u4FEF\u51B2\uFF0CS \u62AC\u5934\u3002\u8FDB\u5165\u7EFF\u8272\u9AD8\u5EA6\u533A\u6309\u7A7A\u683C\u5F00\u4F1E\uFF0C\u4F1E\u4E0B W \u52A0\u901F\u3001S \u51CF\u901F\u3002":"\u6309 A / D \u8BA9\u6307\u9488\u4FDD\u6301\u5C45\u4E2D\u3002\u62C9\u7EF3\u524D\u6309\u4F4F\u7A7A\u683C\u6536\u8EAB\u7FFB\u8F6C\uFF0C\u677E\u5F00\u5C55\u4F53\u3002"}</p>
 ${vi(Pe("home","\u8FD4\u56DE\u9996\u9875"),Pe("retry","\u91CD\u65B0\u5F00\u59CB"),Pe("close","\u7EE7\u7EED",!0))}`))}function YM(){let t=r=>5+52*(1-r/Ht.height),n=Mr.map((r,s)=>s%7===0||s===Mr.length-1?(s===0?"M":"L")+(460*s/pt.n).toFixed(1)+" "+t(r).toFixed(1):"").join(""),i=(ve?[pt.opened,pt.brake].filter(Boolean):pe?[pt.opened].filter(Boolean):[pt.firstPull,pt.firstBottom,pt.second]).map((r,s)=>{let o=r/pt.t*460,a=t(Mr[Math.round(r/ut)]);return`<circle cx="${o}" cy="${a}" r="3.6" fill="${ri||s===1?"#ff6422":"white"}"/>`}).join("");return`<div class="graphTitle">\u9AD8\u5EA6\u8F68\u8FF9 <span>\u70B9\u51FB\u66F2\u7EBF\u5B9A\u4F4D\u56DE\u653E</span></div>
 <button id="profile" title="\u70B9\u51FB\u4EFB\u610F\u4F4D\u7F6E\uFF0C\u4ECE\u8BE5\u65F6\u523B\u5F00\u59CB\u6162\u653E" aria-label="\u5B9A\u4F4D\u56DE\u653E">
 <svg viewBox="0 0 460 64" preserveAspectRatio="none">
 <defs><linearGradient id="under" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ff6a29" stop-opacity=".42"/><stop offset="1" stop-color="#ff6a29" stop-opacity="0"/></linearGradient></defs>
 <path d="M0 7H460M0 32H460M0 57H460" fill="none" stroke="#ffffff28" stroke-dasharray="3 4"/>
 <path d="${n}L460 64H0Z" fill="url(#under)"/>
 <path d="${n}" stroke="#ff6829" stroke-width="2" stroke-linejoin="round" fill="none"/>${i}</svg>
 <span hidden></span></button>`}function z0(){if(pn="results",nn){xi("MOTOCROSS  /  TIME TRIAL",Ht.name+" \xB7 "+(pt.won?"\u51B2\u7EBF\u5B8C\u6210":"\u6311\u6218\u8D85\u65F6"),Ad(pt,Ha,_r)+vi(Pe("home","\u8FD4\u56DE\u9996\u9875"),Pe("replay","\u56DE\u653E",!1,"replay"),Pe("retry","\u518D\u9A91\u4E00\u6B21",!0)),!1);return}if(Oe){xi("PARKOUR  /  TIME TRIAL",Ht.name+" \xB7 "+(pt.won?"\u51B2\u7EBF\u5B8C\u6210":"\u6311\u6218\u8D85\u65F6"),jd(pt,Ha,_r)+vi(Pe("home","\u8FD4\u56DE\u9996\u9875"),Pe("replay","\u56DE\u653E",!1,"replay"),Pe("retry","\u518D\u8DD1\u4E00\u6B21",!0)),!1);return}let e=ve?Qh(pt):pe?bu(pt):kh(pt),{launch:t,balance:n,form:i,points:r,grade:s}=e,o=[["\u6700\u9AD8\u901F\u5EA6",pt.peakV,"km/h"],["\u6700\u5927\u8FC7\u8F7D",pt.peakG,"G"],["\u81EA\u7531\u843D\u4F53",pt.firstPull,"s"],["\u6700\u4F4E\u79BB\u6C34",pt.low,"m"]],a=[["\u8D77\u8DF3\u65F6\u673A",t,300],["\u7A7A\u4E2D\u5E73\u8861",n,450],[pt.flip?"\u7FFB\u8F6C \xD7 "+pt.flip:"\u5C55\u4F53\u59FF\u6001",i,250]],l=t<240?"\u8D77\u8DF3\u65F6\u7B49\u6307\u9488\u8FDB\u5165\u6A59\u8272\u533A\u518D\u677E\u5F00\u7A7A\u683C\u3002":n<360?"\u6307\u9488\u504F\u5411\u53F3\u4FA7\u65F6\u8F7B\u6309 A\uFF0C\u504F\u5411\u5DE6\u4FA7\u65F6\u8F7B\u6309 D\uFF0C\u5C3D\u91CF\u7559\u5728\u7EFF\u8272\u533A\u3002":i<190?"\u8D77\u8DF3\u540E\u518D\u6309\u7A7A\u683C\u7FFB\u8F6C\uFF0C\u63D0\u524D\u677E\u5F00\uFF0C\u5728\u62C9\u7EF3\u65F6\u6070\u597D\u8F6C\u6EE1\u6574\u5468\u3002":"\u8D77\u8DF3\u548C\u59FF\u6001\u63A7\u5236\u90FD\u5F88\u51FA\u8272\uFF0C\u8BD5\u8BD5\u66F4\u5F3A\u7684\u4FA7\u98CE\u3002";pe&&({info:o,meters:a,tip:l}=ip(pt,e)),ve&&({info:o,meters:a,tip:l}=Fd(pt,e)),xi(ve?"SKYDIVE REPORT":pe?"FLIGHT REPORT":"JUMP REPORT",Ht.name+" \xB7 "+(ri?pt.reason:"\u6311\u6218\u5B8C\u6210"),`
 <div class="total"><strong>${r}</strong><span>/ 1000<small>${Ha?"\u4E2A\u4EBA\u65B0\u7EAA\u5F55"+(_r?"  +"+(r-_r):""):"\u4E2A\u4EBA\u6700\u4F73  "+_r}</small></span><em>${s}</em></div>
 <div class="results">${o.map(([f,p,g])=>`<div>${f}<strong>${ri?p:p.toFixed(1)} <small>${g}</small></strong></div>`).join("")}</div>
 ${a.map(([f,p,g])=>`<div class="row scoreline">${f}<div class="bar"><i style="width:${100*p/g}%"></i></div><b>${p}</b></div>`).join("")}
 ${YM()}<p>${l}</p>
 ${vi(Pe("home","\u8FD4\u56DE\u9996\u9875"),Pe("replay","\u56DE\u653E",!1,"replay"),Pe("retry",pe?"\u518D\u98DE\u4E00\u6B21":"\u518D\u8DF3\u4E00\u6B21",!0))}`,!1);let c=oe("profile"),h=c.querySelector("span"),u=f=>Mt((f.clientX-c.getBoundingClientRect().left)/c.clientWidth);c.onpointermove=f=>{let p=u(f);h.hidden=!1,h.style.left=p*100+"%",h.textContent=(pt.t*p).toFixed(2)+" s  \xB7  "+Mr[Math.round(p*pt.n)].toFixed(1)+" m"},c.onpointerleave=()=>h.hidden=!0,c.onclick=f=>cd(f.detail?pt.t*u(f):ri?Math.max(0,(pt.opened||pt.t)-1):pt.firstBottom)}async function B0(e=null){if(!Vr){Vr=!0,$a(),Za(),Ae("loadingText",ve?"\u6B63\u5728\u8F7D\u5165\u8DF3\u533A":Dn?"\u6B63\u5728\u8F7D\u5165\u8D5B\u9053":"\u6B63\u5728\u8F7D\u5165\u5CE1\u8C37"),oe("loading").hidden=!1;try{e?Ht=(Oe&&!e.version?ll:Oi)[e.site]:Dn&&(Ht=Oi[Ye.site]),Ae("place",Ht.name),rp(Ht),ve&&Ld(Ht),pe&&(oe("gates").hidden=!1,Ae("deployLabel","\u5F00\u4F1E")),Oe&&Kd(Ht),nn&&wd(Ht),Ki??=new Ah(oe("world")),await Ki.load(Ht,ce),_i=0,Ch=0,Ga=0,e?(id=!0,On=e,cd()):(Bi=ce.cam,qn=[],On=null,en=[],id=!1,Dn?(pt=nn?Wh(Ht):uu(Ht),ji("ready")):ve?(pt=jh(Ht,Ye.count%97),ji("ready")):(pt=pe?_u(Ht,Ye.count%97):Bo(Ht,0,Ye.count%97),pt.load=1,Ae("action",pe?"\u5F00\u59CB\u6ED1\u7FD4":"\u6309\u4F4F\u84C4\u529B"),pe||Ae("readyHint","\u6307\u9488\u8FDB\u5165\u6A59\u8272\u533A\u65F6\u677E\u5F00\u8D77\u8DF3"),ji("ready"),pe||(oe("target").style.left=(Ht.target-Ht.margin)*100+"%",oe("target").style.width=Ht.margin*200+"%"))),hd()}catch(t){console.error(t),Ya(),pn="error",xi("RENDERER","\u573A\u666F\u8F7D\u5165\u5931\u8D25","<p>\u8BF7\u786E\u8BA4\u7CFB\u7EDF\u652F\u6301 WebGL 2\uFF0C\u5E76\u4FDD\u7559\u5B8C\u6574\u7684\u5E94\u7528\u8D44\u6E90\u3002\u53EF\u5728\u6E38\u620F\u8BBE\u7F6E\u4E2D\u964D\u4F4E\u753B\u9762\u7CBE\u5EA6\u540E\u91CD\u8BD5\u3002</p>"+vi(Pe("close","\u8FD4\u56DE",!0)))}finally{Vr=!1,oe("loading").hidden=!0}}}function ZM(){!Lo||pn||ye!=="ready"||(Lo=!1,pt=Bo(Ht,ko(Ht,Gr),Ye.count%97),Gr=0,_i=0,Mr=[pt.height],ji("fly"),Ee.tone(224,49,.5,.75),Ms(pt.accuracy===1?"\u5B8C\u7F8E\u8D77\u8DF3":pt.power<Ht.target?"\u8D77\u8DF3\u504F\u8F7B":"\u8D77\u8DF3\u504F\u91CD",1.25))}function Ms(e,t){Wa=e,Rh=pt.t+t}function Va(){On={...nn?rl(pt):Oe?Cs(pt):ve?Qh(pt):pe?bu(pt):kh(pt),site:Ye.site,seed:pt.seed,power:pt.power,date:Date.now(),actions:qn},_r=Ye.best[Ye.site],Ha=Dn?pt.won&&(!_r||On.time<_r):(!ri||pt.landed)&&On.points>_r,Ye.count++,Ha&&(Ye.best[Ye.site]=Dn?On.time:On.points),Ye.logs.unshift(On),Ye.logs.length=Math.min(30,Ye.logs.length),qa(),Dn&&!pt.won||ri&&!pt.landed?Ee.tone(230,82,.35,.63):Ee.finish(),z0()}function cd(e=0){$a(),ji("replay"),Bi=2,_i=0,en=[],yi=e;let t=nn?Wh(Ht):Oe?uu(Ht):ve?jh(Ht,On.seed):pe?_u(Ht,On.seed):Bo(Ht,On.power,On.seed),n=0,i=0,r=0,s=!1,o=!1;for(;!t.end;)en.push({...t}),On.actions[n]?.[0]===t.n&&([,i,r,s,o]=On.actions[n++]),nn?Xh(t,i,r,s):Oe?gu(t,i,r,s,o):ve?zo(t,i,r,s):pe?Mu(t,i,r,s):ja(t,i,r);en.push({...t}),oe("scrub").step=Dn?"any":".01",oe("scrub").max=t.t,Ji=!0,_s=.5,Do()}function Do(){oe("replay").firstElementChild.innerHTML=ln(Ji?"pause":"play"),Ae("rate",_s+"\xD7")}function ad(){if(id){let e=Oe&&!Ht.version;Ya(),od(e);return}ji("fly"),z0()}function V0(){pn==="results"?Ya():$a()}function $M(){Xa?Xa.postMessage({full:!0}):document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}function zr(e,t){if(!Vr)switch(Ee.begin(),e!=="sound"&&Ee.tone(480,290,.09,.091),e){case"start":case"retry":B0();break;case"guide":qM();break;case"close":V0();break;case"settings":sd();break;case"history":od();break;case"legacy":od(!0);break;case"historyReplay":B0((+t.dataset.old?ce.parkourV1:Ye).logs[Number(t.dataset.id)]);break;case"sound":ce.mute=!ce.mute,rd(),qa();break;case"option":{let{key:n,id:i}=t.dataset;ce[n]=typeof ce[n]=="boolean"?!!+i:+i,rd(),qa(),sd();break}case"full":$M();break;case"prev":Io(Ye.site-1);break;case"next":Io(Ye.site+1);break;case"sport":ld(+t.dataset.id);break;case"site":Io(+t.dataset.id);break;case"home":Ya();break;case"back":ye==="replay"?ad():ye==="ready"?Ya():Ph();break;case"pause":Ph();break;case"camera":Bi=(Bi+1)%3,_i=0;break;case"replay":cd();break;case"play":yi>=+oe("scrub").max&&(yi=0),Ji=!Ji,Do();break;case"rate":_s=_s>=2?.25:_s*2,Do();break;case"endReplay":ad();break}}document.addEventListener("click",e=>{let t=e.target.closest("[data-action]");t&&(t.blur(),zr(t.dataset.action,t)),e.target===oe("modal")&&pn!=="results"&&$a()});oe("scrub").oninput=e=>{let t=+e.target.value;yi=Dn&&en.at(-1).t-t<1e-6?en.at(-1).t:t,Ji=!1,Do()};function Lh(e,t){if(!(pn||Vr)){if(nn&&e==="KeyW"&&t&&ye==="ready"&&(Ee.begin(),_i=0,ji("fly")),Dn&&e==="Space"&&ye==="ready"){t&&(Ee.begin(),Ee.tone(412,824,.18,.26),_i=0,ji("fly"));return}if(ri&&e==="Space"&&ye==="ready"){t&&(Ee.begin(),Ee.tone(160,65,.22,.44),_i=0,Mr=[pt.height],ji("fly"));return}if(e==="Space"&&ye==="ready"){t?(Ee.begin(),Lo=!0,Gr=0):ZM();return}if(ye==="fly"){t?qe.add(e):qe.delete(e),ve&&t&&(tn=Dd(pt,e,tn,Ms)),Dn&&e==="Space"&&t&&(tn=!0),Oe&&e==="KeyS"&&t&&(Ih=!0),pe&&e==="Space"&&t&&!pt.opened&&(Ho(pt)?tn=!0:Ms("\u9AD8\u5EA6\u8FC7\u9AD8\u3000\u5148\u7A7F\u8D8A\u822A\u73AF",1.15));for(let[n,i]of nn?qh:Oe?xu:ve?[...ml,...eu]:pe?ml:[["left","KeyA"],["right","KeyD"],["tuck","Space"]])oe(n).classList.toggle("held",qe.has(i))}}}for(let[e,t]of[...eu,...qh,...xu,...ml,["launch","Space"],["left","KeyA"],["right","KeyD"],["tuck","Space"]]){let n=oe(e);n.onpointerdown=i=>{i.preventDefault(),n.setPointerCapture(i.pointerId),Lh(t,!0)},n.onpointerup=()=>Lh(t,!1),n.onpointercancel=Za}oe("hud").onpointerdown=e=>{!pn&&!e.target.closest("button,input")&&(Po={x:e.clientX,orbit:_i},oe("hud").setPointerCapture(e.pointerId))};oe("hud").onpointermove=e=>{Po&&(_i=Po.orbit+5*(e.clientX-Po.x)/innerWidth)};oe("hud").onlostpointercapture=()=>Po=null;var G0={ArrowUp:"KeyW",ArrowDown:"KeyS",ArrowLeft:"KeyA",ArrowRight:"KeyD"};window.addEventListener("keydown",e=>{if(e.metaKey||e.ctrlKey||e.altKey||Vr||!(e.target instanceof Element))return;let t=G0[e.code]||e.code;if(e.repeat){t==="Space"&&e.preventDefault();return}if(t==="Escape"){pn?V0():ye==="replay"?ad():Ph();return}if(!((t==="Space"||t==="Enter")&&e.target.closest("button"))){if(t==="KeyF"||t==="KeyM"){zr(t==="KeyF"?"full":"sound"),pn==="settings"&&sd();return}if(pn){t==="Enter"&&pn==="results"&&zr("retry");return}t==="Space"&&e.preventDefault(),ye==="home"?(/^Digit[1-5]$/.test(t)&&ld(Number(t.at(-1))-1),(t==="KeyA"||t==="KeyD")&&zr(t==="KeyA"?"prev":"next"),(t==="Enter"||t==="Space")&&zr("start")):t==="KeyC"?zr("camera"):ye==="replay"?t==="Space"&&zr("play"):t==="KeyR"?zr("retry"):Lh(t,!0)}});window.addEventListener("keyup",e=>Lh(G0[e.code]||e.code,!1));window.addEventListener("blur",()=>{Za(),Ph(),ye==="replay"&&(Ji=!1,Do())});window.addEventListener("resize",()=>{Ki?.site&&(Ki.resize(ce.quality),ye!=="home"&&hd())});function KM(){let e=+qe.has("KeyD")-qe.has("KeyA"),t=+qe.has("KeyW")-qe.has("KeyS"),n=qn.at(-1),i=pt.gate,r=pt.hit,s=pt.opened;if((!n||n[1]!==e||n[2]!==t||n[3]!==tn)&&qn.push([pt.n,e,t,tn]),Mu(pt,e,t,tn),tn=!1,Mr.push(pt.height),pt.gate>i&&!pt.opened){let o=pt.hit>r;Ms(o?"\u7A7F\u73AF\u6210\u529F\u3000"+pt.hit+" / "+Ht.gates.length:"\u9519\u8FC7\u822A\u73AF",1.24),o?(Ee.tone(548,625,.15,.36),Ee.tone(822,880,.13,.45,.115)):Ee.tone(220,125,.16,.33)}!s&&pt.opened&&(Ee.tone(194,36,.58,1.4),Ee.tone(68,56,.38,.44,.64)),pt.end&&Va()}function JM(){if(nn){let r=+qe.has("KeyD")-qe.has("KeyA"),s=+qe.has("KeyW")-qe.has("KeyS"),o=qn.at(-1),{faults:a,jumps:l,next:c,sector:h}=pt;(!o||o[1]!==r||o[2]!==s||o[3]!==tn)&&qn.push([pt.n,r,s,tn]),Xh(pt,r,s,tn),tn=!1,a!==pt.faults?Ee.tone(146,38,.46,.54):l!==pt.jumps?(Ee.footfall(!1),Ee.tone(98,40,.43,.23)):c!==pt.next&&pt.air?Ee.tone(160,362,.085,.18):h!==pt.sector&&Ee.tone(630,960,.16,.23),pt.end&&Va();return}if(Oe){let r=+qe.has("KeyD")-qe.has("KeyA"),s=Ih||qe.has("KeyS"),o=qe.has("KeyW"),a=qn.at(-1),l=Math.floor(pt.steps);(!a||a[1]!==r||a[2]!==s||a[3]!==tn||a[4]!==o)&&qn.push([pt.n,r,s,tn,o]),gu(pt,r,s,tn,o),tn=Ih=!1,Qd(Ee,pt,l),pt.end&&Va();return}if(ve){let r=+qe.has("KeyD")-qe.has("KeyA"),s=+qe.has("KeyW")-qe.has("KeyS"),o=qn.at(-1);(!o||o[1]!==r||o[2]!==s||o[3]!==tn)&&qn.push([pt.n,r,s,tn]),Ud(pt,r,s,tn,Ee,Ms),tn=!1,Mr.push(pt.height),pt.end&&Va();return}if(pe){KM();return}let e=+qe.has("KeyD")-qe.has("KeyA"),t=qe.has("Space");(!qn.length||qn.at(-1)[1]!==e||qn.at(-1)[2]!==t)&&qn.push([pt.n,e,t]);let n=pt.locked,i=pt.bounces;ja(pt,e,t),Mr.push(pt.height),pt.locked&&!n&&(Ee.tone(135,33,.45,.84),Ms(pt.flip&&pt.turnQuality>.72?"\u6F02\u4EAE\u5C55\u4F53 \xB7 "+pt.flip+" \u5468":"\u5F39\u529B\u7EF3\u53D7\u529B",1.26)),pt.bounces>i&&(Ee.tone(55,125,.3,.8),Ms("\u56DE\u5F39 \xB7 "+pt.height.toFixed(1)+" m",1.3)),pt.end&&Va()}function hd(){if(!Ki||ye==="home")return;let e=pt;if(ye==="replay"){let h=yi===en.at(-1).t?en.length-1:yi/ut,u=Math.min(Math.floor(h),en.length-1);if(e={...en[u]},en[u+1]&&(!Oe||en[u+1].d>=e.d))for(let f of["d","v",...gd,"air","trim","offset","steer","rpm","impact","slide","steps","x","y","z","vy","roll","turn","tuck","speed","load","t","stretch","height","yaw","gamma","opening","dist","vx","vz","wind","pitch","flare"])f in e&&!(Oe&&f==="y"&&e.floor!==en[u+1].floor)&&(e[f]=ct(e[f],en[u+1][f],h-u));if(ve&&en[u+1]){let f=en[u].spin,p=en[u+1].spin-f;e.spin=f+Math.atan2(Math.sin(p),Math.cos(p))*(h-u)}oe("scrub").value=yi,Ae("clock",yi.toFixed(1)+" / "+en.at(-1).t.toFixed(1)+" s")}let{height:t,speed:n,load:i,t:r,vy:s,locked:o,roll:a,bounces:l}=e;if(nn){let h=ye==="replay"?Ji?Dh*_s*.5:0:Dh*.5;Ki.draw(e,Bi,Ga,0,ce.motion,_i,h),Ae("cam",nd[Bi]),Td(e,ye);return}if(Oe){Ki.draw(e,Bi,Ga,0,ce.motion,_i),Ae("cam",Bi===2?"\u4FA7\u8DDF\u89C6\u89D2":nd[Bi]),Jd(e,ye);return}let c=ri?0:ko(Ht,Gr);if(Ki.draw(e,Bi,Ga,c,ce.motion,_i),Ae("cam",nd[Bi]),Ae("speed",Math.round(n)),Ae("altitude",t.toFixed(1)),Ae("load",pe?(Math.hypot(e.vx,e.vz)/-e.vy).toFixed(1):i.toFixed(1)),Ae("time",r.toFixed(2)),oe("ruler").firstElementChild.style.top=Mt(1-t/Ht.height)*100+"%",ve){Nd(e,ye,Wa,Rh);return}if(pe){sp(e,ye,Wa,Rh);return}if(Ae("phase",ye==="replay"?"\u7CBE\u5F69\u56DE\u653E":ye==="ready"?"\u51C6\u5907\u8D77\u8DF3":o?s>0?"\u7EF3\u7D22\u56DE\u5F39":l?"\u518D\u6B21\u4E0B\u843D":"\u7EF3\u7D22\u62C9\u4F38":"\u81EA\u7531\u843D\u4F53"),ye==="ready"&&(oe("needle").style.left=c*100+"%",Ae("action",Lo?"\u677E\u5F00\u8D77\u8DF3":"\u6309\u4F4F\u84C4\u529B")),ye==="fly"){oe("pointer").style.left=Mt(.5+a*.46)*100+"%",oe("tuckbox").hidden=o;let h=e.turn/(2*Math.PI);Ae("trick",o?"\u5E73\u8861\u5F97\u5206  "+Math.round(e.balance*450)+" / 450":h>.02?"\u7FFB\u8F6C  "+h.toFixed(2)+" \u5468":"\u4FA7\u98CE  "+Math.abs(Ht.wind)+" m/s  "+(Ht.wind>0?"\u2192":"\u2190")),Ae("toast",r<Rh?Wa:"")}}var O0=0,Dh=1/60;function H0(e){requestAnimationFrame(H0);let t=Math.min(.1,(e-O0)*.001);if(O0=e,Ee.tick(ye==="replay"?en[Math.floor(yi/ut)]:pt,ye,pn||Vr||ye==="replay"&&!Ji),!(pn||Vr||ye==="home")){if(Dh=ct(Dh,Mt(t,1/180,1/24),.18),Ga+=t,ye==="ready"&&Lo){let n=Math.abs(ko(Ht,Gr)-Ht.target)<=Ht.margin;Gr+=t,!n&&Math.abs(ko(Ht,Gr)-Ht.target)<=Ht.margin&&Ee.tone(740,810,.1,.093)}if(ye==="fly")for(Ch+=t;Ch>=ut&&!pt.end;)JM(),Ch-=ut;ye==="replay"&&Ji&&(yi=Math.min(en.at(-1).t,yi+t*_s),yi>=en.at(-1).t&&(Ji=!1,Do())),hd()}}requestAnimationFrame(H0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
