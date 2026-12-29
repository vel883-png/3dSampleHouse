/* Courtyard House exterior — illustrative normalized reconstruction.
   No original photographs, drawings, exact measurements or location data are included. */
(() => {
'use strict';
const canvas=document.getElementById('scene'),$=id=>document.getElementById(id);
const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});
const ctx=gl?null:canvas.getContext('2d',{alpha:false});
if(!gl&&!ctx){$('fallback').style.display='grid';return;}
const V=[],PI=Math.PI,TAU=2*PI;
const palette={
 white:[.79,.77,.70],edge:[.93,.91,.85],plaster:[.88,.85,.77],wall:[.76,.75,.69],
 concrete:[.52,.52,.49],dark:[.19,.21,.22],wood:[.69,.47,.24],yellow:[.78,.57,.24],
 glass:[.27,.38,.40],soil:[.62,.51,.37],road:[.49,.49,.45],grass:[.37,.45,.27],
 curb:[.70,.68,.63],metal:[.65,.66,.63],water:[.17,.47,.49],
 lightgrass:[.46,.53,.31],dirt:[.58,.46,.32],leaf1:[.26,.42,.23],leaf2:[.34,.52,.28],leaf3:[.45,.54,.29],trunk:[.38,.28,.18]
};
const mat=(name,type=0)=>[...palette[name],type];
const M={wall:mat('white'),edge:mat('edge'),plaster:mat('plaster'),concrete:mat('concrete',1),dark:mat('dark',1),wood:mat('wood',6),yellow:mat('yellow',6),glass:mat('glass',5),soil:mat('soil',3),road:mat('road',2),grass:mat('grass',4),curb:mat('curb',1),metal:mat('metal',6),water:mat('water',5),lightgrass:mat('lightgrass',4),dirt:mat('dirt',3),leaf1:mat('leaf1',4),leaf2:mat('leaf2',4),leaf3:mat('leaf3',4),trunk:mat('trunk',6)};
let rng=12349;
function rand(){rng=(rng*1664525+1013904223)>>>0;return rng/4294967296}
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>{let d=Math.hypot(...a)||1;return a.map(x=>x/d)};
function tri(a,b,c,material,n){n=n||norm(cross(sub(b,a),sub(c,a)));for(let p of [a,b,c])V.push(...p,...n,...material)}
function quad(a,b,c,d,m,n){tri(a,b,c,m,n);tri(a,c,d,m,n)}
function box(x,y,z,w,h,d,m){let a=x-w/2,b=x+w/2,c=y-h/2,e=y+h/2,f=z-d/2,g=z+d/2;
 quad([a,c,f],[b,c,f],[b,e,f],[a,e,f],m,[0,0,-1]);
 quad([b,c,g],[a,c,g],[a,e,g],[b,e,g],m,[0,0,1]);
 quad([a,c,g],[a,c,f],[a,e,f],[a,e,g],m,[-1,0,0]);
 quad([b,c,f],[b,c,g],[b,e,g],[b,e,f],m,[1,0,0]);
 quad([a,e,f],[b,e,f],[b,e,g],[a,e,g],m,[0,1,0]);
 quad([a,c,g],[b,c,g],[b,c,f],[a,c,f],m,[0,-1,0]);}
