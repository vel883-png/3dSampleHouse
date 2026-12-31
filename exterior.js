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
// Anonymous, normalized layout geometry. The source file and identifying annotations are not included.
const layout={"outer":[[-81.352,-59.917],[-80.09,-52.602],[18.411,-52.54],[19.84,-50.583],[25.605,32.01],[77.692,30.069],[84.394,48.962],[30.931,51.305],[-21.257,46.932],[-19.129,19.264],[-45.164,19.34],[-45.814,-19.488],[-82.898,-18.659],[-81.488,-27.25],[-84.077,-47.157],[-86.47,-49.728],[-88.992,-58.238]],"blocks":[[[-77.895,-47.311],[-76.946,-48.015],[-37.786,-48.078],[-36.835,-47.276],[-36.86,-33.059],[-37.704,-32.255],[-75.74,-32.228],[-76.698,-32.937]],[[-31.449,-47.282],[-30.5,-47.987],[7.082,-47.942],[8.033,-47.14],[8.014,-33.017],[7.058,-32.218],[-30.642,-32.175],[-31.481,-32.971]],[[13.426,-47.24],[14.374,-47.945],[20.214,-48.022],[21.979,-32.206],[14.233,-32.133],[13.393,-32.929]],[[-76.271,-28.018],[-75.322,-28.723],[-37.838,-28.872],[-36.887,-28.069],[-36.837,6.679],[-37.779,7.29],[-45.526,7.363],[-45.814,-19.488],[-75.592,-18.85]],[[-31.515,-27.888],[-30.559,-28.686],[7.036,-28.829],[7.869,-27.939],[8.049,-11.922],[6.863,-11.042],[-30.719,-11.086],[-31.559,-11.883]],[[-31.599,-6.706],[-30.518,-7.686],[-7.745,-7.648],[-7.602,7.331],[-30.829,7.364],[-31.668,6.568]],[[13.261,-28.039],[14.217,-28.838],[22.292,-28.8],[24.371,-4.965],[13.369,-4.87]],[[13.369,-4.87],[24.371,-4.965],[25.2,19.089],[13.178,19.32]],[[13.178,19.32],[25.2,19.089],[25.643,42.276],[14.045,41.305],[13.206,40.508]],[[-45.4,11.795],[-19.819,11.789],[-18.987,12.68],[-19.129,19.264],[-45.164,19.34]],[[-13.601,12.673],[-12.652,11.969],[6.879,11.841],[7.942,12.649],[7.944,26.491],[7.093,27.388],[-13.437,27.371],[-14.277,26.575]],[[-14.751,31.541],[-13.683,30.748],[7.189,30.689],[8.022,31.579],[7.929,39.013],[-15.297,39.046]],[[25.605,32.01],[35.964,31.506],[43.186,30.935],[50.387,30.645],[57.358,30.438],[65.0,30.265],[65.952,40.295],[64.983,41.281],[31.323,42.85],[25.643,42.276]],[[69.156,30.196],[77.692,30.069],[81.642,40.535],[71.277,41.133],[70.312,40.519]],[[13.284,45.597],[14.351,44.804],[31.084,46.133],[83.073,43.998],[84.394,48.962],[30.931,51.305],[13.305,49.93]],[[-15.297,39.046],[7.929,39.013],[7.835,49.555],[-15.919,47.583]]],"parkIndices":[7,14,15],"house":[[-7.745,-7.648],[7.064,-7.641],[8.015,-6.839],[7.932,6.622],[6.977,7.42],[-7.602,7.331]],"edges":[[[-77.154,-48.03],[20.267,-47.933]],[[-0.93,-42.707],[8.004,-42.694]],[[13.368,-42.685],[20.811,-42.682]],[[-75.41,-18.933],[-77.976,-47.276]],[[-77.57,-42.771],[-65.452,-42.766]],[[-46.682,-42.741],[-36.855,-42.739]],[[-65.456,-39.761],[-46.685,-39.746]],[[-31.495,-39.734],[-25.329,-39.721]],[[-75.726,-32.277],[-37.767,-32.236]],[[-77.094,-37.523],[-65.461,-37.514]],[[-46.691,-37.499],[-36.865,-37.488]],[[-30.618,-32.229],[7.093,-32.2]],[[14.241,-32.184],[21.955,-32.177]],[[-0.939,-37.456],[7.994,-37.443]],[[13.359,-37.443],[21.355,-37.431]],[[-45.796,-18.296],[-36.886,-18.284]],[[-46.001,-23.548],[-36.876,-23.535]],[[-45.704,-13.049],[-36.895,-13.042]],[[-45.613,-7.792],[-36.904,-7.791]],[[-45.588,-2.549],[-36.914,-2.54]],[[-36.876,-28.038],[-37.77,-28.785]],[[14.239,-28.743],[22.348,-28.735]],[[13.341,-21.992],[23.053,-21.978]],[[13.333,-15.992],[23.644,-15.985]],[[13.318,-4.94],[24.42,-4.93]],[[13.319,-9.443],[24.218,-9.433]],[[13.348,-27.992],[14.239,-28.743]],[[-1.852,-22.753],[7.974,-22.742]],[[-1.86,-16.753],[7.966,-16.742]],[[-7.91,-19.755],[-1.855,-19.757]],[[-31.514,-26.294],[-25.347,-26.29]],[[-31.519,-24.047],[-25.352,-24.044]],[[-31.525,-21.791],[-25.359,-21.788]],[[-31.531,-19.545],[-25.353,-19.541]],[[-31.525,-17.298],[-25.359,-17.285]],[[-31.531,-15.042],[-25.364,-15.039]],[[-36.925,6.597],[-36.876,-28.038]],[[-36.866,-32.986],[-36.845,-47.232]],[[-46.7,-32.248],[-46.683,-47.993]],[[-52.957,-32.256],[-52.929,-48.0]],[[-59.214,-32.255],[-59.185,-48.009]],[[-65.46,-32.263],[-65.442,-48.017]],[[-31.56,6.607],[-31.537,-6.89]],[[-25.302,7.364],[-25.282,-7.641]],[[-19.056,7.362],[-19.025,-7.632]],[[-13.691,7.372],[-13.672,-7.633]],[[-30.666,7.355],[-31.56,6.607]],[[-31.538,-11.848],[-31.511,-28.028]],[[-26.894,-11.089],[-26.889,-15.041]],[[-22.241,-11.087],[-22.236,-15.039]],[[-17.599,-11.086],[-17.594,-15.029]],[[-12.947,-11.074],[-12.941,-15.027]],[[-30.644,-11.091],[-31.538,-11.848]],[[-30.618,-32.229],[-31.512,-32.986]],[[-19.937,11.867],[-45.258,11.839]],[[-36.913,2.095],[-45.497,2.091]],[[-36.925,6.597],[-37.815,7.348]],[[7.064,-7.612],[-30.647,-7.641]],[[-1.885,-0.118],[-31.554,-0.142]],[[7.067,-11.062],[-30.644,-11.091]],[[-46.002,-19.501],[-45.992,-28.799]],[[-53.155,-19.46],[-53.141,-28.806]],[[-60.297,-19.409],[-60.29,-28.812]],[[-67.446,-19.255],[-67.439,-28.819]],[[-13.688,19.117],[-13.679,12.625]],[[-13.437,27.302],[-14.275,26.548]],[[-26.194,19.149],[-26.183,11.86]],[[-32.457,19.226],[-32.439,11.852]],[[-38.708,19.294],[-38.696,11.844]],[[-19.937,11.867],[-19.043,12.615]],[[-37.738,-47.989],[-36.845,-47.232]],[[-76.688,-33.019],[-75.726,-32.277]],[[7.907,26.567],[7.927,12.643]],[[1.635,39.014],[1.649,30.758]],[[1.652,27.308],[1.665,19.061]],[[-3.718,39.005],[-3.716,30.758]],[[-3.702,27.308],[-3.701,19.08]],[[-9.083,39.005],[-9.069,30.749]],[[-9.066,27.298],[-9.056,19.099]],[[7.016,27.318],[7.907,26.567]],[[0.773,19.063],[0.787,11.888]],[[-1.867,-11.065],[-1.844,-28.753]],[[7.994,-32.941],[8.015,-47.196]],[[-0.949,-32.205],[-0.92,-47.949]],[[-7.206,-32.213],[-7.177,-47.957]],[[-13.452,-32.211],[-13.434,-47.965]],[[-19.708,-32.219],[-19.69,-47.973]],[[14.241,-32.184],[13.359,-32.94]],[[-25.329,-39.721],[-0.934,-39.702]],[[-7.915,-15.025],[-7.898,-28.76]],[[-15.957,-15.03],[-15.939,-28.765]],[[25.425,25.01],[13.273,25.003]],[[25.666,31.014],[13.265,31.003]],[[25.703,37.016],[13.257,37.003]],[[19.982,39.112],[13.251,39.098]],[[25.7,42.325],[25.715,32.04]],[[22.837,42.092],[22.846,37.012]],[[19.974,41.86],[19.988,37.007]],[[7.016,27.318],[-13.437,27.302]],[[7.013,30.768],[-13.711,30.748]],[[7.892,39.022],[-15.249,38.992]],[[7.908,31.515],[7.013,30.768]],[[79.703,35.151],[69.643,35.564]],[[78.893,32.929],[69.411,33.324]],[[65.215,41.309],[30.798,42.738]],[[65.53,35.742],[57.747,36.063]],[[65.299,33.492],[57.617,33.819]],[[71.106,41.061],[70.141,40.358]],[[-14.658,31.495],[-13.711,30.748]],[[-14.275,26.548],[-13.688,19.117]],[[73.791,40.952],[73.461,35.409]],[[76.465,40.843],[76.134,35.3]],[[57.423,30.434],[58.078,41.606]],[[50.271,30.627],[50.941,41.904]],[[43.138,31.019],[43.803,42.201]],[[36.004,31.43],[36.655,42.498]],[[60.432,35.954],[60.751,41.497]],[[63.106,35.835],[63.437,41.379]],[[-25.226,-47.999],[-25.48,-32.192]],[[-25.397,-28.704],[-25.388,-14.956]],[[-25.388,-14.956],[-7.988,-15.099]],[[-7.745,-7.648],[-7.602,7.331]],[[-7.141,11.781],[-7.227,19.121]],[[-13.744,19.257],[7.925,19.051]]]};
box(-6,-.31,4,215,.55,143,M.soil);
function polygon(points,y,material){
 const pp=points.map(q=>[q[0],y,q[1]]), area=points.reduce((a,q,i)=>{let k=points[(i+1)%points.length];return a+q[0]*k[1]-k[0]*q[1]},0);
 const ids=points.map((_,i)=>i);if(area<0)ids.reverse();
 const cr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const inside=(p,a,b,c)=>cr(a,b,p)>=-.0001&&cr(b,c,p)>=-.0001&&cr(c,a,p)>=-.0001;
 let guard=0;
 while(ids.length>2&&guard++<points.length*points.length){
  let ok=false;
  for(let i=0;i<ids.length;i++){let j=ids[(i+ids.length-1)%ids.length],k=ids[i],l=ids[(i+1)%ids.length],A=points[j],B=points[k],C=points[l];
   if(cr(A,B,C)<1e-7||ids.some(z=>z!==j&&z!==k&&z!==l&&inside(points[z],A,B,C)))continue;
   tri(pp[j],pp[l],pp[k],material,[0,1,0]);ids.splice(i,1);ok=true;break;
  }
  if(!ok)break;
 }
}
function lineGround(a,b,w,y,m){let dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)||1,nx=-dz*w/(2*len),nz=dx*w/(2*len);
 quad([a[0]+nx,y,a[1]+nz],[b[0]+nx,y,b[1]+nz],[b[0]-nx,y,b[1]-nz],[a[0]-nx,y,a[1]-nz],m,[0,1,0]);}
