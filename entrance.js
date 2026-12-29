/* Entrance scene additions, aligned to the spherical construction tour.
 * All geometry is illustrative; no source plans, address or measurements are embedded. */
(function(root){'use strict';
const PI=Math.PI,TAU=PI*2,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
// Coordinates are normalized render units, local to each panorama; north is +Z and west -X.
const views={
 0:{road:[-2.4,2.4],eye:1.64,gate:null},
 1:{road:[3.65,7.6],eye:1.58,gate:[.434,.566],fountain:{x:-1.80,z0:-1.25,z1:1.57,base:0}},
 2:{road:[6.65,10.6],eye:1.88,gate:[.475,.526],fountain:{x:-1.94,z0:1.58,z1:4.40,base:.04}},
 3:{road:[8.9,12.85],eye:1.88,gate:[.483,.517]}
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
function apply(data,W,H,i){const v=views[i];if(!v)return false;let road=v.road,eye=v.eye,f=v.fountain,boxes=f?fountainBoxes(f):[];const az=new Float64Array(W),saz=new Float64Array(W),caz=new Float64Array(W);for(let x=0;x<W;x++){az[x]=((x+.5)/W-.5)*TAU;saz[x]=Math.sin(az[x]);caz[x]=Math.cos(az[x]);}
 // Asphalt plane. Its projected bounds stay outside the visible front gate; the texture is world-locked.
 const y0=Math.floor(H*.5), y1=Math.floor(H*(i===0?1:.81));
 for(let j=y0;j<y1;j++){let el=(.5-(j+.5)/H)*PI,dy=Math.sin(el),co=Math.cos(el);if(dy>=0)continue;let t=-eye/dy;
  let xl=v.gate?Math.floor(W*v.gate[0]):0,xr=v.gate?Math.ceil(W*v.gate[1]):W;
  for(let x=xl;x<xr;x++){let wx=t*co*saz[x],wz=t*co*caz[x];if(wz<road[0]||wz>road[1])continue;let o=(j*W+x)*4;
   // Constrain the public street to exposed earth, never boundary walls or sky.
   if(i!==0&&(data[o]-data[o+2]<20||data[o]<124))continue;
   if(i===0&&((j/H<.59)||data[o]-data[o+2]<18||data[o]<120))continue;
   let d=Math.min(wz-road[0],road[1]-wz),fine=hash(wx*115,wz*115),grain=hash(wx*34,wz*34),broad=hash(wx*3,wz*3),edge=clamp(d/.10,0,1),value=107+(fine-.5)*23+(grain-.5)*14+(broad-.5)*10;
   let color=[value+6,value+4,value-1];if(d<.13)color=[value+25,value+20,value+10];
   let side=v.gate?clamp(Math.min(x/W-v.gate[0],v.gate[1]-x/W)*W/3,0,1):1;
   // A dusty narrow verge rather than invented lane markings.
   mix(data,o,color,edge*side*.98);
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
