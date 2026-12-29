/* Entrance scene additions, aligned to the spherical construction tour.
 * All geometry is illustrative; no source plans, address or measurements are embedded. */
(function(root){'use strict';
const PI=Math.PI,TAU=PI*2,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
// Coordinates are normalized render units, local to each panorama; north is +Z and west -X.
const views={
 0:{road:[-1.85,2.05],eye:1.64,gate:null,origin:0,drop:0},
 1:{road:[3.65,7.55],eye:1.58,gate:[.434,.566],origin:-5.50,drop:.36},
 2:{road:[6.65,10.55],eye:1.88,gate:[.475,.526],origin:-8.50,drop:.36,fountain:{x:-2.34,z0:.78,z1:2.58,base:.13}},
 3:{road:[8.9,12.80],eye:1.88,gate:[.483,.517],origin:-10.75,drop:.36}
};
function hash(x,y,z=0){let n=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(z|0,1274126177))|0;n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295;}
function shadeConcrete(x,y,z,n,material){let g=(hash(x*95,y*95,z*95)-.5)*15+(hash(x*17,y*17,z*17)-.5)*9;let a=n[1]>.5?1.08:n[0]>.5?.88:n[0]<-.5?.76:n[2]>.5?.95:.82;let base=material==='inside'?[127,119,106]:material==='lip'?[184,175,159]:[164,153,136];return base.map(c=>clamp(Math.round(c*a+g),0,255))}
function mix(p,o,c,a){for(let k=0;k<3;k++)p[o+k]=Math.round(p[o+k]*(1-a)+c[k]*a);}
function boxHit(dx,dy,dz,ey,b){let enter=-Infinity,exit=Infinity,normal=[0,1,0];const dirs=[dx,dy,dz],orig=[0,ey,0];for(let j=0;j<3;j++){let d=dirs[j],lo=b[j],hi=b[j+3],o=orig[j];if(Math.abs(d)<1e-8){if(o<lo||o>hi)return null;continue}let a=(lo-o)/d,c=(hi-o)/d,sgn=-1;if(a>c){[a,c]=[c,a];sgn=1;}if(a>enter){enter=a;normal=[0,0,0];normal[j]=sgn}exit=Math.min(exit,c);if(enter>exit)return null;}return enter>0?{t:enter,n:normal,m:b[6]}:null;}
function fountainBoxes(f){let x=f.x,a=f.z0,b=f.z1,y=f.base,w=.50,e=.09,h=.36;return [
 [x-w/2,y,a,x+w/2,y+.115,b,'body'],
 [x-w/2,y+.115,a,x-w/2+e,y+h,b,'body'],[x+w/2-e,y+.115,a,x+w/2,y+h,b,'body'],
 [x-w/2,y+.115,a,x+w/2,y+h,a+e,'body'],[x-w/2,y+.115,b-e,x+w/2,y+h,b,'body'],
 [x-w/2-.025,y+h,a-.025,x-w/2+e+.018,y+h+.035,b+.025,'lip'],[x+w/2-e-.018,y+h,a-.025,x+w/2+.025,y+h+.035,b+.025,'lip'],
 [x-w/2+.065,y+h,a-.025,x+w/2-.065,y+h+.035,a+e+.018,'lip'],[x-w/2+.065,y+h,b-e-.018,x+w/2-.065,y+h+.035,b+.025,'lip'],
 [x-w/2+e,y+.114,a+e,x+w/2-e,y+.125,b-e,'inside']];}
// A single road network at natural grade. North road meets east road,
// finishes at west plot edge; no street is drawn beyond the west boundary.
function roadDistance(x,z){let n=Math.min(x+12.7,17.15-x,z+1.85,2.05-z),e=Math.min(x-13.15,17.15-x,z+21,2.05-z);return Math.max(n,e);}
// Rasterized source panorama occlusion outline: existing walls and building stay in front.
const frontGround=[[0,.565],[.048,.563],[.063,.638],[.120,.607],[.213,.542],[.252,.522],[.30,.535],[.43,.580],[.50,.588],[.57,.580],[.70,.535],[.752,.522],[.785,.537],[.858,.607],[.944,.638],[.960,.566],[1,.565]];
function groundLine(u){for(let j=1;j<frontGround.length;j++){let a=frontGround[j-1],b=frontGround[j];if(u<=b[0])return a[1]+(u-a[0])/(b[0]-a[0])*(b[1]-a[1]);}return .59;}
function asphalt(x,z,d){let fine=hash(x*120,z*120),gr=hash(x*39,z*39),broad=hash(x*3,z*3),value=117+(fine-.5)*20+(gr-.5)*12+(broad-.5)*8;let edge=clamp(d/.14,0,1),c=[value+3,value+1,value-3];if(d<.075)c=[value+20,value+15,value+6];return c}
function vacantPlot(x,z){return z< -1.85&&(x< -12.70||x>17.15);}
function apply(data,W,H,i){const v=views[i];if(!v)return false;let road=v.road,eye=v.eye,f=v.fountain,boxes=f?fountainBoxes(f):[];const az=new Float64Array(W),saz=new Float64Array(W),caz=new Float64Array(W);for(let x=0;x<W;x++){az[x]=((x+.5)/W-.5)*TAU;saz[x]=Math.sin(az[x]);caz[x]=Math.cos(az[x]);}
 // Render the road on its lower natural-grade plane and preserve the raised entrance.
 const y0=Math.floor(H*.5),y1=Math.floor(H*(i===0?1:.81));
 for(let j=y0;j<y1;j++){let el=(.5-(j+.5)/H)*PI,dy=Math.sin(el),co=Math.cos(el);if(dy>=0)continue;let t=-(eye+v.drop)/dy;
  let xl=v.gate?Math.floor(W*v.gate[0]):0,xr=v.gate?Math.ceil(W*v.gate[1]):W;
  for(let x=xl;x<xr;x++){let u=(x+.5)/W,wx=t*co*saz[x],localZ=t*co*caz[x],wz=localZ+v.origin,o=(j*W+x)*4;
   if(i===0){
     let line=groundLine(u),open=u>.216&&u<.783,flatland=open&&j/H>.513&&j/H<line+.014;
     if(flatland){
       let fade=clamp((j/H-.513)/.016,0,1)*clamp((line+.014-j/H)/.016,0,1),small=hash(wx*42,wz*42),patch=hash(wx*.29,wz*.29),
           grass=hash(wx*2.2,wz*2.2),c=[190+small*14+patch*8-10*grass,175+small*10+patch*8-4*grass,139+small*9+patch*8-12*grass];
       mix(data,o,c,fade*.99);
     }
     if(!flatland&&(j/H<line||data[o]-data[o+2]<15||data[o]<100))continue;
     if(flatland&&j/H<.522)continue;
   }
   else if(data[o]-data[o+2]<20||data[o]<124)continue;
   let d=roadDistance(wx,wz);
   if(i===0&&d<0&&Math.abs(wx)<1.55&&wz< -1.85&&wz> -4.10){
     const slope=.36/2.25,dx=co*saz[x],dz=co*caz[x],den=-dy-slope*dz;
     if(den>.0001){let r=(eye+slope*1.85)/den,rx=r*dx,rz=r*dz;
       if(Math.abs(rx)<1.48&&rz>=-4.10&&rz<=-1.85){
         let f=clamp(Math.min(1.48-Math.abs(rx),rz+4.10,-1.85-rz)/.045,0,1),n=hash(rx*75,rz*75)*13;
         mix(data,o,[185+n,171+n,146+n],.75*f);}}
   }
   if(i!==0&&localZ<road[0]-.42&&localZ>road[0]-1.05){
     // Compact sloped approach from the raised ground to the lower road (not a invented stairway).
     let k=clamp((localZ-(road[0]-1.05))/.63,0,1),edge=clamp(Math.min(u-v.gate[0],v.gate[1]-u)*W/4,0,1),
      light=hash(wx*60,localZ*60)*8;mix(data,o,[184-light,171-light,148-light],k*.38*edge);
   }
   if(d<0){if(i===0&&vacantPlot(wx,wz)){
       // Bare nearby vacant land; retain distant vegetation and unobserved skyline from the source.
       const h=hash(wx*29,wz*29),patch=hash(wx*.85,wz*.85),c=[196+12*h+8*patch,177+9*h+9*patch,144+8*h+8*patch];
       mix(data,o,c,.16+(.13*patch));}
     if(d>-.30&&i===0)mix(data,o,[190,174,146],(1+d/.30)*.25);
     continue;}
   if(i!==0&&(localZ<road[0]||localZ>road[1]))continue;
   const color=asphalt(wx,wz,d),side=v.gate?clamp(Math.min(u-v.gate[0],v.gate[1]-u)*W/3,0,1):1;
   mix(data,o,color,clamp(d/.065,0,1)*side*.99);
  }
 }
 if(!f)return true;
 // Ray-trace the masonry plinth and inner dry channel as real 3D within the spherical view.
 const left=Math.floor(W*.07),right=Math.floor(W*.49),top=Math.floor(H*.51),bottom=Math.floor(H*.89);
 for(let j=top;j<bottom;j++){let el=(.5-(j+.5)/H)*PI,dy=Math.sin(el),co=Math.cos(el);if(dy>=0)continue;let tg=(f.base-eye)/dy;
  for(let x=left;x<right;x++){let dx=co*saz[x],dz=co*caz[x];if(dx>=0)continue;let wx=tg*dx,wz=tg*dz,o=(j*W+x)*4;
   // Directional ambient/contact shadow on the ground immediately around the footprint.
   let sx=Math.max(f.x-.26-wx,wx-f.x-.26,0),sz=Math.max(f.z0-wz,wz-f.z1,0),dist=Math.hypot(sx,sz);
   let ax=wx-.17,az=wz+.12,sd=Math.hypot(Math.max(f.x-.26-ax,ax-f.x-.26,0),Math.max(f.z0-az,az-f.z1,0));
   if(dist<.18||sd<.10){let a=Math.max((1-clamp(dist/.18,0,1))*.40,(1-clamp(sd/.10,0,1))*.24);mix(data,o,[data[o]*.51,data[o+1]*.48,data[o+2]*.44],a)}
   let best=null;for(let b of boxes){let h=boxHit(dx,dy,dz,eye,b);if(h&&h.t<=tg+.15&&(!best||h.t<best.t))best=h;}if(!best)continue;
   let bx=dx*best.t,by=eye+dy*best.t,bz=dz*best.t,col=shadeConcrete(bx,by,bz,best.n,best.m);
   if(best.m==='inside'||(by<f.base+.34&&Math.abs(bx-f.x)<.176&&bz>f.z0+.08&&bz<f.z1-.08))col=col.map(c=>c*.76);
   mix(data,o,col,.99);
  }
 }
 return true;
}
function prepare(image,i){if(!views[i])return image;const c=document.createElement('canvas');c.width=image.width;c.height=image.height;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);let f=ctx.getImageData(0,0,c.width,c.height);apply(f.data,c.width,c.height,i);ctx.putImageData(f,0,0);return c;}
root.EntranceScene={prepare,apply,views};if(typeof module!=='undefined')module.exports=root.EntranceScene;
})(typeof window==='undefined'?globalThis:window);