function wall(x,z,w,d,y0,y1,m=M.wall){box(x,(y0+y1)/2,z,w,y1-y0,d,m)}
function slab(x,z,w,d,y,m=M.edge,h=.22){box(x,y,z,w,h,d,m)}
function railX(x,z,w,y,h=.52,m=M.plaster){wall(x,z,w,.15,y,y+h,m)}
function railZ(x,z,d,y,h=.52,m=M.plaster){wall(x,z,.15,d,y,y+h,m)}
function column(x,z,y0,y1,m=M.concrete,w=.32){wall(x,z,w,w,y0,y1,m)}
function sideWindowX(x,y,z,w,h,face=-1){
 const off=.012*face; // Window on an east/west wall, spread along z.
 box(x+off,y,z,.06,h,w,M.dark);box(x+off+face*.026,y,z,.05,h-.11,w-.11,M.glass);
 for(let k of [-1,1])box(x+off+face*.055,y,z+k*(w/2-.022),.075,h,.05,M.wood)
 for(let k of [-1,1])box(x+off+face*.055,y+k*(h/2-.022),z,.075,.05,w,M.wood);
 box(x+off+face*.055,y,z,.075,h,.055,M.wood);
}
function frontWindow(x,y,z,w,h,face=-1){
 box(x,y,z+face*.015,w,h,.065,M.dark);box(x,y,z+face*.04,w-.10,h-.10,.04,M.glass);
 for(let k of [-1,1])box(x+k*(w/2-.023),y,z+face*.065,.045,h,.075,M.wood)
 for(let k of [-1,1])box(x,y+k*(h/2-.023),z+face*.065,w,.045,.075,M.wood);
 box(x,y,z+face*.065,.05,h,.075,M.wood);
}
// North and south roads extend west; the east road extends north past the north junction.
box(-5,-.31,-4.5,65,.55,65,M.grass);
// Natural-grade vacant land on either side and beyond the southern road.
box(-23.4,-.013,.20,28.5,.035,20.8,M.soil);
box(19.6,-.013,.25,14.7,.035,20.8,M.soil);
box(-9.3,-.013,18.4,55.6,.035,13.5,M.soil);
box(-7.0,-.013,-24.0,60.5,.035,25.0,M.soil);
box(0,-.045,0,16.10,.12,14.90,M.soil);
const rise=0;
// Illustrative vacant housing sites; no claim of a surveyed subdivision or actual dimensions.
const siteGroups=[
 {name:'north',x0:-8.05,x1:8.02,z0:-21.50,z1:-11.72,axis:'x',n:3},
 {name:'northExtensionWest',x0:-.50,x1:8.02,z0:-34.50,z1:-21.78,axis:'z',n:3},
 {name:'northExtensionEast',x0:12.52,x1:22.55,z0:-34.50,z1:-11.72,axis:'z',n:5},
 {name:'northwest',x0:-33.0,x1:-8.05,z0:-21.50,z1:-11.72,axis:'x',n:5},
 {name:'east',x0:12.52,x1:22.55,z0:-11.32,z1:11.32,axis:'z',n:4},
 {name:'south',x0:-8.05,x1:12.20,z0:11.72,z1:22.10,axis:'x',n:4},
 {name:'southwest',x0:-33.0,x1:-8.05,z0:11.72,z1:22.10,axis:'x',n:5},
 {name:'westNorth',x0:-33.0,x1:-8.30,z0:-7.44,z1:-.12,axis:'x',n:5},
 {name:'westSouth',x0:-33.0,x1:-8.30,z0:.12,z1:7.44,axis:'x',n:5}
];
const landA=[.66,.54,.37,3],landB=[.61,.50,.35,3],surveyLine=[.83,.80,.70,1],surveyStone=[.88,.86,.79,1];
function markSite(x0,x1,z0,z1,k){
 let x=(x0+x1)/2,z=(z0+z1)/2,w=x1-x0,d=z1-z0;
 box(x,.005,z,w,.036,d,k%2?landB:landA);
 for(let zz of [z0,z1])box(x,.028,zz,w,.028,.075,surveyLine);
 for(let xx of [x0,x1])box(xx,.028,z,.075,.028,d,surveyLine);
 for(let xx of [x0,x1])for(let zz of [z0,z1])box(xx,.15,zz,.13,.30,.13,surveyStone);
}
for(let g of siteGroups){for(let k=0;k<g.n;k++){let x0=g.x0,x1=g.x1,z0=g.z0,z1=g.z1;
 if(g.axis==='x'){x0=g.x0+(g.x1-g.x0)*k/g.n;x1=g.x0+(g.x1-g.x0)*(k+1)/g.n;}
 else{z0=g.z0+(g.z1-g.z0)*k/g.n;z1=g.z0+(g.z1-g.z0)*(k+1)/g.n;}
 markSite(x0,x1,z0,z1,k);
}}