polygon(layout.outer,.019,M.road);
const plotMat=[.66,.55,.39,3],parkMat=[.36,.48,.25,4],boundary=[.86,.82,.71,1];
layout.blocks.forEach((b,i)=>{polygon(b,.029,layout.parkIndices.includes(i)?parkMat:plotMat);if(!layout.parkIndices.includes(i))for(let j=0;j<b.length;j++)lineGround(b[j],b[(j+1)%b.length],.065,.045,boundary);});
for(let [a,b] of layout.edges)lineGround(a,b,.065,.046,boundary);
polygon(layout.house,.049,M.soil);
const rise=0;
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
// Scattered illustrative homes farther away, with neighbouring plots left vacant.
function mapped(x,y){let dx=x-1005,dy=y-822;return [(dx*.998-dy*.061)*.112,(dx*.061+dy*.998)*.094];}
for(let [px,py,w,d,f,style] of [[747,785,3.2,3.5,1,2],[803,876,3.1,3.2,1,3],[625,790,3.1,3.6,2,1],[600,454,3.1,3.5,1,2]]){let [x,z]=mapped(px,py);neighbourhoodHouse(x,z,w,d,f,1,style);}
// Landscape context is generic. No trees on the western side of the house.
function cylinder(x,z,r1,r2,y0,y1,m,n=10){for(let i=0;i<n;i++){let a=i*TAU/n,b=(i+1)*TAU/n;let A=[x+r1*Math.cos(a),y0,z+r1*Math.sin(a)],B=[x+r1*Math.cos(b),y0,z+r1*Math.sin(b)],C=[x+r2*Math.cos(b),y1,z+r2*Math.sin(b)],D=[x+r2*Math.cos(a),y1,z+r2*Math.sin(a)];let nrm=norm([Math.cos((a+b)/2),(r1-r2)/(y1-y0),Math.sin((a+b)/2)]);quad(A,B,C,D,m,nrm);tri([x,y1,z],D,C,m,[0,1,0]);}}
function ellipsoid(x,y,z,rx,ry,rz,m,n=12,k=7){for(let j=0;j<k;j++){let p0=-PI/2+PI*j/k,p1=-PI/2+PI*(j+1)/k;for(let i=0;i<n;i++){let a0=TAU*i/n,a1=TAU*(i+1)/n;const p=(a,b)=>[x+rx*Math.cos(a)*Math.cos(b),y+ry*Math.sin(b),z+rz*Math.sin(a)*Math.cos(b)];let A=p(a0,p0),B=p(a1,p0),C=p(a1,p1),D=p(a0,p1);let mid=norm([(A[0]+B[0]+C[0]+D[0]-4*x)/rx,(A[1]+B[1]+C[1]+D[1]-4*y)/ry,(A[2]+B[2]+C[2]+D[2]-4*z)/rz]);quad(A,B,C,D,m,mid);}}}
function tree(x,z,h){cylinder(x,z,.12,.075,0,h*.75,M.trunk,9);for(let i=0;i<4;i++){let a=i*TAU/4+rand()*.5;ellipsoid(x+Math.cos(a)*h*.16,h*.73+rand()*.34,z+Math.sin(a)*h*.16,h*.30,h*.33,h*.27,[M.leaf1,M.leaf2,M.leaf3,M.leaf2][i]);}ellipsoid(x,h*.98,z,h*.31,h*.23,h*.29,M.leaf2)}
// Low, scattered roadside plants beyond the north road; no tall trees or new buildings.
function roadsideShrub(x,z,h){
 cylinder(x,z,.035,.019,0,h*.58,M.trunk,7);
 for(let i=0;i<9;i++){
  const a=i*2.39996, spread=h*(.12+.26*rand());
  ellipsoid(x+Math.cos(a)*spread,h*(.35+.31*rand()),z+Math.sin(a)*spread,h*(.16+.11*rand()),h*(.20+.12*rand()),h*(.16+.11*rand()),[M.leaf1,M.leaf2,M.leaf3][i%3],7,4);
 }
 ellipsoid(x,h*.78,z,h*.20,h*.19,h*.19,M.leaf2,8,5);
}
// Plants on the north side of the road and within the park, at natural grade.
for(let [px,py,h] of [[935,692,.58],[970,681,.82],[1001,683,.64],[1040,684,.74],[905,693,.63],[855,692,.68],[1150,800,.66],[1190,825,.85],[1160,880,.58],[1200,925,.75],[1165,979,.62],[1197,974,.74]]){let [x,z]=mapped(px,py);roadsideShrub(x,z,h)}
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
 $('meta').textContent='Courtyard House · 360° Digital House Tour.';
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
 let eye=[target[0]+rr*Math.sin(theta)*Math.cos(pitch),target[1]+rr*Math.sin(pitch),target[2]-rr*Math.cos(theta)*Math.cos(pitch)];let vp=matmul(perspective(fov,aspect,.1,350),look(eye,target));
 if(gl){gl.viewport(0,0,w,h);gl.clearColor(.59,.74,.80,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(loc.uVP,false,vp);gl.uniform3fv(loc.uEye,eye);gl.drawArrays(gl.TRIANGLES,0,count);}else software(vp,eye,w,h);
 updateLabels(vp,eye);}
function choose(name){if(name!=='overview')return;focus='site';selected=name;theta=.49;pitch=.53;radius=31.8;target.splice(0,3,0,2.25,0);document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===name));render();}
function reset(){choose('overview')}
function rotate(t){if(!auto)return;if(prev)theta=(theta+Math.min(t-prev,50)*.00028)%TAU;prev=t;render();frame=requestAnimationFrame(rotate);}
function toggle(){auto=!auto;elAuto.classList.toggle('active',auto);elAuto.setAttribute('aria-pressed',String(auto));if(auto){prev=0;frame=requestAnimationFrame(rotate);}else cancelAnimationFrame(frame)}
function stop(){if(auto)toggle();$('notice').style.display='none';}
function zoom(factor){radius=clamp(radius*factor,17.0,110);render()}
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