box(-12.4,.015,-9.55,49.2,.065,3.65,M.road);
box(10.18,.015,-12.5625,3.8,.065,47.875,M.road);
box(-12.4,.015,9.55,49.2,.065,3.65,M.road);
for(let [x,z,w,d] of [[8.20,-23.96,.20,25.1],[12.22,-23.96,.20,25.1],[-22.65,-7.85,28.7,.35],[-22.65,-11.43,28.7,.18],[-22.65,7.85,28.7,.35],[-22.65,11.43,28.7,.18],[0,-7.85,16.6,.35],[8.45,0,.30,15.4],[0,7.85,16.6,.35],[0,-11.43,16.6,.18],[12.19,0,.18,15.4],[0,11.43,16.6,.18]])box(x,.058,z,w,.10,d,M.curb);
// Road surface joints are illustrative, not signs of exact actual paving.
for(let z of [-9.55,9.55])for(let i=-35;i<=11;i+=3)box(i,.053,z,1.0,.003,.035,mat('curb'));
for(let z=-35;z<=8;z+=3)box(10.18,.053,z,.035,.003,1.0,mat('curb'));
// Road and vacant land share natural grade; only original house floor and steps remain raised.
const raisedStart=V.length;
box(0,.035,0,10.7,.15,10.5,M.concrete);
box(0,.047,-6.25,6.7,.11,2.3,M.dirt);
// Plot boundary: low concrete walls and open north entrance.
const B=8.05,D=7.45;
wall(-B,0,.22,14.9,.04,.85,M.concrete);
wall(B,0,.22,14.9,.04,.76,M.concrete);
wall(0,D,16.3,.22,.04,.76,M.concrete);
for(let x of [-5.25,5.25]){wall(x,-D,5.5,.22,.04,.82,M.concrete);box(x,.91,-D,5.55,.15,.34,M.curb);}
for(let z=-6.8;z<7.15;z+=2.32){column(-B,z,.03,1.05,M.concrete,.29);column(B,z,.03,1.02,M.concrete,.29);}
for(let x=-7.8;x<=8.0;x+=2.22)column(x,D,.03,1.02,M.concrete,.27);
// Concrete corrugated temporary fencing around the north frontage, with a central access opening.
for(let side of [-1,1]){
 let xc=side*5.2;
 wall(xc,-D,5.1,.085,.78,1.32,M.metal);
 for(let i=0;i<21;i++)box(xc, .78+i*.026,-D-.055,5.1,.011,.035,M.metal);
}
// Two-storey white rendered concrete house, open construction-stage bays.
// Ground floor: separate side wings with recessed porch and central courtyard.
const xL=-4.85,xR=4.85,zN=-4.5,zS=4.8,y1=3.12,y2=6.18;
slab(0,.15,10.0,9.55,.18,M.concrete,.28);
// Outer side/back walls. Side and rear details are deliberately schematic.
wall(xL,.15,.28,9.4,.32,y1-.15); wall(xR,.15,.28,9.4,.32,y1-.15);
wall(0,zS,9.72,.28,.32,y1-.15);
wall(-3.65,zN,2.52,.28,.32,y1-.15);wall(3.65,zN,2.52,.28,.32,y1-.15);
wall(0,-2.59,4.6,.22,.32,y1-.15,M.plaster);
frontWindow(-3.69,1.77,zN-.15,1.57,1.18,-1);frontWindow(3.67,1.77,zN-.15,1.60,1.18,-1);
frontWindow(0,1.61,-2.73,1.55,2.28,-1);
for(let z of [-2.58,.18,2.83]){sideWindowX(xL-.15,1.78,z,1.46,1.30,-1);sideWindowX(xR+.15,1.78,z,1.66,1.36,1);}
for(let x of [-3.22,.05,3.2])frontWindow(x,1.76,zS+.15,1.43,1.30,1);
// Exposed portico columns, steps and projecting slabs.
// Knee-high masonry fountain, integrated along the western sit-out edge.
const fountainX=-2.24,fountainZ=-3.10;
wall(fountainX,fountainZ,.61,1.96,.32,.45,M.concrete);
wall(fountainX-.25,fountainZ,.11,1.96,.45,.74,M.concrete);
wall(fountainX+.25,fountainZ,.11,1.96,.45,.74,M.concrete);
for(let d of [-.925,.925])wall(fountainX,fountainZ+d,.61,.11,.45,.74,M.concrete);
slab(fountainX,fountainZ,.39,1.74,.455,M.dark,.030);
for(let d of [-.25,.25])slab(fountainX+d,fountainZ,.14,1.99,.76,M.edge,.055);
for(let d of [-.925,.925])slab(fountainX,fountainZ+d,.61,.14,.76,M.edge,.055);
for(let x of [-2.82,2.82]){column(x,-5.25,.30,y1-.12,M.concrete,.44);column(x,-3.83,.30,y1-.12,M.concrete,.34)}
for(let k=0;k<3;k++)slab(0,-6.12+k*.19,5.7,1.2-k*.27,.11+k*.10,M.concrete,.12);
slab(0,-3.15,5.85,5.40,y1,M.edge,.32);
slab(0,-5.08,6.0,2.45,y1,M.edge,.30);
slab(-3.66,.15,2.72,9.65,y1,M.edge,.29);slab(3.66,.15,2.72,9.65,y1,M.edge,.29);
slab(0,3.83,5.1,2.18,y1,M.edge,.29);
slab(0,-.78,5.0,1.05,y1,M.edge,.24);
// Keep a visible courtyard opening, not a source floor plan.
slab(-1.83,1.02,1.48,3.62,y1,M.edge,.25);slab(1.83,1.02,1.48,3.62,y1,M.edge,.25);
slab(0,2.37,2.10,.60,y1,M.edge,.22);
// First floor exterior wings with painted walls, deep balcony, open bays and pillars.
wall(xL,.15,.28,9.40,y1+.13,y2-.12);wall(xR,.15,.28,9.4,y1+.13,y2-.12);
wall(0,zS,9.7,.28,y1+.13,y2-.12);
wall(-3.63,zN,2.43,.26,y1+.13,y2-.12);wall(3.63,zN,2.43,.26,y1+.13,y2-.12);
frontWindow(-3.68,(y1+y2)/2,zN-.15,1.60,1.40,-1);frontWindow(3.70,(y1+y2)/2,zN-.15,1.5,1.35,-1);
wall(0,-2.65,4.50,.23,y1+.13,y2-.14,M.plaster);
frontWindow(0,4.61,-2.8,2.0,1.65,-1);
for(let z of [-2.65,.15,2.85]){sideWindowX(xL-.15,4.65,z,1.60,1.45,-1);sideWindowX(xR+.15,4.65,z,1.65,1.38,1)}
for(let x of [-3.15,0,3.18])frontWindow(x,4.67,zS+.15,1.55,1.44,1);
for(let x of [-2.8,2.8])column(x,-4.95,y1+.10,y2-.13,M.concrete,.42);
railX(0,-4.98,5.1,y1+.13,.45,M.plaster);
railZ(-2.64,-4.34,1.25,y1+.13,.45);railZ(2.64,-4.34,1.25,y1+.13,.45);
slab(0,-4.65,10.1,1.8,y2,M.edge,.28);
slab(-3.65,.25,2.80,9.75,y2,M.edge,.25);slab(3.65,.25,2.80,9.75,y2,M.edge,.25);
slab(0,-2.79,5.12,3.05,y2,M.edge,.26);
slab(0,3.53,5.16,2.65,y2,M.edge,.25);
slab(-1.85,.25,1.42,3.05,y2,M.edge,.25);slab(1.85,.25,1.42,3.05,y2,M.edge,.25);
// Architectural front vertical feature and secondary canopy.
wall(2.79,-4.52,.62,.58,.25,7.62,M.concrete);
wall(-2.82,-4.54,.34,.43,.25,6.46,M.concrete);
slab(0,-5.5,5.88,1.50,3.42,M.edge,.20);
slab(0,-4.80,6.15,1.85,6.25,M.edge,.20);
// Roof parapets and central open-to-sky rim; terrace stairs/headhouse.
railX(0,-5.12,10.10,y2+.11,.68,M.plaster);railX(0,4.98,10.10,y2+.11,.68,M.plaster);
railZ(-4.99,0,10.0,y2+.11,.68,M.plaster);railZ(4.99,0,10.0,y2+.11,.68,M.plaster);
railX(0,-1.22,2.16,y2+.11,.41);railX(0,1.66,2.16,y2+.11,.41);railZ(-1.12,.23,2.88,y2+.11,.41);railZ(1.12,.23,2.88,y2+.11,.41);
wall(.04,3.66,2.35,.22,y2+.13,8.02,M.plaster);wall(-1.12,3.15,.23,1.22,y2+.13,8.02,M.plaster);
wall(1.17,3.15,.23,1.22,y2+.13,8.02,M.plaster);wall(.02,2.56,2.32,.22,y2+.13,8.02,M.plaster);
slab(.02,3.14,2.62,1.52,8.06,M.edge,.22);frontWindow(.02,7.11,2.43,.82,1.32,-1);
wall(3.54,3.74,1.85,.25,y2+.13,7.76,M.plaster);wall(4.44,3.08,.25,1.55,y2+.13,7.76,M.plaster);
wall(2.66,3.08,.25,1.55,y2+.13,7.76,M.plaster);wall(3.54,2.34,1.85,.25,y2+.13,7.76,M.plaster);slab(3.55,3.05,2.02,1.82,7.82,M.edge,.18);
// Warm metal pergola framing on visible front terrace.
for(let x of [-2.15,2.12])for(let z of [-4.30,-2.58])column(x,z,y2+.12,7.74,M.yellow,.095);
for(let x of [-2.18,2.16])box(x,7.74,-3.43,.105,.12,1.92,M.yellow);
for(let z of [-4.34,-2.51])box(0,7.74,z,4.48,.12,.10,M.yellow);
for(let x=-2.08;x<2.18;x+=.36)box(x,7.75,-3.43,.065,.095,1.90,M.yellow);
// A secondary pergola behind and roof garden planters.
for(let x of [-4.18,-2.31])for(let z of [1.85,4.02])column(x,z,y2+.12,7.67,M.yellow,.075);
for(let z of [1.85,4.02])box(-3.24,7.67,z,2.01,.085,.085,M.yellow);
for(let x=-4.2;x<-2.25;x+=.28)box(x,7.68,2.93,.055,.075,2.28,M.yellow);
for(let x of [-3.46,-2.95,3.4])box(x,y2+.35,-.72,.8,.42,.65,M.concrete);
// East side pool shell. It is empty and shown as a construction-stage feature.
box(6.42,.05,.45,2.34,.20,5.84,M.concrete);
for(let x of [5.29,7.55])wall(x,.45,.27,5.84,.1,.63,M.concrete);
for(let z of [-2.34,3.26])wall(6.42,z,2.35,.24,.10,.63,M.concrete);
box(6.42,.21,.45,1.79,.06,5.28,mat('concrete',1));
for(let i=0;i<3;i++)box(6.42,.25+i*.11,-2.10+i*.30,1.68,.16,.3,M.concrete);
// Small construction details, limited to anonymous geometry.
for(let i=0;i<32;i++){let x=-6.9+rand()*1.3,z=-5.7+rand()*10.9;box(x,.09+rand()*.05,z,.17+rand()*.1,.10+rand()*.07,.15+rand()*.12,M.curb)}
for(let x of [-3.25,3.52]){box(x,.82,-5.79,.045,1.6,.045,M.wood);box(x,1.85,-5.79,.045,1.7,.045,M.wood)}
// All property and surrounding land use the natural ground datum.
for(let i=raisedStart+1;i<V.length;i+=10)V[i]+=rise;
// Scattered illustrative residences on selected western plots. They are not the user's house.
const homeWalls=[[.85,.82,.71,0],[.89,.81,.69,0],[.81,.85,.80,0],[.86,.83,.78,0]],homeTrim=[[.95,.94,.89,0],[.80,.52,.34,0],[.72,.70,.60,0],[.82,.76,.67,0]];
function neighbourhoodHouse(x,z,w,d,floors,look,style){
 const h=floors*2.44,W=homeWalls[style%4],T=homeTrim[style%4],front=z+look*d/2;
 // Flat-roofed residential volumes, distinct from the central courtyard house.
 slab(x,z,w+.36,d+.36,.12,M.concrete,.22);
 wall(x,z,w,d,.23,h+.23,W);
 slab(x,z,w+.26,d+.26,h+.30,T,.19);
 for(let y=1.47;y<h;y+=2.44){
   frontWindow(x-w*.22,y,front,.93,.82,look);frontWindow(x+w*.22,y,front,.82,.83,look);
   sideWindowX(x+w/2+.013,y,z-.76,.83,.79,1);sideWindowX(x+w/2+.013,y,z+.70,.83,.79,1);
   sideWindowX(x-w/2-.013,y,z,.94,.76,-1);
 }
 box(x+.63,1.09,front+look*.035,.69,1.73,.065,M.wood);
 // Small porch shade, entrance steps, and a restrained painted facade band.
 slab(x+.40,front+look*.34,1.68,.82,2.25,T,.15);
 column(x+.98,front+look*.63,.22,2.18,T,.13);
 for(let k=0;k<2;k++)slab(x+.42,front+look*(.51-k*.20),1.37,.45,.10+k*.10,M.concrete,.13);
 if(floors>1){slab(x,front+look*.38,w*.72,.70,2.58,T,.16);railX(x,front+look*.70,w*.72,2.65,.38,T);}
 if(style%3===1){ // roof edge parapet and small headroom
   wall(x,z+.0,w*.42,d*.35,h+.38,h+1.10,W);slab(x,z,w*.48,d*.40,h+1.13,T,.13);
 }
 railX(x,z+d*.48,w,h+.39,.30,T);railX(x,z-d*.48,w,h+.39,.30,T);
 railZ(x-w*.48,z,d,h+.39,.30,T);railZ(x+w*.48,z,d,h+.39,.30,T);
}
// Occupied lots separated by vacant lots, all at natural grade.
// Nearest north-facing western parcel left vacant.
neighbourhoodHouse(-25.5,-4.12,3.28,3.70,2,-1,1);
neighbourhoodHouse(-15.8,-16.35,3.55,4.10,1,1,2);
neighbourhoodHouse(-30.5,-16.10,3.35,3.75,1,1,3);
// Nearest southern western dwelling removed; its plot remains vacant.
neighbourhoodHouse(-30.5,4.02,3.35,3.45,1,1,2);
neighbourhoodHouse(-25.5,16.25,3.4,3.8,1,-1,1);
// Landscape context is generic. No trees on the western side of the house.
function cylinder(x,z,r1,r2,y0,y1,m,n=10){for(let i=0;i<n;i++){let a=i*TAU/n,b=(i+1)*TAU/n;let A=[x+r1*Math.cos(a),y0,z+r1*Math.sin(a)],B=[x+r1*Math.cos(b),y0,z+r1*Math.sin(b)],C=[x+r2*Math.cos(b),y1,z+r2*Math.sin(b)],D=[x+r2*Math.cos(a),y1,z+r2*Math.sin(a)];let nrm=norm([Math.cos((a+b)/2),(r1-r2)/(y1-y0),Math.sin((a+b)/2)]);quad(A,B,C,D,m,nrm);tri([x,y1,z],D,C,m,[0,1,0]);}}
function ellipsoid(x,y,z,rx,ry,rz,m,n=12,k=7){for(let j=0;j<k;j++){let p0=-PI/2+PI*j/k,p1=-PI/2+PI*(j+1)/k;for(let i=0;i<n;i++){let a0=TAU*i/n,a1=TAU*(i+1)/n;const p=(a,b)=>[x+rx*Math.cos(a)*Math.cos(b),y+ry*Math.sin(b),z+rz*Math.sin(a)*Math.cos(b)];let A=p(a0,p0),B=p(a1,p0),C=p(a1,p1),D=p(a0,p1);let mid=norm([(A[0]+B[0]+C[0]+D[0]-4*x)/rx,(A[1]+B[1]+C[1]+D[1]-4*y)/ry,(A[2]+B[2]+C[2]+D[2]-4*z)/rz]);quad(A,B,C,D,m,mid);}}}
function tree(x,z,h){cylinder(x,z,.12,.075,0,h*.75,M.trunk,9);for(let i=0;i<4;i++){let a=i*TAU/4+rand()*.5;ellipsoid(x+Math.cos(a)*h*.16,h*.73+rand()*.34,z+Math.sin(a)*h*.16,h*.30,h*.33,h*.27,[M.leaf1,M.leaf2,M.leaf3,M.leaf2][i]);}ellipsoid(x,h*.98,z,h*.31,h*.23,h*.29,M.leaf2)}
for(let i=4;i<8;i++){tree(-32+i*6.1,24.2+rand()*1.9,2.5+rand()*2.2)}
for(let i=1;i<6;i++)tree(25.0+rand()*1.1,-12+i*4.6,2.6+rand()*1.8);
// Low, scattered roadside plants beyond the north road; no tall trees or new buildings.
function roadsideShrub(x,z,h){
 cylinder(x,z,.035,.019,0,h*.58,M.trunk,7);
 for(let i=0;i<9;i++){
  const a=i*2.39996, spread=h*(.12+.26*rand());
  ellipsoid(x+Math.cos(a)*spread,h*(.35+.31*rand()),z+Math.sin(a)*spread,h*(.16+.11*rand()),h*(.20+.12*rand()),h*(.16+.11*rand()),[M.leaf1,M.leaf2,M.leaf3][i%3],7,4);
 }
 ellipsoid(x,h*.78,z,h*.20,h*.19,h*.19,M.leaf2,8,5);
}
for(let [x,z,h] of [[-10.0,-13.0,.62],[-5.5,-14.1,.78],[-2.5,-12.9,.72],[-.7,-15.0,.58],[1.8,-12.6,.71],[4.9,-14.6,.85],[7.3,-13.1,.59],[-21.0,-13.5,.62],[-27.0,-12.8,.77]])roadsideShrub(x,z,h);
const count=V.length/10;
function matmul(a,b){let o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
function look(eye,target){let z=norm(sub(eye,target)),x=norm(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1])}
function perspective(fov,a,n,f){let y=1/Math.tan(fov/2),x=y/a;return new Float32Array([x,0,0,0,0,y,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0])}
function ortho(l,r,b,t,n,f){return new Float32Array([2/(r-l),0,0,0,0,2/(t-b),0,0,0,0,-2/(f-n),0,-(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1])}
function program(v,f){let p=gl.createProgram();for(let [type,src] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(p,sh);}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p;}
const lightPos=[-24,35,-28],sun=norm(lightPos);
const lightVP=matmul(ortho(-27,27,-27,27,1,90),look(lightPos,[0,0,0]));
const vs=`#version 300 es
layout(location=0)in vec3 aPos;layout(location=1)in vec3 aNormal;layout(location=2)in vec3 aColor;layout(location=3)in float aType;
uniform mat4 uVP,uLight;out vec3 p,n,c;out float kind;out vec4 shadowPos;
void main(){p=aPos;n=aNormal;c=aColor;kind=aType;shadowPos=uLight*vec4(aPos,1.);gl_Position=uVP*vec4(aPos,1.);}`;
const fs=`#version 300 es
precision highp float;in vec3 p,n,c;in float kind;in vec4 shadowPos;uniform vec3 uSun,uEye;uniform sampler2D uShadow;out vec4 outputColor;
float hash(vec3 x){return fract(sin(dot(x,vec3(12.9898,78.233,37.127)))*43758.5453);}
float sh(vec3 N){vec3 uv=shadowPos.xyz/shadowPos.w*.5+.5;if(any(lessThan(uv,vec3(0)))||any(greaterThan(uv,vec3(1))))return 1.;float b=max(.0007,.0025*(1.-dot(N,uSun)));float vis=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){float d=texture(uShadow,uv.xy+vec2(float(i),float(j))/1536.).r;vis+=uv.z-b<=d?1.:.0;}return vis/9.;}
void main(){vec3 N=normalize(n);float sun=max(dot(N,uSun),0.);float s=sh(N);float speck=hash(floor(p*95.));float low=hash(floor(p*9.));
vec3 base=c;float grain=kind==0.? .022: kind==1.? .09:kind==2.? .13:kind==3.? .15:kind==4.? .18:kind==6.? .08:.018;
base*=1.+grain*(speck-.5)+grain*.48*(low-.5);
vec3 ambient=vec3(.58,.66,.72)*(.82+.18*max(N.y,0.));vec3 direct=vec3(.95,.89,.77)*sun*s*.53;
vec3 color=base*(ambient+direct);
if(kind==5.){vec3 v=normalize(uEye-p);float fres=pow(1.-max(dot(v,N),0.),3.);color=mix(color,vec3(.54,.71,.78),.18+fres*.34);}
float fog=smoothstep(31.,72.,distance(p,uEye));color=mix(color,vec3(.65,.78,.82),fog*.50);
outputColor=vec4(pow(max(color,vec3(0.)),vec3(.93)),1.);}`;
const dvs=`#version 300 es
layout(location=0)in vec3 aPos;uniform mat4 uLight;void main(){gl_Position=uLight*vec4(aPos,1.);}`;
const dfs=`#version 300 es
precision mediump float;void main(){}`;
let main,dep,loc={};
if(gl){
try{main=program(vs,fs);dep=program(dvs,dfs);}catch(e){console.error(e);$('fallback').style.display='grid';return;}
const vao=gl.createVertexArray();gl.bindVertexArray(vao);const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);
for(let [i,n,off] of [[0,3,0],[1,3,3],[2,3,6],[3,1,9]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,40,off*4);}
const depthTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,depthTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,1536,1536,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
const shadowFB=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFB);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,depthTex,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){$('fallback').style.display='grid';return;}
gl.enable(gl.DEPTH_TEST);
gl.viewport(0,0,1536,1536);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(dep);gl.uniformMatrix4fv(gl.getUniformLocation(dep,'uLight'),false,lightVP);gl.drawArrays(gl.TRIANGLES,0,count);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.useProgram(main);
for(let k of ['uVP','uLight','uSun','uEye','uShadow'])loc[k]=gl.getUniformLocation(main,k);
gl.uniformMatrix4fv(loc.uLight,false,lightVP);gl.uniform3fv(loc.uSun,sun);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,depthTex);gl.uniform1i(loc.uShadow,0);
}
const target=[0,2.25,0];let theta=.50,pitch=.53,radius=31.8,auto=false,frame=0,prev=0,selected='',focus='site';const elAuto=$('auto');
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));const mobile=()=>innerWidth<650;
function projection(m,p){let [x,y,z]=p;let w=m[3]*x+m[7]*y+m[11]*z+m[15];return [(m[0]*x+m[4]*y+m[8]*z+m[12])/w,(m[1]*x+m[5]*y+m[9]*z+m[13])/w,w];}
function updateLabels(vp,eye){
 $('needle').style.transform='rotate('+(-theta*180/PI)+'deg)';
 let a=((theta%TAU)+TAU)%TAU,labels=['North','North-east','East','South-east','South','South-west','West','North-west'];
 $('side').textContent=labels[Math.round(a/(PI/4))%8]+' / House exterior';
 $('heading').textContent='House overview';
 $('meta').textContent='Courtyard House · exterior 360°. Surrounding roads, vacant sites and neighbouring homes are shown for context.';
}
// CPU rasterizer: same full geometry and depth-tested orbit on browsers without WebGL.
let cpuData,depth;
function software(vp,eye,w,h){
 if(!cpuData||cpuData.width!==w||cpuData.height!==h){cpuData=ctx.createImageData(w,h);depth=new Float32Array(w*h);}
 const pixels=new Uint32Array(cpuData.data.buffer);pixels.fill(0xffccbd98);depth.fill(0);
 const project=(x,y,z)=>[vp[0]*x+vp[4]*y+vp[8]*z+vp[12],vp[1]*x+vp[5]*y+vp[9]*z+vp[13],vp[3]*x+vp[7]*y+vp[11]*z+vp[15]];
 function clip(poly){let out=[];for(let i=0;i<poly.length;i++){let a=poly[i],b=poly[(i+1)%poly.length],A=a[2]>.12,B=b[2]>.12;if(A)out.push(a);if(A!==B){let t=(.12-a[2])/(b[2]-a[2]);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,.12]);}}return out}
 function raster(a,b,c,color){
   const screen=p=>[(p[0]/p[2]+1)*w*.5,(1-p[1]/p[2])*h*.5,1/p[2]];a=screen(a);b=screen(b);c=screen(c);
   let ax=a[0],ay=a[1],bx=b[0],by=b[1],cx=c[0],cy=c[1],area=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);if(Math.abs(area)<.001)return;
   let x0=Math.max(0,Math.floor(Math.min(ax,bx,cx))),x1=Math.min(w-1,Math.ceil(Math.max(ax,bx,cx))),y0=Math.max(0,Math.floor(Math.min(ay,by,cy))),y1=Math.min(h-1,Math.ceil(Math.max(ay,by,cy)));if(x0>x1||y0>y1)return;
   let uX=(by-cy)/area,uY=(cx-bx)/area,vX=(cy-ay)/area,vY=(ax-cx)/area;
   for(let y=y0;y<=y1;y++){let u=((by-cy)*(x0+.5-cx)+(cx-bx)*(y+.5-cy))/area,v=((cy-ay)*(x0+.5-cx)+(ax-cx)*(y+.5-cy))/area,idx=y*w+x0;
    for(let x=x0;x<=x1;x++,idx++,u+=uX,v+=vX){let k=1-u-v;if(u>=-.00001&&v>=-.00001&&k>=-.00001){let z=u*a[2]+v*b[2]+k*c[2];if(z>depth[idx]){depth[idx]=z;pixels[idx]=color}}}
   }
 }
 for(let i=0;i<V.length;i+=30){let nx=V[i+3],ny=V[i+4],nz=V[i+5];let dx=eye[0]-V[i],dy=eye[1]-V[i+1],dz=eye[2]-V[i+2];
   if(nx*dx+ny*dy+nz*dz<-.01)continue;
   let q=clip([project(V[i],V[i+1],V[i+2]),project(V[i+10],V[i+11],V[i+12]),project(V[i+20],V[i+21],V[i+22])]);if(q.length<3)continue;
   let shade=.63+.13*Math.max(ny,0)+.32*Math.max(0,nx*sun[0]+ny*sun[1]+nz*sun[2]),kind=V[i+9];
   let grain=kind===4?.035*Math.sin(i*1.7):0;let r=clamp(Math.round(255*V[i+6]*(shade+grain)),0,255),g=clamp(Math.round(255*V[i+7]*(shade+grain)),0,255),b=clamp(Math.round(255*V[i+8]*(shade+.07+grain)),0,255);let color=(0xff000000|(b<<16)|(g<<8)|r)>>>0;
   for(let j=1;j<q.length-1;j++)raster(q[0],q[j],q[j+1],color);
 }
 ctx.putImageData(cpuData,0,0);
}
function render(){const scale=Math.min(devicePixelRatio,gl?1.65:1, (gl?1600:950)/Math.max(innerWidth,innerHeight));const w=Math.round(innerWidth*scale),h=Math.round(innerHeight*scale);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
 let aspect=w/h, fov=(aspect<.72?59:45)*PI/180;let rr=radius*(aspect<.72?1.36:1);
 let eye=[target[0]+rr*Math.sin(theta)*Math.cos(pitch),target[1]+rr*Math.sin(pitch),target[2]-rr*Math.cos(theta)*Math.cos(pitch)];let vp=matmul(perspective(fov,aspect,.1,240),look(eye,target));
 if(gl){gl.viewport(0,0,w,h);gl.clearColor(.59,.74,.80,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(loc.uVP,false,vp);gl.uniform3fv(loc.uEye,eye);gl.drawArrays(gl.TRIANGLES,0,count);}else software(vp,eye,w,h);
 updateLabels(vp,eye);}
function choose(name){if(name!=='overview')return;focus='site';selected=name;theta=.49;pitch=.53;radius=31.8;target.splice(0,3,0,2.25,0);document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===name));render();}
function reset(){choose('overview')}
function rotate(t){if(!auto)return;if(prev)theta=(theta+Math.min(t-prev,50)*.00028)%TAU;prev=t;render();frame=requestAnimationFrame(rotate);}
function toggle(){auto=!auto;elAuto.classList.toggle('active',auto);elAuto.setAttribute('aria-pressed',String(auto));if(auto){prev=0;frame=requestAnimationFrame(rotate);}else cancelAnimationFrame(frame)}
function stop(){if(auto)toggle();$('notice').style.display='none';}
function zoom(factor){radius=clamp(radius*factor,17.0,54);render()}
let points=new Map();const getDist=()=>{let [a,b]=points.values();return Math.hypot(a.x-b.x,a.y-b.y)};
canvas.onpointerdown=e=>{stop();canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,{x:e.clientX,y:e.clientY});};
canvas.onpointermove=e=>{let a=points.get(e.pointerId);if(!a)return;let d=points.size===2?getDist():0;let x=e.clientX,y=e.clientY;points.set(e.pointerId,{x,y});if(d){zoom(d/Math.max(1,getDist()));return;}theta-= (x-a.x)*.008;pitch=clamp(pitch+(y-a.y)*.0055,.12,1.20);selected='';document.querySelectorAll('[data-view]').forEach(b=>b.classList.remove('active'));render()};
canvas.onpointerup=canvas.onpointercancel=e=>points.delete(e.pointerId);
canvas.addEventListener('wheel',e=>{e.preventDefault();stop();zoom(Math.exp(e.deltaY*.00095));},{passive:false});
window.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-'].includes(e.key)){e.preventDefault();stop();if(e.key==='ArrowLeft')theta+=.16;if(e.key==='ArrowRight')theta-=.16;if(e.key==='ArrowUp')pitch=clamp(pitch+.1,.12,1.2);if(e.key==='ArrowDown')pitch=clamp(pitch-.1,.12,1.2);if(e.key==='+')zoom(.9);if(e.key==='-')zoom(1.1);render();}});
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{stop();choose(b.dataset.view)}));
elAuto.addEventListener('click',toggle);$('plus').addEventListener('click',()=>{stop();zoom(.87)});$('minus').addEventListener('click',()=>{stop();zoom(1.15)});$('reset').addEventListener('click',()=>{stop();reset()});
window.addEventListener('resize',render);choose('overview');
})();
