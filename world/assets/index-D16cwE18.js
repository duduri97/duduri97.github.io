var ld=Object.defineProperty;var hd=(i,t,e)=>t in i?ld(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var ah=(i,t,e)=>hd(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yl="174",fd=0,ch=1,ud=2,Gf=1,Wf=2,Pi=3,Zi=0,zn=1,qe=2,$i=0,ar=1,ur=2,lh=3,hh=4,dd=5,ms=100,pd=101,md=102,gd=103,_d=104,xd=200,vd=201,Md=202,yd=203,Mc=204,yc=205,Sd=206,bd=207,Ed=208,wd=209,Td=210,Ad=211,Rd=212,Cd=213,Pd=214,Sc=0,bc=1,Ec=2,dr=3,wc=4,Tc=5,Ac=6,Rc=7,pa=0,Id=1,Ld=2,Yi=0,Dd=1,Ud=2,Nd=3,zd=4,Fd=5,Od=6,Bd=7,Xf=300,pr=301,mr=302,Cc=303,Pc=304,ma=306,Kr=1e3,xs=1001,Ic=1002,Gn=1003,kd=1004,mo=1005,Mi=1006,Pa=1007,vs=1008,Ui=1009,qf=1010,$f=1011,Jr=1012,Sl=1013,ys=1014,yi=1015,oo=1016,bl=1017,El=1018,gr=1020,Yf=35902,Zf=1021,jf=1022,di=1023,Kf=1024,Jf=1025,cr=1026,_r=1027,wl=1028,Tl=1029,Qf=1030,Al=1031,Rl=1033,Yo=33776,Zo=33777,jo=33778,Ko=33779,Lc=35840,Dc=35841,Uc=35842,Nc=35843,zc=36196,Fc=37492,Oc=37496,Bc=37808,kc=37809,Hc=37810,Vc=37811,Gc=37812,Wc=37813,Xc=37814,qc=37815,$c=37816,Yc=37817,Zc=37818,jc=37819,Kc=37820,Jc=37821,Jo=36492,Qc=36494,tl=36495,tu=36283,el=36284,nl=36285,il=36286,Hd=3200,Vd=3201,Cl=0,Gd=1,qi="",Be="srgb",xr="srgb-linear",ia="linear",Ue="srgb",Ds=7680,fh=519,Wd=512,Xd=513,qd=514,eu=515,$d=516,Yd=517,Zd=518,jd=519,sl=35044,uh="300 es",Ii=2e3,sa=2001;class yr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ia=Math.PI/180,rl=180/Math.PI;function Li(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function Kd(i,t){return(i%t+t)%t}function La(i,t,e){return(1-e)*i+e*t}function xi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class me{constructor(t,e,n,s,r,o,a,c,l){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],_=s[0],g=s[3],p=s[6],M=s[1],y=s[4],x=s[7],A=s[2],v=s[5],C=s[8];return r[0]=o*_+a*M+c*A,r[3]=o*g+a*y+c*v,r[6]=o*p+a*x+c*C,r[1]=l*_+h*M+f*A,r[4]=l*g+h*y+f*v,r[7]=l*p+h*x+f*C,r[2]=d*_+u*M+m*A,r[5]=d*g+u*y+m*v,r[8]=d*p+u*x+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,m=e*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Da.makeScale(t,e)),this}rotate(t){return this.premultiply(Da.makeRotation(-t)),this}translate(t,e){return this.premultiply(Da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Da=new me;function nu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jd(){const i=ra("canvas");return i.style.display="block",i}const dh={};function us(i){i in dh||(dh[i]=!0,console.warn(i))}function Qd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function tp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ep(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ph=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mh=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function np(){const i={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ue&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ue&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?ia:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xr]:{primaries:t,whitePoint:n,transfer:ia,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}const Pe=np();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Us;class ip{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Us===void 0&&(Us=ra("canvas")),Us.width=t.width,Us.height=t.height;const n=Us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Us}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ra("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sp=0;class Pl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ua(s[o].image)):r.push(Ua(s[o]))}else r=Ua(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ip.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let rp=0;class Rn extends yr{constructor(t=Rn.DEFAULT_IMAGE,e=Rn.DEFAULT_MAPPING,n=xs,s=xs,r=Mi,o=vs,a=di,c=Ui,l=Rn.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Li(),this.name="",this.source=new Pl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kr:t.x=t.x-Math.floor(t.x);break;case xs:t.x=t.x<0?0:1;break;case Ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kr:t.y=t.y-Math.floor(t.y);break;case xs:t.y=t.y<0?0:1;break;case Ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Xf;Rn.DEFAULT_ANISOTROPY=1;class Qe{constructor(t=0,e=0,n=0,s=1){Qe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,x=(u+1)/2,A=(p+1)/2,v=(h+d)/4,C=(f+_)/4,U=(m+g)/4;return y>x&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=v/n,r=C/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=v/s,r=U/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=U/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(f-_)/M,this.z=(d-h)/M,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class op extends yr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Pl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ss extends op{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class iu extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ap extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ji{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3];const d=r[o+0],u=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=_;return}if(f!==_||c!==d||l!==u||h!==m){let g=1-a;const p=c*d+l*u+h*m+f*_,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const A=Math.sqrt(y),v=Math.atan2(A,p*M);g=Math.sin(g*v)/A,a=Math.sin(a*v)/A}const x=a*M;if(c=c*g+d*x,l=l*g+u*x,h=h*g+m*x,f=f*g+_*x,g===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=A,l*=A,h*=A,f*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*f+c*u-l*d,t[e+1]=c*m+h*d+l*f-a*u,t[e+2]=l*m+h*u+a*d-c*f,t[e+3]=h*m-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),d=c(n/2),u=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"YZX":this._x=d*h*f+l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f-d*u*m;break;case"XZY":this._x=d*h*f-l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>f){const u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){const u=2*Math.sqrt(1+a-n-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Na.copy(this).projectOnVector(t),this.sub(Na)}reflect(t){return this.sub(Na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Na=new N,gh=new Ji;class Es{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(t.matrixWorld),this.union(go)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cr),_o.subVectors(this.max,Cr),Ns.subVectors(t.a,Cr),zs.subVectors(t.b,Cr),Fs.subVectors(t.c,Cr),Oi.subVectors(zs,Ns),Bi.subVectors(Fs,zs),os.subVectors(Ns,Fs);let e=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-os.z,os.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,os.z,0,-os.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-os.y,os.x,0];return!za(e,Ns,zs,Fs,_o)||(e=[1,0,0,0,1,0,0,0,1],!za(e,Ns,zs,Fs,_o))?!1:(xo.crossVectors(Oi,Bi),e=[xo.x,xo.y,xo.z],za(e,Ns,zs,Fs,_o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const wi=[new N,new N,new N,new N,new N,new N,new N,new N],ai=new N,go=new Es,Ns=new N,zs=new N,Fs=new N,Oi=new N,Bi=new N,os=new N,Cr=new N,_o=new N,xo=new N,as=new N;function za(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){as.fromArray(i,r);const a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),c=t.dot(as),l=e.dot(as),h=n.dot(as);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const cp=new Es,Pr=new N,Fa=new N;class Sr{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):cp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);const e=Pr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(Fa)),this.expandByPoint(Pr.copy(t.center).sub(Fa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ti=new N,Oa=new N,vo=new N,ki=new N,Ba=new N,Mo=new N,ka=new N;class Il{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oa.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(Oa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(vo),a=ki.dot(this.direction),c=-ki.dot(vo),l=ki.lengthSq(),h=Math.abs(1-o*o);let f,d,u,m;if(h>0)if(f=o*c-a,d=o*a-c,m=r*h,f>=0)if(d>=-m)if(d<=m){const _=1/h;f*=_,d*=_,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Oa).addScaledVector(vo,d),u}intersectSphere(t,e){Ti.subVectors(t.center,this.origin);const n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,n,s,r){Ba.subVectors(e,t),Mo.subVectors(n,t),ka.crossVectors(Ba,Mo);let o=this.direction.dot(ka),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,t);const c=a*this.direction.dot(Mo.crossVectors(ki,Mo));if(c<0)return null;const l=a*this.direction.dot(Ba.cross(ki));if(l<0||c+l>o)return null;const h=-a*ki.dot(ka);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ye{constructor(t,e,n,s,r,o,a,c,l,h,f,d,u,m,_,g){ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,d,u,m,_,g)}set(t,e,n,s,r,o,a,c,l,h,f,d,u,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ye().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),o=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=o*h,u=o*f,m=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+m*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=m+u*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,u=c*f,m=l*h,_=l*f;e[0]=d+_*a,e[4]=m*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,u=c*f,m=l*h,_=l*f;e[0]=d-_*a,e[4]=-o*f,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,u=o*f,m=a*h,_=a*f;e[0]=c*h,e[4]=m*l-u,e[8]=d*l+_,e[1]=c*f,e[5]=_*l+d,e[9]=u*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,u=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=_-d*f,e[8]=m*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+m,e[10]=d-_*f}else if(t.order==="XZY"){const d=o*c,u=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+_,e[5]=o*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=a*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lp,t,hp)}lookAt(t,e,n){const s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Hi.crossVectors(n,Bn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Hi.crossVectors(n,Bn)),Hi.normalize(),yo.crossVectors(Bn,Hi),s[0]=Hi.x,s[4]=yo.x,s[8]=Bn.x,s[1]=Hi.y,s[5]=yo.y,s[9]=Bn.y,s[2]=Hi.z,s[6]=yo.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],_=n[6],g=n[10],p=n[14],M=n[3],y=n[7],x=n[11],A=n[15],v=s[0],C=s[4],U=s[8],T=s[12],b=s[1],D=s[5],L=s[9],z=s[13],B=s[2],W=s[6],G=s[10],Z=s[14],X=s[3],it=s[7],wt=s[11],Ut=s[15];return r[0]=o*v+a*b+c*B+l*X,r[4]=o*C+a*D+c*W+l*it,r[8]=o*U+a*L+c*G+l*wt,r[12]=o*T+a*z+c*Z+l*Ut,r[1]=h*v+f*b+d*B+u*X,r[5]=h*C+f*D+d*W+u*it,r[9]=h*U+f*L+d*G+u*wt,r[13]=h*T+f*z+d*Z+u*Ut,r[2]=m*v+_*b+g*B+p*X,r[6]=m*C+_*D+g*W+p*it,r[10]=m*U+_*L+g*G+p*wt,r[14]=m*T+_*z+g*Z+p*Ut,r[3]=M*v+y*b+x*B+A*X,r[7]=M*C+y*D+x*W+A*it,r[11]=M*U+y*L+x*G+A*wt,r[15]=M*T+y*z+x*Z+A*Ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*f-s*l*f-r*a*d+n*l*d+s*a*u-n*c*u)+_*(+e*c*u-e*l*d+r*o*d-s*o*u+s*l*h-r*c*h)+g*(+e*l*f-e*a*u-r*o*f+n*o*u+r*a*h-n*l*h)+p*(-s*a*h-e*c*f+e*a*d+s*o*f-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],_=t[13],g=t[14],p=t[15],M=f*g*l-_*d*l+_*c*u-a*g*u-f*c*p+a*d*p,y=m*d*l-h*g*l-m*c*u+o*g*u+h*c*p-o*d*p,x=h*_*l-m*f*l+m*a*u-o*_*u-h*a*p+o*f*p,A=m*f*c-h*_*c-m*a*d+o*_*d+h*a*g-o*f*g,v=e*M+n*y+s*x+r*A;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/v;return t[0]=M*C,t[1]=(_*d*r-f*g*r-_*s*u+n*g*u+f*s*p-n*d*p)*C,t[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*p+n*c*p)*C,t[3]=(f*c*r-a*d*r-f*s*l+n*d*l+a*s*u-n*c*u)*C,t[4]=y*C,t[5]=(h*g*r-m*d*r+m*s*u-e*g*u-h*s*p+e*d*p)*C,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*C,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*u+e*c*u)*C,t[8]=x*C,t[9]=(m*f*r-h*_*r-m*n*u+e*_*u+h*n*p-e*f*p)*C,t[10]=(o*_*r-m*a*r+m*n*l-e*_*l-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*u-e*a*u)*C,t[12]=A*C,t[13]=(h*_*s-m*f*s+m*n*d-e*_*d-h*n*g+e*f*g)*C,t[14]=(m*a*s-o*_*s-m*n*c+e*_*c+o*n*g-e*a*g)*C,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,m=r*f,_=o*h,g=o*f,p=a*f,M=c*l,y=c*h,x=c*f,A=n.x,v=n.y,C=n.z;return s[0]=(1-(_+p))*A,s[1]=(u+x)*A,s[2]=(m-y)*A,s[3]=0,s[4]=(u-x)*v,s[5]=(1-(d+p))*v,s[6]=(g+M)*v,s[7]=0,s[8]=(m+y)*C,s[9]=(g-M)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Os.set(s[0],s[1],s[2]).length();const o=Os.set(s[4],s[5],s[6]).length(),a=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ci.copy(this);const l=1/r,h=1/o,f=1/a;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=f,ci.elements[9]*=f,ci.elements[10]*=f,e.setFromRotationMatrix(ci),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ii){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let u,m;if(a===Ii)u=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===sa)u=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ii){const c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),d=(e+t)*l,u=(n+s)*h;let m,_;if(a===Ii)m=(o+r)*f,_=-2*f;else if(a===sa)m=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Os=new N,ci=new ye,lp=new N(0,0,0),hp=new N(1,1,1),Hi=new N,yo=new N,Bn=new N,_h=new ye,xh=new Ji;class mi{constructor(t=0,e=0,n=0,s=mi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _h.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_h,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xh.setFromEuler(this),this.setFromQuaternion(xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mi.DEFAULT_ORDER="XYZ";class Ll{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let fp=0;const vh=new N,Bs=new Ji,Ai=new ye,So=new N,Ir=new N,up=new N,dp=new Ji,Mh=new N(1,0,0),yh=new N(0,1,0),Sh=new N(0,0,1),bh={type:"added"},pp={type:"removed"},ks={type:"childadded",child:null},Ha={type:"childremoved",child:null};class un extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const t=new N,e=new mi,n=new Ji,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new me}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(Mh,t)}rotateY(t){return this.rotateOnAxis(yh,t)}rotateZ(t){return this.rotateOnAxis(Sh,t)}translateOnAxis(t,e){return vh.copy(t).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mh,t)}translateY(t){return this.translateOnAxis(yh,t)}translateZ(t){return this.translateOnAxis(Sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?So.copy(t):So.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Ir,So,this.up):Ai.lookAt(So,Ir,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Ai),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bh),ks.child=t,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pp),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bh),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}un.DEFAULT_UP=new N(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const li=new N,Ri=new N,Va=new N,Ci=new N,Hs=new N,Vs=new N,Eh=new N,Ga=new N,Wa=new N,Xa=new N,qa=new Qe,$a=new Qe,Ya=new Qe;class Qn{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Ri.subVectors(n,e),Va.subVectors(t,e);const o=li.dot(li),a=li.dot(Ri),c=li.dot(Va),l=Ri.dot(Ri),h=Ri.dot(Va),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ci.x),c.addScaledVector(o,Ci.y),c.addScaledVector(a,Ci.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return qa.setScalar(0),$a.setScalar(0),Ya.setScalar(0),qa.fromBufferAttribute(t,e),$a.fromBufferAttribute(t,n),Ya.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(qa,r.x),o.addScaledVector($a,r.y),o.addScaledVector(Ya,r.z),o}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Ri.subVectors(t,e),li.cross(Ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),li.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Qn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Hs.subVectors(s,n),Vs.subVectors(r,n),Ga.subVectors(t,n);const c=Hs.dot(Ga),l=Vs.dot(Ga);if(c<=0&&l<=0)return e.copy(n);Wa.subVectors(t,s);const h=Hs.dot(Wa),f=Vs.dot(Wa);if(h>=0&&f<=h)return e.copy(s);const d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Hs,o);Xa.subVectors(t,r);const u=Hs.dot(Xa),m=Vs.dot(Xa);if(m>=0&&u<=m)return e.copy(r);const _=u*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Vs,a);const g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return Eh.subVectors(r,s),a=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(Eh,a);const p=1/(g+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Hs,o).addScaledVector(Vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},bo={h:0,s:0,l:0};function Za(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Pe.workingColorSpace){if(t=Kd(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Za(o,r,t+1/3),this.g=Za(o,r,t),this.b=Za(o,r,t-1/3)}return Pe.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const n=su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Pe.fromWorkingColorSpace(En.copy(this),t),Math.round(_e(En.r*255,0,255))*65536+Math.round(_e(En.g*255,0,255))*256+Math.round(_e(En.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.fromWorkingColorSpace(En.copy(this),e);const n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Pe.workingColorSpace){return Pe.fromWorkingColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Be){Pe.fromWorkingColorSpace(En.copy(this),t);const e=En.r,n=En.g,s=En.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(bo);const n=La(Vi.h,bo.h,e),s=La(Vi.s,bo.s,e),r=La(Vi.l,bo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new Kt;Kt.NAMES=su;let mp=0;class Qi extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=ar,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=yc,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(n.blending=this.blending),this.side!==Zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mc&&(n.blendSrc=this.blendSrc),this.blendDst!==yc&&(n.blendDst=this.blendDst),this.blendEquation!==ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Tn extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const on=new N,Eo=new ut;let gp=0;class Wn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sl,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sl&&(t.usage=this.usage),t}}class ru extends Wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ou extends Wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Se extends Wn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let _p=0;const Zn=new ye,ja=new un,Gs=new N,kn=new Es,Lr=new Es,xn=new N;class an extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nu(t)?ou:ru)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return ja.lookAt(t),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(kn.min,Lr.min),kn.expandByPoint(xn),xn.addVectors(kn.max,Lr.max),kn.expandByPoint(xn)):(kn.expandByPoint(Lr.min),kn.expandByPoint(Lr.max))}kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)xn.fromBufferAttribute(a,l),c&&(Gs.fromBufferAttribute(t,l),xn.add(Gs)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new N,c[U]=new N;const l=new N,h=new N,f=new N,d=new ut,u=new ut,m=new ut,_=new N,g=new N;function p(U,T,b){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,b),d.fromBufferAttribute(r,U),u.fromBufferAttribute(r,T),m.fromBufferAttribute(r,b),h.sub(l),f.sub(l),u.sub(d),m.sub(d);const D=1/(u.x*m.y-m.x*u.y);isFinite(D)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(D),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(D),a[U].add(_),a[T].add(_),a[b].add(_),c[U].add(g),c[T].add(g),c[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let U=0,T=M.length;U<T;++U){const b=M[U],D=b.start,L=b.count;for(let z=D,B=D+L;z<B;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const y=new N,x=new N,A=new N,v=new N;function C(U){A.fromBufferAttribute(s,U),v.copy(A);const T=a[U];y.copy(T),y.sub(A.multiplyScalar(A.dot(T))).normalize(),x.crossVectors(v,T);const D=x.dot(c[U])<0?-1:1;o.setXYZW(U,y.x,y.y,y.z,D)}for(let U=0,T=M.length;U<T;++U){const b=M[U],D=b.start,L=b.count;for(let z=D,B=D+L;z<B;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);const s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,f=new N;if(t)for(let d=0,u=t.count;d<u;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h);let u=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?u=c[_]*a.data.stride+a.offset:u=c[_]*h;for(let p=0;p<h;p++)d[m++]=l[u++]}return new Wn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new an,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const d=l[h],u=t(d,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){const u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wh=new ye,cs=new Il,wo=new Sr,Th=new N,To=new N,Ao=new N,Ro=new N,Ka=new N,Co=new N,Ah=new N,Po=new N;class fe extends un{constructor(t=new an,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Co.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(Ka.fromBufferAttribute(f,t),o?Co.addScaledVector(Ka,h):Co.addScaledVector(Ka.sub(e),h))}e.add(Co)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(wo.containsPoint(cs.origin)===!1&&(cs.intersectSphere(wo,Th)===null||cs.origin.distanceToSquared(Th)>(t.far-t.near)**2))&&(wh.copy(r).invert(),cs.copy(t.ray).applyMatrix4(wh),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],M=Math.max(g.start,u.start),y=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let x=M,A=y;x<A;x+=3){const v=a.getX(x),C=a.getX(x+1),U=a.getX(x+2);s=Io(this,p,t,n,l,h,f,v,C,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){const M=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);s=Io(this,o,t,n,l,h,f,M,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],M=Math.max(g.start,u.start),y=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let x=M,A=y;x<A;x+=3){const v=x,C=x+1,U=x+2;s=Io(this,p,t,n,l,h,f,v,C,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){const M=g,y=g+1,x=g+2;s=Io(this,o,t,n,l,h,f,M,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function xp(i,t,e,n,s,r,o,a){let c;if(t.side===zn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Zi,a),c===null)return null;Po.copy(a),Po.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Po);return l<e.near||l>e.far?null:{distance:l,point:Po.clone(),object:i}}function Io(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,To),i.getVertexPosition(c,Ao),i.getVertexPosition(l,Ro);const h=xp(i,t,e,n,To,Ao,Ro,Ah);if(h){const f=new N;Qn.getBarycoord(Ah,To,Ao,Ro,f),s&&(h.uv=Qn.getInterpolatedAttribute(s,a,c,l,f,new ut)),r&&(h.uv1=Qn.getInterpolatedAttribute(r,a,c,l,f,new ut)),o&&(h.normal=Qn.getInterpolatedAttribute(o,a,c,l,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new N,materialIndex:0};Qn.getNormal(To,Ao,Ro,d.normal),h.face=d,h.barycoord=f}return h}class Et extends an{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let d=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(f,2));function m(_,g,p,M,y,x,A,v,C,U,T){const b=x/C,D=A/U,L=x/2,z=A/2,B=v/2,W=C+1,G=U+1;let Z=0,X=0;const it=new N;for(let wt=0;wt<G;wt++){const Ut=wt*D-z;for(let ne=0;ne<W;ne++){const ee=ne*b-L;it[_]=ee*M,it[g]=Ut*y,it[p]=B,l.push(it.x,it.y,it.z),it[_]=0,it[g]=0,it[p]=v>0?1:-1,h.push(it.x,it.y,it.z),f.push(ne/C),f.push(1-wt/U),Z+=1}}for(let wt=0;wt<U;wt++)for(let Ut=0;Ut<C;Ut++){const ne=d+Ut+W*wt,ee=d+Ut+W*(wt+1),J=d+(Ut+1)+W*(wt+1),ct=d+(Ut+1)+W*wt;c.push(ne,ee,ct),c.push(ee,J,ct),X+=6}a.addGroup(u,X,T),u+=X,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Et(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function vr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ln(i){const t={};for(let e=0;e<i.length;e++){const n=vr(i[e]);for(const s in n)t[s]=n[s]}return t}function vp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function au(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}const Mp={clone:vr,merge:Ln};var yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ji extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=vp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class cu extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new N,Rh=new ut,Ch=new ut;class jn extends cu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=rl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rl*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Rh,Ch),e.subVectors(Ch,Rh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ia*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ws=-90,Xs=1;class bp extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jn(Ws,Xs,t,e);s.layers=this.layers,this.add(s);const r=new jn(Ws,Xs,t,e);r.layers=this.layers,this.add(r);const o=new jn(Ws,Xs,t,e);o.layers=this.layers,this.add(o);const a=new jn(Ws,Xs,t,e);a.layers=this.layers,this.add(a);const c=new jn(Ws,Xs,t,e);c.layers=this.layers,this.add(c);const l=new jn(Ws,Xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class lu extends Rn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:pr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ep extends Ss{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new lu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Et(5,5,5),r=new ji({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:$i});r.uniforms.tEquirect.value=e;const o=new fe(s,r),a=e.minFilter;return e.minFilter===vs&&(e.minFilter=Mi),new bp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class gt extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wp={type:"move"};class Ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;l.inputState.pinching&&d>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Dl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=n}clone(){return new Dl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Tp extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ap{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sl,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const In=new N;class oa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new oa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ws extends Qi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let qs;const Dr=new N,$s=new N,Ys=new N,Zs=new ut,Ur=new ut,hu=new ye,Lo=new N,Nr=new N,Do=new N,Ph=new ut,Qa=new ut,Ih=new ut;class br extends un{constructor(t=new ws){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new an;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ap(e,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new oa(n,3,0,!1)),qs.setAttribute("uv",new oa(n,2,3,!1))}this.geometry=qs,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),hu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-Ys.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Uo(Lo.set(-.5,-.5,0),Ys,o,$s,s,r),Uo(Nr.set(.5,-.5,0),Ys,o,$s,s,r),Uo(Do.set(.5,.5,0),Ys,o,$s,s,r),Ph.set(0,0),Qa.set(1,0),Ih.set(1,1);let a=t.ray.intersectTriangle(Lo,Nr,Do,!1,Dr);if(a===null&&(Uo(Nr.set(-.5,.5,0),Ys,o,$s,s,r),Qa.set(0,1),a=t.ray.intersectTriangle(Lo,Do,Nr,!1,Dr),a===null))return;const c=t.ray.origin.distanceTo(Dr);c<t.near||c>t.far||e.push({distance:c,point:Dr.clone(),uv:Qn.getInterpolation(Dr,Lo,Nr,Do,Ph,Qa,Ih,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Uo(i,t,e,n,s,r){Zs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ur.x=r*Zs.x-s*Zs.y,Ur.y=s*Zs.x+r*Zs.y):Ur.copy(Zs),i.copy(t),i.x+=Ur.x,i.y+=Ur.y,i.applyMatrix4(hu)}class Rp extends Rn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Gn,h=Gn,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lh extends Wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const js=new ye,Dh=new ye,No=[],Uh=new Es,Cp=new ye,zr=new fe,Fr=new Sr;class fn extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Uh.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Uh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Fr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),Dh.multiplyMatrices(n,js),zr.matrixWorld=Dh,zr.raycast(t,No);for(let o=0,a=No.length;o<a;o++){const c=No[o];c.instanceId=r,c.object=this,e.push(c)}No.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Lh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rp(new Float32Array(s*this.count),s,this.count,wl,yi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const tc=new N,Pp=new N,Ip=new me;class ds{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=tc.subVectors(n,e).cross(Pp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(tc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ip.getNormalMatrix(t),s=this.coplanarPoint(tc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ls=new Sr,zo=new N;class Ul{constructor(t=new ds,e=new ds,n=new ds,s=new ds,r=new ds,o=new ds){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ii){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],u=s[8],m=s[9],_=s[10],g=s[11],p=s[12],M=s[13],y=s[14],x=s[15];if(n[0].setComponents(c-r,d-l,g-u,x-p).normalize(),n[1].setComponents(c+r,d+l,g+u,x+p).normalize(),n[2].setComponents(c+o,d+h,g+m,x+M).normalize(),n[3].setComponents(c-o,d-h,g-m,x-M).normalize(),n[4].setComponents(c-a,d-f,g-_,x-y).normalize(),e===Ii)n[5].setComponents(c+a,d+f,g+_,x+y).normalize();else if(e===sa)n[5].setComponents(a,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){return ls.center.set(0,0,0),ls.radius=.7071067811865476,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(zo.x=s.normal.x>0?t.max.x:t.min.x,zo.y=s.normal.y>0?t.max.y:t.min.y,zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nl extends Qi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const aa=new N,ca=new N,Nh=new ye,Or=new Il,Fo=new Sr,ec=new N,zh=new N;class Lp extends un{constructor(t=new an,e=new Nl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)aa.fromBufferAttribute(e,s-1),ca.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=aa.distanceTo(ca);t.setAttribute("lineDistance",new Se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,t.ray.intersectsSphere(Fo)===!1)return;Nh.copy(s).invert(),Or.copy(t.ray).applyMatrix4(Nh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=u,g=m-1;_<g;_+=l){const p=h.getX(_),M=h.getX(_+1),y=Oo(this,t,Or,c,p,M,_);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(u),p=Oo(this,t,Or,c,_,g,m-1);p&&e.push(p)}}else{const u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=u,g=m-1;_<g;_+=l){const p=Oo(this,t,Or,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=Oo(this,t,Or,c,m-1,u,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Oo(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(aa.fromBufferAttribute(a,s),ca.fromBufferAttribute(a,r),e.distanceSqToSegment(aa,ca,ec,zh)>n)return;ec.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ec);if(!(l<t.near||l>t.far))return{distance:l,point:zh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Fh=new N,Oh=new N;class fu extends Lp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Fh.fromBufferAttribute(e,s),Oh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fh.distanceTo(Oh);t.setAttribute("lineDistance",new Se(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fn extends Rn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class uu extends Rn{constructor(t,e,n,s,r,o,a,c,l,h=cr){if(h!==cr&&h!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cr&&(n=ys),n===void 0&&h===_r&&(n=gr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Gn,this.minFilter=c!==void 0?c:Gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ut:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,s=[],r=[],o=[],a=new N,c=new ye;for(let u=0;u<=t;u++){const m=u/t;s[u]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(_e(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(_e(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class zl extends Si{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Dp extends zl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Fl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Bo=new N,nc=new Fl,ic=new Fl,sc=new Fl;class Up extends Si{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),l=Bo);const f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),nc.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,m,_,g),ic.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,m,_,g),sc.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),ic.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),sc.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(nc.calc(c),ic.calc(c),sc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Np(i,t){const e=1-i;return e*e*t}function zp(i,t){return 2*(1-i)*i*t}function Fp(i,t){return i*i*t}function Gr(i,t,e,n){return Np(i,t)+zp(i,e)+Fp(i,n)}function Op(i,t){const e=1-i;return e*e*e*t}function Bp(i,t){const e=1-i;return 3*e*e*i*t}function kp(i,t){return 3*(1-i)*i*i*t}function Hp(i,t){return i*i*i*t}function Wr(i,t,e,n,s){return Op(i,t)+Bp(i,e)+kp(i,n)+Hp(i,s)}class du extends Si{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vp extends Si{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y),Wr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pu extends Si{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gp extends Si{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mu extends Si{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(t,s.x,r.x,o.x),Gr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wp extends Si{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(t,s.x,r.x,o.x),Gr(t,s.y,r.y,o.y),Gr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gu extends Si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Bh(a,c.x,l.x,h.x,f.x),Bh(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var ol=Object.freeze({__proto__:null,ArcCurve:Dp,CatmullRomCurve3:Up,CubicBezierCurve:du,CubicBezierCurve3:Vp,EllipseCurve:zl,LineCurve:pu,LineCurve3:Gp,QuadraticBezierCurve:mu,QuadraticBezierCurve3:Wp,SplineCurve:gu});class Xp extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ol[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ol[s.type]().fromJSON(s))}return this}}class al extends Xp{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new pu(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new mu(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new du(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new gu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new zl(t,e,n,s,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ga extends an{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,f=new N,d=new ut,u=new N,m=new N,_=new N;let g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,u.x=p*1,u.y=-g,u.z=p*0,_.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),c.push(u.x,u.y,u.z),_.copy(m)}for(let M=0;M<=e;M++){const y=n+M*h*s,x=Math.sin(y),A=Math.cos(y);for(let v=0;v<=t.length-1;v++){f.x=t[v].x*x,f.y=t[v].y,f.z=t[v].x*A,o.push(f.x,f.y,f.z),d.x=M/e,d.y=v/(t.length-1),a.push(d.x,d.y);const C=c[3*v+0]*x,U=c[3*v+1],T=c[3*v+0]*A;l.push(C,U,T)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){const x=y+M*t.length,A=x,v=x+t.length,C=x+t.length+1,U=x+1;r.push(A,v,U),r.push(C,U,v)}this.setIndex(r),this.setAttribute("position",new Se(o,3)),this.setAttribute("uv",new Se(a,2)),this.setAttribute("normal",new Se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ga(t.points,t.segments,t.phiStart,t.phiLength)}}class Ms extends ga{constructor(t=1,e=1,n=4,s=8){const r=new al;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Ms(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ki extends an{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new N,h=new ut;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const u=n+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(a,3)),this.setAttribute("uv",new Se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ft extends an{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],u=[];let m=0;const _=[],g=n/2;let p=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Se(f,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(u,2));function M(){const x=new N,A=new N;let v=0;const C=(e-t)/n;for(let U=0;U<=r;U++){const T=[],b=U/r,D=b*(e-t)+t;for(let L=0;L<=s;L++){const z=L/s,B=z*c+a,W=Math.sin(B),G=Math.cos(B);A.x=D*W,A.y=-b*n+g,A.z=D*G,f.push(A.x,A.y,A.z),x.set(W,C,G).normalize(),d.push(x.x,x.y,x.z),u.push(z,1-b),T.push(m++)}_.push(T)}for(let U=0;U<s;U++)for(let T=0;T<r;T++){const b=_[T][U],D=_[T+1][U],L=_[T+1][U+1],z=_[T][U+1];(t>0||T!==0)&&(h.push(b,D,z),v+=3),(e>0||T!==r-1)&&(h.push(D,L,z),v+=3)}l.addGroup(p,v,0),p+=v}function y(x){const A=m,v=new ut,C=new N;let U=0;const T=x===!0?t:e,b=x===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,g*b,0),d.push(0,b,0),u.push(.5,.5),m++;const D=m;for(let L=0;L<=s;L++){const B=L/s*c+a,W=Math.cos(B),G=Math.sin(B);C.x=T*G,C.y=g*b,C.z=T*W,f.push(C.x,C.y,C.z),d.push(0,b,0),v.x=W*.5+.5,v.y=G*.5*b+.5,u.push(v.x,v.y),m++}for(let L=0;L<s;L++){const z=A+L,B=D+L;x===!0?h.push(B,B+1,z):h.push(B+1,B,z),U+=3}l.addGroup(p,U,x===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ft(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vn extends Ft{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new vn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ol extends an{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new N,x=new N,A=new N;for(let v=0;v<e.length;v+=3)u(e[v+0],y),u(e[v+1],x),u(e[v+2],A),c(y,x,A,M)}function c(M,y,x,A){const v=A+1,C=[];for(let U=0;U<=v;U++){C[U]=[];const T=M.clone().lerp(x,U/v),b=y.clone().lerp(x,U/v),D=v-U;for(let L=0;L<=D;L++)L===0&&U===v?C[U][L]=T:C[U][L]=T.clone().lerp(b,L/D)}for(let U=0;U<v;U++)for(let T=0;T<2*(v-U)-1;T++){const b=Math.floor(T/2);T%2===0?(d(C[U][b+1]),d(C[U+1][b]),d(C[U][b])):(d(C[U][b+1]),d(C[U+1][b+1]),d(C[U+1][b]))}}function l(M){const y=new N;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(M),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const M=new N;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const x=g(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;o.push(x,1-A)}m(),f()}function f(){for(let M=0;M<o.length;M+=6){const y=o[M+0],x=o[M+2],A=o[M+4],v=Math.max(y,x,A),C=Math.min(y,x,A);v>.9&&C<.1&&(y<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function u(M,y){const x=M*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function m(){const M=new N,y=new N,x=new N,A=new N,v=new ut,C=new ut,U=new ut;for(let T=0,b=0;T<r.length;T+=9,b+=6){M.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),x.set(r[T+6],r[T+7],r[T+8]),v.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),U.set(o[b+4],o[b+5]),A.copy(M).add(y).add(x).divideScalar(3);const D=g(A);_(v,b+0,M,D),_(C,b+2,y,D),_(U,b+4,x,D)}}function _(M,y,x,A){A<0&&M.x===1&&(o[y]=M.x-1),x.x===0&&x.z===0&&(o[y]=A/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ol(t.vertices,t.indices,t.radius,t.details)}}class _u extends al{constructor(t){super(t),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new al().fromJSON(s))}return this}}class qp{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let o=xu(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let c,l,h,f,d,u,m;if(s&&(o=Kp(t,e,o,n)),t.length>80*n){c=h=t[0],l=f=t[1];for(let _=n;_<r;_+=n)d=t[_],u=t[_+1],d<c&&(c=d),u<l&&(l=u),d>h&&(h=d),u>f&&(f=u);m=Math.max(h-c,f-l),m=m!==0?32767/m:0}return Qr(o,a,n,c,l,m,0),a}}function xu(i,t,e,n,s){let r,o;if(s===cm(i,t,e,n)>0)for(r=t;r<e;r+=n)o=kh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=kh(r,i[r],i[r+1],o);return o&&_a(o,o.next)&&(eo(o),o=o.next),o}function bs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_a(e,e.next)||je(e.prev,e,e.next)===0)){if(eo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&nm(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Yp(i,n,s,r):$p(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),eo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Zp(bs(i),t,e),Qr(i,t,e,n,s,r,2)):o===2&&jp(i,t,e,n,s,r):Qr(bs(i),t,e,n,s,r,1);break}}}function $p(i){const t=i.prev,e=i,n=i.next;if(je(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&nr(s,a,r,c,o,l,m.x,m.y)&&je(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Yp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(je(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,u=a<c?a<l?a:l:c<l?c:l,m=h<f?h<d?h:d:f<d?f:d,_=a>c?a>l?a:l:c>l?c:l,g=h>f?h>d?h:d:f>d?f:d,p=cl(u,m,t,e,n),M=cl(_,g,t,e,n);let y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=M;){if(y.x>=u&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&nr(a,h,c,f,l,d,y.x,y.y)&&je(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=u&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&nr(a,h,c,f,l,d,x.x,x.y)&&je(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=u&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&nr(a,h,c,f,l,d,y.x,y.y)&&je(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=u&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&nr(a,h,c,f,l,d,x.x,x.y)&&je(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Zp(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!_a(s,r)&&vu(s,n,n.next,r)&&to(s,r)&&to(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),eo(n),eo(n.next),n=i=r),n=n.next}while(n!==i);return bs(n)}function jp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rm(o,a)){let c=Mu(o,a);o=bs(o,o.next),c=bs(c,c.next),Qr(o,t,e,n,s,r,0),Qr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Kp(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=xu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(sm(l));for(s.sort(Jp),r=0;r<s.length;r++)e=Qp(s[r],e);return e}function Jp(i,t){return i.x-t.x}function Qp(i,t){const e=tm(i,t);if(!e)return t;const n=Mu(e,i);return bs(n,n.next),bs(e,e.next)}function tm(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&nr(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),to(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&em(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function em(i,t){return je(i.prev,i,t.prev)<0&&je(t.next,i,i.next)<0}function nm(i,t,e,n){let s=i;do s.z===0&&(s.z=cl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,im(s)}function im(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function cl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function sm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function rm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!om(i,t)&&(to(i,t)&&to(t,i)&&am(i,t)&&(je(i.prev,i,t.prev)||je(i,t.prev,t))||_a(i,t)&&je(i.prev,i,i.next)>0&&je(t.prev,t,t.next)>0)}function je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _a(i,t){return i.x===t.x&&i.y===t.y}function vu(i,t,e,n){const s=Ho(je(i,t,e)),r=Ho(je(i,t,n)),o=Ho(je(e,n,i)),a=Ho(je(e,n,t));return!!(s!==r&&o!==a||s===0&&ko(i,e,t)||r===0&&ko(i,n,t)||o===0&&ko(e,i,n)||a===0&&ko(e,t,n))}function ko(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ho(i){return i>0?1:i<0?-1:0}function om(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function to(i,t){return je(i.prev,i,i.next)<0?je(i,t,i.next)>=0&&je(i,i.prev,t)>=0:je(i,t,i.prev)<0||je(i,i.next,t)<0}function am(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Mu(i,t){const e=new ll(i.i,i.x,i.y),n=new ll(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function kh(i,t,e,n){const s=new ll(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ll(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function cm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Xr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Xr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Hh(t),Vh(n,t);let o=t.length;e.forEach(Hh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Vh(n,e[c]);const a=qp.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Hh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Bl extends an{constructor(t=new _u([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:lm;let y,x=!1,A,v,C,U;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,A=p.computeFrenetFrames(h,!1),v=new N,C=new N,U=new N),d||(g=0,u=0,m=0,_=0);const T=a.extractPoints(l);let b=T.shape;const D=T.holes;if(!Xr.isClockWise(b)){b=b.reverse();for(let st=0,ot=D.length;st<ot;st++){const I=D[st];Xr.isClockWise(I)&&(D[st]=I.reverse())}}const z=Xr.triangulateShape(b,D),B=b;for(let st=0,ot=D.length;st<ot;st++){const I=D[st];b=b.concat(I)}function W(st,ot,I){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(ot,I)}const G=b.length,Z=z.length;function X(st,ot,I){let Gt,ht,_t;const nt=st.x-ot.x,tt=st.y-ot.y,lt=I.x-st.x,R=I.y-st.y,E=nt*nt+tt*tt,V=nt*R-tt*lt;if(Math.abs(V)>Number.EPSILON){const K=Math.sqrt(E),rt=Math.sqrt(lt*lt+R*R),j=ot.x-tt/K,Ht=ot.y+nt/K,bt=I.x-R/rt,Lt=I.y+lt/rt,ue=((bt-j)*R-(Lt-Ht)*lt)/(nt*R-tt*lt);Gt=j+nt*ue-st.x,ht=Ht+tt*ue-st.y;const ft=Gt*Gt+ht*ht;if(ft<=2)return new ut(Gt,ht);_t=Math.sqrt(ft/2)}else{let K=!1;nt>Number.EPSILON?lt>Number.EPSILON&&(K=!0):nt<-Number.EPSILON?lt<-Number.EPSILON&&(K=!0):Math.sign(tt)===Math.sign(R)&&(K=!0),K?(Gt=-tt,ht=nt,_t=Math.sqrt(E)):(Gt=nt,ht=tt,_t=Math.sqrt(E/2))}return new ut(Gt/_t,ht/_t)}const it=[];for(let st=0,ot=B.length,I=ot-1,Gt=st+1;st<ot;st++,I++,Gt++)I===ot&&(I=0),Gt===ot&&(Gt=0),it[st]=X(B[st],B[I],B[Gt]);const wt=[];let Ut,ne=it.concat();for(let st=0,ot=D.length;st<ot;st++){const I=D[st];Ut=[];for(let Gt=0,ht=I.length,_t=ht-1,nt=Gt+1;Gt<ht;Gt++,_t++,nt++)_t===ht&&(_t=0),nt===ht&&(nt=0),Ut[Gt]=X(I[Gt],I[_t],I[nt]);wt.push(Ut),ne=ne.concat(Ut)}for(let st=0;st<g;st++){const ot=st/g,I=u*Math.cos(ot*Math.PI/2),Gt=m*Math.sin(ot*Math.PI/2)+_;for(let ht=0,_t=B.length;ht<_t;ht++){const nt=W(B[ht],it[ht],Gt);pt(nt.x,nt.y,-I)}for(let ht=0,_t=D.length;ht<_t;ht++){const nt=D[ht];Ut=wt[ht];for(let tt=0,lt=nt.length;tt<lt;tt++){const R=W(nt[tt],Ut[tt],Gt);pt(R.x,R.y,-I)}}}const ee=m+_;for(let st=0;st<G;st++){const ot=d?W(b[st],ne[st],ee):b[st];x?(C.copy(A.normals[0]).multiplyScalar(ot.x),v.copy(A.binormals[0]).multiplyScalar(ot.y),U.copy(y[0]).add(C).add(v),pt(U.x,U.y,U.z)):pt(ot.x,ot.y,0)}for(let st=1;st<=h;st++)for(let ot=0;ot<G;ot++){const I=d?W(b[ot],ne[ot],ee):b[ot];x?(C.copy(A.normals[st]).multiplyScalar(I.x),v.copy(A.binormals[st]).multiplyScalar(I.y),U.copy(y[st]).add(C).add(v),pt(U.x,U.y,U.z)):pt(I.x,I.y,f/h*st)}for(let st=g-1;st>=0;st--){const ot=st/g,I=u*Math.cos(ot*Math.PI/2),Gt=m*Math.sin(ot*Math.PI/2)+_;for(let ht=0,_t=B.length;ht<_t;ht++){const nt=W(B[ht],it[ht],Gt);pt(nt.x,nt.y,f+I)}for(let ht=0,_t=D.length;ht<_t;ht++){const nt=D[ht];Ut=wt[ht];for(let tt=0,lt=nt.length;tt<lt;tt++){const R=W(nt[tt],Ut[tt],Gt);x?pt(R.x,R.y+y[h-1].y,y[h-1].x+I):pt(R.x,R.y,f+I)}}}J(),ct();function J(){const st=s.length/3;if(d){let ot=0,I=G*ot;for(let Gt=0;Gt<Z;Gt++){const ht=z[Gt];Bt(ht[2]+I,ht[1]+I,ht[0]+I)}ot=h+g*2,I=G*ot;for(let Gt=0;Gt<Z;Gt++){const ht=z[Gt];Bt(ht[0]+I,ht[1]+I,ht[2]+I)}}else{for(let ot=0;ot<Z;ot++){const I=z[ot];Bt(I[2],I[1],I[0])}for(let ot=0;ot<Z;ot++){const I=z[ot];Bt(I[0]+G*h,I[1]+G*h,I[2]+G*h)}}n.addGroup(st,s.length/3-st,0)}function ct(){const st=s.length/3;let ot=0;Ot(B,ot),ot+=B.length;for(let I=0,Gt=D.length;I<Gt;I++){const ht=D[I];Ot(ht,ot),ot+=ht.length}n.addGroup(st,s.length/3-st,1)}function Ot(st,ot){let I=st.length;for(;--I>=0;){const Gt=I;let ht=I-1;ht<0&&(ht=st.length-1);for(let _t=0,nt=h+g*2;_t<nt;_t++){const tt=G*_t,lt=G*(_t+1),R=ot+Gt+tt,E=ot+ht+tt,V=ot+ht+lt,K=ot+Gt+lt;mt(R,E,V,K)}}}function pt(st,ot,I){c.push(st),c.push(ot),c.push(I)}function Bt(st,ot,I){It(st),It(ot),It(I);const Gt=s.length/3,ht=M.generateTopUV(n,s,Gt-3,Gt-2,Gt-1);ce(ht[0]),ce(ht[1]),ce(ht[2])}function mt(st,ot,I,Gt){It(st),It(ot),It(Gt),It(ot),It(I),It(Gt);const ht=s.length/3,_t=M.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);ce(_t[0]),ce(_t[1]),ce(_t[3]),ce(_t[1]),ce(_t[2]),ce(_t[3])}function It(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function ce(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return hm(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ol[s.type]().fromJSON(s)),new Bl(n,t.options)}}const lm={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ut(r,o),new ut(a,c),new ut(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],u=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ut(o,1-c),new ut(l,1-f),new ut(d,1-m),new ut(_,1-p)]:[new ut(a,1-c),new ut(h,1-f),new ut(u,1-m),new ut(g,1-p)]}};function hm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ts extends Ol{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ts(t.radius,t.detail)}}class Sn extends an{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,u=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const M=p*d-o;for(let y=0;y<l;y++){const x=y*f-r;m.push(x,-M,0),_.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const y=M+l*p,x=M+l*(p+1),A=M+1+l*(p+1),v=M+1+l*p;u.push(y,x,v),u.push(x,A,v)}this.setIndex(u),this.setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ao extends an{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let f=t;const d=(e-t)/s,u=new N,m=new ut;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const p=r+g/n*o;u.x=f*Math.cos(p),u.y=f*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=d}for(let _=0;_<s;_++){const g=_*(n+1);for(let p=0;p<n;p++){const M=p+g,y=M,x=M+n+1,A=M+n+2,v=M+1;a.push(y,x,v),a.push(x,A,v)}}this.setIndex(a),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ao(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class he extends an{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new N,d=new N,u=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const M=[],y=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){const v=A/e;f.x=-t*Math.cos(s+v*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+v*r)*Math.sin(o+y*a),m.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),g.push(v+x,1-y),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const y=h[p][M+1],x=h[p][M],A=h[p+1][M],v=h[p+1][M+1];(p!==0||o>0)&&u.push(y,x,v),(p!==n-1||c<Math.PI)&&u.push(x,A,v)}this.setIndex(u),this.setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class si extends an{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new N,f=new N,d=new N;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){const _=m/s*r,g=u/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){const _=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,M=(s+1)*u+m;o.push(_,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class kl extends an{constructor(t=1,e=.4,n=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:o},n=Math.floor(n),s=Math.floor(s);const a=[],c=[],l=[],h=[],f=new N,d=new N,u=new N,m=new N,_=new N,g=new N,p=new N;for(let y=0;y<=n;++y){const x=y/n*r*Math.PI*2;M(x,r,o,t,u),M(x+.01,r,o,t,m),g.subVectors(m,u),p.addVectors(m,u),_.crossVectors(g,p),p.crossVectors(_,g),_.normalize(),p.normalize();for(let A=0;A<=s;++A){const v=A/s*Math.PI*2,C=-e*Math.cos(v),U=e*Math.sin(v);f.x=u.x+(C*p.x+U*_.x),f.y=u.y+(C*p.y+U*_.y),f.z=u.z+(C*p.z+U*_.z),c.push(f.x,f.y,f.z),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),h.push(y/n),h.push(A/s)}}for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){const A=(s+1)*(y-1)+(x-1),v=(s+1)*y+(x-1),C=(s+1)*y+x,U=(s+1)*(y-1)+x;a.push(A,v,U),a.push(v,C,U)}this.setIndex(a),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(h,2));function M(y,x,A,v,C){const U=Math.cos(y),T=Math.sin(y),b=A/x*y,D=Math.cos(b);C.x=v*(2+D)*.5*U,C.y=v*(2+D)*T*.5,C.z=v*Math.sin(b)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kl(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class fm extends an{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],n=new Set,s=new N,r=new N;if(t.index!==null){const o=t.attributes.position,a=t.index;let c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){const f=c[l],d=f.start,u=f.count;for(let m=d,_=d+u;m<_;m+=3)for(let g=0;g<3;g++){const p=a.getX(m+g),M=a.getX(m+(g+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,M),Gh(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{const o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){const h=3*a+l,f=3*a+(l+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,f),Gh(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Se(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Gh(i,t,e){const n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}class la extends Qi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Kt(16777215),this.specular=new Kt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ke extends Qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class um extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class dm extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class yu extends un{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class pm extends yu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const rc=new ye,Wh=new N,Xh=new N;class mm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ul,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wh),Xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xh),e.updateMatrixWorld(),rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Su extends cu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class gm extends mm{constructor(){super(new Su(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _m extends yu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new gm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class xm extends jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class vm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=qh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=qh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function qh(){return performance.now()}const $h=new ye;class Yh{constructor(t,e,n=0,s=1/0){this.ray=new Il(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ll,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $h.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($h),this}intersectObject(t,e=!0,n=[]){return hl(t,this,n,e),n.sort(Zh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)hl(t[s],this,n,e);return n.sort(Zh),n}}function Zh(i,t){return i.distance-t.distance}function hl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)hl(r[o],t,e,!0)}}function jh(i,t,e,n){const s=Mm(n);switch(e){case Zf:return i*t;case Kf:return i*t;case Jf:return i*t*2;case wl:return i*t/s.components*s.byteLength;case Tl:return i*t/s.components*s.byteLength;case Qf:return i*t*2/s.components*s.byteLength;case Al:return i*t*2/s.components*s.byteLength;case jf:return i*t*3/s.components*s.byteLength;case di:return i*t*4/s.components*s.byteLength;case Rl:return i*t*4/s.components*s.byteLength;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:case Nc:return Math.max(i,16)*Math.max(t,8)/4;case Lc:case Uc:return Math.max(i,8)*Math.max(t,8)/2;case zc:case Fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jo:case Qc:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case tu:case el:return Math.ceil(i/4)*Math.ceil(t/4)*8;case nl:case il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mm(i){switch(i){case Ui:case qf:return{byteLength:1,components:1};case Jr:case $f:case oo:return{byteLength:2,components:1};case bl:case El:return{byteLength:2,components:4};case ys:case Sl:case yi:return{byteLength:4,components:1};case Yf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ym(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){const m=f[d],_=f[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,f[d]=_)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){const _=f[u];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bm=`#ifdef USE_ALPHAHASH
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
#endif`,Em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rm=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pm=`#ifdef USE_BATCHING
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
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$m=`vec3 transformedNormal = objectNormal;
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
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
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
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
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
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v0=`PhysicalMaterial material;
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
#endif`,M0=`struct PhysicalMaterial {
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
}`,y0=`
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I0=`#if defined( USE_POINTS_UV )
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
#endif`,L0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W0=`#ifdef USE_NORMALMAP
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
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,og=`float getShadowMask() {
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
}`,ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`#include <common>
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
}`,Rg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Cg=`#define DISTANCE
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
}`,Pg=`#define DISTANCE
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,Fg=`#define LAMBERT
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
}`,Og=`#define LAMBERT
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
}`,Bg=`#define MATCAP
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
}`,kg=`#define MATCAP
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
}`,Hg=`#define NORMAL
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
}`,Vg=`#define NORMAL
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
}`,Gg=`#define PHONG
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define STANDARD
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
}`,$g=`#define TOON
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
}`,Yg=`#define TOON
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
}`,Zg=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Jg=`uniform vec3 color;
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
}`,Qg=`uniform float rotation;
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
}`,t_=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Sm,alphahash_pars_fragment:bm,alphamap_fragment:Em,alphamap_pars_fragment:wm,alphatest_fragment:Tm,alphatest_pars_fragment:Am,aomap_fragment:Rm,aomap_pars_fragment:Cm,batching_pars_vertex:Pm,batching_vertex:Im,begin_vertex:Lm,beginnormal_vertex:Dm,bsdfs:Um,iridescence_fragment:Nm,bumpmap_pars_fragment:zm,clipping_planes_fragment:Fm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:km,color_fragment:Hm,color_pars_fragment:Vm,color_pars_vertex:Gm,color_vertex:Wm,common:Xm,cube_uv_reflection_fragment:qm,defaultnormal_vertex:$m,displacementmap_pars_vertex:Ym,displacementmap_vertex:Zm,emissivemap_fragment:jm,emissivemap_pars_fragment:Km,colorspace_fragment:Jm,colorspace_pars_fragment:Qm,envmap_fragment:t0,envmap_common_pars_fragment:e0,envmap_pars_fragment:n0,envmap_pars_vertex:i0,envmap_physical_pars_fragment:p0,envmap_vertex:s0,fog_vertex:r0,fog_pars_vertex:o0,fog_fragment:a0,fog_pars_fragment:c0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:h0,lights_lambert_fragment:f0,lights_lambert_pars_fragment:u0,lights_pars_begin:d0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:_0,lights_phong_pars_fragment:x0,lights_physical_fragment:v0,lights_physical_pars_fragment:M0,lights_fragment_begin:y0,lights_fragment_maps:S0,lights_fragment_end:b0,logdepthbuf_fragment:E0,logdepthbuf_pars_fragment:w0,logdepthbuf_pars_vertex:T0,logdepthbuf_vertex:A0,map_fragment:R0,map_pars_fragment:C0,map_particle_fragment:P0,map_particle_pars_fragment:I0,metalnessmap_fragment:L0,metalnessmap_pars_fragment:D0,morphinstance_vertex:U0,morphcolor_vertex:N0,morphnormal_vertex:z0,morphtarget_pars_vertex:F0,morphtarget_vertex:O0,normal_fragment_begin:B0,normal_fragment_maps:k0,normal_pars_fragment:H0,normal_pars_vertex:V0,normal_vertex:G0,normalmap_pars_fragment:W0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:q0,clearcoat_pars_fragment:$0,iridescence_pars_fragment:Y0,opaque_fragment:Z0,packing:j0,premultiplied_alpha_fragment:K0,project_vertex:J0,dithering_fragment:Q0,dithering_pars_fragment:tg,roughnessmap_fragment:eg,roughnessmap_pars_fragment:ng,shadowmap_pars_fragment:ig,shadowmap_pars_vertex:sg,shadowmap_vertex:rg,shadowmask_pars_fragment:og,skinbase_vertex:ag,skinning_pars_vertex:cg,skinning_vertex:lg,skinnormal_vertex:hg,specularmap_fragment:fg,specularmap_pars_fragment:ug,tonemapping_fragment:dg,tonemapping_pars_fragment:pg,transmission_fragment:mg,transmission_pars_fragment:gg,uv_pars_fragment:_g,uv_pars_vertex:xg,uv_vertex:vg,worldpos_vertex:Mg,background_vert:yg,background_frag:Sg,backgroundCube_vert:bg,backgroundCube_frag:Eg,cube_vert:wg,cube_frag:Tg,depth_vert:Ag,depth_frag:Rg,distanceRGBA_vert:Cg,distanceRGBA_frag:Pg,equirect_vert:Ig,equirect_frag:Lg,linedashed_vert:Dg,linedashed_frag:Ug,meshbasic_vert:Ng,meshbasic_frag:zg,meshlambert_vert:Fg,meshlambert_frag:Og,meshmatcap_vert:Bg,meshmatcap_frag:kg,meshnormal_vert:Hg,meshnormal_frag:Vg,meshphong_vert:Gg,meshphong_frag:Wg,meshphysical_vert:Xg,meshphysical_frag:qg,meshtoon_vert:$g,meshtoon_frag:Yg,points_vert:Zg,points_frag:jg,shadow_vert:Kg,shadow_frag:Jg,sprite_vert:Qg,sprite_frag:t_},At={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},_i={basic:{uniforms:Ln([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Ln([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Ln([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Ln([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Ln([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Ln([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Ln([At.points,At.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Ln([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Ln([At.common,At.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Ln([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Ln([At.sprite,At.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Ln([At.common,At.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Ln([At.lights,At.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};_i.physical={uniforms:Ln([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const Vo={r:0,b:0,g:0},hs=new mi,e_=new ye;function n_(i,t,e,n,s,r,o){const a=new Kt(0);let c=r===!0?0:1,l,h,f=null,d=0,u=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const A=m(y);A===null?p(a,c):A&&A.isColor&&(p(A,1),x=!0);const v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,x){const A=m(x);A&&(A.isCubeTexture||A.mapping===ma)?(h===void 0&&(h=new fe(new Et(1,1,1),new ji({name:"BackgroundCubeMaterial",uniforms:vr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),hs.copy(x.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(e_.makeRotationFromEuler(hs)),h.material.toneMapped=Pe.getTransfer(A.colorSpace)!==Ue,(f!==A||d!==A.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=A,d=A.version,u=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new fe(new Sn(2,2),new ji({name:"BackgroundMaterial",uniforms:vr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Pe.getTransfer(A.colorSpace)!==Ue,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||d!==A.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=A,d=A.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(Vo,au(i)),n.buffers.color.setClear(Vo.r,Vo.g,Vo.b,x,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:_,addToRenderList:g,dispose:M}}function i_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(b,D,L,z,B){let W=!1;const G=f(z,L,D);r!==G&&(r=G,l(r.object)),W=u(b,z,L,B),W&&m(b,z,L,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(b,D,L,z),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,D,L){const z=L.wireframe===!0;let B=n[b.id];B===void 0&&(B={},n[b.id]=B);let W=B[D.id];W===void 0&&(W={},B[D.id]=W);let G=W[z];return G===void 0&&(G=d(c()),W[z]=G),G}function d(b){const D=[],L=[],z=[];for(let B=0;B<e;B++)D[B]=0,L[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:z,object:b,attributes:{},index:null}}function u(b,D,L,z){const B=r.attributes,W=D.attributes;let G=0;const Z=L.getAttributes();for(const X in Z)if(Z[X].location>=0){const wt=B[X];let Ut=W[X];if(Ut===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(Ut=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(Ut=b.instanceColor)),wt===void 0||wt.attribute!==Ut||Ut&&wt.data!==Ut.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function m(b,D,L,z){const B={},W=D.attributes;let G=0;const Z=L.getAttributes();for(const X in Z)if(Z[X].location>=0){let wt=W[X];wt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(wt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(wt=b.instanceColor));const Ut={};Ut.attribute=wt,wt&&wt.data&&(Ut.data=wt.data),B[X]=Ut,G++}r.attributes=B,r.attributesNum=G,r.index=z}function _(){const b=r.newAttributes;for(let D=0,L=b.length;D<L;D++)b[D]=0}function g(b){p(b,0)}function p(b,D){const L=r.newAttributes,z=r.enabledAttributes,B=r.attributeDivisors;L[b]=1,z[b]===0&&(i.enableVertexAttribArray(b),z[b]=1),B[b]!==D&&(i.vertexAttribDivisor(b,D),B[b]=D)}function M(){const b=r.newAttributes,D=r.enabledAttributes;for(let L=0,z=D.length;L<z;L++)D[L]!==b[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function y(b,D,L,z,B,W,G){G===!0?i.vertexAttribIPointer(b,D,L,B,W):i.vertexAttribPointer(b,D,L,z,B,W)}function x(b,D,L,z){_();const B=z.attributes,W=L.getAttributes(),G=D.defaultAttributeValues;for(const Z in W){const X=W[Z];if(X.location>=0){let it=B[Z];if(it===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(it=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(it=b.instanceColor)),it!==void 0){const wt=it.normalized,Ut=it.itemSize,ne=t.get(it);if(ne===void 0)continue;const ee=ne.buffer,J=ne.type,ct=ne.bytesPerElement,Ot=J===i.INT||J===i.UNSIGNED_INT||it.gpuType===Sl;if(it.isInterleavedBufferAttribute){const pt=it.data,Bt=pt.stride,mt=it.offset;if(pt.isInstancedInterleavedBuffer){for(let It=0;It<X.locationSize;It++)p(X.location+It,pt.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let It=0;It<X.locationSize;It++)g(X.location+It);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let It=0;It<X.locationSize;It++)y(X.location+It,Ut/X.locationSize,J,wt,Bt*ct,(mt+Ut/X.locationSize*It)*ct,Ot)}else{if(it.isInstancedBufferAttribute){for(let pt=0;pt<X.locationSize;pt++)p(X.location+pt,it.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let pt=0;pt<X.locationSize;pt++)g(X.location+pt);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let pt=0;pt<X.locationSize;pt++)y(X.location+pt,Ut/X.locationSize,J,wt,Ut*ct,Ut/X.locationSize*pt*ct,Ot)}}else if(G!==void 0){const wt=G[Z];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv(X.location,wt);break;case 3:i.vertexAttrib3fv(X.location,wt);break;case 4:i.vertexAttrib4fv(X.location,wt);break;default:i.vertexAttrib1fv(X.location,wt)}}}}M()}function A(){U();for(const b in n){const D=n[b];for(const L in D){const z=D[L];for(const B in z)h(z[B].object),delete z[B];delete D[L]}delete n[b]}}function v(b){if(n[b.id]===void 0)return;const D=n[b.id];for(const L in D){const z=D[L];for(const B in z)h(z[B].object),delete z[B];delete D[L]}delete n[b.id]}function C(b){for(const D in n){const L=n[D];if(L[b.id]===void 0)continue;const z=L[b.id];for(const B in z)h(z[B].object),delete z[B];delete L[b.id]}}function U(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:v,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function s_(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,n,1)}function c(l,h,f,d){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function r_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==di&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const U=C===oo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Ui&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==yi&&!U)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:A,maxSamples:v}}function o_(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ds,a=new me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const M=r?0:n,y=M*4;let x=p.clippingState||null;c.value=x,x=h(m,d,y,u);for(let A=0;A!==y;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=u+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=u;y!==_;++y,x+=4)o.copy(f[y]).applyMatrix4(M,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function a_(i){let t=new WeakMap;function e(o,a){return a===Cc?o.mapping=pr:a===Pc&&(o.mapping=mr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Cc||a===Pc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Ep(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ir=4,Kh=[.125,.215,.35,.446,.526,.582],gs=20,oc=new Su,Jh=new Kt;let ac=null,cc=0,lc=0,hc=!1;const ps=(1+Math.sqrt(5))/2,Ks=1/ps,Qh=[new N(-ps,Ks,0),new N(ps,Ks,0),new N(-Ks,0,ps),new N(Ks,0,ps),new N(0,ps,-Ks),new N(0,ps,Ks),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],c_=new N;class tf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=c_}=r;ac=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ac,cc,lc),this._renderer.xr.enabled=hc,t.scissorTest=!1,Go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pr||t.mapping===mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ac=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:oo,format:di,colorSpace:xr,depthBuffer:!1},s=ef(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ef(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l_(r)),this._blurMaterial=h_(r,t,e)}return s}_compileMaterial(t){const e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,oc)}_sceneToCubeUV(t,e,n,s,r){const c=new jn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(Jh),f.toneMapping=Yi,f.autoClear=!1;const m=new Tn({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),_=new fe(new Et,m);let g=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(Jh),g=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));const x=this._cubeSize;Go(s,y*x,M>2?x:0,x,x),f.setRenderTarget(s),g&&f.render(_,c),f.render(t,c)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===pr||t.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Go(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,oc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qh[(s-r-1)%Qh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new fe(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*gs-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):gs;g>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${gs}`);const p=[];let M=0;for(let C=0;C<gs;++C){const U=C/_,T=Math.exp(-U*U/2);p.push(T),C===0?M+=T:C<g&&(M+=2*T)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;const x=this._sizeLods[s],A=3*x*(s>y-ir?s-y+ir:0),v=4*(this._cubeSize-x);Go(e,A,v,3*x,2*x),c.setRenderTarget(e),c.render(f,oc)}}function l_(i){const t=[],e=[],n=[];let s=i;const r=i-ir+1+Kh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ir?c=Kh[o-i+ir-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,_=3,g=2,p=1,M=new Float32Array(_*m*u),y=new Float32Array(g*m*u),x=new Float32Array(p*m*u);for(let v=0;v<u;v++){const C=v%3*2/3-1,U=v>2?0:-1,T=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];M.set(T,_*m*v),y.set(d,g*m*v);const b=[v,v,v,v,v,v];x.set(b,p*m*v)}const A=new an;A.setAttribute("position",new Wn(M,_)),A.setAttribute("uv",new Wn(y,g)),A.setAttribute("faceIndex",new Wn(x,p)),t.push(A),s>ir&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ef(i,t,e){const n=new Ss(i,t,e);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Go(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function h_(i,t,e){const n=new Float32Array(gs),s=new N(0,1,0);return new ji({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function nf(){return new ji({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function sf(){return new ji({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Hl(){return`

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
	`}function f_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Cc||c===Pc,h=c===pr||c===mr;if(l||h){let f=t.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new tf(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new tf(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function u_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&us("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function d_(i,t,e,n){const s={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];const u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){const d=f.attributes;for(const u in d)t.update(d[u],i.ARRAY_BUFFER)}function l(f){const d=[],u=f.index,m=f.attributes.position;let _=0;if(u!==null){const M=u.array;_=u.version;for(let y=0,x=M.length;y<x;y+=3){const A=M[y+0],v=M[y+1],C=M[y+2];d.push(A,v,v,C,C,A)}}else if(m!==void 0){const M=m.array;_=m.version;for(let y=0,x=M.length/3-1;y<x;y+=3){const A=y+0,v=y+1,C=y+2;d.push(A,v,v,C,C,A)}}else return;const g=new(nu(d)?ou:ru)(d,1);g.version=_;const p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){const d=r.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function p_(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function l(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*o,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,n,1)}function f(d,u,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,u[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=u[M]*_[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function m_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g_(i,t,e){const n=new WeakMap,s=new Qe;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let b=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var u=b;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let A=a.attributes.position.count*x,v=1;A>t.maxTextureSize&&(v=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const C=new Float32Array(A*v*4*f),U=new iu(C,A,v,f);U.type=yi,U.needsUpdate=!0;const T=x*4;for(let D=0;D<f;D++){const L=p[D],z=M[D],B=y[D],W=A*v*4*D;for(let G=0;G<L.count;G++){const Z=G*T;m===!0&&(s.fromBufferAttribute(L,G),C[W+Z+0]=s.x,C[W+Z+1]=s.y,C[W+Z+2]=s.z,C[W+Z+3]=0),_===!0&&(s.fromBufferAttribute(z,G),C[W+Z+4]=s.x,C[W+Z+5]=s.y,C[W+Z+6]=s.z,C[W+Z+7]=0),g===!0&&(s.fromBufferAttribute(B,G),C[W+Z+8]=s.x,C[W+Z+9]=s.y,C[W+Z+10]=s.z,C[W+Z+11]=B.itemSize===4?s.w:1)}}d={count:f,texture:U,size:new ut(A,v)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function __(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Eu=new Rn,rf=new uu(1,1),wu=new iu,Tu=new ap,Au=new lu,of=[],af=[],cf=new Float32Array(16),lf=new Float32Array(9),hf=new Float32Array(4);function Er(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=of[s];if(r===void 0&&(r=new Float32Array(s),of[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xa(i,t){let e=af[t];e===void 0&&(e=new Int32Array(t),af[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function x_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function v_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2fv(this.addr,t),pn(e,t)}}function M_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;i.uniform3fv(this.addr,t),pn(e,t)}}function y_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4fv(this.addr,t),pn(e,t)}}function S_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;hf.set(n),i.uniformMatrix2fv(this.addr,!1,hf),pn(e,n)}}function b_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;lf.set(n),i.uniformMatrix3fv(this.addr,!1,lf),pn(e,n)}}function E_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;cf.set(n),i.uniformMatrix4fv(this.addr,!1,cf),pn(e,n)}}function w_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function T_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2iv(this.addr,t),pn(e,t)}}function A_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3iv(this.addr,t),pn(e,t)}}function R_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4iv(this.addr,t),pn(e,t)}}function C_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function P_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2uiv(this.addr,t),pn(e,t)}}function I_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3uiv(this.addr,t),pn(e,t)}}function L_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4uiv(this.addr,t),pn(e,t)}}function D_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rf.compareFunction=eu,r=rf):r=Eu,e.setTexture2D(t||r,s)}function U_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tu,s)}function N_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Au,s)}function z_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wu,s)}function F_(i){switch(i){case 5126:return x_;case 35664:return v_;case 35665:return M_;case 35666:return y_;case 35674:return S_;case 35675:return b_;case 35676:return E_;case 5124:case 35670:return w_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return z_}}function O_(i,t){i.uniform1fv(this.addr,t)}function B_(i,t){const e=Er(t,this.size,2);i.uniform2fv(this.addr,e)}function k_(i,t){const e=Er(t,this.size,3);i.uniform3fv(this.addr,e)}function H_(i,t){const e=Er(t,this.size,4);i.uniform4fv(this.addr,e)}function V_(i,t){const e=Er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function G_(i,t){const e=Er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function W_(i,t){const e=Er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function X_(i,t){i.uniform1iv(this.addr,t)}function q_(i,t){i.uniform2iv(this.addr,t)}function $_(i,t){i.uniform3iv(this.addr,t)}function Y_(i,t){i.uniform4iv(this.addr,t)}function Z_(i,t){i.uniform1uiv(this.addr,t)}function j_(i,t){i.uniform2uiv(this.addr,t)}function K_(i,t){i.uniform3uiv(this.addr,t)}function J_(i,t){i.uniform4uiv(this.addr,t)}function Q_(i,t,e){const n=this.cache,s=t.length,r=xa(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Eu,r[o])}function tx(i,t,e){const n=this.cache,s=t.length,r=xa(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Tu,r[o])}function ex(i,t,e){const n=this.cache,s=t.length,r=xa(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Au,r[o])}function nx(i,t,e){const n=this.cache,s=t.length,r=xa(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wu,r[o])}function ix(i){switch(i){case 5126:return O_;case 35664:return B_;case 35665:return k_;case 35666:return H_;case 35674:return V_;case 35675:return G_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return $_;case 35669:case 35673:return Y_;case 5125:return Z_;case 36294:return j_;case 36295:return K_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}class sx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=F_(e.type)}}class rx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ix(e.type)}}class ox{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const fc=/(\w+)(\])?(\[|\.)?/g;function ff(i,t){i.seq.push(t),i.map[t.id]=t}function ax(i,t,e){const n=i.name,s=n.length;for(fc.lastIndex=0;;){const r=fc.exec(n),o=fc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ff(e,l===void 0?new sx(a,i,t):new rx(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new ox(a),ff(e,f)),e=f}}}class Qo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ax(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function uf(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const cx=37297;let lx=0;function hx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const df=new me;function fx(i){Pe._getMatrix(df,Pe.workingColorSpace,i);const t=`mat3( ${df.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(i)){case ia:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+hx(i.getShaderSource(t),o)}else return s}function ux(i,t){const e=fx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function dx(i,t){let e;switch(t){case Dd:e="Linear";break;case Ud:e="Reinhard";break;case Nd:e="Cineon";break;case zd:e="ACESFilmic";break;case Od:e="AgX";break;case Bd:e="Neutral";break;case Fd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wo=new N;function px(){Pe.getLuminanceCoefficients(Wo);const i=Wo.x.toFixed(4),t=Wo.y.toFixed(4),e=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function gx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _x(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Hr(i){return i!==""}function mf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fl(i){return i.replace(xx,Mx)}const vx=new Map;function Mx(i,t){let e=ge[t];if(e===void 0){const n=vx.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fl(e)}const yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(i){return i.replace(yx,Sx)}function Sx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function bx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ex(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pr:case mr:t="ENVMAP_TYPE_CUBE";break;case ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case mr:t="ENVMAP_MODE_REFRACTION";break}return t}function Tx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pa:t="ENVMAP_BLENDING_MULTIPLY";break;case Id:t="ENVMAP_BLENDING_MIX";break;case Ld:t="ENVMAP_BLENDING_ADD";break}return t}function Ax(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Rx(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=bx(e),l=Ex(e),h=wx(e),f=Tx(e),d=Ax(e),u=mx(e),m=gx(r),_=s.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Hr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Hr).join(`
`),p.length>0&&(p+=`
`)):(g=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),p=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?ge.tonemapping_pars_fragment:"",e.toneMapping!==Yi?dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,ux("linearToOutputTexel",e.outputColorSpace),px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hr).join(`
`)),o=fl(o),o=mf(o,e),o=gf(o,e),a=fl(a),a=mf(a,e),a=gf(a,e),o=_f(o),a=_f(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+g+o,x=M+p+a,A=uf(s,s.VERTEX_SHADER,y),v=uf(s,s.FRAGMENT_SHADER,x);s.attachShader(_,A),s.attachShader(_,v),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(D){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(A).trim(),B=s.getShaderInfoLog(v).trim();let W=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,v);else{const Z=pf(s,A,"vertex"),X=pf(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+L+`
`+Z+`
`+X)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(z===""||B==="")&&(G=!1);G&&(D.diagnostics={runnable:W,programLog:L,vertexShader:{log:z,prefix:g},fragmentShader:{log:B,prefix:p}})}s.deleteShader(A),s.deleteShader(v),U=new Qo(s,_),T=_x(s,_)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,cx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=v,this}let Cx=0;class Px{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ix(t),e.set(t,n)),n}}class Ix{constructor(t){this.id=Cx++,this.code=t,this.usedTimes=0}}function Lx(i,t,e,n,s,r,o){const a=new Ll,c=new Px,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let u=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,b,D,L,z){const B=L.fog,W=z.geometry,G=T.isMeshStandardMaterial?L.environment:null,Z=(T.isMeshStandardMaterial?e:t).get(T.envMap||G),X=Z&&Z.mapping===ma?Z.image.height:null,it=m[T.type];T.precision!==null&&(u=s.getMaxPrecision(T.precision),u!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",u,"instead."));const wt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ut=wt!==void 0?wt.length:0;let ne=0;W.morphAttributes.position!==void 0&&(ne=1),W.morphAttributes.normal!==void 0&&(ne=2),W.morphAttributes.color!==void 0&&(ne=3);let ee,J,ct,Ot;if(it){const te=_i[it];ee=te.vertexShader,J=te.fragmentShader}else ee=T.vertexShader,J=T.fragmentShader,c.update(T),ct=c.getVertexShaderID(T),Ot=c.getFragmentShaderID(T);const pt=i.getRenderTarget(),Bt=i.state.buffers.depth.getReversed(),mt=z.isInstancedMesh===!0,It=z.isBatchedMesh===!0,ce=!!T.map,st=!!T.matcap,ot=!!Z,I=!!T.aoMap,Gt=!!T.lightMap,ht=!!T.bumpMap,_t=!!T.normalMap,nt=!!T.displacementMap,tt=!!T.emissiveMap,lt=!!T.metalnessMap,R=!!T.roughnessMap,E=T.anisotropy>0,V=T.clearcoat>0,K=T.dispersion>0,rt=T.iridescence>0,j=T.sheen>0,Ht=T.transmission>0,bt=E&&!!T.anisotropyMap,Lt=V&&!!T.clearcoatMap,ue=V&&!!T.clearcoatNormalMap,ft=V&&!!T.clearcoatRoughnessMap,Tt=rt&&!!T.iridescenceMap,Vt=rt&&!!T.iridescenceThicknessMap,jt=j&&!!T.sheenColorMap,Dt=j&&!!T.sheenRoughnessMap,xe=!!T.specularMap,ae=!!T.specularColorMap,de=!!T.specularIntensityMap,F=Ht&&!!T.transmissionMap,vt=Ht&&!!T.thicknessMap,Y=!!T.gradientMap,et=!!T.alphaMap,Mt=T.alphaTest>0,Ct=!!T.alphaHash,ie=!!T.extensions;let Ve=Yi;T.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Ve=i.toneMapping);const mn={shaderID:it,shaderType:T.type,shaderName:T.name,vertexShader:ee,fragmentShader:J,defines:T.defines,customVertexShaderID:ct,customFragmentShaderID:Ot,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:u,batching:It,batchingColor:It&&z._colorsTexture!==null,instancing:mt,instancingColor:mt&&z.instanceColor!==null,instancingMorph:mt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:xr,alphaToCoverage:!!T.alphaToCoverage,map:ce,matcap:st,envMap:ot,envMapMode:ot&&Z.mapping,envMapCubeUVHeight:X,aoMap:I,lightMap:Gt,bumpMap:ht,normalMap:_t,displacementMap:d&&nt,emissiveMap:tt,normalMapObjectSpace:_t&&T.normalMapType===Gd,normalMapTangentSpace:_t&&T.normalMapType===Cl,metalnessMap:lt,roughnessMap:R,anisotropy:E,anisotropyMap:bt,clearcoat:V,clearcoatMap:Lt,clearcoatNormalMap:ue,clearcoatRoughnessMap:ft,dispersion:K,iridescence:rt,iridescenceMap:Tt,iridescenceThicknessMap:Vt,sheen:j,sheenColorMap:jt,sheenRoughnessMap:Dt,specularMap:xe,specularColorMap:ae,specularIntensityMap:de,transmission:Ht,transmissionMap:F,thicknessMap:vt,gradientMap:Y,opaque:T.transparent===!1&&T.blending===ar&&T.alphaToCoverage===!1,alphaMap:et,alphaTest:Mt,alphaHash:Ct,combine:T.combine,mapUv:ce&&_(T.map.channel),aoMapUv:I&&_(T.aoMap.channel),lightMapUv:Gt&&_(T.lightMap.channel),bumpMapUv:ht&&_(T.bumpMap.channel),normalMapUv:_t&&_(T.normalMap.channel),displacementMapUv:nt&&_(T.displacementMap.channel),emissiveMapUv:tt&&_(T.emissiveMap.channel),metalnessMapUv:lt&&_(T.metalnessMap.channel),roughnessMapUv:R&&_(T.roughnessMap.channel),anisotropyMapUv:bt&&_(T.anisotropyMap.channel),clearcoatMapUv:Lt&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:ue&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&_(T.sheenRoughnessMap.channel),specularMapUv:xe&&_(T.specularMap.channel),specularColorMapUv:ae&&_(T.specularColorMap.channel),specularIntensityMapUv:de&&_(T.specularIntensityMap.channel),transmissionMapUv:F&&_(T.transmissionMap.channel),thicknessMapUv:vt&&_(T.thicknessMap.channel),alphaMapUv:et&&_(T.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(_t||E),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(ce||et),fog:!!B,useFog:T.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Bt,skinning:z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:ne,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:ce&&T.map.isVideoTexture===!0&&Pe.getTransfer(T.map.colorSpace)===Ue,decodeVideoTextureEmissive:tt&&T.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(T.emissiveMap.colorSpace)===Ue,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===qe,flipSided:T.side===zn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ie&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&T.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return mn.vertexUv1s=l.has(1),mn.vertexUv2s=l.has(2),mn.vertexUv3s=l.has(3),l.clear(),mn}function p(T){const b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(const D in T.defines)b.push(D),b.push(T.defines[D]);return T.isRawShaderMaterial===!1&&(M(b,T),y(b,T),b.push(i.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function M(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function y(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){const b=m[T.type];let D;if(b){const L=_i[b];D=Mp.clone(L.uniforms)}else D=T.uniforms;return D}function A(T,b){let D;for(let L=0,z=h.length;L<z;L++){const B=h[L];if(B.cacheKey===b){D=B,++D.usedTimes;break}}return D===void 0&&(D=new Rx(i,b,T,r),h.push(D)),D}function v(T){if(--T.usedTimes===0){const b=h.indexOf(T);h[b]=h[h.length-1],h.pop(),T.destroy()}}function C(T){c.remove(T)}function U(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:v,releaseShaderCache:C,programs:h,dispose:U}}function Dx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ux(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function vf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mf(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,u,m,_,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:_,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=_,p.group=g),t++,p}function a(f,d,u,m,_,g){const p=o(f,d,u,m,_,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(f,d,u,m,_,g){const p=o(f,d,u,m,_,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,d){e.length>1&&e.sort(f||Ux),n.length>1&&n.sort(d||vf),s.length>1&&s.sort(d||vf)}function h(){for(let f=t,d=i.length;f<d;f++){const u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Nx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Mf,i.set(n,[o])):s>=r.length?(o=new Mf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function zx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Kt};break;case"SpotLight":e={position:new N,direction:new N,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Fx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ox=0;function Bx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kx(i){const t=new zx,e=Fx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const s=new N,r=new ye,o=new ye;function a(l){let h=0,f=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let u=0,m=0,_=0,g=0,p=0,M=0,y=0,x=0,A=0,v=0,C=0;l.sort(Bx);for(let T=0,b=l.length;T<b;T++){const D=l[T],L=D.color,z=D.intensity,B=D.distance,W=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=L.r*z,f+=L.g*z,d+=L.b*z;else if(D.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(D.sh.coefficients[G],z);C++}else if(D.isDirectionalLight){const G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Z=D.shadow,X=e.get(D);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,n.directionalShadow[u]=X,n.directionalShadowMap[u]=W,n.directionalShadowMatrix[u]=D.shadow.matrix,M++}n.directional[u]=G,u++}else if(D.isSpotLight){const G=t.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(L).multiplyScalar(z),G.distance=B,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,n.spot[_]=G;const Z=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,Z.updateMatrices(D),D.castShadow&&v++),n.spotLightMatrix[_]=Z.matrix,D.castShadow){const X=e.get(D);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=W,x++}_++}else if(D.isRectAreaLight){const G=t.get(D);G.color.copy(L).multiplyScalar(z),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=G,g++}else if(D.isPointLight){const G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){const Z=D.shadow,X=e.get(D);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,X.shadowCameraNear=Z.camera.near,X.shadowCameraFar=Z.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=D.shadow.matrix,y++}n.point[m]=G,m++}else if(D.isHemisphereLight){const G=t.get(D);G.skyColor.copy(D.color).multiplyScalar(z),G.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[p]=G,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const U=n.hash;(U.directionalLength!==u||U.pointLength!==m||U.spotLength!==_||U.rectAreaLength!==g||U.hemiLength!==p||U.numDirectionalShadows!==M||U.numPointShadows!==y||U.numSpotShadows!==x||U.numSpotMaps!==A||U.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+A-v,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=C,U.directionalLength=u,U.pointLength=m,U.spotLength=_,U.rectAreaLength=g,U.hemiLength=p,U.numDirectionalShadows=M,U.numPointShadows=y,U.numSpotShadows=x,U.numSpotMaps=A,U.numLightProbes=C,n.version=Ox++)}function c(l,h){let f=0,d=0,u=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const y=l[p];if(y.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(y.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(y.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function yf(i){const t=new kx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Hx(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new yf(i),t.set(s,[a])):r>=o.length?(a=new yf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`;function Wx(i,t,e){let n=new Ul;const s=new ut,r=new ut,o=new Qe,a=new um({depthPacking:Vd}),c=new dm,l={},h=e.maxTextureSize,f={[Zi]:zn,[zn]:Zi,[qe]:qe},d=new ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Vx,fragmentShader:Gx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const m=new an;m.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new fe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gf;let p=this.type;this.render=function(v,C,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;const T=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending($i),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const z=p!==Pi&&this.type===Pi,B=p===Pi&&this.type!==Pi;for(let W=0,G=v.length;W<G;W++){const Z=v[W],X=Z.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const it=X.getFrameExtents();if(s.multiply(it),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,X.mapSize.y=r.y)),X.map===null||z===!0||B===!0){const Ut=this.type!==Pi?{minFilter:Gn,magFilter:Gn}:{};X.map!==null&&X.map.dispose(),X.map=new Ss(s.x,s.y,Ut),X.map.texture.name=Z.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const wt=X.getViewportCount();for(let Ut=0;Ut<wt;Ut++){const ne=X.getViewport(Ut);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),L.viewport(o),X.updateMatrices(Z,Ut),n=X.getFrustum(),x(C,U,X.camera,Z,this.type)}X.isPointLightShadow!==!0&&this.type===Pi&&M(X,U),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(T,b,D)};function M(v,C){const U=t.update(_);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,u.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Ss(s.x,s.y)),d.uniforms.shadow_pass.value=v.map.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(C,null,U,d,_,null),u.uniforms.shadow_pass.value=v.mapPass.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(C,null,U,u,_,null)}function y(v,C,U,T){let b=null;const D=U.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(D!==void 0)b=D;else if(b=U.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const L=b.uuid,z=C.uuid;let B=l[L];B===void 0&&(B={},l[L]=B);let W=B[z];W===void 0&&(W=b.clone(),B[z]=W,C.addEventListener("dispose",A)),b=W}if(b.visible=C.visible,b.wireframe=C.wireframe,T===Pi?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:f[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const L=i.properties.get(b);L.light=U}return b}function x(v,C,U,T,b){if(v.visible===!1)return;if(v.layers.test(C.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&b===Pi)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,v.matrixWorld);const z=t.update(v),B=v.material;if(Array.isArray(B)){const W=z.groups;for(let G=0,Z=W.length;G<Z;G++){const X=W[G],it=B[X.materialIndex];if(it&&it.visible){const wt=y(v,it,T,b);v.onBeforeShadow(i,v,C,U,z,wt,X),i.renderBufferDirect(U,null,z,wt,v,X),v.onAfterShadow(i,v,C,U,z,wt,X)}}}else if(B.visible){const W=y(v,B,T,b);v.onBeforeShadow(i,v,C,U,z,W,null),i.renderBufferDirect(U,null,z,W,v,null),v.onAfterShadow(i,v,C,U,z,W,null)}}const L=v.children;for(let z=0,B=L.length;z<B;z++)x(L[z],C,U,T,b)}function A(v){v.target.removeEventListener("dispose",A);for(const U in l){const T=l[U],b=v.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}const Xx={[Sc]:bc,[Ec]:Ac,[wc]:Rc,[dr]:Tc,[bc]:Sc,[Ac]:Ec,[Rc]:wc,[Tc]:dr};function qx(i,t){function e(){let F=!1;const vt=new Qe;let Y=null;const et=new Qe(0,0,0,0);return{setMask:function(Mt){Y!==Mt&&!F&&(i.colorMask(Mt,Mt,Mt,Mt),Y=Mt)},setLocked:function(Mt){F=Mt},setClear:function(Mt,Ct,ie,Ve,mn){mn===!0&&(Mt*=Ve,Ct*=Ve,ie*=Ve),vt.set(Mt,Ct,ie,Ve),et.equals(vt)===!1&&(i.clearColor(Mt,Ct,ie,Ve),et.copy(vt))},reset:function(){F=!1,Y=null,et.set(-1,0,0,0)}}}function n(){let F=!1,vt=!1,Y=null,et=null,Mt=null;return{setReversed:function(Ct){if(vt!==Ct){const ie=t.get("EXT_clip_control");vt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);const Ve=Mt;Mt=null,this.setClear(Ve)}vt=Ct},getReversed:function(){return vt},setTest:function(Ct){Ct?pt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(Ct){Y!==Ct&&!F&&(i.depthMask(Ct),Y=Ct)},setFunc:function(Ct){if(vt&&(Ct=Xx[Ct]),et!==Ct){switch(Ct){case Sc:i.depthFunc(i.NEVER);break;case bc:i.depthFunc(i.ALWAYS);break;case Ec:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case wc:i.depthFunc(i.EQUAL);break;case Tc:i.depthFunc(i.GEQUAL);break;case Ac:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=Ct}},setLocked:function(Ct){F=Ct},setClear:function(Ct){Mt!==Ct&&(vt&&(Ct=1-Ct),i.clearDepth(Ct),Mt=Ct)},reset:function(){F=!1,Y=null,et=null,Mt=null,vt=!1}}}function s(){let F=!1,vt=null,Y=null,et=null,Mt=null,Ct=null,ie=null,Ve=null,mn=null;return{setTest:function(te){F||(te?pt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(te){vt!==te&&!F&&(i.stencilMask(te),vt=te)},setFunc:function(te,tn,qn){(Y!==te||et!==tn||Mt!==qn)&&(i.stencilFunc(te,tn,qn),Y=te,et=tn,Mt=qn)},setOp:function(te,tn,qn){(Ct!==te||ie!==tn||Ve!==qn)&&(i.stencilOp(te,tn,qn),Ct=te,ie=tn,Ve=qn)},setLocked:function(te){F=te},setClear:function(te){mn!==te&&(i.clearStencil(te),mn=te)},reset:function(){F=!1,vt=null,Y=null,et=null,Mt=null,Ct=null,ie=null,Ve=null,mn=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},d=new WeakMap,u=[],m=null,_=!1,g=null,p=null,M=null,y=null,x=null,A=null,v=null,C=new Kt(0,0,0),U=0,T=!1,b=null,D=null,L=null,z=null,B=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Z=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=Z>=2);let it=null,wt={};const Ut=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),ee=new Qe().fromArray(Ut),J=new Qe().fromArray(ne);function ct(F,vt,Y,et){const Mt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(F,Ct),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<Y;ie++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(vt+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return Ct}const Ot={};Ot[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(dr),ht(!1),_t(ch),pt(i.CULL_FACE),I($i);function pt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Bt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function mt(F,vt){return f[F]!==vt?(i.bindFramebuffer(F,vt),f[F]=vt,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=vt),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function It(F,vt){let Y=u,et=!1;if(F){Y=d.get(vt),Y===void 0&&(Y=[],d.set(vt,Y));const Mt=F.textures;if(Y.length!==Mt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,ie=Mt.length;Ct<ie;Ct++)Y[Ct]=i.COLOR_ATTACHMENT0+Ct;Y.length=Mt.length,et=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,et=!0);et&&i.drawBuffers(Y)}function ce(F){return m!==F?(i.useProgram(F),m=F,!0):!1}const st={[ms]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};st[gd]=i.MIN,st[_d]=i.MAX;const ot={[xd]:i.ZERO,[vd]:i.ONE,[Md]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[Td]:i.SRC_ALPHA_SATURATE,[Ed]:i.DST_COLOR,[Sd]:i.DST_ALPHA,[yd]:i.ONE_MINUS_SRC_COLOR,[yc]:i.ONE_MINUS_SRC_ALPHA,[wd]:i.ONE_MINUS_DST_COLOR,[bd]:i.ONE_MINUS_DST_ALPHA,[Ad]:i.CONSTANT_COLOR,[Rd]:i.ONE_MINUS_CONSTANT_COLOR,[Cd]:i.CONSTANT_ALPHA,[Pd]:i.ONE_MINUS_CONSTANT_ALPHA};function I(F,vt,Y,et,Mt,Ct,ie,Ve,mn,te){if(F===$i){_===!0&&(Bt(i.BLEND),_=!1);return}if(_===!1&&(pt(i.BLEND),_=!0),F!==dd){if(F!==g||te!==T){if((p!==ms||x!==ms)&&(i.blendEquation(i.FUNC_ADD),p=ms,x=ms),te)switch(F){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ur:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ur:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,y=null,A=null,v=null,C.set(0,0,0),U=0,g=F,T=te}return}Mt=Mt||vt,Ct=Ct||Y,ie=ie||et,(vt!==p||Mt!==x)&&(i.blendEquationSeparate(st[vt],st[Mt]),p=vt,x=Mt),(Y!==M||et!==y||Ct!==A||ie!==v)&&(i.blendFuncSeparate(ot[Y],ot[et],ot[Ct],ot[ie]),M=Y,y=et,A=Ct,v=ie),(Ve.equals(C)===!1||mn!==U)&&(i.blendColor(Ve.r,Ve.g,Ve.b,mn),C.copy(Ve),U=mn),g=F,T=!1}function Gt(F,vt){F.side===qe?Bt(i.CULL_FACE):pt(i.CULL_FACE);let Y=F.side===zn;vt&&(Y=!Y),ht(Y),F.blending===ar&&F.transparent===!1?I($i):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const et=F.stencilWrite;a.setTest(et),et&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),tt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function _t(F){F!==fd?(pt(i.CULL_FACE),F!==D&&(F===ch?i.cullFace(i.BACK):F===ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),D=F}function nt(F){F!==L&&(G&&i.lineWidth(F),L=F)}function tt(F,vt,Y){F?(pt(i.POLYGON_OFFSET_FILL),(z!==vt||B!==Y)&&(i.polygonOffset(vt,Y),z=vt,B=Y)):Bt(i.POLYGON_OFFSET_FILL)}function lt(F){F?pt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function R(F){F===void 0&&(F=i.TEXTURE0+W-1),it!==F&&(i.activeTexture(F),it=F)}function E(F,vt,Y){Y===void 0&&(it===null?Y=i.TEXTURE0+W-1:Y=it);let et=wt[Y];et===void 0&&(et={type:void 0,texture:void 0},wt[Y]=et),(et.type!==F||et.texture!==vt)&&(it!==Y&&(i.activeTexture(Y),it=Y),i.bindTexture(F,vt||Ot[F]),et.type=F,et.texture=vt)}function V(){const F=wt[it];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function K(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ht(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function jt(F){ee.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ee.copy(F))}function Dt(F){J.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),J.copy(F))}function xe(F,vt){let Y=l.get(vt);Y===void 0&&(Y=new WeakMap,l.set(vt,Y));let et=Y.get(F);et===void 0&&(et=i.getUniformBlockIndex(vt,F.name),Y.set(F,et))}function ae(F,vt){const et=l.get(vt).get(F);c.get(vt)!==et&&(i.uniformBlockBinding(vt,et,F.__bindingPointIndex),c.set(vt,et))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},it=null,wt={},f={},d=new WeakMap,u=[],m=null,_=!1,g=null,p=null,M=null,y=null,x=null,A=null,v=null,C=new Kt(0,0,0),U=0,T=!1,b=null,D=null,L=null,z=null,B=null,ee.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Bt,bindFramebuffer:mt,drawBuffers:It,useProgram:ce,setBlending:I,setMaterial:Gt,setFlipSided:ht,setCullFace:_t,setLineWidth:nt,setPolygonOffset:tt,setScissorTest:lt,activeTexture:R,bindTexture:E,unbindTexture:V,compressedTexImage2D:K,compressedTexImage3D:rt,texImage2D:Tt,texImage3D:Vt,updateUBOMapping:xe,uniformBlockBinding:ae,texStorage2D:ue,texStorage3D:ft,texSubImage2D:j,texSubImage3D:Ht,compressedTexSubImage2D:bt,compressedTexSubImage3D:Lt,scissor:jt,viewport:Dt,reset:de}}function $x(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,E){return u?new OffscreenCanvas(R,E):ra("canvas")}function _(R,E,V){let K=1;const rt=lt(R);if((rt.width>V||rt.height>V)&&(K=V/Math.max(rt.width,rt.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const j=Math.floor(K*rt.width),Ht=Math.floor(K*rt.height);f===void 0&&(f=m(j,Ht));const bt=E?m(j,Ht):f;return bt.width=j,bt.height=Ht,bt.getContext("2d").drawImage(R,0,0,j,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+j+"x"+Ht+")."),bt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,E,V,K,rt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=E;if(E===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),E===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),E===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),E===i.RGBA){const Ht=rt?ia:Pe.getTransfer(K);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=Ht===Ue?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(R,E){let V;return R?E===null||E===ys||E===gr?V=i.DEPTH24_STENCIL8:E===yi?V=i.DEPTH32F_STENCIL8:E===Jr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ys||E===gr?V=i.DEPTH_COMPONENT24:E===yi?V=i.DEPTH_COMPONENT32F:E===Jr&&(V=i.DEPTH_COMPONENT16),V}function A(R,E){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Gn&&R.minFilter!==Mi?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function v(R){const E=R.target;E.removeEventListener("dispose",v),U(E),E.isVideoTexture&&h.delete(E)}function C(R){const E=R.target;E.removeEventListener("dispose",C),b(E)}function U(R){const E=n.get(R);if(E.__webglInit===void 0)return;const V=R.source,K=d.get(V);if(K){const rt=K[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&T(R),Object.keys(K).length===0&&d.delete(V)}n.remove(R)}function T(R){const E=n.get(R);i.deleteTexture(E.__webglTexture);const V=R.source,K=d.get(V);delete K[E.__cacheKey],o.memory.textures--}function b(R){const E=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let rt=0;rt<E.__webglFramebuffer[K].length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[K][rt]);else i.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)i.deleteFramebuffer(E.__webglFramebuffer[K]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=R.textures;for(let K=0,rt=V.length;K<rt;K++){const j=n.get(V[K]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(V[K])}n.remove(R)}let D=0;function L(){D=0}function z(){const R=D;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function B(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function W(R,E){const V=n.get(R);if(R.isVideoTexture&&nt(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,R,E);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function G(R,E){const V=n.get(R);if(R.version>0&&V.__version!==R.version){J(V,R,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function Z(R,E){const V=n.get(R);if(R.version>0&&V.__version!==R.version){J(V,R,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function X(R,E){const V=n.get(R);if(R.version>0&&V.__version!==R.version){ct(V,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}const it={[Kr]:i.REPEAT,[xs]:i.CLAMP_TO_EDGE,[Ic]:i.MIRRORED_REPEAT},wt={[Gn]:i.NEAREST,[kd]:i.NEAREST_MIPMAP_NEAREST,[mo]:i.NEAREST_MIPMAP_LINEAR,[Mi]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},Ut={[Wd]:i.NEVER,[jd]:i.ALWAYS,[Xd]:i.LESS,[eu]:i.LEQUAL,[qd]:i.EQUAL,[Zd]:i.GEQUAL,[$d]:i.GREATER,[Yd]:i.NOTEQUAL};function ne(R,E){if(E.type===yi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Mi||E.magFilter===Pa||E.magFilter===mo||E.magFilter===vs||E.minFilter===Mi||E.minFilter===Pa||E.minFilter===mo||E.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,it[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,it[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,it[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,wt[E.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,wt[E.minFilter]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Gn||E.minFilter!==mo&&E.minFilter!==vs||E.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ee(R,E){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",v));const K=E.source;let rt=d.get(K);rt===void 0&&(rt={},d.set(K,rt));const j=B(E);if(j!==R.__cacheKey){rt[j]===void 0&&(rt[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),rt[j].usedTimes++;const Ht=rt[R.__cacheKey];Ht!==void 0&&(rt[R.__cacheKey].usedTimes--,Ht.usedTimes===0&&T(E)),R.__cacheKey=j,R.__webglTexture=rt[j].texture}return V}function J(R,E,V){let K=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(K=i.TEXTURE_3D);const rt=ee(R,E),j=E.source;e.bindTexture(K,R.__webglTexture,i.TEXTURE0+V);const Ht=n.get(j);if(j.version!==Ht.__version||rt===!0){e.activeTexture(i.TEXTURE0+V);const bt=Pe.getPrimaries(Pe.workingColorSpace),Lt=E.colorSpace===qi?null:Pe.getPrimaries(E.colorSpace),ue=E.colorSpace===qi||bt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let ft=_(E.image,!1,s.maxTextureSize);ft=tt(E,ft);const Tt=r.convert(E.format,E.colorSpace),Vt=r.convert(E.type);let jt=y(E.internalFormat,Tt,Vt,E.colorSpace,E.isVideoTexture);ne(K,E);let Dt;const xe=E.mipmaps,ae=E.isVideoTexture!==!0,de=Ht.__version===void 0||rt===!0,F=j.dataReady,vt=A(E,ft);if(E.isDepthTexture)jt=x(E.format===_r,E.type),de&&(ae?e.texStorage2D(i.TEXTURE_2D,1,jt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,jt,ft.width,ft.height,0,Tt,Vt,null));else if(E.isDataTexture)if(xe.length>0){ae&&de&&e.texStorage2D(i.TEXTURE_2D,vt,jt,xe[0].width,xe[0].height);for(let Y=0,et=xe.length;Y<et;Y++)Dt=xe[Y],ae?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Dt.width,Dt.height,Tt,Vt,Dt.data):e.texImage2D(i.TEXTURE_2D,Y,jt,Dt.width,Dt.height,0,Tt,Vt,Dt.data);E.generateMipmaps=!1}else ae?(de&&e.texStorage2D(i.TEXTURE_2D,vt,jt,ft.width,ft.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,Tt,Vt,ft.data)):e.texImage2D(i.TEXTURE_2D,0,jt,ft.width,ft.height,0,Tt,Vt,ft.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ae&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,jt,xe[0].width,xe[0].height,ft.depth);for(let Y=0,et=xe.length;Y<et;Y++)if(Dt=xe[Y],E.format!==di)if(Tt!==null)if(ae){if(F)if(E.layerUpdates.size>0){const Mt=jh(Dt.width,Dt.height,E.format,E.type);for(const Ct of E.layerUpdates){const ie=Dt.data.subarray(Ct*Mt/Dt.data.BYTES_PER_ELEMENT,(Ct+1)*Mt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,Ct,Dt.width,Dt.height,1,Tt,ie)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Dt.width,Dt.height,ft.depth,Tt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,jt,Dt.width,Dt.height,ft.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Dt.width,Dt.height,ft.depth,Tt,Vt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,jt,Dt.width,Dt.height,ft.depth,0,Tt,Vt,Dt.data)}else{ae&&de&&e.texStorage2D(i.TEXTURE_2D,vt,jt,xe[0].width,xe[0].height);for(let Y=0,et=xe.length;Y<et;Y++)Dt=xe[Y],E.format!==di?Tt!==null?ae?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Dt.width,Dt.height,Tt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,jt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Dt.width,Dt.height,Tt,Vt,Dt.data):e.texImage2D(i.TEXTURE_2D,Y,jt,Dt.width,Dt.height,0,Tt,Vt,Dt.data)}else if(E.isDataArrayTexture)if(ae){if(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,jt,ft.width,ft.height,ft.depth),F)if(E.layerUpdates.size>0){const Y=jh(ft.width,ft.height,E.format,E.type);for(const et of E.layerUpdates){const Mt=ft.data.subarray(et*Y/ft.data.BYTES_PER_ELEMENT,(et+1)*Y/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ft.width,ft.height,1,Tt,Vt,Mt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Tt,Vt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,jt,ft.width,ft.height,ft.depth,0,Tt,Vt,ft.data);else if(E.isData3DTexture)ae?(de&&e.texStorage3D(i.TEXTURE_3D,vt,jt,ft.width,ft.height,ft.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Tt,Vt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,jt,ft.width,ft.height,ft.depth,0,Tt,Vt,ft.data);else if(E.isFramebufferTexture){if(de)if(ae)e.texStorage2D(i.TEXTURE_2D,vt,jt,ft.width,ft.height);else{let Y=ft.width,et=ft.height;for(let Mt=0;Mt<vt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,jt,Y,et,0,Tt,Vt,null),Y>>=1,et>>=1}}else if(xe.length>0){if(ae&&de){const Y=lt(xe[0]);e.texStorage2D(i.TEXTURE_2D,vt,jt,Y.width,Y.height)}for(let Y=0,et=xe.length;Y<et;Y++)Dt=xe[Y],ae?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Tt,Vt,Dt):e.texImage2D(i.TEXTURE_2D,Y,jt,Tt,Vt,Dt);E.generateMipmaps=!1}else if(ae){if(de){const Y=lt(ft);e.texStorage2D(i.TEXTURE_2D,vt,jt,Y.width,Y.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Vt,ft)}else e.texImage2D(i.TEXTURE_2D,0,jt,Tt,Vt,ft);g(E)&&p(K),Ht.__version=j.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function ct(R,E,V){if(E.image.length!==6)return;const K=ee(R,E),rt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);const j=n.get(rt);if(rt.version!==j.__version||K===!0){e.activeTexture(i.TEXTURE0+V);const Ht=Pe.getPrimaries(Pe.workingColorSpace),bt=E.colorSpace===qi?null:Pe.getPrimaries(E.colorSpace),Lt=E.colorSpace===qi||Ht===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const ue=E.isCompressedTexture||E.image[0].isCompressedTexture,ft=E.image[0]&&E.image[0].isDataTexture,Tt=[];for(let et=0;et<6;et++)!ue&&!ft?Tt[et]=_(E.image[et],!0,s.maxCubemapSize):Tt[et]=ft?E.image[et].image:E.image[et],Tt[et]=tt(E,Tt[et]);const Vt=Tt[0],jt=r.convert(E.format,E.colorSpace),Dt=r.convert(E.type),xe=y(E.internalFormat,jt,Dt,E.colorSpace),ae=E.isVideoTexture!==!0,de=j.__version===void 0||K===!0,F=rt.dataReady;let vt=A(E,Vt);ne(i.TEXTURE_CUBE_MAP,E);let Y;if(ue){ae&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,xe,Vt.width,Vt.height);for(let et=0;et<6;et++){Y=Tt[et].mipmaps;for(let Mt=0;Mt<Y.length;Mt++){const Ct=Y[Mt];E.format!==di?jt!==null?ae?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,Ct.width,Ct.height,jt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,xe,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,Ct.width,Ct.height,jt,Dt,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,xe,Ct.width,Ct.height,0,jt,Dt,Ct.data)}}}else{if(Y=E.mipmaps,ae&&de){Y.length>0&&vt++;const et=lt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,xe,et.width,et.height)}for(let et=0;et<6;et++)if(ft){ae?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Tt[et].width,Tt[et].height,jt,Dt,Tt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,xe,Tt[et].width,Tt[et].height,0,jt,Dt,Tt[et].data);for(let Mt=0;Mt<Y.length;Mt++){const ie=Y[Mt].image[et].image;ae?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,ie.width,ie.height,jt,Dt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,xe,ie.width,ie.height,0,jt,Dt,ie.data)}}else{ae?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,jt,Dt,Tt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,xe,jt,Dt,Tt[et]);for(let Mt=0;Mt<Y.length;Mt++){const Ct=Y[Mt];ae?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,jt,Dt,Ct.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,xe,jt,Dt,Ct.image[et])}}}g(E)&&p(i.TEXTURE_CUBE_MAP),j.__version=rt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Ot(R,E,V,K,rt,j){const Ht=r.convert(V.format,V.colorSpace),bt=r.convert(V.type),Lt=y(V.internalFormat,Ht,bt,V.colorSpace),ue=n.get(E),ft=n.get(V);if(ft.__renderTarget=E,!ue.__hasExternalTextures){const Tt=Math.max(1,E.width>>j),Vt=Math.max(1,E.height>>j);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,j,Lt,Tt,Vt,E.depth,0,Ht,bt,null):e.texImage2D(rt,j,Lt,Tt,Vt,0,Ht,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),_t(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,rt,ft.__webglTexture,0,ht(E)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,rt,ft.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(R,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){const K=E.depthTexture,rt=K&&K.isDepthTexture?K.type:null,j=x(E.stencilBuffer,rt),Ht=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=ht(E);_t(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,j,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,j,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,j,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,R)}else{const K=E.textures;for(let rt=0;rt<K.length;rt++){const j=K[rt],Ht=r.convert(j.format,j.colorSpace),bt=r.convert(j.type),Lt=y(j.internalFormat,Ht,bt,j.colorSpace),ue=ht(E);V&&_t(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,Lt,E.width,E.height):_t(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,Lt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(E.depthTexture);K.__renderTarget=E,(!K.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);const rt=K.__webglTexture,j=ht(E);if(E.depthTexture.format===cr)_t(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(E.depthTexture.format===_r)_t(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function mt(R){const E=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),K){const rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,K.removeEventListener("dispose",rt)};K.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=K}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Bt(E.__webglFramebuffer,R)}else if(V){E.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[K]),E.__webglDepthbuffer[K]===void 0)E.__webglDepthbuffer[K]=i.createRenderbuffer(),pt(E.__webglDepthbuffer[K],R,!1);else{const rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),pt(E.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(R,E,V){const K=n.get(R);E!==void 0&&Ot(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&mt(R)}function ce(R){const E=R.texture,V=n.get(R),K=n.get(E);R.addEventListener("dispose",C);const rt=R.textures,j=R.isWebGLCubeRenderTarget===!0,Ht=rt.length>1;if(Ht||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=E.version,o.memory.textures++),j){V.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[bt]=[];for(let Lt=0;Lt<E.mipmaps.length;Lt++)V.__webglFramebuffer[bt][Lt]=i.createFramebuffer()}else V.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let bt=0;bt<E.mipmaps.length;bt++)V.__webglFramebuffer[bt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let bt=0,Lt=rt.length;bt<Lt;bt++){const ue=n.get(rt[bt]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&_t(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let bt=0;bt<rt.length;bt++){const Lt=rt[bt];V.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[bt]);const ue=r.convert(Lt.format,Lt.colorSpace),ft=r.convert(Lt.type),Tt=y(Lt.internalFormat,ue,ft,Lt.colorSpace,R.isXRRenderTarget===!0),Vt=ht(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Tt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,V.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ne(i.TEXTURE_CUBE_MAP,E);for(let bt=0;bt<6;bt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)Ot(V.__webglFramebuffer[bt][Lt],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Lt);else Ot(V.__webglFramebuffer[bt],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let bt=0,Lt=rt.length;bt<Lt;bt++){const ue=rt[bt],ft=n.get(ue);e.bindTexture(i.TEXTURE_2D,ft.__webglTexture),ne(i.TEXTURE_2D,ue),Ot(V.__webglFramebuffer,R,ue,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),g(ue)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(bt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,K.__webglTexture),ne(bt,E),E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)Ot(V.__webglFramebuffer[Lt],R,E,i.COLOR_ATTACHMENT0,bt,Lt);else Ot(V.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,bt,0);g(E)&&p(bt),e.unbindTexture()}R.depthBuffer&&mt(R)}function st(R){const E=R.textures;for(let V=0,K=E.length;V<K;V++){const rt=E[V];if(g(rt)){const j=M(R),Ht=n.get(rt).__webglTexture;e.bindTexture(j,Ht),p(j),e.unbindTexture()}}}const ot=[],I=[];function Gt(R){if(R.samples>0){if(_t(R)===!1){const E=R.textures,V=R.width,K=R.height;let rt=i.COLOR_BUFFER_BIT;const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(R),bt=E.length>1;if(bt)for(let Lt=0;Lt<E.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Lt=0;Lt<E.length;Lt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Lt]);const ue=n.get(E[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,V,K,0,0,V,K,rt,i.NEAREST),c===!0&&(ot.length=0,I.length=0,ot.push(i.COLOR_ATTACHMENT0+Lt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ot.push(j),I.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Lt=0;Lt<E.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Lt]);const ue=n.get(E[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,ue,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ht(R){return Math.min(s.maxSamples,R.samples)}function _t(R){const E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function nt(R){const E=o.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function tt(R,E){const V=R.colorSpace,K=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==xr&&V!==qi&&(Pe.getTransfer(V)===Ue?(K!==di||rt!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function lt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=Z,this.setTextureCube=X,this.rebindTextures=It,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=_t}function Yx(i,t){function e(n,s=qi){let r;const o=Pe.getTransfer(s);if(n===Ui)return i.UNSIGNED_BYTE;if(n===bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qf)return i.BYTE;if(n===$f)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===Sl)return i.INT;if(n===ys)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===oo)return i.HALF_FLOAT;if(n===Zf)return i.ALPHA;if(n===jf)return i.RGB;if(n===di)return i.RGBA;if(n===Kf)return i.LUMINANCE;if(n===Jf)return i.LUMINANCE_ALPHA;if(n===cr)return i.DEPTH_COMPONENT;if(n===_r)return i.DEPTH_STENCIL;if(n===wl)return i.RED;if(n===Tl)return i.RED_INTEGER;if(n===Qf)return i.RG;if(n===Al)return i.RG_INTEGER;if(n===Rl)return i.RGBA_INTEGER;if(n===Yo||n===Zo||n===jo||n===Ko)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lc||n===Dc||n===Uc||n===Nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===Fc||n===Oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===Fc)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bc||n===kc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===$c||n===Yc||n===Zc||n===jc||n===Kc||n===Jc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===Qc||n===tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jo)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tu||n===el||n===nl||n===il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jx=`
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

}`;class Kx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Rn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ji({vertexShader:Zx,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jx extends yr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,m=null;const _=new Kx,g=e.getContextAttributes();let p=null,M=null;const y=[],x=[],A=new ut;let v=null;const C=new jn;C.viewport=new Qe;const U=new jn;U.viewport=new Qe;const T=[C,U],b=new xm;let D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ct=y[J];return ct===void 0&&(ct=new Ja,y[J]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(J){let ct=y[J];return ct===void 0&&(ct=new Ja,y[J]=ct),ct.getGripSpace()},this.getHand=function(J){let ct=y[J];return ct===void 0&&(ct=new Ja,y[J]=ct),ct.getHandSpace()};function z(J){const ct=x.indexOf(J.inputSource);if(ct===-1)return;const Ot=y[ct];Ot!==void 0&&(Ot.update(J.inputSource,J.frame,l||o),Ot.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",W);for(let J=0;J<y.length;J++){const ct=x[J];ct!==null&&(x[J]=null,y[J].disconnect(ct))}D=null,L=null,_.reset(),t.setRenderTarget(p),u=null,d=null,f=null,s=null,M=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",B),s.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ot=null,pt=null,Bt=null;g.depth&&(Bt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ot=g.stencil?_r:cr,pt=g.stencil?gr:ys);const mt={colorFormat:e.RGBA8,depthFormat:Bt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ss(d.textureWidth,d.textureHeight,{format:di,type:Ui,depthTexture:new uu(d.textureWidth,d.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,Ot),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Ot={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Ot),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Ss(u.framebufferWidth,u.framebufferHeight,{format:di,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(J){for(let ct=0;ct<J.removed.length;ct++){const Ot=J.removed[ct],pt=x.indexOf(Ot);pt>=0&&(x[pt]=null,y[pt].disconnect(Ot))}for(let ct=0;ct<J.added.length;ct++){const Ot=J.added[ct];let pt=x.indexOf(Ot);if(pt===-1){for(let mt=0;mt<y.length;mt++)if(mt>=x.length){x.push(Ot),pt=mt;break}else if(x[mt]===null){x[mt]=Ot,pt=mt;break}if(pt===-1)break}const Bt=y[pt];Bt&&Bt.connect(Ot)}}const G=new N,Z=new N;function X(J,ct,Ot){G.setFromMatrixPosition(ct.matrixWorld),Z.setFromMatrixPosition(Ot.matrixWorld);const pt=G.distanceTo(Z),Bt=ct.projectionMatrix.elements,mt=Ot.projectionMatrix.elements,It=Bt[14]/(Bt[10]-1),ce=Bt[14]/(Bt[10]+1),st=(Bt[9]+1)/Bt[5],ot=(Bt[9]-1)/Bt[5],I=(Bt[8]-1)/Bt[0],Gt=(mt[8]+1)/mt[0],ht=It*I,_t=It*Gt,nt=pt/(-I+Gt),tt=nt*-I;if(ct.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(tt),J.translateZ(nt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Bt[10]===-1)J.projectionMatrix.copy(ct.projectionMatrix),J.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const lt=It+nt,R=ce+nt,E=ht-tt,V=_t+(pt-tt),K=st*ce/R*lt,rt=ot*ce/R*lt;J.projectionMatrix.makePerspective(E,V,K,rt,lt,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function it(J,ct){ct===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ct.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ct=J.near,Ot=J.far;_.texture!==null&&(_.depthNear>0&&(ct=_.depthNear),_.depthFar>0&&(Ot=_.depthFar)),b.near=U.near=C.near=ct,b.far=U.far=C.far=Ot,(D!==b.near||L!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,L=b.far),C.layers.mask=J.layers.mask|2,U.layers.mask=J.layers.mask|4,b.layers.mask=C.layers.mask|U.layers.mask;const pt=J.parent,Bt=b.cameras;it(b,pt);for(let mt=0;mt<Bt.length;mt++)it(Bt[mt],pt);Bt.length===2?X(b,C,U):b.projectionMatrix.copy(C.projectionMatrix),wt(J,b,pt)};function wt(J,ct,Ot){Ot===null?J.matrix.copy(ct.matrixWorld):(J.matrix.copy(Ot.matrixWorld),J.matrix.invert(),J.matrix.multiply(ct.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ct.projectionMatrix),J.projectionMatrixInverse.copy(ct.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=rl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let Ut=null;function ne(J,ct){if(h=ct.getViewerPose(l||o),m=ct,h!==null){const Ot=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let pt=!1;Ot.length!==b.cameras.length&&(b.cameras.length=0,pt=!0);for(let It=0;It<Ot.length;It++){const ce=Ot[It];let st=null;if(u!==null)st=u.getViewport(ce);else{const I=f.getViewSubImage(d,ce);st=I.viewport,It===0&&(t.setRenderTargetTextures(M,I.colorTexture,d.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(M))}let ot=T[It];ot===void 0&&(ot=new jn,ot.layers.enable(It),ot.viewport=new Qe,T[It]=ot),ot.matrix.fromArray(ce.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(ce.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(st.x,st.y,st.width,st.height),It===0&&(b.matrix.copy(ot.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),pt===!0&&b.cameras.push(ot)}const Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){const It=f.getDepthInformation(Ot[0]);It&&It.isValid&&It.texture&&_.init(t,It,s.renderState)}}for(let Ot=0;Ot<y.length;Ot++){const pt=x[Ot],Bt=y[Ot];pt!==null&&Bt!==void 0&&Bt.update(pt,ct,l||o)}Ut&&Ut(J,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),m=null}const ee=new bu;ee.setAnimationLoop(ne),this.setAnimationLoop=function(J){Ut=J},this.dispose=function(){}}}const fs=new mi,Qx=new ye;function tv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,au(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===zn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===zn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),y=M.envMap,x=M.envMapRotation;y&&(g.envMap.value=y,fs.copy(x),fs.x*=-1,fs.y*=-1,fs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),g.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(fs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ev(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){const x=y.program;n.uniformBlockBinding(M,x)}function l(M,y){let x=s[M.id];x===void 0&&(m(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",g));const A=y.program;n.updateUBOMapping(M,A);const v=t.render.frame;r[M.id]!==v&&(d(M),r[M.id]=v)}function h(M){const y=f();M.__bindingPointIndex=y;const x=i.createBuffer(),A=M.__size,v=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=s[M.id],x=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let v=0,C=x.length;v<C;v++){const U=Array.isArray(x[v])?x[v]:[x[v]];for(let T=0,b=U.length;T<b;T++){const D=U[T];if(u(D,v,T,A)===!0){const L=D.__offset,z=Array.isArray(D.value)?D.value:[D.value];let B=0;for(let W=0;W<z.length;W++){const G=z[W],Z=_(G);typeof G=="number"||typeof G=="boolean"?(D.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,L+B,D.__data)):G.isMatrix3?(D.__data[0]=G.elements[0],D.__data[1]=G.elements[1],D.__data[2]=G.elements[2],D.__data[3]=0,D.__data[4]=G.elements[3],D.__data[5]=G.elements[4],D.__data[6]=G.elements[5],D.__data[7]=0,D.__data[8]=G.elements[6],D.__data[9]=G.elements[7],D.__data[10]=G.elements[8],D.__data[11]=0):(G.toArray(D.__data,B),B+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,y,x,A){const v=M.value,C=y+"_"+x;if(A[C]===void 0)return typeof v=="number"||typeof v=="boolean"?A[C]=v:A[C]=v.clone(),!0;{const U=A[C];if(typeof v=="number"||typeof v=="boolean"){if(U!==v)return A[C]=v,!0}else if(U.equals(v)===!1)return U.copy(v),!0}return!1}function m(M){const y=M.uniforms;let x=0;const A=16;for(let C=0,U=y.length;C<U;C++){const T=Array.isArray(y[C])?y[C]:[y[C]];for(let b=0,D=T.length;b<D;b++){const L=T[b],z=Array.isArray(L.value)?L.value:[L.value];for(let B=0,W=z.length;B<W;B++){const G=z[B],Z=_(G),X=x%A,it=X%Z.boundary,wt=X+it;x+=it,wt!==0&&A-wt<Z.storage&&(x+=A-wt),L.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=Z.storage}}}const v=x%A;return v>0&&(x+=A-v),M.__size=x,M.__cache={},this}function _(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){const y=M.target;y.removeEventListener("dispose",g);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class nv{constructor(t={}){const{canvas:e=Jd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=Yi,this.toneMappingExposure=1;const x=this;let A=!1,v=0,C=0,U=null,T=-1,b=null;const D=new Qe,L=new Qe;let z=null;const B=new Kt(0);let W=0,G=e.width,Z=e.height,X=1,it=null,wt=null;const Ut=new Qe(0,0,G,Z),ne=new Qe(0,0,G,Z);let ee=!1;const J=new Ul;let ct=!1,Ot=!1;this.transmissionResolutionScale=1;const pt=new ye,Bt=new ye,mt=new N,It=new Qe,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function ot(){return U===null?X:1}let I=n;function Gt(w,O){return e.getContext(w,O)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yl}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),I===null){const O="webgl2";if(I=Gt(O,w),I===null)throw Gt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ht,_t,nt,tt,lt,R,E,V,K,rt,j,Ht,bt,Lt,ue,ft,Tt,Vt,jt,Dt,xe,ae,de,F;function vt(){ht=new u_(I),ht.init(),ae=new Yx(I,ht),_t=new r_(I,ht,t,ae),nt=new qx(I,ht),_t.reverseDepthBuffer&&d&&nt.buffers.depth.setReversed(!0),tt=new m_(I),lt=new Dx,R=new $x(I,ht,nt,lt,_t,ae,tt),E=new a_(x),V=new f_(x),K=new ym(I),de=new i_(I,K),rt=new d_(I,K,tt,de),j=new __(I,rt,K,tt),jt=new g_(I,_t,R),ft=new o_(lt),Ht=new Lx(x,E,V,ht,_t,de,ft),bt=new tv(x,lt),Lt=new Nx,ue=new Hx(ht),Vt=new n_(x,E,V,nt,j,u,c),Tt=new Wx(x,j,_t),F=new ev(I,tt,_t,nt),Dt=new s_(I,ht,tt),xe=new p_(I,ht,tt),tt.programs=Ht.programs,x.capabilities=_t,x.extensions=ht,x.properties=lt,x.renderLists=Lt,x.shadowMap=Tt,x.state=nt,x.info=tt}vt();const Y=new Jx(x,I);this.xr=Y,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=ht.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ht.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(G,Z,!1))},this.getSize=function(w){return w.set(G,Z)},this.setSize=function(w,O,q=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,Z=O,e.width=Math.floor(w*X),e.height=Math.floor(O*X),q===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(G*X,Z*X).floor()},this.setDrawingBufferSize=function(w,O,q){G=w,Z=O,X=q,e.width=Math.floor(w*q),e.height=Math.floor(O*q),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(Ut)},this.setViewport=function(w,O,q,$){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,O,q,$),nt.viewport(D.copy(Ut).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(ne)},this.setScissor=function(w,O,q,$){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,O,q,$),nt.scissor(L.copy(ne).multiplyScalar(X).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(w){nt.setScissorTest(ee=w)},this.setOpaqueSort=function(w){it=w},this.setTransparentSort=function(w){wt=w},this.getClearColor=function(w){return w.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,q=!0){let $=0;if(w){let k=!1;if(U!==null){const dt=U.texture.format;k=dt===Rl||dt===Al||dt===Tl}if(k){const dt=U.texture.type,St=dt===Ui||dt===ys||dt===Jr||dt===gr||dt===bl||dt===El,Nt=Vt.getClearColor(),zt=Vt.getClearAlpha(),Xt=Nt.r,se=Nt.g,qt=Nt.b;St?(m[0]=Xt,m[1]=se,m[2]=qt,m[3]=zt,I.clearBufferuiv(I.COLOR,0,m)):(_[0]=Xt,_[1]=se,_[2]=qt,_[3]=zt,I.clearBufferiv(I.COLOR,0,_))}else $|=I.COLOR_BUFFER_BIT}O&&($|=I.DEPTH_BUFFER_BIT),q&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Vt.dispose(),Lt.dispose(),ue.dispose(),lt.dispose(),E.dispose(),V.dispose(),j.dispose(),de.dispose(),F.dispose(),Ht.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Le),Y.removeEventListener("sessionend",As),Dn.stop()};function et(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const w=tt.autoReset,O=Tt.enabled,q=Tt.autoUpdate,$=Tt.needsUpdate,k=Tt.type;vt(),tt.autoReset=w,Tt.enabled=O,Tt.autoUpdate=q,Tt.needsUpdate=$,Tt.type=k}function Ct(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ie(w){const O=w.target;O.removeEventListener("dispose",ie),Ve(O)}function Ve(w){mn(w),lt.remove(w)}function mn(w){const O=lt.get(w).programs;O!==void 0&&(O.forEach(function(q){Ht.releaseProgram(q)}),w.isShaderMaterial&&Ht.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,q,$,k,dt){O===null&&(O=ce);const St=k.isMesh&&k.matrixWorld.determinant()<0,Nt=Is(w,O,q,$,k);nt.setMaterial($,St);let zt=q.index,Xt=1;if($.wireframe===!0){if(zt=rt.getWireframeAttribute(q),zt===void 0)return;Xt=2}const se=q.drawRange,qt=q.attributes.position;let be=se.start*Xt,Ee=(se.start+se.count)*Xt;dt!==null&&(be=Math.max(be,dt.start*Xt),Ee=Math.min(Ee,(dt.start+dt.count)*Xt)),zt!==null?(be=Math.max(be,0),Ee=Math.min(Ee,zt.count)):qt!=null&&(be=Math.max(be,0),Ee=Math.min(Ee,qt.count));const ke=Ee-be;if(ke<0||ke===1/0)return;de.setup(k,$,Nt,q,zt);let We,Ae=Dt;if(zt!==null&&(We=K.get(zt),Ae=xe,Ae.setIndex(We)),k.isMesh)$.wireframe===!0?(nt.setLineWidth($.wireframeLinewidth*ot()),Ae.setMode(I.LINES)):Ae.setMode(I.TRIANGLES);else if(k.isLine){let Zt=$.linewidth;Zt===void 0&&(Zt=1),nt.setLineWidth(Zt*ot()),k.isLineSegments?Ae.setMode(I.LINES):k.isLineLoop?Ae.setMode(I.LINE_LOOP):Ae.setMode(I.LINE_STRIP)}else k.isPoints?Ae.setMode(I.POINTS):k.isSprite&&Ae.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)us("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ae.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))Ae.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Zt=k._multiDrawStarts,cn=k._multiDrawCounts,Re=k._multiDrawCount,Un=zt?K.get(zt).bytesPerElement:1,bi=lt.get($).currentProgram.getUniforms();for(let gn=0;gn<Re;gn++)bi.setValue(I,"_gl_DrawID",gn),Ae.render(Zt[gn]/Un,cn[gn])}else if(k.isInstancedMesh)Ae.renderInstances(be,ke,k.count);else if(q.isInstancedBufferGeometry){const Zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,cn=Math.min(q.instanceCount,Zt);Ae.renderInstances(be,ke,cn)}else Ae.render(be,ke)};function te(w,O,q){w.transparent===!0&&w.side===qe&&w.forceSinglePass===!1?(w.side=zn,w.needsUpdate=!0,On(w,O,q),w.side=Zi,w.needsUpdate=!0,On(w,O,q),w.side=qe):On(w,O,q)}this.compile=function(w,O,q=null){q===null&&(q=w),p=ue.get(q),p.init(O),y.push(p),q.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==q&&w.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const $=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const dt=k.material;if(dt)if(Array.isArray(dt))for(let St=0;St<dt.length;St++){const Nt=dt[St];te(Nt,q,k),$.add(Nt)}else te(dt,q,k),$.add(dt)}),p=y.pop(),$},this.compileAsync=function(w,O,q=null){const $=this.compile(w,O,q);return new Promise(k=>{function dt(){if($.forEach(function(St){lt.get(St).currentProgram.isReady()&&$.delete(St)}),$.size===0){k(w);return}setTimeout(dt,10)}ht.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let tn=null;function qn(w){tn&&tn(w)}function Le(){Dn.stop()}function As(){Dn.start()}const Dn=new bu;Dn.setAnimationLoop(qn),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(w){tn=w,Y.setAnimationLoop(w),w===null?Dn.stop():Dn.start()},Y.addEventListener("sessionstart",Le),Y.addEventListener("sessionend",As),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,O,U),p=ue.get(w,y.length),p.init(O),y.push(p),Bt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),J.setFromProjectionMatrix(Bt),Ot=this.localClippingEnabled,ct=ft.init(this.clippingPlanes,Ot),g=Lt.get(w,M.length),g.init(),M.push(g),Y.enabled===!0&&Y.isPresenting===!0){const dt=x.xr.getDepthSensingMesh();dt!==null&&ts(dt,O,-1/0,x.sortObjects)}ts(w,O,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(it,wt),st=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,st&&Vt.addToRenderList(g,w),this.info.render.frame++,ct===!0&&ft.beginShadows();const q=p.state.shadowsArray;Tt.render(q,w,O),ct===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,k=g.transmissive;if(p.setupLights(),O.isArrayCamera){const dt=O.cameras;if(k.length>0)for(let St=0,Nt=dt.length;St<Nt;St++){const zt=dt[St];wr($,k,w,zt)}st&&Vt.render(w);for(let St=0,Nt=dt.length;St<Nt;St++){const zt=dt[St];Rs(g,w,zt,zt.viewport)}}else k.length>0&&wr($,k,w,O),st&&Vt.render(w),Rs(g,w,O);U!==null&&C===0&&(R.updateMultisampleRenderTarget(U),R.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(x,w,O),de.resetDefaultState(),T=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],ct===!0&&ft.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function ts(w,O,q,$){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||J.intersectsSprite(w)){$&&It.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Bt);const St=j.update(w),Nt=w.material;Nt.visible&&g.push(w,St,Nt,q,It.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||J.intersectsObject(w))){const St=j.update(w),Nt=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),It.copy(w.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),It.copy(St.boundingSphere.center)),It.applyMatrix4(w.matrixWorld).applyMatrix4(Bt)),Array.isArray(Nt)){const zt=St.groups;for(let Xt=0,se=zt.length;Xt<se;Xt++){const qt=zt[Xt],be=Nt[qt.materialIndex];be&&be.visible&&g.push(w,St,be,q,It.z,qt)}}else Nt.visible&&g.push(w,St,Nt,q,It.z,null)}}const dt=w.children;for(let St=0,Nt=dt.length;St<Nt;St++)ts(dt[St],O,q,$)}function Rs(w,O,q,$){const k=w.opaque,dt=w.transmissive,St=w.transparent;p.setupLightsView(q),ct===!0&&ft.setGlobalState(x.clippingPlanes,q),$&&nt.viewport(D.copy($)),k.length>0&&es(k,O,q),dt.length>0&&es(dt,O,q),St.length>0&&es(St,O,q),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function wr(w,O,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Ss(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?oo:Ui,minFilter:vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));const dt=p.state.transmissionRenderTarget[$.id],St=$.viewport||D;dt.setSize(St.z*x.transmissionResolutionScale,St.w*x.transmissionResolutionScale);const Nt=x.getRenderTarget();x.setRenderTarget(dt),x.getClearColor(B),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),st&&Vt.render(q);const zt=x.toneMapping;x.toneMapping=Yi;const Xt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ct===!0&&ft.setGlobalState(x.clippingPlanes,$),es(w,q,$),R.updateMultisampleRenderTarget(dt),R.updateRenderTargetMipmap(dt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let qt=0,be=O.length;qt<be;qt++){const Ee=O[qt],ke=Ee.object,We=Ee.geometry,Ae=Ee.material,Zt=Ee.group;if(Ae.side===qe&&ke.layers.test($.layers)){const cn=Ae.side;Ae.side=zn,Ae.needsUpdate=!0,Tr(ke,q,$,We,Ae,Zt),Ae.side=cn,Ae.needsUpdate=!0,se=!0}}se===!0&&(R.updateMultisampleRenderTarget(dt),R.updateRenderTargetMipmap(dt))}x.setRenderTarget(Nt),x.setClearColor(B,W),Xt!==void 0&&($.viewport=Xt),x.toneMapping=zt}function es(w,O,q){const $=O.isScene===!0?O.overrideMaterial:null;for(let k=0,dt=w.length;k<dt;k++){const St=w[k],Nt=St.object,zt=St.geometry,Xt=$===null?St.material:$,se=St.group;Nt.layers.test(q.layers)&&Tr(Nt,O,q,zt,Xt,se)}}function Tr(w,O,q,$,k,dt){w.onBeforeRender(x,O,q,$,k,dt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(x,O,q,$,w,dt),k.transparent===!0&&k.side===qe&&k.forceSinglePass===!1?(k.side=zn,k.needsUpdate=!0,x.renderBufferDirect(q,O,$,k,w,dt),k.side=Zi,k.needsUpdate=!0,x.renderBufferDirect(q,O,$,k,w,dt),k.side=qe):x.renderBufferDirect(q,O,$,k,w,dt),w.onAfterRender(x,O,q,$,k,dt)}function On(w,O,q){O.isScene!==!0&&(O=ce);const $=lt.get(w),k=p.state.lights,dt=p.state.shadowsArray,St=k.state.version,Nt=Ht.getParameters(w,k.state,dt,O,q),zt=Ht.getProgramCacheKey(Nt);let Xt=$.programs;$.environment=w.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(w.isMeshStandardMaterial?V:E).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Xt===void 0&&(w.addEventListener("dispose",ie),Xt=new Map,$.programs=Xt);let se=Xt.get(zt);if(se!==void 0){if($.currentProgram===se&&$.lightsStateVersion===St)return Ps(w,Nt),se}else Nt.uniforms=Ht.getUniforms(w),w.onBeforeCompile(Nt,x),se=Ht.acquireProgram(Nt,zt),Xt.set(zt,se),$.uniforms=Nt.uniforms;const qt=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(qt.clippingPlanes=ft.uniform),Ps(w,Nt),$.needsLights=Ar(w),$.lightsStateVersion=St,$.needsLights&&(qt.ambientLightColor.value=k.state.ambient,qt.lightProbe.value=k.state.probe,qt.directionalLights.value=k.state.directional,qt.directionalLightShadows.value=k.state.directionalShadow,qt.spotLights.value=k.state.spot,qt.spotLightShadows.value=k.state.spotShadow,qt.rectAreaLights.value=k.state.rectArea,qt.ltc_1.value=k.state.rectAreaLTC1,qt.ltc_2.value=k.state.rectAreaLTC2,qt.pointLights.value=k.state.point,qt.pointLightShadows.value=k.state.pointShadow,qt.hemisphereLights.value=k.state.hemi,qt.directionalShadowMap.value=k.state.directionalShadowMap,qt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,qt.spotShadowMap.value=k.state.spotShadowMap,qt.spotLightMatrix.value=k.state.spotLightMatrix,qt.spotLightMap.value=k.state.spotLightMap,qt.pointShadowMap.value=k.state.pointShadowMap,qt.pointShadowMatrix.value=k.state.pointShadowMatrix),$.currentProgram=se,$.uniformsList=null,se}function Cs(w){if(w.uniformsList===null){const O=w.currentProgram.getUniforms();w.uniformsList=Qo.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Ps(w,O){const q=lt.get(w);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Is(w,O,q,$,k){O.isScene!==!0&&(O=ce),R.resetTextureUnits();const dt=O.fog,St=$.isMeshStandardMaterial?O.environment:null,Nt=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:xr,zt=($.isMeshStandardMaterial?V:E).get($.envMap||St),Xt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,se=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),qt=!!q.morphAttributes.position,be=!!q.morphAttributes.normal,Ee=!!q.morphAttributes.color;let ke=Yi;$.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ke=x.toneMapping);const We=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ae=We!==void 0?We.length:0,Zt=lt.get($),cn=p.state.lights;if(ct===!0&&(Ot===!0||w!==b)){const _n=w===b&&$.id===T;ft.setState($,w,_n)}let Re=!1;$.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==cn.state.version||Zt.outputColorSpace!==Nt||k.isBatchedMesh&&Zt.batching===!1||!k.isBatchedMesh&&Zt.batching===!0||k.isBatchedMesh&&Zt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Zt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Zt.instancing===!1||!k.isInstancedMesh&&Zt.instancing===!0||k.isSkinnedMesh&&Zt.skinning===!1||!k.isSkinnedMesh&&Zt.skinning===!0||k.isInstancedMesh&&Zt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Zt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Zt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Zt.instancingMorph===!1&&k.morphTexture!==null||Zt.envMap!==zt||$.fog===!0&&Zt.fog!==dt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==ft.numPlanes||Zt.numIntersection!==ft.numIntersection)||Zt.vertexAlphas!==Xt||Zt.vertexTangents!==se||Zt.morphTargets!==qt||Zt.morphNormals!==be||Zt.morphColors!==Ee||Zt.toneMapping!==ke||Zt.morphTargetsCount!==Ae)&&(Re=!0):(Re=!0,Zt.__version=$.version);let Un=Zt.currentProgram;Re===!0&&(Un=On($,O,k));let bi=!1,gn=!1,zi=!1;const ze=Un.getUniforms(),Cn=Zt.uniforms;if(nt.useProgram(Un.program)&&(bi=!0,gn=!0,zi=!0),$.id!==T&&(T=$.id,gn=!0),bi||b!==w){nt.buffers.depth.getReversed()?(pt.copy(w.projectionMatrix),tp(pt),ep(pt),ze.setValue(I,"projectionMatrix",pt)):ze.setValue(I,"projectionMatrix",w.projectionMatrix),ze.setValue(I,"viewMatrix",w.matrixWorldInverse);const De=ze.map.cameraPosition;De!==void 0&&De.setValue(I,mt.setFromMatrixPosition(w.matrixWorld)),_t.logarithmicDepthBuffer&&ze.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ze.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,gn=!0,zi=!0)}if(k.isSkinnedMesh){ze.setOptional(I,k,"bindMatrix"),ze.setOptional(I,k,"bindMatrixInverse");const _n=k.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),ze.setValue(I,"boneTexture",_n.boneTexture,R))}k.isBatchedMesh&&(ze.setOptional(I,k,"batchingTexture"),ze.setValue(I,"batchingTexture",k._matricesTexture,R),ze.setOptional(I,k,"batchingIdTexture"),ze.setValue(I,"batchingIdTexture",k._indirectTexture,R),ze.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&ze.setValue(I,"batchingColorTexture",k._colorsTexture,R));const Pn=q.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&jt.update(k,q,Un),(gn||Zt.receiveShadow!==k.receiveShadow)&&(Zt.receiveShadow=k.receiveShadow,ze.setValue(I,"receiveShadow",k.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Cn.envMap.value=zt,Cn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(Cn.envMapIntensity.value=O.environmentIntensity),gn&&(ze.setValue(I,"toneMappingExposure",x.toneMappingExposure),Zt.needsLights&&Ea(Cn,zi),dt&&$.fog===!0&&bt.refreshFogUniforms(Cn,dt),bt.refreshMaterialUniforms(Cn,$,X,Z,p.state.transmissionRenderTarget[w.id]),Qo.upload(I,Cs(Zt),Cn,R)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Qo.upload(I,Cs(Zt),Cn,R),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ze.setValue(I,"center",k.center),ze.setValue(I,"modelViewMatrix",k.modelViewMatrix),ze.setValue(I,"normalMatrix",k.normalMatrix),ze.setValue(I,"modelMatrix",k.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const _n=$.uniformsGroups;for(let De=0,is=_n.length;De<is;De++){const $n=_n[De];F.update($n,Un),F.bind($n,Un)}}return Un}function Ea(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Ar(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,O,q){lt.get(w.texture).__webglTexture=O,lt.get(w.depthTexture).__webglTexture=q;const $=lt.get(w);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){const q=lt.get(w);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};const ns=I.createFramebuffer();this.setRenderTarget=function(w,O=0,q=0){U=w,v=O,C=q;let $=!0,k=null,dt=!1,St=!1;if(w){const zt=lt.get(w);if(zt.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(zt.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(zt.__hasExternalTextures)R.rebindTextures(w,lt.get(w.texture).__webglTexture,lt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const qt=w.depthTexture;if(zt.__boundDepthTexture!==qt){if(qt!==null&&lt.has(qt)&&(w.width!==qt.image.width||w.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}const Xt=w.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(St=!0);const se=lt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(se[O])?k=se[O][q]:k=se[O],dt=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?k=lt.get(w).__webglMultisampledFramebuffer:Array.isArray(se)?k=se[q]:k=se,D.copy(w.viewport),L.copy(w.scissor),z=w.scissorTest}else D.copy(Ut).multiplyScalar(X).floor(),L.copy(ne).multiplyScalar(X).floor(),z=ee;if(q!==0&&(k=ns),nt.bindFramebuffer(I.FRAMEBUFFER,k)&&$&&nt.drawBuffers(w,k),nt.viewport(D),nt.scissor(L),nt.setScissorTest(z),dt){const zt=lt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,zt.__webglTexture,q)}else if(St){const zt=lt.get(w.texture),Xt=O;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,zt.__webglTexture,q,Xt)}else if(w!==null&&q!==0){const zt=lt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,zt.__webglTexture,q)}T=-1},this.readRenderTargetPixels=function(w,O,q,$,k,dt,St){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Nt=Nt[St]),Nt){nt.bindFramebuffer(I.FRAMEBUFFER,Nt);try{const zt=w.texture,Xt=zt.format,se=zt.type;if(!_t.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-$&&q>=0&&q<=w.height-k&&I.readPixels(O,q,$,k,ae.convert(Xt),ae.convert(se),dt)}finally{const zt=U!==null?lt.get(U).__webglFramebuffer:null;nt.bindFramebuffer(I.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(w,O,q,$,k,dt,St){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Nt=Nt[St]),Nt){const zt=w.texture,Xt=zt.format,se=zt.type;if(!_t.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-$&&q>=0&&q<=w.height-k){nt.bindFramebuffer(I.FRAMEBUFFER,Nt);const qt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,qt),I.bufferData(I.PIXEL_PACK_BUFFER,dt.byteLength,I.STREAM_READ),I.readPixels(O,q,$,k,ae.convert(Xt),ae.convert(se),0);const be=U!==null?lt.get(U).__webglFramebuffer:null;nt.bindFramebuffer(I.FRAMEBUFFER,be);const Ee=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Qd(I,Ee,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,qt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,dt),I.deleteBuffer(qt),I.deleteSync(Ee),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,q=0){w.isTexture!==!0&&(us("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);const $=Math.pow(2,-q),k=Math.floor(w.image.width*$),dt=Math.floor(w.image.height*$),St=O!==null?O.x:0,Nt=O!==null?O.y:0;R.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,St,Nt,k,dt),nt.unbindTexture()};const Ge=I.createFramebuffer(),ho=I.createFramebuffer();this.copyTextureToTexture=function(w,O,q=null,$=null,k=0,dt=null){w.isTexture!==!0&&(us("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,w=arguments[1],O=arguments[2],dt=arguments[3]||0,q=null),dt===null&&(k!==0?(us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=k,k=0):dt=0);let St,Nt,zt,Xt,se,qt,be,Ee,ke;const We=w.isCompressedTexture?w.mipmaps[dt]:w.image;if(q!==null)St=q.max.x-q.min.x,Nt=q.max.y-q.min.y,zt=q.isBox3?q.max.z-q.min.z:1,Xt=q.min.x,se=q.min.y,qt=q.isBox3?q.min.z:0;else{const Pn=Math.pow(2,-k);St=Math.floor(We.width*Pn),Nt=Math.floor(We.height*Pn),w.isDataArrayTexture?zt=We.depth:w.isData3DTexture?zt=Math.floor(We.depth*Pn):zt=1,Xt=0,se=0,qt=0}$!==null?(be=$.x,Ee=$.y,ke=$.z):(be=0,Ee=0,ke=0);const Ae=ae.convert(O.format),Zt=ae.convert(O.type);let cn;O.isData3DTexture?(R.setTexture3D(O,0),cn=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),cn=I.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),cn=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const Re=I.getParameter(I.UNPACK_ROW_LENGTH),Un=I.getParameter(I.UNPACK_IMAGE_HEIGHT),bi=I.getParameter(I.UNPACK_SKIP_PIXELS),gn=I.getParameter(I.UNPACK_SKIP_ROWS),zi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,We.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,We.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Xt),I.pixelStorei(I.UNPACK_SKIP_ROWS,se),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qt);const ze=w.isDataArrayTexture||w.isData3DTexture,Cn=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){const Pn=lt.get(w),_n=lt.get(O),De=lt.get(Pn.__renderTarget),is=lt.get(_n.__renderTarget);nt.bindFramebuffer(I.READ_FRAMEBUFFER,De.__webglFramebuffer),nt.bindFramebuffer(I.DRAW_FRAMEBUFFER,is.__webglFramebuffer);for(let $n=0;$n<zt;$n++)ze&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(w).__webglTexture,k,qt+$n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(O).__webglTexture,dt,ke+$n)),I.blitFramebuffer(Xt,se,St,Nt,be,Ee,St,Nt,I.DEPTH_BUFFER_BIT,I.NEAREST);nt.bindFramebuffer(I.READ_FRAMEBUFFER,null),nt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||lt.has(w)){const Pn=lt.get(w),_n=lt.get(O);nt.bindFramebuffer(I.READ_FRAMEBUFFER,Ge),nt.bindFramebuffer(I.DRAW_FRAMEBUFFER,ho);for(let De=0;De<zt;De++)ze?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pn.__webglTexture,k,qt+De):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Pn.__webglTexture,k),Cn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_n.__webglTexture,dt,ke+De):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_n.__webglTexture,dt),k!==0?I.blitFramebuffer(Xt,se,St,Nt,be,Ee,St,Nt,I.COLOR_BUFFER_BIT,I.NEAREST):Cn?I.copyTexSubImage3D(cn,dt,be,Ee,ke+De,Xt,se,St,Nt):I.copyTexSubImage2D(cn,dt,be,Ee,Xt,se,St,Nt);nt.bindFramebuffer(I.READ_FRAMEBUFFER,null),nt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Cn?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(cn,dt,be,Ee,ke,St,Nt,zt,Ae,Zt,We.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(cn,dt,be,Ee,ke,St,Nt,zt,Ae,We.data):I.texSubImage3D(cn,dt,be,Ee,ke,St,Nt,zt,Ae,Zt,We):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,dt,be,Ee,St,Nt,Ae,Zt,We.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,dt,be,Ee,We.width,We.height,Ae,We.data):I.texSubImage2D(I.TEXTURE_2D,dt,be,Ee,St,Nt,Ae,Zt,We);I.pixelStorei(I.UNPACK_ROW_LENGTH,Re),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Un),I.pixelStorei(I.UNPACK_SKIP_PIXELS,bi),I.pixelStorei(I.UNPACK_SKIP_ROWS,gn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,zi),dt===0&&O.generateMipmaps&&I.generateMipmap(cn),nt.unbindTexture()},this.copyTextureToTexture3D=function(w,O,q=null,$=null,k=0){return w.isTexture!==!0&&(us("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,w=arguments[2],O=arguments[3],k=arguments[4]||0),us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,q,$,k)},this.initRenderTarget=function(w){lt.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),nt.unbindTexture()},this.resetState=function(){v=0,C=0,U=null,nt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}}const no=[125.6,36.2],Ze=1200,hi=600,wn=3,ti=Ze*wn,ul="샘플시",Ru=["가람구","나래구","다온구","라온구","마루구","바름구","새솔구","아라구","자람구"],qr=8,Sf=2019,iv=2025,Cu=110574,Pu=111320*Math.cos(no[1]*Math.PI/180);function sn(i,t){return[Number((no[0]+i/Pu).toFixed(7)),Number((no[1]+t/Cu).toFixed(7))]}function Iu(i,t){return[(i-no[0])*Pu,(t-no[1])*Cu]}function va(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Br(i,t,e,n){return[[sn(i,t),sn(e,t),sn(e,n),sn(i,n),sn(i,t)]]}function Xo(i){return Ru[i]}function sv(i,t){return`${Ru[i].slice(0,2)}${t+1}동`}const bf=400,rv=760;function ov(i,t){const[e,n]=Iu(i,t),s=[{e:3e3,n:3e3,h:140,r:380},{e:2650,n:2700,h:85,r:260}];let r=6+.0022*(e+n);for(const c of s){const l=(e-c.e)**2+(n-c.n)**2;r+=c.h*Math.exp(-l/(2*c.r*c.r))}const o=Math.max(0,-e,e-ti,-n,n-ti),a=o>=bf?0:.5+.5*Math.cos(Math.PI*o/bf);return Math.max(0,r*a)}const Ef=["주거","주거","주거","상업","업무","공공"];function av(i=20261218){const t=va(i),e=[],n=[],s=[],r=[],o=[];for(let g=0;g<wn;g++)for(let p=0;p<wn;p++){const M=g*wn+p,y=p*Ze,x=g*Ze;e.push({type:"Feature",id:`GU-${M+1}`,geometry:{type:"Polygon",coordinates:Br(y,x,y+Ze,x+Ze)},properties:{kind:"gu",name:Xo(M),city:ul,areaKm2:(Ze/1e3)**2}});const A=sn(y+Ze/2,x+Ze/2);o.push({name:`${Xo(M)} 중심`,kind:"행정구역",lon:A[0],lat:A[1]});for(let v=0;v<2;v++)for(let C=0;C<2;C++){const U=v*2+C,T=y+C*hi,b=x+v*hi,D=sv(M,U);n.push({type:"Feature",id:`DONG-${M+1}-${U+1}`,geometry:{type:"Polygon",coordinates:Br(T,b,T+hi,b+hi)},properties:{kind:"dong",name:D,gu:Xo(M),city:ul}});const L=sn(T+hi/2,b+hi/2);if(o.push({name:D,kind:"행정구역",lon:L[0],lat:L[1]}),M!==qr)for(let z=0;z<5;z++)for(let B=0;B<5;B++){if(t()<.42)continue;const W=104,G=T+40+B*W,Z=b+40+z*W,X=22+t()*52,it=18+t()*48,wt=Ef[Math.floor(t()*Ef.length)],Ut=wt==="업무"?8+Math.floor(t()*22):wt==="상업"?3+Math.floor(t()*10):2+Math.floor(t()*18),ne=t()<.72?1985+Math.floor(t()*34):Sf+Math.floor(t()*(iv-Sf+1)),ee=String(r.length+1).padStart(4,"0");r.push({type:"Feature",id:`BLD-${ee}`,geometry:{type:"Polygon",coordinates:Br(G,Z,G+X,Z+it)},properties:{kind:"building",name:`샘플 건물 ${ee}`,use:wt,floors:Ut,heightM:Number((Ut*3.3).toFixed(1)),builtYear:ne,gu:Xo(M),dong:D}})}}}const a=qr%wn*Ze,c=Math.floor(qr/wn)*Ze;s.push({type:"Feature",id:"PARK-1",geometry:{type:"Polygon",coordinates:Br(a+30,c+30,a+Ze-30,c+Ze-30)},properties:{kind:"park",name:"샘플산 근린공원",areaM2:(Ze-60)**2}});for(const[g,p,M]of[[2,1500,300],[3,300,1500]])s.push({type:"Feature",id:`PARK-${g}`,geometry:{type:"Polygon",coordinates:Br(p,M,p+160,M+120)},properties:{kind:"park",name:`샘플 소공원 ${g-1}`,areaM2:19200}});const l=sn(3e3,3e3);o.push({name:"샘플산 정상",kind:"지형",lon:l[0],lat:l[1]});const h=[],f=[];for(let g=0;g<=wn*2;g++){const p=g*hi,M=g%2===0,y=M?h:f,x=A=>({kind:"road",name:`${M?"샘플대로":"샘플로"} ${A}${g+1}`,roadClass:M?"대로":"중로",widthM:M?30:15});y.push({type:"Feature",id:`ROAD-EW-${g+1}`,geometry:{type:"LineString",coordinates:[sn(0,p),sn(ti,p)]},properties:x("동서")}),y.push({type:"Feature",id:`ROAD-NS-${g+1}`,geometry:{type:"LineString",coordinates:[sn(p,0),sn(p,ti)]},properties:x("남북")})}const d=[],u=[],m=[];for(let g=0;g<=wn*2;g++)for(let p=0;p<=wn*2;p++){if(t()<.45)continue;const M=String(d.length+1).padStart(3,"0");d.push({type:"Feature",id:`CCTV-${M}`,geometry:{type:"Point",coordinates:sn(g*hi+8,p*hi+8)},properties:{kind:"cctv",name:`샘플 CCTV ${M}`,purpose:t()<.5?"방범":"교통",installedYear:2012+Math.floor(t()*13)}})}for(let g=0;g<70;g++){const p=t()<.5,M=Math.floor(t()*(wn*2+1))*hi,y=30+t()*(ti-60),x=String(g+1).padStart(3,"0");u.push({type:"Feature",id:`HYD-${x}`,geometry:{type:"Point",coordinates:p?sn(M+12,y):sn(y,M+12)},properties:{kind:"hydrant",name:`샘플 소화전 ${x}`,type:t()<.7?"지상식":"지하식"}})}for(let g=0;g<=wn;g++)for(let p=300;p<ti;p+=600){const M=g*Ze;for(const[y,x,A]of[[M+18,p,"남북"],[p,M+18,"동서"]]){const v=String(m.length+1).padStart(3,"0");m.push({type:"Feature",id:`BUS-${v}`,geometry:{type:"Point",coordinates:sn(y,x)},properties:{kind:"busStop",name:`샘플 정류장 ${v}`,road:`샘플대로 ${A}${g*2+1}`}}),m.length%6===1&&o.push({name:`샘플 정류장 ${v}`,kind:"정류장",lon:sn(y,x)[0],lat:sn(y,x)[1]})}}const _=g=>({type:"FeatureCollection",features:g});return{gu:_(e),dong:_(n),roadMajor:_(h),roadMinor:_(f),building:_(r),cctv:_(d),hydrant:_(u),busStop:_(m),park:_(s),land:_([cv()]),places:o}}function co(i){return(ti/2+rv)/(Math.abs(Math.cos(i))**6+Math.abs(Math.sin(i))**6)**.16666666666666666+90*Math.sin(3*i+1)+60*Math.sin(7*i+2)+30*Math.sin(13*i)}function cv(){const i=ti/2,t=[],e=144;for(let n=0;n<e;n++){const s=n/e*Math.PI*2,r=co(s);t.push(sn(i+r*Math.cos(s),i+r*Math.sin(s)))}return t.push(t[0]),{type:"Feature",id:"LAND-1",geometry:{type:"Polygon",coordinates:[t]},properties:{kind:"land",name:`${ul} 본섬`}}}sn(ti/2,ti/2);const Nn=6,io=ti/2,wf=4,pi=-.35;function Ma(i,t){return[(i-io)/Nn,-(t-io)/Nn]}function Lu(i,t){return[i*Nn+io,-t*Nn+io]}function lv(i,t){const e=Math.atan2(-t,i);return co(e)/Nn}function Mr(i,t){return lv(i,t)-Math.hypot(i,t)}function Du(i,t){const e=Math.min(1,Math.max(0,t/14)),n=.25+e*.35,s=Math.max(i,n)*e+(1-e)*n;return t>=0?s:Math.max(-4,pi-.1+t*.35)}function Vl(i,t){const[e,n]=Lu(i,t),[s,r]=sn(e,n);return Du(ov(s,r)/Nn,Mr(i,t))}const An={x:0,z:668};function Gl(i){return 152+16*Math.sin(3*i+1.1)+9*Math.sin(5*i+.4)}function Ni(i,t){const e=i-An.x,n=t-An.z;return Gl(Math.atan2(-n,e))-Math.hypot(e,n)}const rn={x:30,z:770,h:13,r:38},Ie={x:-60,z:665,rx:17,rz:12};function ya(i,t){return(1-Math.hypot((i-Ie.x)/Ie.rx,(t-Ie.z)/Ie.rz))*Math.min(Ie.rx,Ie.rz)}function so(i,t){const e=(i-rn.x)**2+(t-rn.z)**2,n=1+rn.h*Math.exp(-e/(2*rn.r*rn.r)),s=ya(i,t),r=s>-1?Math.min(1,(s+1)/3)*.9:0;return Du(n,Ni(i,t))-r}const $t={x:0,z0:398,z1:532,half:6.5};function Wl(i,t){return t<$t.z0||t>$t.z1?-1/0:$t.half-Math.abs(i-$t.x)}const Tf=Vl($t.x,$t.z0),hv=so($t.x,$t.z1);function Vr(i){const t=Math.min(1,Math.max(0,(i-$t.z0)/($t.z1-$t.z0)));return Tf+(hv-Tf)*t+2.4*Math.sin(Math.PI*t)}const Mn={x:72,z0:404,z1:570,half:4.5};let Uu=!1;function uc(i){Uu=i}function Xl(i,t){return!Uu||t<Mn.z0||t>Mn.z1?-1/0:Mn.half-Math.abs(i-Mn.x)}const Nu=pi+.3;function zu(i,t){return Math.max(Mr(i,t),Ni(i,t),Wl(i,t),Xl(i,t))}function oe(i,t){if(Wl(i,t)>-1.5)return Vr(t);const e=Ni(i,t)>Mr(i,t)?so(i,t):Vl(i,t);return Xl(i,t)>-1.5?Math.max(e,Nu):e}function dc(i,t){if(Wl(i,t)>0)return"돌다리";if(Xl(i,t)>0&&Mr(i,t)<=0&&Ni(i,t)<=0)return"바닷길";if(Ni(i,t)>0)return"한옥 마을";if(Mr(i,t)<=0)return"바다";if(Math.abs(i)<100&&Math.abs(t)<100)return"프로젝트 캠퍼스";const e=Ma(3e3,3e3);return Math.hypot(i-e[0],t-e[1])<85?"전망 언덕":Math.abs(i)<300&&Math.abs(t)<300?"샘플시 도심":"바닷가"}const pc="https://duduri97.github.io/",sr=Ma(3e3,3e3),Ce=[{key:"twin",no:1,emoji:"🏙️",name:"3D 디지털 트윈",place:"관제센터",line:"설비 1만 대와 땅속 관로를 2D 지도와 3D로 함께 봐요.",stat:"설비 10,000대 · Draw Call 1회",href:`${pc}realtime-3d-twin/?from=world#preset=subsurface`,repo:"realtime-3d-twin",x:-52,z:-50,hx:11,hz:8,door:[-52,-36]},{key:"qa",no:2,emoji:"✅",name:"공간데이터 QA",place:"검수소",line:"꼬인 도형을 찾아 고치고, 검사를 통과한 버전만 배포해요.",stat:"면적 왜곡 +59.1% 보정",href:`${pc}spatial-data-qa/?from=world`,repo:"spatial-data-qa",x:52,z:-50,hx:9,hz:7,door:[52,-37]},{key:"api",no:3,emoji:"⚡",name:"공간 OpenAPI",place:"타일 공장",line:"지도 타일과 공간분석을 API로 내주는 게이트웨이예요.",stat:"벡터 타일 11,182 TPS",href:"https://github.com/duduri97/spatial-openapi-sdk",repo:"spatial-openapi-sdk",x:-52,z:52,hx:10,hz:8,door:[-52,38]},{key:"sql",no:4,emoji:"🐘",name:"SQL 튜닝 실험실",place:"도서관",line:"느린 조회를 실행계획으로 찾아 인덱스로 줄여요.",stat:"읽은 버퍼 281 → 23",href:"https://github.com/duduri97/sql-tuning-lab",repo:"sql-tuning-lab",x:52,z:52,hx:10,hz:7,door:[52,39]},{key:"map",no:5,emoji:"🗺️",name:"2D·3D 지도 뷰어",place:"언덕 위 전망대",line:"이 섬을 2D 지도와 3D 지형으로 오가며 봐요. 같은 섬이에요!",stat:"2D ↔ 3D 전환 · 위치 그대로",href:`${pc}spatial-map-viewer/?from=world`,repo:"spatial-map-viewer",x:sr[0],z:sr[1],hx:3.2,hz:3.2,door:[sr[0]-7,sr[1]+7]}],fv=[0,26],vi=16,uv=4.5;function dl(i,t,e,n){const s=n[0]-e[0],r=n[1]-e[1],o=Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/(s*s+r*r)));return Math.hypot(i-(e[0]+o*s),t-(e[1]+o*r))}function dv(i,t){return Math.min(...Ce.map(e=>dl(i,t,[0,0],e.door)))}function Af(i,t,e){const n=Ce.find(o=>o.key===e);if(!n)return[];if(dl(i,t,[0,0],n.door)<3||Math.hypot(i-n.door[0],t-n.door[1])<12)return[n.door];const s=Ce.find(o=>dl(i,t,[0,0],o.door)<3),r=[];return!s&&Math.hypot(i,t)>vi&&r.push(pv(i,t)),r.push([0,0],n.door),r}function pv(i,t){let e=[0,0],n=1/0;for(const s of Ce){const[r,o]=s.door,a=Math.max(0,Math.min(1,(i*r+t*o)/(r*r+o*o))),c=[a*r,a*o],l=Math.hypot(i-c[0],t-c[1]);l<n&&(n=l,e=c)}return e}function mv(i,t,e=0){const[n,s]=Lu(i,t),r=wf%wn,o=Math.floor(wf/wn);return n>r*Ze-e&&n<(r+1)*Ze+e&&s>o*Ze-e&&s<(o+1)*Ze+e}function Rf(i){const t=i.map(([c,l])=>Ma(...Iu(c,l))),e=t.map(c=>c[0]),n=t.map(c=>c[1]),s=Math.min(...e),r=Math.max(...e),o=Math.min(...n),a=Math.max(...n);return{x:(s+r)/2,z:(o+a)/2,hx:(r-s)/2,hz:(a-o)/2}}function Cf(i,t,e,n=0){return e.some(s=>{const r=s.horizontal?t:i,o=s.horizontal?i:t;return Math.abs(r-s.at)<s.width/2+n&&o>s.from-n&&o<s.to+n})}function gv(i=20261218){const t=av(i),e=[];for(const u of t.building.features){if(u.geometry.type!=="Polygon")continue;const m=Rf(u.geometry.coordinates[0]);if(mv(m.x,m.z,0))continue;const _=Math.max(1.2,u.properties.heightM/Nn);e.push({...m,height:_,base:oe(m.x,m.z)-.2,use:u.properties.use})}const n=[],s=ti/Nn/2;for(let u=0;u<=wn*2;u++){const m=(u*hi-io)/Nn,_=u%2===0,g=(_?30:15)/Nn,p=Ze/2/Nn,M=Math.abs(m)<1?[[-s,-p],[p,s]]:[[-s,s]];for(const[y,x]of M)n.push({horizontal:!0,at:-m,from:y,to:x,width:g,major:_}),n.push({horizontal:!1,at:m,from:y,to:x,width:g,major:_})}const r=t.park.features.filter(u=>u.geometry.type==="Polygon").map(u=>Rf(u.geometry.coordinates[0])),o=[],a=va(i+7),c=(u,m)=>Cf(u,m,n,1.2)||Math.hypot(u,m)<vi+3||Math.abs(u)<7&&m>0&&m<48||dv(u,m)<uv||Ce.some(_=>Math.abs(u-_.x)<_.hx+4&&Math.abs(m-_.z)<_.hz+4)||e.some(_=>Math.abs(u-_.x)<_.hx+1.2&&Math.abs(m-_.z)<_.hz+1.2),l=(u,m,_)=>{Mr(u,m)<3||c(u,m)||o.push({x:u,z:m,y:oe(u,m),scale:_,kind:a()<.6?0:1})},h=qr%wn*Ze,f=Math.floor(qr/wn)*Ze;for(let u=0;u<900;u++){const[m,_]=Ma(h+40+a()*(Ze-80),f+40+a()*(Ze-80));Math.hypot(m-sr[0],_-sr[1])<12||l(m,_,.8+a()*.9)}for(let u=0;u<260;u++){const m=(a()-.5)*190,_=(a()-.5)*190;l(m,_,.7+a()*.6)}for(let u=0;u<900;u++){const m=a()*Math.PI*2,_=co(m)/Nn*(.62+a()*.33),g=_*Math.cos(m),p=-_*Math.sin(m);Math.abs(g)<s+4&&Math.abs(p)<s+4||l(g,p,.8+a()*.8)}for(const u of n.filter(m=>m.major))for(let m=u.from+6;m<u.to-6;m+=9){const _=u.width/2+1.6;for(const g of[-1,1]){const p=u.horizontal?m:u.at+g*_,M=u.horizontal?u.at+g*_:m;Cf(p,M,n,.4)||l(p,M,.55+a()*.25)}}const d=(u,m,_)=>Math.abs(u-$t.x)<7+_&&m>40&&m<$t.z0+6;return{buildings:e.filter(u=>!d(u.x,u.z,u.hx+1)),trees:o.filter(u=>!d(u.x,u.z,1)),roads:n,parks:r}}function _v(i,t,e=9){let n=null,s=1/0;for(const r of Ce){const o=Math.max(0,Math.abs(i-r.x)-r.hx),a=Math.max(0,Math.abs(t-r.z)-r.hz),c=Math.hypot(o,a);c<e&&c<s&&(n=r,s=c)}return n}const Fu=9,Ou=19,xv=9.5,vv=26,Mv=.65,yv=2.5,Sv=1.6;class bv{constructor(t,e=20){ah(this,"cells",new Map);this.boxes=t,this.cell=e;for(const n of t)for(const s of this.keysFor(n.x-n.hx,n.z-n.hz,n.x+n.hx,n.z+n.hz)){const r=this.cells.get(s);r?r.push(n):this.cells.set(s,[n])}}keysFor(t,e,n,s){const r=[];for(let o=Math.floor(t/this.cell);o<=Math.floor(n/this.cell);o++)for(let a=Math.floor(e/this.cell);a<=Math.floor(s/this.cell);a++)r.push(`${o},${a}`);return r}near(t,e,n){const s=new Set;for(const r of this.keysFor(t-n,e-n,t+n,e+n))for(const o of this.cells.get(r)??[])s.add(o);return[...s]}get size(){return this.boxes.length}}function Ev(i,t,e,n){const s=Math.max(0,Math.abs(i-n.x)-n.hx),r=Math.max(0,Math.abs(t-n.z)-n.hz);return s*s+r*r<e*e}function wv(i,t){return zu(i,t)<yv||ya(i,t)>-.8}function ro(i,t,e,n=Mv){return wv(i,t)?!0:e.near(i,t,n+1).some(s=>Ev(i,t,n,s))}function qo(i,t){return{x:i,z:t,y:oe(i,t),vy:0,heading:Math.PI,grounded:!0,moving:!1,running:!1}}function Tv(i){let t=i.forward,e=i.right;const n=Math.hypot(t,e);if(n<.05)return[0,0];n>1&&(t/=n,e/=n);const s=i.run?Ou:Fu,r=-Math.sin(i.yaw),o=-Math.cos(i.yaw),a=Math.cos(i.yaw),c=-Math.sin(i.yaw);return[(r*t+a*e)*s,(o*t+c*e)*s]}function Av(i,t,e,n,s,r){const o={...i},a=(f,d)=>{if(ro(f,d,r))return!1;const u=Math.hypot(f-o.x,d-o.z),m=oe(f,d)-oe(o.x,o.z);return o.grounded&&u>0&&m/u>Sv?!1:(o.x=f,o.z=d,!0)},c=t!==0&&a(o.x+t*s,o.z),l=e!==0&&a(o.x,o.z+e*s);o.moving=c||l,Math.hypot(t,e)>.1&&(o.heading=Math.atan2(t,e));const h=oe(o.x,o.z);return n&&o.grounded&&(o.vy=xv,o.grounded=!1),o.grounded?o.y-h>.6?o.grounded=!1:o.y=h:(o.vy-=vv*s,o.y+=o.vy*s,o.y<=h&&(o.y=h,o.vy=0,o.grounded=!0)),o}function Rv(i,t,e){const n=t[0]-i.x,s=t[1]-i.z,r=Math.hypot(n,s);if(r<.8)return null;const o=Math.min(e?Ou:Fu,r*4);return[n/r*o,s/r*o]}const pl=540,ml="#4f46e5",Cv={주거:"#f6efe4",상업:"#fde3cc",업무:"#dfe5ff",공공:"#d6f3e4"};function Me(i,t={}){return new Ke({color:i,flatShading:!0,...t})}function ve(i,t,e=!0){const n=new fe(i,t);return n.castShadow=e,n.receiveShadow=!0,n}function Xn(i,t,e,n){return i.position.set(t,e,n),i}function Bu(i,t,e=0,n=0,s=pl){const r=document.createElement("canvas");r.width=r.height=t;const o=r.getContext("2d"),a=t/(s*2),c=m=>(m-e+s)*a,l=m=>(m-n+s)*a,h=m=>{o.beginPath();for(let _=0;_<=180;_++){const g=_/180*Math.PI*2,p=co(g)/Nn-m,M=p*Math.cos(g),y=-p*Math.sin(g);_===0?o.moveTo(c(M),l(y)):o.lineTo(c(M),l(y))}o.closePath()};o.fillStyle="#9ed8e6",o.fillRect(0,0,t,t),h(-10),o.fillStyle="#bfe6e6",o.fill(),h(0),o.fillStyle="#f1e3c2",o.fill(),h(9),o.fillStyle="#bfe0a2",o.fill();const f=Ce.find(m=>m.key==="map"),d=o.createRadialGradient(c(f.x),l(f.z),0,c(f.x),l(f.z),110*a);d.addColorStop(0,"#9cc98a"),d.addColorStop(1,"rgba(156, 201, 138, 0)"),o.fillStyle=d,o.fillRect(0,0,t,t),o.fillStyle="#cdeab0";for(const m of i.parks)o.fillRect(c(m.x-m.hx),l(m.z-m.hz),m.hx*2*a,m.hz*2*a);for(const m of i.roads){const _=m.width*a,g=(m.to-m.from)*a,p=m.horizontal?c(m.from):c(m.at)-_/2,M=m.horizontal?l(m.at)-_/2:l(m.from);o.fillStyle="#e7e2d8",m.horizontal?o.fillRect(p,M-2,g,_+4):o.fillRect(p-2,M,_+4,g),o.fillStyle=m.major?"#8d8f99":"#a3a5ad",m.horizontal?o.fillRect(p,M,g,_):o.fillRect(p,M,_,g),m.major&&(o.strokeStyle="#f5f5f4",o.lineWidth=Math.max(1,a*.25),o.setLineDash([a*3,a*3]),o.beginPath(),m.horizontal?(o.moveTo(c(m.from),l(m.at)),o.lineTo(c(m.to),l(m.at))):(o.moveTo(c(m.at),l(m.from)),o.lineTo(c(m.at),l(m.to))),o.stroke(),o.setLineDash([]))}const u="#f1eee8";o.lineCap="round";for(const[m,_]of[[5.2,"#ddd7cc"],[4,u]]){o.strokeStyle=_,o.lineWidth=a*m;for(const g of[...Ce.map(p=>p.door),[$t.x,$t.z0+2]])o.beginPath(),o.moveTo(c(0),l(0)),o.lineTo(c(g[0]),l(g[1])),o.stroke()}for(const m of Ce)o.fillStyle="#ddd7cc",o.fillRect(c(m.x-m.hx-3.6),l(m.z-m.hz-3.6),(m.hx+3.6)*2*a,(m.hz+3.6)*2*a),o.fillStyle=u,o.fillRect(c(m.x-m.hx-3),l(m.z-m.hz-3),(m.hx+3)*2*a,(m.hz+3)*2*a);o.fillStyle="#ddd7cc",o.beginPath(),o.arc(c(0),l(0),(vi+.6)*a,0,Math.PI*2),o.fill(),o.fillStyle=u,o.beginPath(),o.arc(c(0),l(0),vi*a,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(79, 70, 229, 0.35)",o.lineWidth=a*.35;for(const m of[vi*.62,vi-1.4])o.beginPath(),o.arc(c(0),l(0),m*a,0,Math.PI*2),o.stroke();o.fillStyle="rgba(79, 70, 229, 0.22)";for(let m=0;m<4;m++){const _=m*Math.PI/2,g=vi-1.4;o.beginPath(),o.moveTo(c(Math.cos(_)*g),l(Math.sin(_)*g)),o.lineTo(c(Math.cos(_+.5)*5.5),l(Math.sin(_+.5)*5.5)),o.lineTo(c(Math.cos(_-.5)*5.5),l(Math.sin(_-.5)*5.5)),o.closePath(),o.fill()}return r}function Pv(i,t){const n=new Sn(pl*2,pl*2,360,360);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,Vl(s.getX(a),s.getZ(a)));n.computeVertexNormals();const r=new Fn(Bu(i,2048));r.colorSpace=Be,r.anisotropy=t;const o=new fe(n,new Ke({map:r}));return o.receiveShadow=!0,o.name="ground",o}const mc=115;function Iv(i,t,e){const n=new Sn(mc*2,mc*2,92,92);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,oe(s.getX(a),s.getZ(a))+.05);n.computeVertexNormals();const r=new Fn(Bu(i,e,0,0,mc));r.colorSpace=Be,r.anisotropy=t;const o=new fe(n,new Ke({map:r,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return o.receiveShadow=!0,o.name="campus",o}function Lv(i){const t=new gt;t.name="buildings";const e=i.buildings.length,n=new fn(new Et(1,1,1).translate(0,.5,0),Me("#ffffff"),e),s=new fn(new Et(1,1,1).translate(0,.5,0),Me("#ffffff"),e),r=new ye,o=new Kt;i.buildings.forEach((a,c)=>{r.makeScale(a.hx*2,a.height,a.hz*2).setPosition(a.x,a.base,a.z),n.setMatrixAt(c,r),o.set(Cv[a.use]??"#f4f4f5"),n.setColorAt(c,o),r.makeScale(a.hx*2+.35,.35,a.hz*2+.35).setPosition(a.x,a.base+a.height,a.z),s.setMatrixAt(c,r),s.setColorAt(c,o.multiplyScalar(.86))});for(const a of[n,s])a.castShadow=!0,a.receiveShadow=!0,t.add(a);return t}function Dv(i){const t=new gt,e=i.trees,n=e.filter(m=>m.kind===0),s=e.filter(m=>m.kind===1),r=new fn(new Ft(.18,.26,1.4,5).translate(0,.7,0),Me("#9a7458"),e.length),o=new fn(new vn(1.25,3,7).translate(0,2.7,0),Me("#ffffff"),n.length),a=new fn(new Ts(1.25,0).translate(0,2.3,0),Me("#ffffff"),s.length),c=new ye,l=new Ji,h=new N,f=new N,d=new Kt,u=["#6fb36a","#5ea860","#86c27a","#4f9a5c","#9ccc7e"];e.forEach((m,_)=>{l.setFromAxisAngle(new N(0,1,0),(m.x*13+m.z*7)%6.28),c.compose(f.set(m.x,m.y-.1,m.z),l,h.setScalar(m.scale)),r.setMatrixAt(_,c)}),n.forEach((m,_)=>{l.setFromAxisAngle(new N(0,1,0),m.x*5%6.28),c.compose(f.set(m.x,m.y-.1,m.z),l,h.setScalar(m.scale)),o.setMatrixAt(_,c),o.setColorAt(_,d.set(u[_%u.length]))}),s.forEach((m,_)=>{l.setFromAxisAngle(new N(0,1,0),m.z*5%6.28),c.compose(f.set(m.x,m.y-.1,m.z),l,h.set(m.scale,m.scale*.9,m.scale)),a.setMatrixAt(_,c),a.setColorAt(_,d.set(u[(_+2)%u.length]))});for(const m of[r,o,a])m.castShadow=!0,m.receiveShadow=!0,t.add(m);return t}function Uv(){const i=new gt,t=new Ke({color:"#ffffff",flatShading:!0,transparent:!0,opacity:.94}),e=new Ts(1,1);for(let n=0;n<16;n++){const s=new gt,r=4+n%3;for(let c=0;c<r;c++){const l=new fe(e,t),h=5+(n*7+c*3)%5;l.scale.set(h*1.3,h*.75,h),l.position.set(c*6-r*3,c*5%3*1.5,c*7%5-2),s.add(l)}const o=n/16*Math.PI*2,a=140+n*53%260;s.position.set(Math.cos(o)*a,70+n*17%35,Math.sin(o)*a),i.add(s)}return i.update=(n,s)=>{for(const r of i.children)r.position.x+=s*2.2,r.position.x>520&&(r.position.x=-520)},i}function Nv(i){var s;const t=document.createElement("canvas");t.width=640,t.height=144;const e=new Fn(t);e.colorSpace=Be,e.anisotropy=4;const n=()=>{const r=t.getContext("2d");r.clearRect(0,0,t.width,t.height),r.fillStyle="#ffffff",r.beginPath(),r.roundRect(4,4,t.width-8,t.height-8,30),r.fill(),r.lineWidth=6,r.strokeStyle="#e4e4e7",r.stroke(),r.fillStyle=ml,r.beginPath(),r.arc(78,72,42,0,Math.PI*2),r.fill(),r.fillStyle="#ffffff",r.font="700 50px 'Pretendard Variable', Pretendard, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(String(i.no),78,75),r.fillStyle="#18181b",r.textAlign="left",r.font="800 60px 'Pretendard Variable', Pretendard, sans-serif",r.fillText(i.place.replace("언덕 위 ",""),140,76),e.needsUpdate=!0};return n(),(s=document.fonts)==null||s.ready.then(n).catch(()=>{}),e}function lo(i,t,e,n={}){const s=new fe(new Sn(7,1.575),new Tn({map:Nv(t),transparent:!0}));s.position.set(0,n.signY??4,(n.signZ??e)+.08),i.add(s),n.door&&(i.add(Xn(ve(new Et(2.4,2.8,.3),Me(n.door),!1),0,1.4,e)),i.add(Xn(ve(new Et(3.2,.25,1.4),Me("#d4d4d8"),!1),0,3,e+.6)));const r=new Ke({color:"#c7d2fe",emissive:"#818cf8",emissiveIntensity:.25});for(const o of n.windows??[])for(let a=-t.hx+1.8;a<=t.hx-1.8+.01;a+=2.6)Math.abs(a)<2.2&&o<5||i.add(Xn(ve(new Et(1.5,1.1,.2),r,!1),a,o,e))}function ql(i,t,e="#f4f2fb"){return ve(new Et(i.hx*2,t,i.hz*2).translate(0,t/2,0),Me(e))}function zv(i){const t=new gt;t.add(ql(i,9,"#383d52")),lo(t,i,i.hz,{door:"#a5b4fc",signY:3.9});const e=ve(new Et(i.hx*2+.1,1.6,i.hz*2+.1).translate(0,6.2,0),new Ke({color:"#6366f1",emissive:"#4f46e5",emissiveIntensity:.9}),!1);t.add(e);const n=ve(new he(2,12,8,0,Math.PI*2,0,Math.PI/2.4),Me("#e4e4e7"));n.rotation.x=Math.PI*.75,n.position.set(i.hx-4,10.5,-i.hz+3),t.add(n),t.add(Xn(ve(new Ft(.2,.2,2),Me("#a1a1aa")),i.hx-4,9.8,-i.hz+3));const s=new gt;s.position.set(-i.hx-7,0,6);const r=Me("#e9d8b4");for(const[a,c,l,h]of[[12,.6,0,-4],[12,.6,0,4],[.6,8,-6,0],[.6,8,6,0]])s.add(Xn(ve(new Et(a,.9,c),r),l,.45,h));return s.add(Xn(ve(new Et(11.4,.1,7.4),Me("#5b4636"),!1),0,.12,0)),["#ef4444","#f59e0b","#3b82f6","#10b981","#a855f7","#64748b"].forEach((a,c)=>{const l=ve(new Ft(.32,.32,13,10),Me(a));l.rotation.z=Math.PI/2,l.position.set(0,.45+c%2*.2,-3+c*1.2),s.add(l)}),t.add(s),t.update=a=>{e.material.emissiveIntensity=.75+Math.sin(a*2.4)*.2,n.rotation.y=a*.4},t}function Fv(i){const t=new gt;t.add(ql(i,6.5,"#f0fdf4")),lo(t,i,i.hz,{door:"#10b981",windows:[1.6,5.4]}),t.add(Xn(ve(new Et(i.hx*2+.6,.6,i.hz*2+.6),Me("#d9d5ee")),0,6.8,0));const e=new gt,n=new Ke({color:"#10b981",emissive:"#059669",emissiveIntensity:.35}),s=ve(new Et(1.2,3.2,.8),n);s.position.set(-1.1,1.4,0),s.rotation.z=Math.PI/4;const r=ve(new Et(1.2,6,.8),n);r.position.set(1.4,2.5,0),r.rotation.z=-Math.PI/6,e.add(s,r),e.position.set(0,7.2,0),t.add(e);const o=ve(new Et(2.6,.7,16),Me("#3f3f46"));o.position.set(i.hx+3.4,.35,0),t.add(o);const a=[],c=new Ft(.9,.9,.9,6);for(let l=0;l<5;l++){const h=ve(c,Me("#f97316"));h.position.set(i.hx+3.4,1.2,-7+l*3.5),t.add(h),a.push(h)}return t.update=l=>{e.rotation.y=Math.sin(l*.8)*.4,a.forEach((h,f)=>{const d=((l*2.2+f*3.5)%17.5+17.5)%17.5-8.75;h.position.z=d;const u=d>0;h.rotation.z=u?0:.6,h.material.color.set(u?"#10b981":"#f97316")})},t}function Ov(i){const t=new gt;t.add(ql(i,6,"#eef0f7")),lo(t,i,i.hz,{door:"#4f46e5",windows:[1.6]});const e=new _u([new ut(0,0),new ut(5,0),new ut(5,2.6)]),n=new Bl(e,{depth:i.hz*2,bevelEnabled:!1}).translate(0,0,-i.hz);for(let a=0;a<4;a++)t.add(Xn(ve(n,Me("#c7cbe0")),-i.hx+a*5,6,0));const s=ve(new Ft(1.1,1.4,9,10),Me("#4f46e5"));s.position.set(i.hx-3,10,-i.hz+3),t.add(s);const r=[],o=["#818cf8","#a5b4fc","#6366f1","#c7d2fe"];for(let a=0;a<14;a++){const c=ve(new Et(1.5,.18,1.5),Me(o[a%o.length]),!1);t.add(c),r.push(c)}return t.update=a=>{r.forEach((c,l)=>{const h=((a*.35+l/r.length)%1+1)%1;c.position.set(i.hx-3+Math.sin(l*2.1+h*3)*h*3,15+h*16,-i.hz+3+Math.cos(l*1.3)*h*3),c.rotation.set(h*2+l,h*3,0),c.scale.setScalar(1-h*.6)})},t}function Bv(i){const t=new gt;t.add(Xn(ve(new Et(i.hx*2+2,.8,i.hz*2+2),Me("#e7e2d8")),0,.4,0)),t.add(Xn(ve(new Et(i.hx*2-3,6.5,i.hz*2-3),Me("#faf7f0")),0,4,-.8)),lo(t,i,i.hz-2.3,{door:"#7c6a58",signY:4.6,signZ:i.hz});for(let c=0;c<6;c++){if(c===2||c===3)continue;const l=ve(new Ft(.45,.5,6.2,10),Me("#ffffff"));l.position.set(-i.hx+2+c*((i.hx*2-4)/5),3.9,i.hz-.6),t.add(l)}const e=ve(new Ft(.01,i.hx+1.6,3,4,1).rotateY(Math.PI/4).scale(1,1,(i.hz+1.6)/(i.hx+1.6)),Me("#d9d5ee"));e.position.set(0,8.5,0),t.add(e);const n=new gt,s=new Ke({color:"#4f46e5",emissive:"#4338ca",emissiveIntensity:.25}),r=Me("#a5b4fc"),o=Me("#d4d4d8"),a=[[0,6,!0],[-2.6,3.6,!0],[2.6,3.6,!0],[-3.6,1.2,!1],[-1.6,1.2,!1],[1.6,1.2,!1],[3.6,1.2,!1]];for(const[c,l,h]of a)n.add(Xn(ve(new Et(h?1.6:1.1,.7,.7),h?s:r),c,l,0));for(const[c,l]of[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]]){const h=new N(a[c][0],a[c][1],0),f=new N(a[l][0],a[l][1],0),d=h.distanceTo(f),u=ve(new Ft(.08,.08,d,5),o,!1);u.position.copy(h.clone().add(f).multiplyScalar(.5)),u.quaternion.setFromUnitVectors(new N(0,1,0),f.clone().sub(h).normalize()),n.add(u)}return n.position.set(i.hx+5,.8,i.hz-1),t.add(n),t.update=c=>{n.rotation.y=Math.sin(c*.5)*.6},t}function kv(i){const t=new gt,e=ve(new Ft(.7,1.3,16,10),Me("#f4f2fb"));e.position.y=8,t.add(e);const n=ve(new Ft(3.2,2.6,1.2,16),Me("#4f46e5"));n.position.y=16.2,t.add(n);const s=ve(new si(3.1,.12,6,24),Me("#e4e4e7"));s.rotation.x=Math.PI/2,s.position.y=17.4,t.add(s);const r=ve(new he(1.7,16,12),new Ke({color:"#a5b4fc",wireframe:!1}));r.position.y=19;const o=new fu(new fm(new he(1.75,10,8)),new Nl({color:"#4338ca"}));r.add(o),t.add(r);const a=ve(new Ft(.25,.35,2.2,8),Me("#3f3f46"));a.rotation.z=Math.PI/2.6,a.position.set(-5,1.4,4);const c=new gt;lo(c,i,0,{signY:2.6});for(const l of[-2.6,2.6])c.add(Xn(ve(new Ft(.12,.12,2.2,6),Me("#a1a1aa")),l,1.1,-.05));return c.position.set(-1.5,0,8.5),c.rotation.y=-Math.PI/4,t.add(c),t.add(a,Xn(ve(new Ft(.08,.08,1.4,5),Me("#71717a")),-5,.7,4)),t.update=l=>{r.rotation.y=l*.5},t}function Hv(){const i={twin:zv,qa:Fv,api:Ov,sql:Bv,map:kv};return Ce.map(t=>{const e=i[t.key](t);return e.position.set(t.x,oe(t.x,t.z)-.15,t.z),t.key!=="map"&&t.z>0&&(e.rotation.y=Math.PI),e.name=`landmark-${t.key}`,e})}function Vv(){const i=new gt,t=oe(0,0),e=ve(new Ft(4.2,4.6,.8,24),Me("#e7e2d8"));e.position.set(0,t+.4,0);const n=ve(new Ft(3.7,3.7,.2,24),new Ke({color:"#8fd0ea"}),!1);n.position.set(0,t+.75,0);const s=new gt,r=ve(new he(1.1,16,12),Me(ml));r.position.y=2.6;const o=ve(new vn(.8,1.8,16).rotateX(Math.PI),Me(ml));o.position.y=1.4;const a=ve(new he(.42,12,8),Me("#ffffff"),!1);a.position.set(0,2.6,.85),s.add(r,o,a),s.position.set(0,t+.6,0),i.add(e,n,s);for(let c=0;c<6;c++){const l=c/6*Math.PI*2,h=ve(new Et(2.6,.5,.9),Me("#b08a6a"));h.position.set(Math.cos(l)*11,oe(Math.cos(l)*11,Math.sin(l)*11)+.45,Math.sin(l)*11),h.rotation.y=-l+Math.PI/2,i.add(h)}return i.update=c=>{s.position.y=t+.8+Math.sin(c*1.6)*.25,s.rotation.y=c*.6},i}function Gv(i,t){const e=new Tp;e.background=new Kt("#d4eaf7"),e.fog=new Dl("#d4eaf7",280,1e3);const n=new pm("#ffffff","#a9c99a",1.9);e.add(n);const s=new _m("#fff6e8",2.4);s.position.set(60,110,40),s.castShadow=!t.lowPower,s.shadow.mapSize.set(2048,2048);const r=s.shadow.camera;r.left=-70,r.right=70,r.top=70,r.bottom=-70,r.near=10,r.far=320,s.shadow.bias=-6e-4,s.shadow.normalBias=.04,e.add(s,s.target);const o=Pv(i,t.anisotropy);e.add(o,Iv(i,t.anisotropy,t.lowPower?1024:2048));const a=new fe(new Sn(6e3,6e3).rotateX(-Math.PI/2),new la({color:"#7cc6e2",shininess:80,specular:"#ffffff",transparent:!0,opacity:.82}));a.position.y=pi,e.add(a),e.add(Lv(i)),e.add(Dv(i));const c=[],l=Uv();e.add(l),c.push(l);const h=Vv();e.add(h),c.push(h);for(const f of Hv())f.name="landmark",e.add(f),c.push(f);return{scene:e,ground:o,sun:s,hemi:n,sea:a,animated:c}}const gl=8,_l=5.5,Wv=.35,ui=535;function Xv(i,t,e,n){const s=n[0]-e[0],r=n[1]-e[1],o=Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/(s*s+r*r)));return Math.hypot(i-(e[0]+o*s),t-(e[1]+o*r))}function qv(i=20261218){const t=[],e=(x,A,v)=>t.push({x,z:A,hx:gl,hz:_l,facing:v,tint:t.length%3});for(const x of[-78,-52,-26,26,52,78])e(x,592,1);for(const x of[-78,-52,-26,26,52,78])e(x,618,-1);for(const x of[26,52,78])e(x,667,1);for(const x of[-52,-26,26,52,78])e(x,693,-1);e(-30,560,-1),e(30,560,-1);const n=[],s=(x,A,v)=>n.push({x:(x+A)/2,z:v,hx:(A-x)/2,hz:Wv});for(const x of t){const A=x.z+x.facing*(x.hz+2.2);s(x.x-x.hx-1,x.x-2,A),s(x.x+2,x.x+x.hx+1,A),s(x.x-x.hx-1,x.x+x.hx+1,x.z-x.facing*(x.hz+1.5))}const r={x:0,z:ui,opening:3.2,width:9};s(r.width,50,ui),s(-50,-r.width,ui);const o=[{x:(r.opening+r.width)/2,z:ui,hx:(r.width-r.opening)/2,hz:1.2},{x:-(r.opening+r.width)/2,z:ui,hx:(r.width-r.opening)/2,hz:1.2}],a={x:-36,z:664,hx:4.5,hz:4.5},c=[{x:4.8,z:552},{x:-4.8,z:578},{x:39,z:608.5},{x:-39,z:601.5},{x:4.8,z:640},{x:-4.8,z:700},{x:39,z:676.5},{x:-4.8,z:735}],l=[{x:65,z:620,hx:2,hz:1.5},{x:-65,z:620,hx:2,hz:1.5},{x:65,z:594,hx:2,hz:1.5}],h=[{x:-13,z:526},{x:13,z:526},{x:rn.x-3,z:rn.z+2},{x:rn.x+3,z:rn.z-1},{x:rn.x,z:rn.z+4}],f={x:13,z:590},d={x:0,z:590,r:14},u=[{a:[0,528],b:[0,748],width:7},{a:[-96,605],b:[96,605],width:7},{a:[-40,680],b:[100,680],width:7},{a:[0,748],b:[rn.x,rn.z],width:4}],m=[...t.map(x=>({x:x.x,z:x.z,hx:x.hx+.5,hz:x.hz+.5})),...n,...o,a,...l,...c.map(x=>({x:x.x,z:x.z,hx:.25,hz:.25})),...h.map(x=>({x:x.x,z:x.z,hx:.2,hz:.2})),{x:f.x,z:f.z,hx:1,hz:1}],_=va(i+31),g=(x,A,v)=>Ni(x,A)<4||ya(x,A)>-3||u.some(C=>Xv(x,A,C.a,C.b)<C.width/2+v)||Math.hypot(x-d.x,A-d.z)<d.r+v||m.some(C=>Math.abs(x-C.x)<C.hx+v+1&&Math.abs(A-C.z)<C.hz+v+1)||Math.abs(x)<12&&A<ui+4,p=[],M=[];for(let x=0;x<700&&p.length<150;x++){const A=x%2===0,v=_()*Math.PI*2,C=A?Math.sqrt(_())*52:95+_()*55,U=A?rn.x+Math.cos(v)*C:An.x+Math.cos(v)*C,T=A?rn.z+Math.sin(v)*C:An.z+Math.sin(v)*C;g(U,T,1.5)||p.push({x:U,z:T,y:so(U,T),scale:.8+_()*.6,kind:0})}const y=[[-80,645],[-45,648],[-82,684],[-62,686],[-30,648],[92,600],[-92,612],[96,686],[18,742],[-18,742],[44,640],[-44,632]];for(const[x,A]of y)g(x,A,.8)||M.push({x,z:A,y:so(x,A),scale:.9+_()*.3,kind:1});return m.push(...[...p,...M].map(x=>({x:x.x,z:x.z,hx:.35*x.scale,hz:.35*x.scale}))),{houses:t,walls:n,gate:r,pavilion:a,lanterns:c,jars:l,sotdae:h,bigTree:f,yard:d,lanes:u,pines:p,cherries:M,colliders:m}}const _s=[{id:"guide",name:"안내 로봇 또롱",x:9,z:22,heading:Math.PI,look:6,lines:["어서 와요! 이 섬에는 프로젝트 건물 5곳이 있어요.","길바닥에 반짝이는 엽전 30개가 숨어 있어요. 🪙","스쿠터 옆에서 E 를 누르면 탈 수 있어요. 🛴","남쪽 산책로 끝 돌다리를 건너면 한옥 마을이에요."]},{id:"tile",name:"타일 공장 반장",x:-36,z:31,heading:Math.PI/2,look:5,lines:["타일 상자가 잔뜩 쌓였어요. 📦","옆의 노란 표시에서 E 를 누르면 배달 미션이 시작돼요.","언덕 위 전망대까지 90초! 스쿠터를 타면 금방이에요."]},{id:"qa",name:"검수 고양이 냥검",x:67,z:-31,heading:-Math.PI/2,look:3,lines:["큰일이에요, 도형이 꼬였어요! 🧩","주황색으로 빙글빙글 도는 도형 5개를 찾아 주세요.","미니맵의 노란 길을 따라가면 가장 가까운 곳이 보여요."]},{id:"fisher",name:"낚시 할아버지",x:11,z:388,heading:Math.PI/2,look:2,lines:["허허, 이 돌다리를 건너면 한옥 마을이라네.","마을 뒷산에는 솟대가 있지. 새가 마을을 지켜 준다네."]},{id:"gate",name:"문지기 달이",x:-8,z:550,heading:Math.PI,look:0,lines:["한옥 마을에 온 걸 환영해요! 🏯","해가 지면 청사초롱을 켜 줄래요? 옆의 표시에서 E 를 눌러요.","밤에는 등불 덕분에 길이 환하답니다. 🏮"]},{id:"poet",name:"정자 선비",x:-36,z:674,heading:0,look:1,lines:["연못에 연꽃이 피었구려. 🪷","정자에 앉아 바람을 맞으면 시가 절로 나온다오."]},{id:"kid",name:"마을 꼬마 별이",x:-9,z:597,heading:Math.PI/2,look:4,lines:["느티나무 아래에서 춤춰 볼래? 2번 키를 눌러 봐! 💃","1번 키를 누르면 손을 흔들 수 있어. 👋"]}],ku=3.4;function $v(i,t){let e=null,n=ku;for(const s of _s){const r=Math.hypot(s.x-i,s.z-t);r<n&&(e=s,n=r)}return e}function Yv(i,t,e=!0){const n=i.trees.map(r=>({x:r.x,z:r.z,hx:.3*r.scale,hz:.3*r.scale})),s=e?_s.map(r=>({x:r.x,z:r.z,hx:.55,hz:.55})):[];return[...i.buildings,...Ce,...n,...t.colliders,...s]}function Pf(i,t,e,n){const s=Ni(i,t)>0||t>$t.z1,r=Ni(e,n)>0||n>$t.z1;if(Math.abs(i-$t.x)<$t.half&&t>=$t.z0&&t<=$t.z1)return[[$t.x,r?ui+8:$t.z0-8],[e,n]];if(s===r)return[[e,n]];const a=s?[$t.x,ui+8]:[$t.x,$t.z0-8],c=s?[$t.x,$t.z0-8]:[$t.x,ui+8];return[a,c,[e,n]]}const $r=205,Zv="#3f4650",$l="#8a5a35",Hu="#f6f0e2",Yl="#cbbfa8";function Jt(i,t={}){return new Ke({color:i,...t})}function Te(i,t,e=!0){const n=new fe(i,t);return n.castShadow=e,n.receiveShadow=!0,n}const ii=(i,t)=>so(i,t);function jv(i,t){const e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d"),s=t/($r*2),r=l=>(l-An.x+$r)*s,o=l=>(l-An.z+$r)*s,a=l=>{n.beginPath();for(let h=0;h<=120;h++){const f=h/120*Math.PI*2,d=Gl(f)-l,u=An.x+d*Math.cos(f),m=An.z-d*Math.sin(f);h===0?n.moveTo(r(u),o(m)):n.lineTo(r(u),o(m))}n.closePath()};n.fillStyle="#9ed8e6",n.fillRect(0,0,t,t),a(-10),n.fillStyle="#bfe6e6",n.fill(),a(0),n.fillStyle="#f1e3c2",n.fill(),a(9),n.fillStyle="#b9dc9c",n.fill();const c=n.createRadialGradient(r(rn.x),o(rn.z),0,r(rn.x),o(rn.z),70*s);c.addColorStop(0,"#86b978"),c.addColorStop(1,"rgba(134, 185, 120, 0)"),n.fillStyle=c,n.fillRect(0,0,t,t),n.lineCap="round";for(const[l,h]of[[1.4,"#cdb68e"],[0,"#e2cfa8"]]){n.strokeStyle=h;for(const f of i.lanes)n.lineWidth=(f.width+l)*s,n.beginPath(),n.moveTo(r(f.a[0]),o(f.a[1])),n.lineTo(r(f.b[0]),o(f.b[1])),n.stroke()}n.fillStyle="#e8d9b8";for(const l of i.houses)n.fillRect(r(l.x-l.hx-1),o(l.z-l.hz-1.5),(l.hx+1)*2*s,(l.hz+3.7)*s*2-4.4*s);n.fillStyle="#dcc79f",n.beginPath(),n.arc(r(i.yard.x),o(i.yard.z),i.yard.r*s,0,Math.PI*2),n.fill(),n.fillStyle="#a89c86",n.beginPath(),n.ellipse(r(Ie.x),o(Ie.z),(Ie.rx+1.2)*s,(Ie.rz+1.2)*s,0,0,Math.PI*2),n.fill(),n.fillStyle="#6fb7c4",n.beginPath(),n.ellipse(r(Ie.x),o(Ie.z),Ie.rx*s,Ie.rz*s,0,0,Math.PI*2),n.fill(),n.fillStyle="#d6cdbb";for(let l=520;l<534;l+=3)n.fillRect(r(-2.5),o(l),5*s,1.6*s);return e}function Kv(i,t,e){const n=e?150:220,s=new Sn($r*2,$r*2,n,n);s.rotateX(-Math.PI/2),s.translate(An.x,0,An.z);const r=s.attributes.position;for(let c=0;c<r.count;c++){const l=ii(r.getX(c),r.getZ(c));r.setY(c,l<pi?l-.3:l)}s.computeVertexNormals();const o=new Fn(jv(i,e?1024:2048));o.colorSpace=Be,o.anisotropy=t;const a=new fe(s,new Ke({map:o}));return a.receiveShadow=!0,a.name="village-ground",a}function Sa(i,t,e){const r=new Sn(2,2,24,12),o=r.attributes.position;for(let a=0;a<o.count;a++){const c=o.getX(a),l=o.getY(a),h=1-Math.abs(l),f=1-.06*(1-c*c);let d=e*Math.pow(h,1.6)*f;const u=Math.max(0,Math.abs(c)-.72)/.28;d*=1-u*u*.55*h;const m=Math.pow(Math.abs(c),6)*.55+Math.pow(Math.abs(l),6)*.12*Math.pow(Math.abs(c),2);d+=m*e*.32,o.setXYZ(a,c*i,d,-l*t)}return r.computeVertexNormals(),r}function Zl(){const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d");t.fillStyle="#555c66",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=16){const s=t.createLinearGradient(n,0,n+16,0);s.addColorStop(0,"#3a4048"),s.addColorStop(.5,"#6b737e"),s.addColorStop(1,"#3a4048"),t.fillStyle=s,t.fillRect(n+1,0,14,128)}const e=new Fn(i);return e.colorSpace=Be,e.wrapS=e.wrapT=Kr,e.repeat.set(6,3),e}function Jv(){const i=document.createElement("canvas");i.width=256,i.height=96;const t=i.getContext("2d");t.fillStyle=Hu,t.fillRect(0,0,256,96),t.fillStyle=$l,t.fillRect(0,0,256,7),t.fillRect(0,89,256,7);for(const n of[0,62,125,188,250])t.fillRect(n,0,7,96);for(const n of[72,135,198]){t.fillStyle="#fbf4dc",t.fillRect(n,14,44,70),t.strokeStyle="#9a6a42",t.lineWidth=2,t.strokeRect(n,14,44,70),t.lineWidth=1.2;for(let s=n+7;s<n+44;s+=7.3)t.beginPath(),t.moveTo(s,14),t.lineTo(s,84),t.stroke();for(let s=22;s<84;s+=9)t.beginPath(),t.moveTo(n,s),t.lineTo(n+44,s),t.stroke()}const e=new Fn(i);return e.colorSpace=Be,e}function Qv(){const i=document.createElement("canvas");i.width=256,i.height=96;const t=i.getContext("2d");t.fillStyle="#000000",t.fillRect(0,0,256,96),t.fillStyle="#ffffff";for(const n of[72,135,198])t.fillRect(n+2,16,40,66);const e=new Fn(i);return e.colorSpace=Be,e}function tM(i){const t=new gt;t.name="houses";const e=i.houses.length,n=gl*2-3,s=_l*2-3,r=Jt("#ffffff",{map:Jv(),emissiveMap:Qv(),emissive:"#ffb347",emissiveIntensity:0}),o=new fn(new Et(n+1.4,.9,s+1.4).translate(0,.45,0),Jt(Yl),e),a=new fn(new Et(n,2.6,s).translate(0,.9+1.3,0),r,e),c=Jt("#ffffff",{map:Zl(),side:qe}),l=new fn(Sa(gl+.6,_l+.8,3.1).translate(0,3.35,0),c,e),h=new fn(new Et(n-1,.45,.6).translate(0,3.35+3,0),Jt("#2f343b"),e),f=new fn(new Ft(.2,.22,2.6,8).translate(0,.9+1.3,0),Jt($l),e*4),d=new ye,u=new ye,m=new Kt,_=["#ffffff","#f4efe6","#ece6da"];i.houses.forEach((g,p)=>{const M=ii(g.x,g.z)-.1;d.makeRotationY(g.facing===1?0:Math.PI).setPosition(g.x,M,g.z),o.setMatrixAt(p,d),a.setMatrixAt(p,d),a.setColorAt(p,m.set(_[g.tint])),l.setMatrixAt(p,d),l.setColorAt(p,m.set(g.tint===1?"#e2e6ea":"#ffffff")),h.setMatrixAt(p,d),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([y,x],A)=>{u.makeTranslation(y*(n/2+.5),0,x*(s/2+.5)),f.setMatrixAt(p*4+A,d.clone().multiply(u))})});for(const g of[o,a,l,h,f])g.castShadow=!0,g.receiveShadow=!0,t.add(g);return{group:t,windows:r}}function eM(i){const t=new gt,e=i.walls.length,n=new fn(new Et(1,1.25,1).translate(0,.62,0),Jt("#d9cfbc"),e),s=new fn(new Et(1,.3,1).translate(0,1.38,0),Jt(Zv),e),r=new ye;i.walls.forEach((o,a)=>{const c=Math.min(ii(o.x-o.hx,o.z),ii(o.x+o.hx,o.z),ii(o.x,o.z))-.15;r.makeScale(o.hx*2,1,Math.max(.5,o.hz*2)).setPosition(o.x,c,o.z),n.setMatrixAt(a,r),r.makeScale(o.hx*2+.3,1,Math.max(.5,o.hz*2)+.5).setPosition(o.x,c,o.z),s.setMatrixAt(a,r)});for(const o of[n,s])o.castShadow=!0,o.receiveShadow=!0,t.add(o);return t}function nM(i){const t=new gt,e=ii(i.gate.x,i.gate.z),n=Jt($l);for(const c of[-1,1]){const l=Te(new Et(.6,4.4,.6),n);l.position.set(c*(i.gate.opening+.3),2.2,0);const h=Te(new Et(i.gate.width-i.gate.opening-.6,2.8,2),Jt(Hu));h.position.set(c*((i.gate.width+i.gate.opening)/2+.3),1.4,0);const f=Te(new Et(i.gate.opening-.3,3.2,.15),Jt("#9b6b43"));f.position.set(c*(i.gate.opening+.25),1.6,1.2),f.rotation.y=c*1.4,f.position.x=c*(i.gate.opening+.05)-c*.1,t.add(l,h,f)}const s=Te(new Et(i.gate.opening*2+1.6,.5,.7),n);s.position.y=4.2;const r=Te(Sa(i.gate.width+1.2,2.4,1.9),Jt("#ffffff",{map:Zl(),side:qe}));r.position.y=4.45;const o=Te(new Et(2.4,.8,.12),Jt("#1f2a44"));o.position.set(0,3.55,.42);const a=new fe(new Sn(2.2,.7),new Tn({map:iM("한옥 마을","#fcd34d","#1f2a44"),transparent:!0}));return a.position.set(0,3.55,.49),t.add(s,r,o,a),t.name="gate",t.position.set(i.gate.x,e-.05,i.gate.z),t}function iM(i,t,e){const n=document.createElement("canvas");n.width=256,n.height=80;const s=n.getContext("2d");s.fillStyle=e,s.fillRect(0,0,256,80),s.fillStyle=t,s.font='700 44px Pretendard, "Malgun Gothic", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(i,128,42);const r=new Fn(n);return r.colorSpace=Be,r}function sM(i){const t=new gt,e=i.pavilion,n=ii(e.x,e.z),s=Te(new Et(e.hx*2,.4,e.hz*2),Jt("#a87b52"));s.position.y=1;const r=Te(new Et(e.hx*2+.6,.8,e.hz*2+.6),Jt(Yl));r.position.y=.4,t.add(s,r);for(const l of[-1,1]){for(const f of[-1,1]){const d=Te(new Ft(.25,.28,3.4,10),Jt("#b4432f"));d.position.set(l*(e.hx-.5),2.9,f*(e.hz-.5)),t.add(d)}const h=Te(new Et(.15,.6,e.hz*2-1),Jt("#b4432f"));h.position.set(l*(e.hx-.5),1.5,0),t.add(h)}const o=Te(new Et(e.hx*2,.4,e.hz*2),Jt("#2f6b5e"));o.position.y=4.6;const a=Te(Sa(e.hx+1.8,e.hz+1.8,2.8),Jt("#ffffff",{map:Zl(),side:qe}));a.position.y=4.8;const c=Te(new he(.4,10,8),Jt("#2f343b"));return c.position.y=7.6,t.add(o,a,c),t.name="pavilion",t.position.set(e.x,n-.05,e.z),t}function rM(){const i=new gt,t=new fe(new Ki(1,40).rotateX(-Math.PI/2),new la({color:"#5fb2c2",shininess:90,specular:"#ffffff",transparent:!0,opacity:.88}));t.scale.set(Ie.rx+.2,1,Ie.rz+.2),t.position.set(Ie.x,ii(Ie.x+Ie.rx+2,Ie.z)-.35,Ie.z),t.receiveShadow=!0,i.add(t);const e=new Ki(.8,10).rotateX(-Math.PI/2),n=Jt("#3f9b4f",{side:qe}),s=Jt("#f9a8d4"),r=[];for(let a=0;a<16;a++){const c=a*2.4,l=.35+a*37%10/16,h=Ie.x+Math.cos(c)*Ie.rx*l*.85,f=Ie.z+Math.sin(c)*Ie.rz*l*.85;if(ya(h,f)<1.2)continue;const d=new fe(e,n);if(d.position.set(h,t.position.y+.03,f),d.scale.setScalar(.7+a%3*.25),i.add(d),a%3===0){const u=new fe(new Ts(.32,0),s);u.position.set(h,t.position.y+.3,f),r.push(u),i.add(u)}}const o=new fe(new si(3.2,.5,6,18,Math.PI),Jt("#d6cdbb"));return o.scale.set(1,.55,2.6),o.position.set(Ie.x,t.position.y-.1,Ie.z),o.castShadow=!0,i.add(o),i.update=a=>r.forEach((c,l)=>c.position.y=t.position.y+.3+Math.sin(a*1.5+l)*.04),i}function oM(i){const t=new gt,e=new he(.55,12,10),n=new Ft(.32,.4,.14,12),s=Jt("#6b3f22"),r=Jt("#4a2a16");for(const o of i.jars){const a=ii(o.x,o.z),c=Te(new Et(o.hx*2,.35,o.hz*2),Jt(Yl));c.position.set(o.x,a+.1,o.z),t.add(c);for(let l=0;l<5;l++){const h=[1,.8,1.15,.7,.9][l],f=o.x-o.hx+.6+l%3*((o.hx*2-1.2)/2),d=o.z+(l<3?-.5:.55),u=Te(e,s);u.scale.set(h,h*1.1,h),u.position.set(f,a+.3+.55*h,d);const m=Te(n,r);m.scale.setScalar(h),m.position.set(f,a+.3+1.15*h,d),t.add(u,m)}}return t}function aM(i){const t=new gt,e=[];for(const n of i.sotdae){const s=ii(n.x,n.z),r=6+(n.x*7+n.z)%3,o=Te(new Ft(.1,.14,r,6),Jt("#9a7b5c"));o.position.set(n.x,s+r/2,n.z);const a=new gt,c=Te(new Ms(.18,.5,4,8).rotateX(Math.PI/2),Jt("#c9a77c")),l=Te(new he(.17,8,6),Jt("#c9a77c"));l.position.set(0,.12,.42);const h=Te(new vn(.06,.2,5).rotateX(Math.PI/2),Jt("#e9b949"));h.position.set(0,.1,.6),a.add(c,l,h),a.position.set(n.x,s+r+.15,n.z),a.rotation.y=n.x*3%6.28,e.push(a),t.add(o,a)}return t.update=n=>e.forEach((s,r)=>s.rotation.z=Math.sin(n*.8+r)*.05),t}function cM(i){const t=new gt,e=ii(i.bigTree.x,i.bigTree.z),n=Te(new Ft(.7,1.1,5,8),Jt("#7a5a3f"));n.position.y=2.5,t.add(n);const s=Jt("#5f9f55",{flatShading:!0});for(const[o,a,c,l]of[[0,7,0,4.2],[2.6,6,1.2,2.8],[-2.4,6.3,-1,3],[.6,8.6,-1.4,2.6],[-1,6,2.4,2.4]]){const h=Te(new Ts(l,1),s);h.position.set(o,a,c),t.add(h)}const r=Te(new si(1.15,.08,5,18).rotateX(Math.PI/2),Jt("#f5e7c6"));return r.position.y=2.2,t.add(r),t.position.set(i.bigTree.x,e-.1,i.bigTree.z),t}function lM(i){const t=new gt,e=new ye,n=new Ji,s=new N,r=new N,o=new N(0,1,0),a=new fn(new Ft(.18,.3,3.4,6).translate(0,1.7,0),Jt("#a4573a"),i.pines.length),c=[new fn(new vn(1.9,1.3,7).translate(.4,3.1,0),Jt("#3d7a4a",{flatShading:!0}),i.pines.length),new fn(new vn(1.5,1.2,7).translate(-.3,4,.2),Jt("#468a52",{flatShading:!0}),i.pines.length),new fn(new vn(1,1.1,7).translate(.1,4.8,0),Jt("#52985c",{flatShading:!0}),i.pines.length)];i.pines.forEach((u,m)=>{n.setFromAxisAngle(o,(u.x*11+u.z*5)%6.28),e.compose(r.set(u.x,u.y-.1,u.z),n,s.setScalar(u.scale)),a.setMatrixAt(m,e);for(const _ of c)_.setMatrixAt(m,e)});const l=i.cherries,h=new fn(new Ft(.16,.24,2,6).translate(0,1,0),Jt("#6e4b3a"),l.length),f=new fn(new Ts(1.6,1).translate(0,2.9,0),Jt("#ffffff",{flatShading:!0}),l.length*2),d=new Kt;l.forEach((u,m)=>{n.setFromAxisAngle(o,u.z*3%6.28),e.compose(r.set(u.x,u.y-.1,u.z),n,s.setScalar(u.scale)),h.setMatrixAt(m,e),f.setMatrixAt(m*2,e),f.setColorAt(m*2,d.set("#f9c5d8")),e.compose(r.set(u.x+.9*u.scale,u.y+.5,u.z+.4),n,s.setScalar(u.scale*.65)),f.setMatrixAt(m*2+1,e),f.setColorAt(m*2+1,d.set("#fbd7e4"))});for(const u of[a,...c,h,f])u.castShadow=!0,u.receiveShadow=!0,t.add(u);return t}function hM(i){const t=new gt,e=[],n=[],s=ba(),r=new Ft(.1,.13,3.2,6),o=new Et(.9,.1,.1),a=new Ft(.36,.36,.42,10),c=new Ft(.36,.3,.4,10),l=[];for(const h of i.lanterns){const f=new gt,d=ii(h.x,h.z),u=Te(r,Jt("#6b4a32"));u.position.y=1.6;const m=Te(o,Jt("#6b4a32"));m.position.set(.4,3.1,0);const _=new gt,g=Jt("#d33a2c",{emissive:"#ff5a3c",emissiveIntensity:0}),p=Jt("#2f5bb7",{emissive:"#5b8cff",emissiveIntensity:0});e.push(g,p);const M=Te(a,g,!1);M.position.y=.2;const y=Te(c,p,!1);y.position.y=-.2;const x=Te(new vn(.08,.35,5),Jt("#f59e0b"),!1);x.position.y=-.58,x.rotation.x=Math.PI,_.add(M,y,x),_.position.set(.8,2.6,0);const A=new br(new ws({map:s,color:"#ffb36b",transparent:!0,opacity:0,depthWrite:!1,blending:ur}));A.scale.setScalar(4.5),A.position.set(.8,2.6,0),n.push(A),f.add(u,m,_,A),f.position.set(h.x,d-.05,h.z),f.rotation.y=h.x>0?0:Math.PI,l.push(_),t.add(f)}return t.update=h=>l.forEach((f,d)=>f.rotation.z=Math.sin(h*1.2+d)*.06),{group:t,mats:e,glows:n}}function ba(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Fn(i)}function fM(){const i=new gt,t=$t.z1-$t.z0,e=40,n=new Sn($t.half*2,t,2,e);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let h=0;h<s.count;h++){const f=s.getZ(h)+$t.z0+t/2;s.setXYZ(h,s.getX(h)+$t.x,Vr(f)+.02,f)}n.computeVertexNormals();const r=(()=>{const h=document.createElement("canvas");h.width=64,h.height=64;const f=h.getContext("2d");f.fillStyle="#d8cfbf",f.fillRect(0,0,64,64),f.strokeStyle="#b9ae99",f.lineWidth=2;for(let u=0;u<=64;u+=16)f.beginPath(),f.moveTo(0,u),f.lineTo(64,u),f.stroke();f.beginPath(),f.moveTo(32,0),f.lineTo(32,64),f.stroke();const d=new Fn(f.canvas);return d.colorSpace=Be,d.wrapS=d.wrapT=Kr,d.repeat.set(3,40),d})(),o=new fe(n,Jt("#ffffff",{map:r}));o.receiveShadow=!0,o.name="bridge-deck",i.add(o);const a=n.clone();a.translate(0,-.9,0),i.add(new fe(a,Jt("#a99f8d",{side:qe})));const c=Jt("#cfc5b2"),l=Jt("#8c8170");for(const h of[-1,1])for(let f=0;f<e;f++){const d=$t.z0+f/e*t,u=$t.z0+(f+1)/e*t,m=Vr(d),_=Vr(u),g=Te(new Et(.5,.9,u-d+.05),c);if(g.position.set($t.x+h*($t.half-.25),(m+_)/2+.45,(d+u)/2),g.rotation.x=-Math.atan2(_-m,u-d),i.add(g),f%4===0){const p=Te(new Et(.75,1.5,.75),l);p.position.set($t.x+h*($t.half-.25),m+.75,d),i.add(p)}}for(let h=1;h<8;h++){const f=$t.z0+h/8*t,d=Vr(f)-.9,u=d+4,m=Te(new Et($t.half*1.6,u,2.2),Jt("#b7ad9a"));m.position.set($t.x,d-u/2,f),i.add(m)}return i}function uM(){const i=new gt,t=[],e=[[-28,455,.4,"#c2410c"],[-36,480,-.3,"#0e7490"],[30,470,2.6,"#a16207"],[44,448,2.9,"#be123c"],[-52,500,.9,"#4d7c0f"]];for(const[n,s,r,o]of e){const a=new gt,c=Te(new Ft(1.2,.8,5,10,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2),Jt(o));c.rotation.z=Math.PI,c.scale.set(1,.7,1);const l=Te(new Et(2,.15,.6),Jt("#e7d3b0"));l.position.y=.05;const h=Te(new Ft(.06,.06,3,5),Jt("#6b4a32"));h.position.y=1.5;const f=Te(new Sn(1.4,2),Jt("#fdf6e3",{side:qe}));f.position.set(0,1.8,.7),f.rotation.y=Math.PI/2,a.add(c,l,h,f),a.position.set(n,pi+.1,s),a.rotation.y=r,t.push(a),i.add(a)}return i.update=n=>t.forEach((s,r)=>{s.position.y=pi+.1+Math.sin(n*1.3+r*1.7)*.12,s.rotation.z=Math.sin(n*1.1+r)*.05}),i}function dM(i,t){const e=new gt;e.name="village";const n=Kv(i,t.anisotropy,t.lowPower),s=tM(i),r=hM(i),o=rM(),a=aM(i),c=uM();e.add(n,s.group,eM(i),nM(i),sM(i),o,oM(i),a,cM(i),lM(i),r.group,fM(),c);const l=i.lanterns.map(()=>!1);let h=0;const f=d=>{const u=l[d]?.4+h*1.6:0;r.mats[d*2].emissiveIntensity=u,r.mats[d*2+1].emissiveIntensity=u*.8,r.glows[d].material.opacity=l[d]?h*.85:0};return{group:e,ground:n,animated:[o,a,c,r.group],setNight(d){h=d,s.windows.emissiveIntensity=d*1.2,l.forEach((u,m)=>f(m))},setLantern(d,u){l[d]=u,f(d)}}}const Vu={hanbok:{top:"#fde68a",bottom:"#f472b6",accent:"#ef4444",skin:"#ffe4cf",hair:"#2b2118"},robot:{top:"#fafafa",bottom:"#d4d4d8",accent:"#4f46e5",skin:"#fafafa",hair:"#1e1b4b"},cat:{top:"#60a5fa",bottom:"#1e3a8a",accent:"#f59e0b",skin:"#fdba74",hair:"#fdba74"}},Vn=[{kind:"hanbok",palette:{top:"#bbf7d0",bottom:"#1d4ed8",accent:"#7c3aed",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"hanbok",palette:{top:"#fbcfe8",bottom:"#7c3aed",accent:"#f59e0b",skin:"#f9d7bf",hair:"#3f2d20"}},{kind:"hanbok",palette:{top:"#ffffff",bottom:"#94a3b8",accent:"#0ea5e9",skin:"#f6d2b8",hair:"#d4d4d8"}},{kind:"cat",palette:{top:"#fca5a5",bottom:"#7f1d1d",accent:"#fef3c7",skin:"#e5e7eb",hair:"#e5e7eb"}},{kind:"cat",palette:{top:"#a7f3d0",bottom:"#065f46",accent:"#fde68a",skin:"#57534e",hair:"#57534e"}},{kind:"hanbok",palette:{top:"#fed7aa",bottom:"#15803d",accent:"#dc2626",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"robot",palette:{top:"#e0f2fe",bottom:"#bae6fd",accent:"#0d9488",skin:"#e0f2fe",hair:"#134e4a"}}],If=new Map;function Gu(i,t={}){const e=i+JSON.stringify(t);let n=If.get(e);return n||(n=new Ke({color:i,...t}),If.set(e,n)),n}function we(i,t,e=0,n=0,s=0,r){const o=new fe(i,Gu(t,r));return o.position.set(e,n,s),o.castShadow=!0,o}const pM=1.72,hn=.62;function Lf(i,t="#1f1a17",e="#fda4af"){for(const s of[-1,1]){const r=we(new he(.09,10,8),t,s*.21,.04,hn-.06);r.scale.set(1,1.25,.6);const o=we(new he(.03,6,5),"#ffffff",s*.21+.03,.08,hn-.01),a=we(new he(.09,10,6),e,s*.36,-.12,hn-.14);a.scale.set(1.3,.7,.4),i.add(r,o,a)}const n=we(new si(.06,.018,5,10,Math.PI),"#7c2d12",0,-.14,hn-.03);n.rotation.z=Math.PI,i.add(n)}function ei(i,t=Vu[i]){const e=new gt;e.kind=i;const n=new gt,s=new gt;s.position.y=pM;const r=we(new Ms(.36,.28,6,14),t.top,0,.98,0);n.add(r);const o=[-.17,.17].map(f=>{const d=new gt;d.add(we(new Ms(.12,.2,4,8),t.bottom,0,-.2,0));const u=we(new he(.15,10,8),i==="robot"?t.accent:"#3f3f46",0,-.4,.05);return u.scale.set(1,.6,1.35),d.add(u),d.position.set(f,.62,0),d}),a=[-1,1].map(f=>{const d=new gt;return d.add(we(new Ms(.1,.26,4,8),t.top,0,-.2,0)),d.add(we(new he(.11,8,6),t.skin,0,-.42,0)),d.position.set(f*.44,1.18,0),d});if(i==="hanbok"){const f=we(new Ft(.3,.55,.62,16),t.bottom,0,.62,0);n.add(f);const d=we(new Et(.08,.34,.05),t.accent,.1,.98,.37);d.rotation.z=.25,n.add(d);const u=["#ef4444","#f59e0b","#22c55e","#3b82f6","#a855f7"];a.forEach(y=>{u.forEach((x,A)=>y.add(we(new Ft(.112,.112,.055,10),x,0,-.08-A*.055,0)))});const m=we(new he(hn,22,18),t.skin),_=we(new he(hn+.03,22,14,0,Math.PI*2,0,Math.PI*.55),t.hair);_.rotation.x=-.25;const g=we(new he(hn+.035,18,8,-Math.PI*.42,Math.PI*.84,Math.PI*.18,Math.PI*.18),t.hair),p=we(new Ms(.1,.4,4,8),t.hair,0,-.35,-.55);p.rotation.x=.4;const M=we(new Et(.22,.1,.04),t.accent,0,-.62,-.66);s.add(m,_,g,p,M),Lf(s)}else if(i==="robot"){const f=we(new Ft(.38,.38,.12,16),t.accent,0,.88,0),d=we(new Et(.5,.45,.24),t.accent,0,1.05,-.42);n.add(f,d);const u=we(new he(hn,22,18),t.skin),m=we(new he(hn-.04,22,12,-Math.PI/2.4,Math.PI/1.2,Math.PI/3.4,Math.PI/3),t.hair);m.position.z=.08;const _=Gu("#a5b4fc",{emissive:"#818cf8",emissiveIntensity:.9});for(const M of[-1,1]){const y=new fe(new he(.09,10,8),_);y.position.set(M*.2,.04,hn-.02),y.scale.set(1,1.3,.5),s.add(y)}const g=we(new Ft(.03,.03,.4,6),"#71717a",0,hn+.15,0),p=we(new he(.1,10,8),t.accent,0,hn+.38,0,{emissive:t.accent,emissiveIntensity:.6});p.name="bulb";for(const M of[-1,1])s.add(we(new Ft(.12,.12,.1,12).rotateZ(Math.PI/2),t.accent,M*(hn+.02),0,0));s.add(u,m,g,p)}else{const f=we(new Ft(.38,.4,.42,14),t.bottom,0,1,0),d=we(new Et(.46,.36,.3),"#b45309",0,1.02,-.44),u=we(new Et(.06,.8,.06),"#78350f",.1,1.05,.36);u.rotation.z=.6;const m=we(new si(.28,.07,6,12,Math.PI*1.2),t.skin,0,.75,-.42);m.rotation.y=Math.PI/2,m.name="tail",n.add(f,d,u,m);const _=we(new he(hn,22,18),t.skin);_.scale.set(1.06,.95,1);const g=we(new he(.2,12,10),"#ffffff",0,-.16,hn-.12);g.scale.set(1.3,.8,.8);const p=we(new he(.05,8,6),"#f472b6",0,-.09,hn+.02);for(const x of[-1,1]){const A=we(new vn(.18,.32,4),t.skin,x*.36,hn-.02,0);A.rotation.z=-x*.35;const v=we(new vn(.1,.2,4),"#fda4af",x*.36,hn-.04,.07);v.rotation.z=-x*.35,s.add(A,v)}const M=we(new he(hn+.03,20,10,0,Math.PI*2,0,Math.PI*.32),t.top),y=we(new Ft(.34,.34,.04,16,1,!1,-Math.PI/2,Math.PI),t.top,0,.44,.32);s.add(_,g,p,M,y),Lf(s,"#1f1a17","#fecdd3")}n.add(s),e.head=s;const c=new gt;c.add(n,...o,...a),e.add(c);const l=s.getObjectByName("bulb"),h=n.getObjectByName("tail");return e.animate=(f,d)=>{const u=Math.min(1,d.speed/9),m=7+d.speed*.5;let _=d.grounded?Math.sin(f*m)*.75*u:.4,g=-_*.8,p=_*.8,M=0,y=0,x=d.grounded?Math.abs(Math.sin(f*m))*.1*u:0,A=0;d.riding?(_=0,o[0].rotation.x=o[1].rotation.x=-.25,g=p=-1.1,x=Math.sin(f*18)*.015*Math.min(1,d.speed/10)):(o[0].rotation.x=_,o[1].rotation.x=-_),d.emote===1&&d.speed<.5?(p=Math.PI*.95,y=-.35+Math.sin(f*10)*.35):d.emote===2&&d.speed<.5?(A=f*5,g=Math.PI*.85+Math.sin(f*8)*.3,p=Math.PI*.85-Math.sin(f*8)*.3,x=Math.abs(Math.sin(f*8))*.25):d.speed<.3&&d.grounded&&!d.riding&&(s.rotation.y=Math.sin(f*.7)*.35,x=Math.sin(f*2.2)*.025),(d.speed>=.3||d.emote)&&(s.rotation.y*=.85),a[0].rotation.x=g,a[1].rotation.x=p,a[0].rotation.z=M,a[1].rotation.z=y,n.position.y=x,c.rotation.y=A,s.rotation.z=d.grounded?Math.sin(f*m*.5)*.05*u:0;const v=d.landed<.18?Math.sin(d.landed/.18*Math.PI)*.22:0,C=d.grounded?0:.08;e.scale.set(1+v*.6,1-v+C,1+v*.6),l&&l.scale.setScalar(1+Math.sin(f*5)*.15),h&&(h.rotation.z=Math.sin(f*3)*.3)},e}const gi={max:30,accel:20,brake:42,drag:1.4,turn:2.3,radius:1.05,maxSlope:.9,reach:3.2};function mM(i,t,e,n=0){return{id:i,x:t,z:e,y:oe(t,e),heading:n,speed:0,bumped:!1}}function gM(i,t,e,n){const s={...i,bumped:!1},r=Math.max(-1,Math.min(1,t.throttle));r>0?s.speed=s.speed<0?gc(s.speed,0,gi.brake*e):Math.min(gi.max,s.speed+gi.accel*r*e):r<0?s.speed=s.speed>0?gc(s.speed,0,gi.brake*e):Math.max(-7,s.speed+gi.accel*.6*r*e):s.speed=gc(s.speed,0,(gi.drag+Math.abs(s.speed)*.05)*e*4);const o=Math.min(1,Math.abs(s.speed)/6)*Math.sign(s.speed);s.heading-=Math.max(-1,Math.min(1,t.steer))*gi.turn*o*e;const a=Math.sin(s.heading)*s.speed*e,c=Math.cos(s.heading)*s.speed*e,l=(h,f)=>{if(ro(h,f,n,gi.radius))return!1;const d=Math.hypot(h-s.x,f-s.z),u=oe(h,f)-oe(s.x,s.z);return!(d>0&&u/d>gi.maxSlope)};return(a!==0||c!==0)&&(l(s.x+a,s.z+c)?(s.x+=a,s.z+=c):Math.abs(a)>Math.abs(c)*.35&&l(s.x+a,s.z)?(s.x+=a,s.speed*=.9):Math.abs(c)>Math.abs(a)*.35&&l(s.x,s.z+c)?(s.z+=c,s.speed*=.9):(s.speed*=-.25,s.bumped=!0)),s.y=oe(s.x,s.z),s}function gc(i,t,e){return i>t?Math.max(t,i-e):Math.min(t,i+e)}function _M(i,t,e,n=gi.reach){let s=null,r=n;for(const o of i){const a=Math.hypot(o.x-t,o.z-e);a<r&&(s=o,r=a)}return s}function xM(i,t){const e=Math.cos(i.heading),n=-Math.sin(i.heading);return[[i.x+e*1.8,i.z+n*1.8],[i.x-e*1.8,i.z-n*1.8],[i.x-Math.sin(i.heading)*2.2,i.z-Math.cos(i.heading)*2.2]].find(([r,o])=>!ro(r,o,t))??[i.x,i.z]}const vM=[[-7,30,0],[-64,44,Math.PI/2],[44,-26,-Math.PI/2],[-10,560,Math.PI]],Yr=30,MM=1.7;function yM(i,t,e=20261218){const n=va(e+101),s=[];for(let c=0;c<6;c++){const l=c/6*Math.PI*2+.3;s.push([Math.cos(l)*(vi-3),Math.sin(l)*(vi-3)])}for(const c of Ce){const[l,h]=c.door;s.push([l*.55,h*.55])}for(const c of[120,220,330])s.push([2.5,c]);for(const c of[.3,.55,.8])s.push([0,$t.z0+($t.z1-$t.z0)*c]);const r=Ce.find(c=>c.key==="map");s.push([r.door[0]-6,r.door[1]+6]);for(const c of i.lanes)for(const l of[.2,.5,.85])s.push([c.a[0]+(c.b[0]-c.a[0])*l+1.5,c.a[1]+(c.b[1]-c.a[1])*l+1.5]);s.push([rn.x-6,rn.z-2]),s.push([i.yard.x-6,i.yard.z+6]);const o=[],a=(c,l)=>o.every(h=>Math.hypot(h.x-c,h.z-l)>6);for(const[c,l]of s){if(o.length>=Yr)break;for(let h=0;h<24;h++){const f=h===0?0:1+h*.4,d=n()*Math.PI*2,u=c+Math.cos(d)*f,m=l+Math.sin(d)*f;if(t(u,m)&&a(u,m)){o.push({x:u,z:m});break}}}for(let c=0;o.length<Yr&&c<4e3;c++){const l=c%3===0,h=n()*Math.PI*2,f=l?40+n()*100:150+n()*260,d=(l?An.x:0)+Math.cos(h)*f,u=(l?An.z:0)+Math.sin(h)*f;zu(d,u)>6&&t(d,u)&&a(d,u)&&o.push({x:d,z:u})}return o}function SM(i,t,e,n){const s=[];return i.forEach((r,o)=>{!t.has(o)&&Math.hypot(r.x-e,r.z-n)<MM&&s.push(o)}),s}const Df=Ce.find(i=>i.key==="api"),Uf=Ce.find(i=>i.key==="qa"),bM=Ce.find(i=>i.key==="map"),EM=bM.door,Wu=[[-120,20],[140,110],[-40,390],[88,640],[-70,718]],Hn=[{key:"delivery",emoji:"📦",title:"타일 배달",start:[Df.door[0]+9,Df.door[1]-2],brief:"타일 공장에서 지도 타일 상자를 받아 언덕 위 전망대까지 배달해요. 스쿠터를 타면 빨라요!",stars:[40,60],limit:90},{key:"errors",emoji:"🧩",title:"꼬인 도형 찾기",start:[Uf.door[0]+9,Uf.door[1]+1],brief:"섬 곳곳에 숨은 주황색 꼬인 도형 5개를 찾아 고쳐 주세요. 미니맵에 가장 가까운 곳이 보여요.",stars:[150,260]},{key:"lanterns",emoji:"🏮",title:"청사초롱 켜기",start:[6,546],brief:"해가 지면 한옥 마을에 청사초롱 8개를 켜 주세요. 등 가까이 가면 켜져요.",stars:[60,100]}],wM=3,TM=2.6;function AM(i,t){return{key:i,startedAt:t,done:new Set}}function Xu(i,t){return i==="delivery"?[EM]:i==="errors"?Wu:t.lanterns.map(e=>[e.x,e.z])}function RM(i,t){return t<=i.stars[0]?3:t<=i.stars[1]?2:1}function CM(i,t,e,n,s){const r=Hn.find(l=>l.key===i.key),o=s-i.startedAt;if(r.limit&&o>r.limit)return{kind:"fail",key:i.key,reason:"시간이 다 됐어요"};const a=Xu(i.key,t);let c=!1;return a.forEach(([l,h],f)=>{!i.done.has(f)&&Math.hypot(l-e,h-n)<(i.key==="delivery"?5:TM)&&(i.done.add(f),c=!0)}),i.done.size>=a.length?{kind:"success",key:i.key,seconds:o,stars:RM(r,o)}:c?{kind:"progress",key:i.key,done:i.done.size,total:a.length}:null}function Nf(i,t,e,n){let s=null,r=1/0;return Xu(i.key,t).forEach((o,a)=>{if(i.done.has(a))return;const c=Math.hypot(o[0]-e,o[1]-n);c<r&&(s=o,r=c)}),s}function PM(i,t){return Hn.find(e=>Math.hypot(e.start[0]-i,e.start[1]-t)<wM)??null}const Kn=360;function _c(i){const t=(i/Kn%1+1)%1,e=-Math.cos(t*Math.PI*2),n=Math.min(1,Math.max(0,(e+.15)/.75)),s=Math.min(1,Math.max(0,(.1-e)/.35)),r=Math.max(0,1-Math.abs(e-.05)/.3);return{phase:t,sun:n,night:s,dusk:r}}const IM=Kn*.36;function LM(i){const t=Kn*.8,n=Math.floor(i/Kn)*Kn+t;return n>i?n:n+Kn}function ni(i,t={}){return new Ke({color:i,...t})}function yn(i,t,e=!0){const n=new fe(i,t);return n.castShadow=e,n.receiveShadow=!0,n}function DM(i="#4f46e5"){const t=new gt,e=ni(i),n=ni("#5eead4"),s=ni("#27272a"),r=yn(new Et(.7,.18,2),e);r.position.y=.42;const o=yn(new Et(.6,.04,1.5),s);o.position.set(0,.53,-.1);const a=yn(new Ft(.42,.42,.5,12,1,!0,-Math.PI/2,Math.PI).rotateZ(Math.PI/2),e);a.position.set(0,.36,-.85);const c=new gt,l=yn(new Ft(.07,.08,1.4,8),e);l.position.y=.95,l.rotation.x=-.18;const h=yn(new Ft(.05,.05,1,8).rotateZ(Math.PI/2),s);h.position.set(0,1.62,.12);const f=ni("#fff7d6",{emissive:"#fff2b3",emissiveIntensity:.2}),d=yn(new he(.14,10,8),f,!1);d.position.set(0,1.25,.2);const u=yn(new Et(.55,.35,.4),n);u.position.set(0,1.18,.4),c.add(l,h,d,u),c.position.z=.85;const m=new Ft(.3,.3,.2,14).rotateZ(Math.PI/2),_=[.85,-.85].map(p=>{const M=yn(m,s);M.position.set(0,.3,p);const y=yn(new Ft(.12,.12,.22,8).rotateZ(Math.PI/2),n);return M.add(y),M});c.add(_[0]),_[0].position.set(0,.3,0),t.add(r,o,a,c,_[1]);const g=new br(new ws({map:ba(),color:"#fff1b8",transparent:!0,opacity:0,depthWrite:!1,blending:ur}));return g.scale.setScalar(2.4),g.position.set(0,1.25,1.2),t.add(g),t.setSpeed=(p,M)=>{for(const y of _)y.rotation.x+=p*.05;c.rotation.y=-M*.35,t.rotation.z=-M*Math.min(1,Math.abs(p)/20)*.12},t.setHeadlight=p=>{f.emissiveIntensity=.2+p*1.5,g.material.opacity=p*.9},t}function UM(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(54,50,6,64,64,64);e.addColorStop(0,"#fff3b0"),e.addColorStop(.6,"#f5c242"),e.addColorStop(1,"#b8860b"),t.fillStyle=e,t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle="#a16207",t.lineWidth=5,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.stroke(),t.lineWidth=4,t.strokeRect(46,46,36,36),t.clearRect(50,50,28,28);for(const[s,r]of[[64,28],[100,64],[64,100],[28,64]])t.fillStyle="#b07d10",t.fillRect(s-5,r-5,10,10);const n=new Fn(i);return n.colorSpace=Be,n}function NM(i){const t=UM(),e=new Ke({map:t,alphaTest:.5,side:qe,emissive:"#7a5600",emissiveIntensity:.35}),n=new fn(new Sn(1.1,1.1),e,i.length);n.castShadow=!0;const s=new ye,r=new Ji,o=new N,a=new N,c=new N(0,1,0),l=i.map(d=>oe(d.x,d.z)),h=new Map;let f=0;return{mesh:n,update(d,u){const m=d-f;f=d,i.forEach((_,g)=>{let p=1,M=0;if(u.has(g)){const y=h.get(g);y===void 0||y<=0?p=0:(h.set(g,y-m),p=y/.35,M=(1-p)*2.2)}r.setFromAxisAngle(c,d*2.4+g),s.compose(o.set(_.x,l[g]+1.1+Math.sin(d*2+g)*.15+M,_.z),r,a.setScalar(p)),n.setMatrixAt(g,s)}),n.instanceMatrix.needsUpdate=!0},pop(d){h.set(d,.35)}}}function zM(){const i=new gt,t=[];for(const e of Hn){const n=oe(...e.start),s=new fe(new ao(1.6,2.2,32).rotateX(-Math.PI/2),new Tn({color:"#facc15",transparent:!0,opacity:.85,depthWrite:!1}));s.position.set(e.start[0],n+.08,e.start[1]);const r=new br(new ws({map:FM(e.emoji),transparent:!0,depthWrite:!1}));r.scale.set(2.2,2.2,1),r.position.set(e.start[0],n+3.2,e.start[1]);const o=new fe(new Ft(1.6,1.6,6,20,1,!0),new Tn({color:"#fde68a",transparent:!0,opacity:.18,side:qe,depthWrite:!1}));o.position.set(e.start[0],n+3,e.start[1]),s.add(o),o.position.set(0,3,0),i.add(s,r),t.push({key:e.key,ring:s,badge:r,y:n})}return i.update=(e,n)=>{for(const s of t){const r=n===null;s.ring.visible=s.badge.visible=r,s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.y=s.y+3.2+Math.sin(e*2)*.25}},i}function FM(i){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#facc15",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,64);const n=new Fn(t);return n.colorSpace=Be,n}function OM(){const i=new gt,t=new fe(new vn(.7,1.4,4).rotateX(Math.PI),new Tn({color:"#facc15"})),e=new fe(new Ft(.5,.5,30,10,1,!0),new Tn({color:"#fde047",transparent:!0,opacity:.22,side:qe,depthWrite:!1}));return e.position.y=15,i.add(t,e),i.place=(n,s,r,o)=>{if(i.visible=r,!r)return;const a=oe(n,s);i.position.set(n,a+4+Math.sin(o*3)*.3,s),t.rotation.y=o*2,e.position.y=11},i}function BM(){const i=new gt,t=ni("#f97316",{emissive:"#c2410c",emissiveIntensity:.5,flatShading:!0}),e=ni("#4f46e5",{emissive:"#312e81",emissiveIntensity:.4}),n=Wu.map(([s,r])=>{const o=oe(s,r),a=yn(new Ft(.08,.1,1.4,6),ni("#71717a"));a.position.set(s,o+.7,r);const c=yn(new kl(.45,.16,60,8,2,3),t);c.position.set(s,o+2,r);const l=yn(new Et(.8,.8,.8),e);return l.position.set(s,o+2,r),l.visible=!1,i.add(a,c,l),{knot:c,cube:l,y:o}});return i.update=(s,r,o)=>{n.forEach((a,c)=>{const l=r.has(c);a.knot.visible=!l,a.cube.visible=l,a.knot.rotation.set(s*1.7+c,s*2.3,0);const h=o&&!l?1.25+Math.sin(s*6)*.12:1;a.knot.scale.setScalar(h),a.cube.rotation.y=s*.8,a.knot.position.y=a.y+2+Math.sin(s*2+c)*.15})},i}function kM(){const i=new gt,t=yn(new Et(.75,.55,.75),ni("#d6a565")),e=yn(new Et(.77,.08,.2),ni("#4f46e5"));e.position.y=.24;const n=yn(new Et(.5,.06,.5),ni("#a5b4fc"));return n.position.y=.31,i.add(t,e,n),i}function HM(){const i=new gt,t=ba(),e=[],n=[];for(let s=60;s<$t.z0-4;s+=34)for(const r of[-1,1]){const o=r*8.2,a=oe(o,s),c=yn(new Ft(.09,.12,4,6),ni("#3f3f46"));c.position.set(o,a+2,s);const l=ni("#fef3c7",{emissive:"#ffd27a",emissiveIntensity:0});e.push(l);const h=yn(new he(.32,10,8),l,!1);h.position.set(o,a+4.1,s);const f=new br(new ws({map:t,color:"#ffd27a",transparent:!0,opacity:0,depthWrite:!1,blending:ur}));f.scale.setScalar(5),f.position.copy(h.position),n.push(f),i.add(c,h,f)}return i.setNight=s=>{e.forEach(r=>r.emissiveIntensity=s*1.8),n.forEach(r=>r.material.opacity=s*.75)},i}const zf=[0,-8],VM=[18,384],Zr=[[-120,320],[-80,260],[-40,360],[-20,240],[20,300],[60,340],[100,280]],GM=[-100,468],WM=[-100,447],xc=[-60,649],hr=[0,1,2,3,4,5].map(i=>[-76+i*3,640]),XM=[-68,631.5],ta=[-55,634],xl=[2.5,450],qM=[30,ui+12.5],$M=[30,ui+15.5],YM=[Mn.x,412],ZM=[Mn.x,Mn.z1+5],Xi=[[-12,589],[-7,580],[8,580],[9,599],[-2,600]],vl=[-9,594.5],qu=[-22,768],rr=[62,784],jM=[$t.x,470],ha=[0,586],fr=[0,545],Jn=[{key:"creation",no:0,emoji:"✨",title:"처음 이레",motif:"창세기 1장",time:"night",start:zf,intro:"아무것도 없는 깜깜한 밤. 분수 앞에서 E를 일곱 번 눌러 하루씩 채워 보세요.",outro:"보기에 참 좋았어요. 일곱째 날에는 모두 쉬었어요.",steps:[{targets:[0,1,2,3,4,5,6].map(()=>zf),reach:3,act:"✨ 다음 날",hint:"분수 앞에서 하루씩 채워요",each:"create",effect:"rest"}]},{key:"noah",no:1,emoji:"🌈",title:"노아의 방주",motif:"창세기 6~9장",time:"any",start:VM,intro:"하늘이 어두워지고 비가 오기 시작해요. 섬 곳곳의 동물을 한 쌍씩 찾아 서쪽 바닷가의 큰 배로 데려가요.",outro:"비가 그치고 하늘에 무지개가 떴어요. 다시는 물로 땅을 덮지 않겠다는 약속이에요.",steps:[{targets:Zr,reach:3.5,hint:"동물을 한 쌍씩 찾아요",each:"gather"},{targets:[WM],reach:4,act:"🚪 방주에 태우기",hint:"서쪽 바닷가의 방주로 데려가요",effect:"rainbow"}]},{key:"sea",no:2,emoji:"🌊",title:"홍해를 건너다",motif:"출애굽기 14장",time:"any",start:[Mn.x,394],intro:"앞은 바다, 뒤로는 쫓아오는 사람들. 바닷가 끝에서 지팡이를 높이 들어 보세요.",outro:"모두 마른 땅을 밟고 건넜어요. 뒤에서 바다가 다시 닫혀요.",steps:[{targets:[YM],reach:3,act:"🪄 지팡이 들기",hint:"바닷가 끝에서 지팡이를 들어요",effect:"sea-open"},{targets:[ZM],reach:4,hint:"갈라진 바닷길로 건너편 마을까지",effect:"sea-close"}]},{key:"cana",no:3,emoji:"🫙",title:"가나의 혼인잔치",motif:"요한복음 2장",time:"any",start:[-52,645],intro:"연못가에서 혼례 잔치가 한창인데 마실 것이 떨어졌어요. 연못에서 물을 길어 돌항아리 여섯 개를 채워요.",outro:'잔치를 맡은 이가 놀라요. "가장 좋은 것을 이제야 내놓다니!"',steps:[{targets:[xc],reach:2.6,act:"🪣 물 긷기",hint:"연못에서 물을 길어요",effect:"draw"},{targets:hr.slice(0,2),reach:1.9,act:"🫙 물 붓기",hint:"항아리에 물을 부어요",each:"pour"},{targets:[xc],reach:2.6,act:"🪣 물 긷기",hint:"연못에서 물을 더 길어요",effect:"draw"},{targets:hr.slice(2,4),reach:1.9,act:"🫙 물 붓기",hint:"항아리에 물을 부어요",each:"pour"},{targets:[xc],reach:2.6,act:"🪣 물 긷기",hint:"마지막으로 물을 길어요",effect:"draw"},{targets:hr.slice(4,6),reach:1.9,act:"🫙 물 붓기",hint:"항아리를 가득 채워요",each:"pour",effect:"wine"},{targets:[ta],reach:2.8,act:"🍷 맛보게 하기",hint:"잔치를 맡은 이에게 한 잔 떠다 줘요",effect:"wedding"}]},{key:"bread",no:4,emoji:"🍞",title:"오병이어",motif:"요한복음 6장",time:"any",start:[-6,584],intro:"마당에 배고픈 이웃이 가득해요. 꼬마 별이가 도시락을 내밀어요. 떡 다섯 개와 물고기 두 마리.",outro:"모두 배불리 먹고도 열두 바구니가 남았어요.",steps:[{targets:Xi,reach:2.6,act:"🍞 나누기",hint:"돗자리마다 떡과 물고기를 나눠요",each:"share"},{targets:[vl],reach:3,act:"🧺 남은 것 모으기",hint:"별이에게 돌아가 남은 것을 모아요",effect:"baskets"}]},{key:"samaritan",no:5,emoji:"🫏",title:"선한 사마리아인",motif:"누가복음 10장",time:"dusk",start:[-8,386],intro:"해 질 녘 돌다리 위에 다친 나그네가 쓰러져 있어요. 먼저 지나간 두 사람은 못 본 척 건너갔어요. 나귀와 함께 가 볼까요?",outro:'주막 주인에게 엽전 두 닢을 맡겼어요. "모자라면 돌아올 때 더 갚을게요."',steps:[{targets:[xl],reach:2.8,act:"🩹 상처 싸매기",hint:"돌다리 위 나그네에게 가요",effect:"bandage"},{targets:[xl],reach:2.8,act:"🫏 나귀에 태우기",hint:"나그네를 나귀에 태워요",effect:"mount"},{targets:[qM],reach:2.8,act:"🪙 주막에 맡기기",hint:"천천히 걸어 대문 안 주막까지",effect:"inn"}]},{key:"sheep",no:6,emoji:"🐑",title:"잃은 양 한 마리",motif:"누가복음 15장",time:"night",start:[-7,744],intro:"우리에 양이 아흔아홉 마리. 한 마리가 보이지 않아요. 등불을 들고 울음소리를 따라가 보세요.",outro:"한 마리를 찾았어요. 온 마을이 함께 기뻐해요.",steps:[{targets:[rr],reach:3,hidden:!0,hint:"메에 소리가 커지는 쪽으로",effect:"carry"},{targets:[qu],reach:4.5,hint:"양을 안고 우리로 돌아가요",effect:"fold"}]},{key:"home",no:7,emoji:"🏮",title:"돌아온 아들",motif:"누가복음 15장",time:"before-dawn",start:[-3,300],intro:"멀리 떠났던 아들이 집으로 돌아가요. 무슨 말을 해야 할지 몰라 걸음이 무거워요.",outro:"아버지는 아무것도 묻지 않고 잔치를 열었어요.",steps:[{targets:[jM],reach:6,hint:"돌다리를 건너 집으로",effect:"father-run"},{targets:["father"],reach:2.6,hint:"아버지가 달려와요",effect:"embrace"},{targets:[ha],reach:4,hint:"아버지와 함께 마당으로",effect:"feast"}]}],KM=3;function Wi(i){return i.no===0?"여는 장":`${i.no}장`}function fi(i){return Jn.find(t=>t.key===i)}function Ml(i,t){const e=Jn.findIndex(n=>n.key===i);return Jn.slice(0,e).every(n=>t.includes(n.key))}function JM(i){var t;return((t=Jn.find(e=>!i.includes(e.key)))==null?void 0:t.key)??null}function QM(i,t,e){return Jn.find(n=>Ml(n.key,e)&&Math.hypot(n.start[0]-i,n.start[1]-t)<KM)??null}function ty(i,t){return{key:i,startedAt:t,step:0,done:new Set}}function jr(i){return fi(i.key).steps[i.step]}function ey(i,t,e,n,s){const r=fi(i.key),o=r.steps[i.step];if(o.act&&!s.act)return null;let a=!1,c;if(o.targets.forEach((f,d)=>{if(a&&o.act||i.done.has(d))return;const u=f==="father"?s.father:f;u&&Math.hypot(u[0]-t,u[1]-e)<o.reach&&(i.done.add(d),a=!0,c=f==="father"?void 0:f)}),!a)return null;const l=o.targets.length;if(i.done.size<l)return{kind:"step",key:i.key,step:i.step,effect:o.each,done:i.done.size,total:l,at:c};if(i.step===r.steps.length-1)return{kind:"done",key:i.key,seconds:n-i.startedAt,effect:o.effect??o.each,at:c};const h={kind:"step",key:i.key,step:i.step,effect:o.effect??o.each,done:l,total:l,at:c};return i.step+=1,i.done=new Set,h}function Ff(i,t,e){const n=jr(i);let s=null,r=1/0;return n.targets.forEach((o,a)=>{if(i.done.has(a)||o==="father")return;const c=t===void 0||e===void 0?a:Math.hypot(o[0]-t,o[1]-e);c<r&&(s=o,r=c)}),s}function ny(i,t,e){const n=jr(i);return n.act&&n.targets.some((r,o)=>!i.done.has(o)&&r!=="father"&&Math.hypot(r[0]-t,r[1]-e)<n.reach)?n.act:null}function Of(i){return Math.min(1,Math.max(0,1-i/120))}const iy=11;function Bf(i,t,e,n=iy){const s=t[0]-i[0],r=t[1]-i[1],o=Math.hypot(s,r),a=1.6;if(o<=a)return i;const c=Math.min(o-a,n*e);return[i[0]+s/o*c,i[1]+r/o*c]}function kf(i,t,e=2.4){const n=[];let s=t;for(const r of i){const o=r[0]-s[0],a=r[1]-s[1],c=Math.hypot(o,a),l=c>e?[s[0]+o/c*e,s[1]+a/c*e]:r;n.push(l),s=l}return n}function $o(i,t,e){const s=Math.floor(i/e)*e+t*e;return s>i?s:s+e}function Wt(i,t={}){return new Ke({color:i,...t})}function Pt(i,t,e=!0){const n=new fe(i,t);return n.castShadow=e,n.receiveShadow=!0,n}const fa=i=>i*i*(3-2*i);function sy(){const i=new gt,t=Mn.z1-Mn.z0+8,e=(Mn.z0+Mn.z1)/2,n=Pt(new Sn(Mn.half*2+1.5,t).rotateX(-Math.PI/2),Wt("#cdb98f"),!1);n.position.set(Mn.x,Nu+.02,e);for(let u=0;u<18;u++){const m=Pt(new Sn(Mn.half*2,.5).rotateX(-Math.PI/2),Wt("#b59f74"),!1);m.position.set(0,.01,-t/2+(u+.5)*(t/18)),n.add(m)}const s=7,r=new la({color:"#1f6fae",transparent:!0,opacity:.82,shininess:90,specular:"#bfe6ff"}),o=new la({color:"#4fa3d9",transparent:!0,opacity:.85,shininess:60}),a=[-1,1].map(u=>{const m=new gt,_=Pt(new Et(3,s,t).translate(0,s/2,0),r,!1),g=Pt(new Et(3.1,.25,t).translate(0,s,0),o,!1),p=Pt(new Et(.35,.4,t).translate(-u*1.45,s+.05,0),Wt("#f0f9ff"),!1);return m.add(p),m.add(_,g),m.position.set(Mn.x+u*(Mn.half+1.6),pi,e),m}),c=Wt("#f59e0b"),l=Array.from({length:12},(u,m)=>{const _=Pt(new vn(.35,1.1,6).rotateX(Math.PI/2),m%3?c:Wt("#f472b6"),!1);return a[m%2].add(_),{f:_,z:-t/2+m*37%100/100*t,y:1.5+m%4*1.2,speed:2+m%5}});i.add(n,...a);let h=0,f=0;const d=()=>{const u=fa(f);for(const m of a)m.scale.y=Math.max(.001,u);n.scale.x=Math.max(.001,u),i.visible=f>.002};return d(),i.setOpen=u=>h=u?1:0,i.update=(u,m)=>{if(f!==h&&(f=h>f?Math.min(1,f+m/2.4):Math.max(0,f-m/1.6),d()),!!i.visible)for(const _ of l)_.z+=_.speed*m,_.z>t/2&&(_.z=-t/2),_.f.position.set(Math.sin(u+_.y)*.6,_.y,_.z)},i}function $u(){const i=new gt,t=Pt(new Ft(.42,.3,.4,12,1,!0),Wt("#a16207",{side:qe}));t.position.y=.2;const e=Pt(new si(.42,.05,6,16).rotateX(Math.PI/2),Wt("#854d0e"));e.position.y=.4;const n=Pt(new he(.36,10,6,0,Math.PI*2,0,Math.PI/2),Wt("#fef3c7"));return n.position.y=.3,n.scale.y=.5,i.add(t,e,n),i}function ry(){const i=$u();return i.scale.setScalar(.8),i}function oy(){const i=new gt,t=[],e=[];Xi.forEach(([r,o],a)=>{const c=oe(r,o),l=Pt(new Et(3.4,.06,2.4),Wt("#e3cf98"));l.position.set(r,c+.03,o);const h=Pt(new Et(3.5,.05,2.5),Wt("#b45309"),!1);h.position.set(r,c+.01,o),i.add(h,l);for(const g of[-1,1]){const p=Vn[(a*2+(g>0?1:0))%Vn.length],M=ei(p.kind,p.palette);M.scale.setScalar(.85),M.position.set(r+g*1.05,c-.25,o),M.rotation.y=g>0?-Math.PI/2:Math.PI/2,i.add(M),e.push({c:M,i:a})}const f=new gt,d=Pt(new Ft(.45,.45,.06,14),Wt("#fafaf9")),u=Pt(new Et(.5,.16,.3),Wt("#f5f5f4"));u.position.y=.11;const m=Pt(new Ft(.4,.4,.05,14),Wt("#e7e5e4"));m.position.set(.7,0,.2);const _=Pt(new vn(.15,.6,6).rotateZ(Math.PI/2),Wt("#d97706"));_.position.set(.7,.1,.2),f.add(d,u,m,_),f.position.set(r-.2,c+.08,o),f.visible=!1,i.add(f),t.push(f)});const n=new gt;for(let r=0;r<12;r++){const o=Math.PI*.15+r/11*Math.PI*.7,a=$u(),c=vl[0]-3.2*Math.cos(o)-1.5,l=vl[1]-3.2*Math.sin(o)+1.5;a.position.set(c,oe(c,l),l),n.add(a)}n.visible=!1,i.add(n);const s=new Set;return i.setShared=(r,o)=>{t[r].visible=o,o?s.add(r):s.delete(r)},i.setBaskets=r=>n.visible=r,i.update=r=>{e.forEach(({c:o,i:a},c)=>o.animate(r+c*.9,{speed:0,grounded:!0,emote:s.has(a)&&Math.sin(r*.7+c)>.6?1:0,riding:!1,landed:9}))},i}function Hf(){const i=new gt,t=Wt("#f5f5f4"),e=Wt("#3f3f46");for(const[s,r,o,a]of[[0,.75,0,.55],[.3,.8,.3,.38],[-.3,.8,.3,.38],[.28,.78,-.32,.38],[-.28,.78,-.32,.38],[0,1.08,0,.4]]){const c=Pt(new he(a,10,8),t);c.position.set(s,r,o),i.add(c)}const n=Pt(new he(.26,10,8),e);n.position.set(0,.95,.62),n.scale.set(.9,1,1.2);for(const s of[-1,1]){const r=Pt(new he(.1,6,4),e);r.position.set(s*.24,1.02,.56),r.scale.set(1.6,.6,.8),i.add(r)}for(const[s,r]of[[.25,.3],[-.25,.3],[.25,-.3],[-.25,-.3]]){const o=Pt(new Ft(.07,.07,.45,6),e);o.position.set(s,.22,r),i.add(o)}return i.add(n),i}function ay(){const i=new gt,[t,e]=qu,n=oe(t,e),s=Wt("#8b5e34"),r=6.5;for(let c=0;c<18;c++){const l=c/18*Math.PI*2;if(c===16)continue;const h=t+Math.cos(l)*r,f=e+Math.sin(l)*r,d=Pt(new Ft(.12,.14,1.4,6),s);if(d.position.set(h,oe(h,f)+.7,f),i.add(d),c===15)continue;const u=(c+1)%18/18*Math.PI*2,m=t+Math.cos(u)*r,_=e+Math.sin(u)*r;for(const g of[.55,1.05]){const p=Pt(new Et(.08,.1,Math.hypot(m-h,_-f)),s);p.position.set((h+m)/2,(oe(h,f)+oe(m,_))/2+g,(f+_)/2),p.lookAt(m,p.position.y,_),i.add(p)}}const o=[];for(let c=0;c<14;c++){const l=Hf(),h=c*2.4,f=1.2+c%4*1.1;l.position.set(t+Math.cos(h)*f,n,e+Math.sin(h)*f),l.rotation.y=h*1.7,l.scale.setScalar(.85+c%3*.08),i.add(l),o.push(l)}const a=Hf();return i.add(a),i.lost=a,i.setLostAt=c=>{a.parent!==i&&i.add(a),a.scale.setScalar(1),a.rotation.set(0,c==="hill"?2.2:.4,0);const[l,h]=c==="hill"?rr:[t+2.2,e-1.5];a.position.set(l,oe(l,h),h)},i.setLostAt("hill"),i.update=c=>{o.forEach((l,h)=>{l.position.y=n+Math.max(0,Math.sin(c*2+h))*.05,l.children[l.children.length-1].position.y=.95-Math.max(0,Math.sin(c*.8+h*1.3))*.35}),a.parent===i&&(a.rotation.z=Math.sin(c*6)*.04)},i}function cy(){const i=new gt,t=Pt(new Ft(.03,.03,.9,5),Wt("#6b4a32"),!1);t.rotation.z=Math.PI/2.6,t.position.set(.25,.3,0);const e=Pt(new Ft(.2,.2,.4,10),Wt("#ef4444",{emissive:"#fb923c",emissiveIntensity:1.2}),!1);e.position.set(.6,.05,0);const n=Pt(new Ft(.205,.205,.12,10),Wt("#2563eb",{emissive:"#1d4ed8",emissiveIntensity:.6}),!1);return n.position.set(.6,.18,0),i.add(t,e,n),i}function ly(){const i=ei("hanbok",{top:"#f8fafc",bottom:"#e2e8f0",accent:"#78716c",skin:"#f3d2b5",hair:"#a8a29e"}),t=new gt,e=new Ke({color:"#18181b",transparent:!0,opacity:.88}),n=new fe(new Ft(1,1,.03,24),e);n.position.y=.36;const s=new fe(new Ft(.3,.36,.55,16),e);return s.position.y=.66,t.add(n,s),i.head.add(t),i.position.set(fr[0],oe(...fr),fr[1]),i.rotation.y=Math.PI,i}function hy(){const i=new gt,[t,e]=ha,n=oe(t,e),s=Pt(new Et(7,.18,2),Wt("#9a3412"));s.position.set(t,n+.55,e+4),i.add(s);for(const[a,c]of[[-3.2,-.8],[3.2,-.8],[-3.2,.8],[3.2,.8]]){const l=Pt(new Et(.2,.5,.2),Wt("#7c2d12"));l.position.set(t+a,n+.25,e+4+c),i.add(l)}const r=["#fef3c7","#fecaca","#bbf7d0","#fde68a","#e0e7ff","#fed7aa"];for(let a=0;a<12;a++){const c=Pt(new he(.28,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),Wt("#fafaf9",{side:qe}));c.position.set(t-3+a%6*1.2,n+.92,e+4+(a<6?-.45:.45));const l=Pt(new he(.22,8,6),Wt(r[a%r.length]));l.scale.y=.45,l.position.copy(c.position).add(new N(0,-.04,0)),i.add(c,l)}const o=Pt(new Ft(.02,.02,9,4).rotateZ(Math.PI/2),Wt("#57534e"),!1);o.position.set(t,n+3.6,e+4),i.add(o);for(let a=0;a<7;a++){const c=Pt(new he(.25,10,8),Wt("#dc2626",{emissive:"#f97316",emissiveIntensity:1}),!1);c.scale.y=1.3,c.position.set(t-3.6+a*1.2,n+3.25,e+4),i.add(c)}return i.visible=!1,i}function fy(i){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#7c3aed",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,64);const n=new Fn(t);return n.colorSpace=Be,n}function uy(){const i=new gt,t=Jn.map(e=>{const n=oe(...e.start),s=new fe(new ao(1.6,2.2,32).rotateX(-Math.PI/2),new Tn({color:"#a78bfa",transparent:!0,opacity:.9,depthWrite:!1}));s.position.set(e.start[0],n+.08,e.start[1]);const r=new fe(new Ft(1.6,1.6,8,20,1,!0),new Tn({color:"#c4b5fd",transparent:!0,opacity:.2,side:qe,depthWrite:!1}));r.position.y=4,s.add(r);const o=new br(new ws({map:fy(e.emoji),transparent:!0,depthWrite:!1}));return o.scale.set(2.4,2.4,1),i.add(s,o),{key:e.key,ring:s,badge:o,x:e.start[0],z:e.start[1],y:n}});return i.update=(e,n)=>{for(const s of t){const r=n.has(s.key);s.ring.visible=s.badge.visible=r,r&&(s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.set(s.x,s.y+3.4+Math.sin(e*2)*.25,s.z))}},i}const Yu=["cow","sheep","deer","rabbit","dog","hen","duck"],dy={sheep:"양",cow:"소",hen:"닭",rabbit:"토끼",deer:"사슴",duck:"오리",dog:"강아지",donkey:"나귀"},Vf=new Map;function ua(i){let t=Vf.get(i);return t||(t=new Ke({color:i}),Vf.set(i,t)),t}function Je(i,t,e,n,s,r=1,o=1,a=1){const c=new fe(new he(i,12,9),ua(t));return c.position.set(e,n,s),c.scale.set(r,o,a),c.castShadow=!0,c}function kr(i,t,e,n,s,r){const o=new fe(new Ft(i,i,t,6),ua(e));return o.position.set(n,s,r),o.castShadow=!0,o}const py={sheep:{body:"#f5f5f4",head:"#3f3f46",leg:"#3f3f46",size:1},cow:{body:"#fafaf9",head:"#fafaf9",leg:"#57534e",size:1.25},hen:{body:"#fafaf9",head:"#fafaf9",leg:"#f59e0b",size:.6,bird:!0},rabbit:{body:"#e7e5e4",head:"#e7e5e4",leg:"#d6d3d1",size:.6},deer:{body:"#b45309",head:"#b45309",leg:"#78350f",size:1.05},duck:{body:"#fde047",head:"#fde047",leg:"#f97316",size:.6,bird:!0},dog:{body:"#d6a76c",head:"#d6a76c",leg:"#b07d45",size:.8},donkey:{body:"#a8a29e",head:"#a8a29e",leg:"#57534e",size:1.2}};function da(i){const t=new gt;t.kind=i;const e=py[i],n=new gt,s=new gt,r=[];if(e.bird){n.add(Je(.42,e.body,0,.62,0,1,.9,1.15)),n.add(Je(.2,e.body,0,.75,-.42,.8,1.1,1)),s.add(Je(.26,e.head,0,0,0));const a=new fe(new vn(.09,.24,6).rotateX(Math.PI/2),ua(i==="duck"?"#f97316":"#f59e0b"));a.position.set(0,-.03,.27),i==="duck"&&a.scale.set(1.8,.6,1),s.add(a),i==="hen"&&s.add(Je(.08,"#dc2626",0,.24,.02,.8,1.2,1.6)),s.position.set(0,1.08,.3);for(const c of[-.15,.15])r.push(kr(.04,.35,e.leg,c,.18,0))}else{n.add(Je(.55,e.body,0,.78,0,.95,.85,1.3)),s.add(Je(.36,e.head,0,0,0)),s.position.set(0,1.12,.68);for(const[a,c]of[[.28,.38],[-.28,.38],[.28,-.38],[-.28,-.38]])r.push(kr(.08,.5,e.leg,a,.25,c));if(i==="sheep"){for(const[a,c,l]of[[.3,.85,.3],[-.3,.85,.3],[.3,.85,-.32],[-.3,.85,-.32],[0,1.1,0]])n.add(Je(.38,"#f5f5f4",a,c,l));s.add(Je(.12,"#3f3f46",.27,.06,-.05,1.6,.6,.8),Je(.12,"#3f3f46",-.27,.06,-.05,1.6,.6,.8))}if(i==="cow"){n.add(Je(.22,"#292524",.36,.92,.1,.5,1,1.2),Je(.2,"#292524",-.3,.8,-.3,.5,1,1)),s.add(Je(.2,"#fda4af",0,-.12,.28,1.3,.8,.8));for(const a of[-1,1]){const c=new fe(new vn(.06,.22,6),ua("#fef3c7"));c.position.set(a*.22,.32,-.05),c.rotation.z=-a*.5,s.add(c)}}if(i==="rabbit"){for(const a of[-1,1])s.add(Je(.09,"#e7e5e4",a*.12,.42,-.05,.9,3.2,.7));n.add(Je(.14,"#fafaf9",0,.85,-.68))}if(i==="deer"){for(const a of[-1,1]){const c=kr(.03,.45,"#78350f",a*.18,.45,-.05);c.rotation.z=-a*.35;const l=kr(.025,.2,"#78350f",a*.3,.6,.05);l.rotation.x=.6,s.add(c,l)}for(const[a,c]of[[.25,.1],[-.2,-.2],[.1,-.4],[-.3,.25]])n.add(Je(.06,"#fef3c7",a,1.18,c))}if(i==="dog"){for(const c of[-1,1])s.add(Je(.12,"#92400e",c*.3,.02,-.02,.6,1.5,.9));s.add(Je(.08,"#18181b",0,-.02,.36));const a=kr(.05,.4,e.body,0,1.05,-.75);a.rotation.x=-.6,n.add(a)}if(i==="donkey"){for(const a of[-1,1])s.add(Je(.08,"#78716c",a*.14,.45,-.08,.9,3,.7));s.add(Je(.2,"#d6d3d1",0,-.1,.3,1.1,.8,.9)),n.add(Je(.12,"#44403c",0,1.25,.25,.6,.8,2.6))}if(i!=="sheep")for(const a of[-1,1])s.add(Je(.05,"#18181b",a*.16,.08,.3))}if(e.bird)for(const a of[-1,1])s.add(Je(.04,"#18181b",a*.13,.06,.2));n.add(s),t.add(n,...r),t.scale.setScalar(e.size);const o=Math.random()*6;return t.animate=(a,c)=>{const l=Math.min(1,c);n.position.y=Math.abs(Math.sin(a*9+o))*.08*l+Math.sin(a*1.5+o)*.015,s.rotation.x=Math.sin(a*.9+o)*.12*(1-l),r.forEach((h,f)=>h.rotation.x=Math.sin(a*9+o+(f%2?Math.PI:0)+(f>1?Math.PI:0))*.5*l)},t}function my(i){const t=new gt;return t.animals=[da(i),da(i)],t.animals[0].position.x=-.65,t.animals[1].position.set(.65,0,-.35),t.add(...t.animals),t}const or=(i,t,e=0,n=0)=>i.animate(t,{speed:n,grounded:!0,emote:e,riding:!1,landed:9});function ea(i,t){const e=new br(new ws({map:ba(),color:i,transparent:!0,depthWrite:!1,blending:ur}));return e.scale.set(t,t,1),e}function gy(i,t,e){const n=document.createElement("canvas");n.width=128,n.height=256;const s=n.getContext("2d");s.fillStyle=t,s.fillRect(0,0,128,256),s.strokeStyle="#b91c1c",s.lineWidth=12,s.strokeRect(6,6,116,244),s.fillStyle=e,s.font='bold 76px "Pretendard", "Malgun Gothic", sans-serif',s.textAlign="center",s.textBaseline="middle",[...i].forEach((o,a,c)=>s.fillText(o,64,128+(a-(c.length-1)/2)*92));const r=new Fn(n);return r.colorSpace=Be,r}function _y(){const i=new gt,t=oe(0,0),e=[],n=()=>{const L=new gt;return L.visible=!1,e.push(L),i.add(L),L},s=(L,z,B,W,G,Z=1)=>(z.position.set(B,W,G),z.userData.s=Z,z.scale.setScalar(Z),L.add(z),z),r=n(),o=new gt;o.add(ea("#fff7d6",9),Pt(new he(.55,16,12),new Tn({color:"#fffbeb"}),!1)),s(r,o,0,t+9,0);const a=n(),c=new gt;for(let L=0;L<4;L++){const z=L/4*Math.PI*2+.4,B=new gt;for(const[W,G,Z,X]of[[0,0,0,1.3],[1.2,-.2,.2,.95],[-1.2,-.25,-.1,.9],[.3,.5,-.4,.85]]){const it=Pt(new he(X,12,9),Wt("#ffffff",{emissive:"#e0f2fe",emissiveIntensity:.35}),!1);it.position.set(W,G,Z),B.add(it)}B.position.set(Math.cos(z)*9,0,Math.sin(z)*9),c.add(B)}s(a,c,0,t+12.5,0);const l=Pt(new Ft(.25,1.3,3.6,18,1,!0),new Ke({color:"#7dd3fc",transparent:!0,opacity:.55,side:qe,depthWrite:!1}),!1);s(a,l,0,t+2.6,0);const h=n(),f=Ce.map(L=>Math.atan2(L.door[1],L.door[0])),d=L=>f.some(z=>Math.abs(Math.atan2(Math.sin(L-z),Math.cos(L-z)))<.22)||Math.abs(Math.atan2(Math.sin(L-Math.PI/2),Math.cos(L-Math.PI/2)))<.2,u=["#f472b6","#facc15","#a78bfa","#fb7185","#ffffff","#fb923c"];for(let L=0;L<40;L++){const z=L/40*Math.PI*2;if(d(z))continue;const B=L%3===0?14.6:13.4+L%2*.9,W=Math.cos(z)*B,G=Math.sin(z)*B,Z=new gt;if(L%3===0){const X=Pt(new Ft(.12,.16,1.2,6),Wt("#8b5e34"));X.position.y=.6;const it=Pt(new he(.85,10,8),Wt(L%2?"#4ade80":"#22c55e"));it.position.y=1.6,Z.add(X,it)}else{const X=Pt(new Ft(.03,.03,.5,4),Wt("#16a34a"),!1);X.position.y=.25;const it=Pt(new he(.2,8,6),Wt(u[L%u.length]),!1);it.position.y=.55,Z.add(X,it)}s(h,Z,W,oe(W,G),G,L%3===0?1:1.3)}const m=n(),_=new gt,g=new gt;g.add(Pt(new he(1.2,16,12),new Tn({color:"#fbbf24"}),!1),ea("#fde68a",6)),g.position.x=7;const p=new gt;p.add(Pt(new he(.85,16,12),new Tn({color:"#e0e7ff"}),!1),ea("#c7d2fe",3.5)),p.position.x=-7,_.add(g,p),s(m,_,0,t+14,0);const M=n(),y=[];for(let L=0;L<3;L++){const z=Pt(new vn(.22,.8,6).rotateZ(-Math.PI/2),Wt(["#f97316","#38bdf8","#facc15"][L]));s(M,z,0,t+1,0),y.push(z)}const x=[];for(let L=0;L<6;L++){const z=new gt;z.add(Pt(new he(.22,8,6),Wt("#fafaf9"),!1));for(const B of[-1,1]){const W=Pt(new Et(.6,.04,.26),Wt("#f5f5f4"),!1);W.position.x=B*.35,z.add(W)}s(M,z,0,t+8,0),x.push(z)}const A=n(),v=[],C=["cow","sheep","rabbit","deer","dog","hen","duck","donkey"];C.forEach((L,z)=>{const B=-Math.PI/2+.75+z/(C.length-1)*(Math.PI*2-1.5),W=Math.cos(B)*7.6,G=Math.sin(B)*7.6,Z=da(L);Z.rotation.y=Math.atan2(-W,-G)+Math.PI,s(A,Z,W,oe(W,G),G,Z.scale.x),v.push(Z)});const U=n(),T=Pt(new ao(5.4,6.2,48).rotateX(-Math.PI/2),new Tn({color:"#fcd34d",transparent:!0,opacity:.5,depthWrite:!1}),!1);s(U,T,0,t+.06,0);const b=new Array(7).fill(-99);let D=0;return i.setDay=(L,z=!1)=>{e.forEach((B,W)=>{const G=W<L;G&&!B.visible&&(b[W]=z?-99:D),B.visible=G}),o.visible=L<4},i.update=L=>{D=L,e.forEach((z,B)=>{if(!z.visible)return;const W=fa(Math.min(1,(L-b[B])/1.4));z.children.forEach((G,Z)=>G.scale.setScalar(Math.max(.001,(G.userData.s??1)*fa(Math.min(1,Math.max(0,W*1.6-Z/Math.max(1,z.children.length)*.6))))))}),c.rotation.y=L*.05,l.scale.y=(l.userData.s??1)*(.9+Math.sin(L*5)*.08)*Math.min(1,l.scale.x),_.rotation.z=L*.25,y.forEach((z,B)=>{const W=(L*.45+B/3)%1*Math.PI,G=B*2.1+Math.floor(L*.45+B/3)*1.3;z.position.set(Math.cos(G)*(Math.cos(W)*2.4),t+.9+Math.sin(W)*1.6,Math.sin(G)*(Math.cos(W)*2.4)),z.rotation.set(0,-G,Math.cos(W)*.9)}),x.forEach((z,B)=>{const W=L*.5+B/x.length*Math.PI*2;z.position.set(Math.cos(W)*10,t+8+Math.sin(L+B)*.6,Math.sin(W)*10),z.rotation.y=-W,z.children[1].rotation.z=Math.sin(L*10+B)*.5,z.children[2].rotation.z=-Math.sin(L*10+B)*.5}),v.forEach(z=>z.animate(L,0)),T.material.opacity=.35+Math.sin(L*1.5)*.15},i.setDay(0),i}function xy(){const i=new gt,[t,e]=GM,n=new gt,s=Wt("#7c4a26"),r=Pt(new Et(20,1.4,6.4),Wt("#5b3418"));r.position.y=.4;const o=Pt(new Et(22,1.6,7.6),s);o.position.y=1.9;const a=Pt(new Et(22.2,.35,7.8),Wt("#a16207"));a.position.y=2.85;const c=Pt(new Et(11,2.6,3.6),Wt("#b45309"));c.position.set(0,4.1,1.6);const l=Pt(Sa(6.6,2.6,1.6),Wt("#57534e",{side:qe}));l.position.set(0,5.4,1.6);const h=Pt(new Et(8,.7,.05),Wt("#292524"),!1);h.position.set(0,4.4,-.22),n.add(r,o,a,c,l,h),n.position.set(t,pi-.3,e),i.add(n);const f=pi-.3+2.7,d=e-17,u=oe(t,d),m=Math.hypot(e-3.8-d,f-u),_=Pt(new Et(2.6,.2,m),Wt("#a16207"));_.position.set(t,(f+u)/2,(e-3.8+d)/2),_.rotation.x=-Math.atan2(f-u,e-3.8-d),i.add(_),i.pairs=Yu.map(L=>my(L)),i.add(...i.pairs),i.deck=L=>new N(t-8.4+L*2.8,f,e-1.8),i.resetPair=(L,z)=>{const B=i.pairs[L];if(z)B.position.copy(i.deck(L)),B.rotation.y=Math.PI;else{const[W,G]=Zr[L];B.position.set(W,oe(W,G),G),B.rotation.y=L*1.3}},i.pairs.forEach((L,z)=>i.resetPair(z,!1));const g=900,p=new Float32Array(g*6),M=(L,z)=>L+Math.random()*(z-L);for(let L=0;L<g;L++){const z=M(-35,35),B=M(0,30),W=M(-35,35);p.set([z,B,W,z+.05,B-.9,W],L*6)}const y=new an;y.setAttribute("position",new Wn(p,3));const x=new fu(y,new Nl({color:"#c7d2fe",transparent:!0,opacity:.55}));x.frustumCulled=!1,x.visible=!1,i.add(x);const A=new gt,v=["#ef4444","#f97316","#facc15","#22c55e","#3b82f6","#6366f1","#a855f7"],C=v.map(L=>new Tn({color:L,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));v.forEach((L,z)=>{const B=new fe(new si(62-z*1.5,.75,6,96,Math.PI),C[z]);A.add(B)}),A.position.set(0,pi-8,500),A.visible=!1,i.add(A);let U=-99;const T=new gt;T.add(Pt(new he(.35,10,8),Wt("#ffffff"),!1));const b=Pt(new Et(.05,.05,.5),Wt("#65a30d"),!1);b.position.set(0,-.05,.45),T.add(b);for(const L of[-1,1]){const z=Pt(new Et(.9,.05,.35),Wt("#fafaf9"),!1);z.position.x=L*.5,T.add(z)}T.visible=!1,i.add(T);let D=0;return i.setRain=L=>x.visible=L,i.setRainbow=(L,z=!1)=>{A.visible=T.visible=L,U=z?-99:D},i.update=(L,z,B)=>{if(D=L,n.rotation.z=Math.sin(L*.6)*.012,n.position.y=pi-.3+Math.sin(L*.8)*.06,x.visible){x.position.set(B.x,B.y-6,B.z);const W=y.attributes.position,G=W.array,Z=26*Math.min(z,.1);for(let X=0;X<g;X++){let it=G[X*6+1]-Z;it<0&&(it+=30),G[X*6+1]=it,G[X*6+4]=it-.9}W.needsUpdate=!0}if(A.visible){const W=fa(Math.min(1,(L-U)/3));C.forEach(Z=>Z.opacity=.42*W);const G=L*.6;T.position.set(t+Math.cos(G)*7,f+7+Math.sin(L*1.3)*.5,e+Math.sin(G)*7),T.rotation.y=-G,T.children[2].rotation.z=Math.sin(L*9)*.5,T.children[3].rotation.z=-Math.sin(L*9)*.5}},i}function vy(){const i=[[0,0],[.38,0],[.55,.25],[.62,.7],[.55,1.15],[.4,1.35],[.44,1.48],[.4,1.5]].map(([n,s])=>new ut(n,s)),t=new gt;t.add(Pt(new ga(i,16),Wt("#a8a29e")));const e=Pt(new si(.6,.04,6,18).rotateX(Math.PI/2),Wt("#78716c"),!1);return e.position.y=.85,t.add(e),t.surface=Pt(new Ki(.38,16).rotateX(-Math.PI/2),new Ke({color:"#60a5fa"}),!1),t.surface.position.y=1.4,t.surface.visible=!1,t.add(t.surface),t}function My(){const i=new gt;i.add(Pt(new Ft(.28,.22,.4,10),Wt("#92400e")));const t=Pt(new Ki(.25,10).rotateX(-Math.PI/2),Wt("#60a5fa"),!1);t.position.y=.17;const e=Pt(new si(.27,.02,4,12,Math.PI),Wt("#57534e"),!1);return e.position.y=.2,i.add(t,e),i}function Zu(){const i=new gt;i.add(Pt(new Ft(.14,.09,.2,10),Wt("#f5f5f4")));const t=Pt(new Ki(.12,10).rotateX(-Math.PI/2),Wt("#9f1239"),!1);return t.position.y=.09,i.add(t),i}function yy(){const i=new gt,t=hr.map(([x,A])=>{const v=vy();return v.position.set(x,oe(x,A),A+1),i.add(v),v}),e=new Ke({color:"#60a5fa"}),n=new Ke({color:"#881337"});t.forEach(x=>x.surface.material=e);const[s,r]=XM,o=oe(s,r),a=new gt;for(const[x,A]of[[-1.1,"#dc2626"],[1.1,"#1d4ed8"]]){const v=Pt(new Et(2.2,.7,1.4),Wt(A));v.position.set(x,.35,0),a.add(v)}const c=Pt(new Et(4.6,.12,1.6),Wt("#7c2d12"));c.position.y=.76,a.add(c);for(const[x,A]of[[-1.9,"#ef4444"],[1.9,"#3b82f6"]]){const v=Pt(new Ft(.08,.08,.6,8),Wt(A),!1);v.position.set(x,1.12,-.4);const C=ea("#fdba74",.9);C.position.set(x,1.55,-.4),a.add(v,C)}const l=new gt,h=["#b91c1c","#fbbf24","#fef3c7","#16a34a","#f97316"];for(let x=0;x<5;x++){const A=Pt(new Ft(.28,.2,.18,10),Wt("#f5f5f4"));A.position.set(-1.4+x*.7,.92,.15);const v=Pt(new vn(.22,.35,8),Wt(h[x]));v.position.set(-1.4+x*.7,1.15,.15),l.add(A,v)}for(const x of[-.5,.5]){const A=Zu();A.position.set(x,.92,-.35),l.add(A)}l.visible=!1,a.add(l),a.position.set(s,o,r),i.add(a);const f={top:"#15803d",bottom:"#dc2626",accent:"#facc15",skin:"#f6d7bf",hair:"#1f2937"},d={top:"#1e40af",bottom:"#1e3a8a",accent:"#f59e0b",skin:"#f1cfb1",hair:"#111827"},u=ei("hanbok",f),m=ei("hanbok",d);u.position.set(s-.9,o,r-1.6),m.position.set(s+.9,o,r-1.6),(x=>{for(const A of[-1,1]){const v=Pt(new Ki(.09,10),new Tn({color:"#ef4444"}),!1);v.position.set(A*.2,.05,.43),x.head.add(v)}})(u);const g=[2,5,7].map((x,A)=>{const v=Vn[x%Vn.length],C=ei(v.kind,v.palette);return C.position.set(s-3.4+A*3.4+0,o,r+(A===1?-3.2:1.6)),C.rotation.y=A===1?0:Math.PI,A!==1&&(C.position.x=s+(A===0?-3.2:3.2)),C}),p=Vn[3%Vn.length],M=ei(p.kind,p.palette);M.position.set(ta[0]+.8,oe(...ta),ta[1]),M.rotation.y=-Math.PI/2,i.add(u,m,M,...g);let y=!1;return i.setFilled=(x,A)=>t[x].surface.visible=A,i.setWine=x=>t.forEach(A=>A.surface.material=x?n:e),i.setFeast=x=>{y=x,l.visible=x},i.update=x=>{or(u,x,y&&Math.sin(x*.6)>.4?2:0),or(m,x+1,y&&Math.sin(x*.6+1)>.4?2:0),or(M,x+2,y&&Math.sin(x*.8)>.7?1:0),g.forEach((A,v)=>or(A,x+v*1.7,y&&Math.sin(x*.7+v*2)>.5?1:0))},i}function Sy(){const i=new gt,t=Vn[1%Vn.length],e=ei("hanbok",{...t.palette,top:"#d6d3d1",bottom:"#a8a29e"}),n=Pt(new si(.42,.07,6,18).rotateX(Math.PI/2),Wt("#ffffff"),!1);n.position.y=.12,e.head.add(n),i.add(e),i.donkey=da("donkey");const s=Pt(new Et(.9,.18,1),Wt("#b91c1c"));s.position.y=1.32,i.donkey.add(s),i.add(i.donkey);const r=[0,4].map(p=>{const M=Vn[p%Vn.length],y=ei(M.kind,M.palette);return y.visible=!1,i.add(y),y});let o=-99;const[a,c]=$M,l=oe(a,c),h=Pt(new Ft(.08,.1,4.6,6),Wt("#6b4a32"));h.position.set(a+4.5,l+2.3,c);const f=Pt(new Sn(1.1,2.2),new Ke({map:gy("주막","#fafaf9","#1c1917"),side:qe}),!1);f.position.set(a+4.5+.65,l+3.3,c),f.rotation.y=Math.PI/2;const d=Pt(new Et(3.2,.45,2),Wt("#a16207"));d.position.set(a-5,l+.22,c-1.5),i.add(h,f,d);const u=Vn[6%Vn.length],m=ei(u.kind==="robot"?"hanbok":u.kind,{...u.palette,top:"#fef3c7",bottom:"#78716c"});m.position.set(a,l,c),m.rotation.y=Math.PI,i.add(m);let _="lying",g=0;return i.setStage=p=>{if(_=p,n.visible=p!=="lying",e.rotation.set(0,0,0),p==="lying"||p==="bandaged"){const[M,y]=xl,x=oe(M,y);e.position.set(M,x+(p==="lying"?.35:-.25),y),p==="lying"?e.rotation.set(-Math.PI/2,0,.3):e.rotation.y=-.6}p==="inn"&&(e.position.set(d.position.x,l+.1,d.position.z),e.rotation.y=Math.PI,i.donkey.position.set(h.position.x+1.2,l,c+1.5),i.donkey.rotation.y=-Math.PI/2,g=1),i.donkey.visible=p==="riding"||p==="inn"},i.startPassers=()=>o=-1,i.setStage("lying"),i.update=(p,M,y,x)=>{o===-1&&(o=p),r.forEach((A,v)=>{const C=(p-o-v*1.2)/13;if(A.visible=C>0&&C<1,!A.visible)return;const U=444+C*86;A.position.set(-4+v*.8,oe(-4,U),U),A.rotation.y=0,or(A,p,0,4)}),M&&_!=="inn"?(i.donkey.visible=!0,i.donkey.position.set(M[0],oe(M[0],M[1]),M[1]),i.donkey.rotation.y=y,i.donkey.animate(p,x)):i.donkey.animate(p,0),_==="riding"&&(e.position.copy(i.donkey.position).add(new N(0,1.05,0)),e.rotation.set(0,i.donkey.rotation.y,0)),e.animate(p,{speed:0,grounded:!0,emote:g&&Math.sin(p*.7)>.6?1:0,riding:_==="riding"||_==="bandaged"||_==="inn",landed:9}),or(m,p+3,_==="inn"&&Math.sin(p*.5)>.7?1:0)},i}const Rt=i=>document.getElementById(i),vc=matchMedia("(prefers-reduced-motion: reduce)").matches,er=matchMedia("(pointer: coarse)").matches,Js=er||Math.min(innerWidth,innerHeight)<600,na=Rt("d-menu");document.addEventListener("click",i=>{na.open&&!na.contains(i.target)&&(na.open=!1)});function by(){try{const i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}}by()?Ey():(Rt("intro").hidden=!0,Rt("nogl").hidden=!1);function Qs(i,t){try{const e=localStorage.getItem(i);return e?JSON.parse(e):t}catch{return t}}function tr(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}function Ey(){const i=Rt("world"),t=new nv({canvas:i,antialias:!Js,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,Js?1.25:1.75)),t.shadowMap.enabled=!Js,t.shadowMap.type=Wf,t.outputColorSpace=Be;const e=gv(),n=qv(),s=Math.min(8,t.capabilities.getMaxAnisotropy()),r=Gv(e,{anisotropy:s,lowPower:Js}),{scene:o,ground:a,sun:c,hemi:l,sea:h}=r,f=dM(n,{anisotropy:s,lowPower:Js});o.add(f.group);const d=HM();o.add(d);const u=[a,f.ground,f.group.getObjectByName("bridge-deck")],m=new bv(Yv(e,n)),_=new jn(55,1,.3,2e3),g="duduri97-world-visited",p="duduri97-world-char",M="duduri97-world-coins",y="duduri97-world-missions",x=new URLSearchParams(location.hash.slice(1)).get("at"),A=Ce.find(S=>S.key===x);let v=qo(...A?A.door:fv),C=0,U=.36,T=er?17:15,b=null,D=[],L=null,z=!1,B=0,W=!1,G=!1,Z=null,X=Qs(p,"hanbok");X in Vu||(X="hanbok");let it=0,wt=0,Ut=-1,ne=!0;const ee=new Set,J={x:0,y:0},ct=new Set(Qs(g,[]));let Ot=ct.size>=Ce.length;const pt=new Set(Qs(M,[])),Bt=Qs(y,{});let mt=null,It=0,ce=IM,st=null,ot=dc(v.x,v.z),I=-10;const Gt="duduri97-world-mode",ht="duduri97-world-story";let _t=Qs(Gt,"tour")==="story"?"story":"tour";const nt=Qs(ht,[]).filter(S=>Jn.some(P=>P.key===S));let tt=null,lt=[...fr],R="wait",E=0,V=ei(X);o.add(V);const K=kM();K.visible=!1;function rt(S){X=S,tr(p,S),o.remove(V),V=ei(S),o.add(V),V.add(K,j),document.querySelectorAll(".pick-item").forEach(P=>P.setAttribute("aria-checked",String(P.dataset.char===S)))}V.add(K),K.position.set(0,1.25,-.62);const j=new gt;V.add(j);const Ht=ry();Ht.position.set(.55,.55,.25);const bt=cy();bt.position.set(.35,.85,.2);const Lt=My();Lt.position.set(.55,.45,.25);const ue=Zu();ue.position.set(.45,.9,.35);const ft=sy(),Tt=oy(),Vt=ay(),jt=ly(),Dt=hy(),xe=uy(),ae=_y(),de=xy(),F=yy(),vt=Sy();o.add(ft,Tt,Vt,jt,Dt,xe,ae,de,F,vt);let Y=[],et=[],Mt=null,Ct=0;function ie(S,P){S==="creation"&&ae.setDay(P?7:0,!0),S==="noah"&&(Y=[],et=[],de.pairs.forEach((H,Q)=>de.resetPair(Q,P)),de.setRain(!1),de.setRainbow(P,!0)),S==="cana"&&(hr.forEach((H,Q)=>F.setFilled(Q,P)),F.setWine(P),F.setFeast(P)),S==="samaritan"&&(vt.setStage(P?"inn":"lying"),Mt=null)}for(const S of["creation","noah","cana","samaritan"])ie(S,nt.includes(S));nt.includes("bread")&&(Xi.forEach((S,P)=>Tt.setShared(P,!0)),Tt.setBaskets(!0)),nt.includes("sheep")&&Vt.setLostAt("fold"),nt.includes("home")&&(Dt.visible=!0,R="feast");const Ve=_s.map(S=>{const P=Vn[S.look],H=ei(P.kind,P.palette);return H.position.set(S.x,oe(S.x,S.z),S.z),H.rotation.y=S.heading,o.add(H),H}),mn=_s.map(S=>{const P=document.createElement("div");return P.className="lm-label npc",P.innerHTML=`<b>💬</b>${S.name}`,Rt("labels").appendChild(P),P});let te=null,tn=vM.map(([S,P,H],Q)=>mM(Q,S,P,H));const qn=tn.map((S,P)=>{const H=DM(["#4f46e5","#0d9488","#e11d48","#d97706"][P%4]);return o.add(H),H});let Le=null,As=0;const Dn=yM(n,(S,P)=>!ro(S,P,m)),ts=NM(Dn);o.add(ts.mesh);const Rs=zM();o.add(Rs);const wr=BM();o.add(wr);const es=OM();o.add(es),Bt.lanterns&&n.lanterns.forEach((S,P)=>f.setLantern(P,!0));const Tr=Ce.map(S=>{const P=document.createElement("div");return P.className="lm-label",P.innerHTML=`<b>${S.no}</b>${S.place} <small>${S.name}</small>`,Rt("labels").appendChild(P),P});function On(){if(Rt("quest-count").textContent=`${ct.size}/${Ce.length}`,Rt("quest-list").innerHTML=Ce.map(S=>`<li class="${ct.has(S.key)?"done":""}"><button type="button" data-go="${S.key}"><span class="n">${ct.has(S.key)?"✓":S.no}</span>${S.emoji} ${S.place}<span class="go">${ct.has(S.key)?"봤어요":"가기 →"}</span></button></li>`).join(""),Tr.forEach((S,P)=>S.classList.toggle("done",ct.has(Ce[P].key))),Rt("mode-switch").textContent=_t==="story"?"🗺️ 미니 미션":"📖 이야기 여정",_t==="story")Rt("side-title").textContent="📖 이야기 여정",Rt("side-count").textContent=`${nt.length}/${Jn.length}`,Rt("side-list").innerHTML=Jn.map(S=>{const P=(tt==null?void 0:tt.key)===S.key,H=nt.includes(S.key),Q=Ml(S.key,nt),yt=P?"진행 중":H?S.motif:Q?"시작점 →":"🔒";return`<li class="story ${P?"now":""} ${H?"done":""} ${Q?"":"locked"}"><button type="button" data-chapter="${S.key}" ${Q?"":"disabled"}>${H?"✓":S.emoji} ${Wi(S)} ${S.title}<span class="stars">${yt}</span></button></li>`}).join("");else{const S=Hn.filter(P=>Bt[P.key]).length;Rt("side-title").textContent="미니 미션",Rt("side-count").textContent=`${S}/${Hn.length}`,Rt("side-list").innerHTML=Hn.map(P=>{const H=(mt==null?void 0:mt.key)===P.key,Q=Bt[P.key]?"★".repeat(Bt[P.key])+"☆".repeat(3-Bt[P.key]):"";return`<li class="${H?"now":""}"><button type="button" data-mission="${P.key}">${P.emoji} ${P.title}<span class="stars">${H?"진행 중":Q||"시작점 →"}</span></button></li>`}).join("")}Rt("coin-count").textContent=`🪙 ${pt.size}/${Yr}`}Rt("quest-list").addEventListener("click",S=>{const P=S.target.closest("button[data-go]");P&&Ar(P.dataset.go)}),Rt("side-list").addEventListener("click",S=>{const P=S.target.closest("button[data-chapter]");if(P&&!tt){const yt=fi(P.dataset.chapter);ns(yt.start[0],yt.start[1],`${yt.emoji} ${Wi(yt)} ${yt.title}`);return}const H=S.target.closest("button[data-mission]");if(!H||mt)return;const Q=Hn.find(yt=>yt.key===H.dataset.mission);ns(Q.start[0],Q.start[1],`${Q.emoji} ${Q.title}`)});function Cs(S){S!==_t&&(mt&&Ee(),tt&&Re(!1),_t=S,tr(Gt,S),document.querySelectorAll(".mode-item").forEach(P=>P.setAttribute("aria-checked",String(P.dataset.mode===S))),L=null,S==="story"&&Ps(),On())}function Ps(){const S=JM(nt);if(!S)return;const P=fi(S);L={x:P.start[0],z:P.start[1],label:`${P.emoji} ${Wi(P)} ${P.title}`}}Rt("mode-switch").addEventListener("click",()=>{Cs(_t==="story"?"tour":"story"),Rt("intro").hidden&&(_t==="story"?w("story","이야기 여정","📖 여덟 장면을 걸어요","보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요."):Ge("🗺️ 미니 미션으로 바꿨어요",1500),i.focus())}),Rt("quest").addEventListener("click",S=>{innerWidth<=760&&!S.target.closest("button")&&Rt("quest").classList.toggle("open")});function Is(S,P){return Pf(v.x,v.z,S,P)}function Ea(S,P){return Ni(S,P)>0||P>60}function Ar(S){const P=Ce.find(H=>H.key===S);P&&(Le!==null&&St(),D=Ea(v.x,v.z)?[...Pf(v.x,v.z,0,24),...Af(0,24,S)]:Af(v.x,v.z,S),b=D.shift()??null,L={x:P.door[0],z:P.door[1],label:`${P.emoji} ${P.place}`},z=!0,B=0,i.focus())}function ns(S,P,H){Le!==null&&St(),D=Is(S,P),b=D.shift()??null,L={x:S,z:P,label:H},z=!0,B=0,i.focus()}function Ge(S,P=3500){const H=Rt("toast");H.textContent=S,H.hidden=!1,clearTimeout(H._h),H._h=window.setTimeout(()=>H.hidden=!0,P)}let ho=0;function w(S,P,H,Q="",yt=2900){const at=Rt("banner");at.className=`banner ${S}`,Rt("banner-kicker").textContent=P,Rt("banner-title").textContent=H,Rt("banner-sub").textContent=Q,at.hidden=!0,at.offsetWidth,at.hidden=!1,clearTimeout(ho),ho=window.setTimeout(()=>at.hidden=!0,yt)}function O(S){var Q;const P=Rt("card");if(!S){P.hidden=!0,P.innerHTML="";return}const H=S.href.includes("duduri97.github.io");P.innerHTML=`
      <div class="card-top"><span class="emoji" aria-hidden="true">${S.emoji}</span><div><span class="d-label">${S.no} · ${S.place}</span><h2>${S.name}</h2></div></div>
      <p>${S.line}</p>
      <span class="stat">${S.stat}</span>
      <div class="actions">
        <a class="btn-primary" href="${S.href}" target="_blank" rel="noreferrer" data-open>${H?"데모 열기 ↗":"저장소 열기 ↗"}</a>
        ${H?`<a class="btn-ghost" href="https://github.com/duduri97/${S.repo}" target="_blank" rel="noreferrer">GitHub</a>`:""}
      </div>
      ${er?"":'<span class="hint"><kbd>Enter</kbd> 로 열기 · 계속 걸으면 닫혀요</span>'}`,P.hidden=!1,L&&Math.hypot(L.x-S.door[0],L.z-S.door[1])<2&&(L=null),ct.has(S.key)||(ct.add(S.key),tr(g,[...ct]),On(),(Q=window.portalBeacon)==null||Q.trackAction(),!Ot&&ct.size>=Ce.length?(Ot=!0,Ge("🎉 프로젝트 5곳을 모두 둘러봤어요! 고마워요.",5e3)):Ge(`${S.emoji} ${S.place} 발견! (${ct.size}/${Ce.length})`,2200))}function q(S){te={npc:S,line:0},Rt("talk-name").textContent=S.name,Rt("talk-line").textContent=S.lines[0],Rt("talk").hidden=!1,Rt("card").hidden=!0}function $(){if(te){if(te.line+=1,te.line>=te.npc.lines.length)return k();Rt("talk-line").textContent=te.npc.lines[te.line]}}function k(){te=null,Rt("talk").hidden=!0,Z&&(Rt("card").hidden=!1)}function dt(S){Le=S.id,b=null,D=[],it=0,v={...v,x:S.x,z:S.z,y:S.y,vy:0,grounded:!0,heading:S.heading},C=S.heading+Math.PI,Ge("🛴 스쿠터 탑승! W 가속 · S 브레이크 · A/D 방향 · H 경적",2600)}function St(){if(Le===null)return;const S=tn[Le];tn[Le]={...S,speed:0};const[P,H]=xM(S,m);v=qo(P,H),v.heading=S.heading,Le=null}function Nt(){if(te)return{label:"다음",run:$};if(tt){const S=Le===null?ny(tt,v.x,v.z):null;if(S)return{label:S,run:()=>Cn(!0)}}else if(_t==="story"&&!mt&&Le===null){const S=QM(v.x,v.z,nt);if(S)return{label:`${S.emoji} ${Wi(S)} 시작`,run:()=>cn(S.key)}}if(!mt&&!tt&&_t==="tour"){const S=PM(v.x,v.z);if(S)return{label:`${S.emoji} ${S.title} 시작`,run:()=>be(S.key)}}if(Le===null){const S=$v(v.x,v.z);if(S)return{label:`💬 ${S.name}`,run:()=>q(S)};const P=_M(tn,v.x,v.z);return P?{label:"🛴 타기",run:()=>dt(P)}:null}return{label:"내리기",run:St}}function zt(){var S;(S=Nt())==null||S.run()}let Xt=null;function se(){try{Xt??(Xt=new AudioContext);const S=Xt.currentTime;for(const[P,H]of[[660,0],[880,.14]]){const Q=Xt.createOscillator(),yt=Xt.createGain();Q.type="square",Q.frequency.value=P,yt.gain.setValueAtTime(1e-4,S+H),yt.gain.exponentialRampToValueAtTime(.05,S+H+.02),yt.gain.exponentialRampToValueAtTime(1e-4,S+H+.12),Q.connect(yt).connect(Xt.destination),Q.start(S+H),Q.stop(S+H+.13)}}catch{}Ge("빵빵! 🛴",900)}function qt(S){Le===null&&(it=S,wt=It+(S===2?3.2:2))}function be(S){const P=Hn.find(H=>H.key===S);mt=AM(S,It),L=null,b=null,D=[],S==="delivery"&&(K.visible=!0),S==="lanterns"&&(n.lanterns.forEach((H,Q)=>f.setLantern(Q,!1)),_c(ce).night<.6&&(st=LM(ce)+Kn*.06,Ge("🌇 해가 지는 중이에요…",2200))),w("start","MISSION",`${P.emoji} ${P.title}`,P.brief),On(),ke()}function Ee(){(mt==null?void 0:mt.key)==="delivery"&&(K.visible=!1),(mt==null?void 0:mt.key)==="lanterns"&&!Bt.lanterns&&n.lanterns.forEach((S,P)=>f.setLantern(P,!1)),(mt==null?void 0:mt.key)==="lanterns"&&Bt.lanterns&&n.lanterns.forEach((S,P)=>f.setLantern(P,!0)),mt=null,On(),ke()}function ke(){const S=Rt("run");if(S.classList.toggle("story",!!tt),tt){const H=fi(tt.key);S.hidden=!1,S.innerHTML=`<span>${H.emoji} ${Wi(H)} ${H.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">그만두기</button>`,Rt("run-p").textContent=zi(),Rt("run-stop").addEventListener("click",()=>{Ge("이야기를 멈췄어요. 보라색 표시에서 다시 시작할 수 있어요.",2200),Re(!1),i.focus()});return}if(!mt){S.hidden=!0,S.innerHTML="";return}const P=Hn.find(H=>H.key===mt.key);S.hidden=!1,S.innerHTML=`<span>${P.emoji} ${P.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">그만두기</button>`,Rt("run-stop").addEventListener("click",()=>{Ge("미션을 멈췄어요.",1500),Ee(),i.focus()})}function We(){var le;if(!mt)return;const S=Hn.find(Yt=>Yt.key===mt.key),P=new Set(mt.done),H=CM(mt,n,v.x,v.z,It),Q=It-mt.startedAt,yt=Rt("run-t");if(yt){const Yt=S.limit?Math.max(0,S.limit-Q):Q;yt.textContent=`${Math.floor(Yt/60)}:${String(Math.floor(Yt%60)).padStart(2,"0")}`,yt.classList.toggle("low",!!S.limit&&Yt<15)}const at=Rt("run-p");if(at&&(at.textContent=mt.key==="delivery"?"→ 전망대":`${mt.done.size}/${mt.key==="errors"?5:n.lanterns.length}`),mt.key==="lanterns")for(const Yt of mt.done)P.has(Yt)||f.setLantern(Yt,!0);if(H)if(H.kind==="progress")Ge(mt.key==="errors"?`🧩 꼬인 도형을 고쳤어요 (${H.done}/${H.total})`:`🏮 청사초롱을 켰어요 (${H.done}/${H.total})`,1600);else if(H.kind==="success"){const Yt=Bt[H.key]??0;Bt[H.key]=Math.max(Yt,H.stars),tr(y,Bt),w("ok","MISSION CLEAR",`${"★".repeat(H.stars)}${"☆".repeat(3-H.stars)}`,`${S.title} 성공! ${Math.round(H.seconds)}초`),(le=window.portalBeacon)==null||le.trackAction(),Ee()}else w("fail","MISSION FAILED","아쉬워요!",`${H.reason}. 시작점에서 다시 도전해요.`),Ee()}function Ae(){j.remove(Ht,bt,Lt,ue),Vt.lost.parent===j&&Vt.setLostAt(nt.includes("sheep")?"fold":"hill")}function Zt(S){if(S==="sea")uc(!1),ft.setOpen(!1);else if(S==="bread"){const P=nt.includes("bread");Xi.forEach((H,Q)=>Tt.setShared(Q,P)),Tt.setBaskets(P)}else if(S==="sheep")Vt.setLostAt(nt.includes("sheep")?"fold":"hill");else if(S!=="home")ie(S,nt.includes(S));else{const P=nt.includes("home");Dt.visible=P,R=P?"feast":"wait",lt=[...fr]}}function cn(S){var Q;const P=fi(S);Le!==null&&St(),tt=ty(S,It),L=null,b=null,D=[],Zt(S),S==="bread"&&(Xi.forEach((yt,at)=>Tt.setShared(at,!1)),Tt.setBaskets(!1),j.add(Ht)),S==="sheep"&&(Vt.setLostAt("hill"),j.add(bt)),(S==="creation"||S==="cana")&&ie(S,!1),S==="noah"&&(ie("noah",!1),de.setRain(!0)),S==="samaritan"&&(ie("samaritan",!1),Mt=[v.x-1.6,v.z-1.6],vt.startPassers()),S==="home"&&(Dt.visible=!1,R="wait",lt=[...fr]);const H=_c(ce);P.time==="night"&&H.night<.6?(st=$o(ce,.86,Kn),Ge("🌙 밤이 되는 중이에요…",2200)):P.time==="dusk"&&!(H.dusk>.4&&H.phase>.5)?(st=$o(ce,.73,Kn),Ge("🌇 해가 지는 중이에요…",2200)):P.time==="before-dawn"&&!(H.phase>.05&&H.phase<.18)&&(st=$o(ce,.1,Kn),Ge("🌌 새벽이 오기 전, 어두운 밤이에요…",2200)),E=It+1.5,w("story",`${Wi(P)} · 이야기 여정`,`${P.emoji} ${P.title}`,P.intro,4200),(Q=window.portalBeacon)==null||Q.trackAction(),On(),ke()}function Re(S){if(!tt)return;const P=tt.key;tt=null,Ae(),S||Zt(P),On(),ke()}function Un(S){try{Xt??(Xt=new AudioContext);const P=Xt.currentTime,H=Xt.createOscillator(),Q=Xt.createGain();H.type="sawtooth",H.frequency.setValueAtTime(520,P),H.frequency.linearRampToValueAtTime(430,P+.45);const yt=Xt.createOscillator(),at=Xt.createGain();yt.frequency.value=22,at.gain.value=30,yt.connect(at).connect(H.frequency),Q.gain.setValueAtTime(1e-4,P),Q.gain.exponentialRampToValueAtTime(Math.max(2e-4,.05*S),P+.05),Q.gain.exponentialRampToValueAtTime(1e-4,P+.5),H.connect(Q).connect(Xt.destination),H.start(P),yt.start(P),H.stop(P+.52),yt.stop(P+.52)}catch{}}function bi(){if(!tt)return null;const S=jr(tt);return S.hidden?null:S.targets.includes("father")?lt:Ff(tt,v.x,v.z)}function gn(){const S=Jn.filter(P=>Ml(P.key,nt)&&!nt.includes(P.key)).map(P=>P.key);return new Set(S.length?S:Jn.map(P=>P.key))}function zi(){if(!tt)return"";const S=jr(tt);if(tt.key==="sheep"&&tt.step===0){const P=Of(Math.hypot(rr[0]-v.x,rr[1]-v.z));return P>.88?"바로 옆이에요!":P>.7?"메에— 아주 가까워요":P>.45?"메에— 소리가 커져요":P>.2?"메에… 멀리서 들려요":"소리가 안 들려요"}if(tt.key==="creation")return`${S.hint} (${tt.done.size}/7일)`;if(tt.key==="noah"&&tt.step===0)return`${S.hint} (${tt.done.size}/7쌍)`;if(tt.key==="cana"&&tt.step<6){const P=Math.floor(tt.step/2)*2+(tt.step%2===1?tt.done.size:0);return`${S.hint} · 항아리 ${P}/6`}return tt.key==="bread"&&tt.step===0?`${S.hint} (${tt.done.size}/${S.targets.length}) · 떡 5 · 물고기 2`:S.hint}function ze(S){var H;const P=fi(S.key);switch(S.effect){case"create":case"rest":{const Q=S.kind==="step"?S.done:7;ae.setDay(Q),Q===1&&(st=$o(ce,.3,Kn));const yt=[["💡 빛이 생겼어요","깜깜한 어둠 속에 첫 빛이 비쳐요"],["☁️ 하늘과 물","위로는 구름, 아래로는 물이 나뉘어요"],["🌱 땅과 풀과 나무","분수 둘레에 풀꽃과 나무가 자라요"],["☀️ 해와 달","낮과 밤을 비출 빛이 걸렸어요"],["🐟 물고기와 새","물에는 물고기, 하늘에는 새가 날아요"],["🐄 들짐승과 사람","동물들이 모이고, 사람도 함께 있어요"]];Q<7?w("story",`${["첫","둘","셋","넷","다섯","여섯"][Q-1]}째 날`,yt[Q-1][0],yt[Q-1][1],2400):qt(1);break}case"gather":{const Q=Zr.findIndex(yt=>yt===S.at);if(Q>=0&&!Y.includes(Q)){Y.push(Q);const yt=de.pairs[Q].position;et.push([yt.x,yt.z]),Ge(`🐾 ${dy[Yu[Q]]} 한 쌍이 따라와요 (${Y.length}/${Zr.length})`,2e3)}Y.length===Zr.length&&w("story","노아의 방주","🐾 일곱 쌍이 다 모였어요","서쪽 바닷가의 방주로 데려가요.",2800);break}case"rainbow":Y.forEach(Q=>de.resetPair(Q,!0)),Y=[],et=[],de.setRain(!1),de.setRainbow(!0);break;case"draw":j.add(Lt),Ge("🪣 물을 길었어요",1400);break;case"pour":case"wine":{const Q=hr.findIndex(yt=>yt===S.at);Q>=0&&F.setFilled(Q,!0),(S.effect==="wine"||S.kind==="step"&&S.done===S.total)&&j.remove(Lt),S.effect==="wine"&&(F.setWine(!0),j.add(ue),w("story","가나의 혼인잔치","🍷 물이 포도주가 되었어요","한 잔 떠서 잔치를 맡은 이에게 가져가요."));break}case"wedding":j.remove(ue),F.setFeast(!0);break;case"bandage":vt.setStage("bandaged"),Ge("🩹 상처를 씻고 싸맸어요",1800);break;case"mount":vt.setStage("riding"),Ge("🫏 나그네를 나귀에 태웠어요. 천천히 걸어요",2400);break;case"inn":vt.setStage("inn"),Mt=null;break;case"sea-open":uc(!0),ft.setOpen(!0),w("story","홍해를 건너다","🌊 바다가 갈라졌어요!","양옆에 물이 벽처럼 섰어요. 마른 땅을 밟고 건너요.");break;case"sea-close":uc(!1),ft.setOpen(!1);break;case"share":{let Q=0;Xi.forEach(([yt,at],le)=>{Math.hypot(yt-v.x,at-v.z)<Math.hypot(Xi[Q][0]-v.x,Xi[Q][1]-v.z)&&(Q=le)}),Tt.setShared(Q,!0),S.kind==="step"&&Ge(`🍞 나눴어요 (${S.done}/${S.total}) · 바구니는 그대로 떡 5개, 물고기 2마리`,2200);break}case"baskets":Tt.setBaskets(!0),j.remove(Ht);break;case"carry":j.add(Vt.lost),Vt.lost.position.set(0,1.55,-.35),Vt.lost.rotation.set(0,Math.PI/2,0),Vt.lost.scale.setScalar(.62),Un(1),w("story","잃은 양 한 마리","🐑 찾았다!","어깨에 메고 우리로 돌아가요.");break;case"fold":j.remove(bt),Vt.setLostAt("fold");break;case"father-run":R="run",Ge("🏮 저 멀리 대문에서 누군가 달려와요",2600);break;case"embrace":R="walk",qt(1),w("story","돌아온 아들","🤗 아버지가 꼭 안아 줘요",'"어서 오너라. 잔치를 열자꾸나."');break;case"feast":R="feast",Dt.visible=!0,n.lanterns.forEach((Q,yt)=>f.setLantern(yt,!0));break}if(S.kind==="done"){nt.includes(S.key)||nt.push(S.key),tr(ht,nt),Re(!0);const Q=nt.length>=Jn.length;w("ok",`${Wi(P)} 끝 · 모티브: ${P.motif}`,`${P.emoji} ${P.title}`,P.outro,5200),(H=window.portalBeacon)==null||H.trackAction(),Q?window.setTimeout(()=>Ge("📖 처음 이레부터 잔치까지, 이야기 여정을 모두 마쳤어요. 함께 걸어 줘서 고마워요!",6e3),5400):Ps()}}function Cn(S=!1){if(!tt)return;const P=ey(tt,v.x,v.z,It,{act:S,father:lt});if(P&&ze(P),!tt)return;const H=Rt("run-p");H&&(H.textContent=zi());const Q=Rt("run-t");if(Q){const yt=It-tt.startedAt;Q.textContent=`${Math.floor(yt/60)}:${String(Math.floor(yt%60)).padStart(2,"0")}`}if(tt.key==="sheep"&&tt.step===0&&It>E){const yt=Of(Math.hypot(rr[0]-v.x,rr[1]-v.z));E=It+2.6-yt*1.4,yt>.15&&Un(yt*yt)}}const Pn={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",KeyQ:"q",KeyZ:"q",KeyC:"c"};addEventListener("keydown",S=>{var H;if(Rt("intro").hidden===!1||S.target.closest("input, textarea, summary, a, button")&&S.code!=="Escape"&&(S.code==="Space"||S.code==="Enter")||!Rt("bigmap").hidden&&S.code!=="KeyM"&&S.code!=="Escape")return;const P=Pn[S.code];P?(ee.add(P),P!=="q"&&P!=="c"&&(b=null,D=[],it&&(it=0)),S.preventDefault()):S.code==="Space"?(G=!0,S.preventDefault()):S.code==="KeyE"&&!S.repeat?zt():S.code==="KeyH"&&!S.repeat?se():S.code==="Digit1"&&!S.repeat?qt(1):S.code==="Digit2"&&!S.repeat?qt(2):S.code==="KeyM"&&!S.repeat?Ls():S.code==="KeyR"&&!S.repeat?(W=!W,Rt("btn-run").setAttribute("aria-pressed",String(W)),Ge(W?"🏃 달리기 켜짐":"🚶 걷기",1200)):S.code==="Enter"&&Z?(H=Rt("card").querySelector("[data-open]"))==null||H.click():S.code==="Escape"&&(na.open=!1,Rt("bigmap").hidden||Ls(!1),te&&k()),S.shiftKey&&ee.add("shift")}),addEventListener("keyup",S=>{const P=Pn[S.code];P&&ee.delete(P),S.shiftKey||ee.delete("shift")}),addEventListener("blur",()=>ee.clear());const _n=new Yh;let De=null,is=!1;if(i.addEventListener("pointerdown",S=>{i.setPointerCapture(S.pointerId),De={id:S.pointerId,x:S.clientX,y:S.clientY,moved:!1}}),i.addEventListener("pointermove",S=>{if(!De||De.id!==S.pointerId)return;const P=S.clientX-De.x,H=S.clientY-De.y;!De.moved&&Math.hypot(P,H)<5||(De.moved=!0,is=!0,i.classList.add("dragging"),C-=P*.006,U=Math.min(1.25,Math.max(.08,U+H*.004)),De.x=S.clientX,De.y=S.clientY)}),i.addEventListener("pointerup",S=>{if(!De||De.id!==S.pointerId)return;const P=!De.moved;if(De=null,is=!1,i.classList.remove("dragging"),!P||Le!==null)return;const H=i.getBoundingClientRect();_n.setFromCamera(new ut((S.clientX-H.left)/H.width*2-1,-((S.clientY-H.top)/H.height)*2+1),_);const Q=_n.intersectObjects(u,!1)[0];Q&&(D=[],b=[Q.point.x,Q.point.z],z=!1,B=0)}),i.addEventListener("wheel",S=>{S.preventDefault(),T=Math.min(40,Math.max(5,T*(1+Math.sign(S.deltaY)*.1)))},{passive:!1}),er){document.querySelector(".intro-keys").innerHTML="<li>왼쪽 원으로 이동</li><li>노란 버튼: 타기·대화</li><li>끌어서 시점</li><li>지도 눌러 크게</li>";const S=Rt("joy"),P=Rt("joy-knob");let H=null;const Q=at=>{const le=S.getBoundingClientRect();let Yt=(at.clientX-(le.left+le.width/2))/(le.width/2),$e=(at.clientY-(le.top+le.height/2))/(le.height/2);const Fe=Math.hypot(Yt,$e);Fe>1&&(Yt/=Fe,$e/=Fe),J.x=Yt,J.y=-$e,P.style.transform=`translate(${Yt*34}px, ${$e*34}px)`,b=null,it=0};S.addEventListener("pointerdown",at=>{H=at.pointerId,S.setPointerCapture(at.pointerId),Q(at)}),S.addEventListener("pointermove",at=>at.pointerId===H&&Q(at));const yt=()=>{H=null,J.x=J.y=0,P.style.transform=""};S.addEventListener("pointerup",yt),S.addEventListener("pointercancel",yt),Rt("btn-jump").addEventListener("click",()=>Le!==null?se():G=!0),Rt("btn-run").addEventListener("click",()=>{W=!W,Rt("btn-run").setAttribute("aria-pressed",String(W))}),Rt("btn-act").addEventListener("click",zt),Rt("btn-emote").addEventListener("click",()=>qt(it===1?2:1))}const $n=-580,fo=-580,jl=1160,ju=1450,He=Js?1:1.4,ss=document.createElement("canvas");ss.width=Math.round(jl*He),ss.height=Math.round(ju*He),(function(){const P=ss.getContext("2d"),H=at=>(at-$n)*He,Q=at=>(at-fo)*He;P.fillStyle="#9ed8e6",P.fillRect(0,0,ss.width,ss.height);const yt=(at,le,Yt,$e)=>{P.beginPath();for(let Fe=0;Fe<=160;Fe++){const en=Fe/160*Math.PI*2,ri=Yt(en)-$e,oi=at+ri*Math.cos(en),ln=le-ri*Math.sin(en);Fe?P.lineTo(H(oi),Q(ln)):P.moveTo(H(oi),Q(ln))}P.closePath()};for(const[at,le]of[[0,"#efe0bd"],[8,"#cfe7b5"]])yt(0,0,Yt=>co(Yt)/Nn,at),P.fillStyle=le,P.fill(),yt(An.x,An.z,Gl,at),P.fillStyle=le,P.fill();P.fillStyle="#bfe0a2";for(const at of e.parks)P.fillRect(H(at.x-at.hx),Q(at.z-at.hz),at.hx*2*He,at.hz*2*He);P.strokeStyle="#ffffff";for(const at of e.roads)P.lineWidth=Math.max(2,at.width*He),P.beginPath(),at.horizontal?(P.moveTo(H(at.from),Q(at.at)),P.lineTo(H(at.to),Q(at.at))):(P.moveTo(H(at.at),Q(at.from)),P.lineTo(H(at.at),Q(at.to))),P.stroke();P.fillStyle="rgba(113, 113, 122, 0.4)";for(const at of e.buildings)P.fillRect(H(at.x-at.hx),Q(at.z-at.hz),at.hx*2*He,at.hz*2*He);P.strokeStyle="#f8f5ee",P.lineCap="round",P.lineWidth=4*He;for(const at of Ce)P.beginPath(),P.moveTo(H(0),Q(0)),P.lineTo(H(at.door[0]),Q(at.door[1])),P.stroke();P.lineWidth=6*He,P.beginPath(),P.moveTo(H(0),Q(0)),P.lineTo(H(0),Q($t.z0)),P.stroke(),P.fillStyle="#d6cdbb",P.fillRect(H($t.x-$t.half),Q($t.z0),$t.half*2*He,($t.z1-$t.z0)*He),P.beginPath(),P.arc(H(0),Q(0),vi*He,0,Math.PI*2),P.fillStyle="#f8f5ee",P.fill(),P.strokeStyle="#e2cfa8";for(const at of n.lanes)P.lineWidth=at.width*He,P.beginPath(),P.moveTo(H(at.a[0]),Q(at.a[1])),P.lineTo(H(at.b[0]),Q(at.b[1])),P.stroke();P.fillStyle="#4b5563";for(const at of n.houses)P.fillRect(H(at.x-at.hx),Q(at.z-at.hz),at.hx*2*He,at.hz*2*He);P.fillStyle="#6fb7c4",P.beginPath(),P.ellipse(H(Ie.x),Q(Ie.z),Ie.rx*He,Ie.rz*He,0,0,Math.PI*2),P.fill(),P.fillStyle="#b4432f",P.fillRect(H(n.pavilion.x-4),Q(n.pavilion.z-4),8*He,8*He)})();const wa=Rt("minimap"),kt=wa.getContext("2d"),rs=120;function Ku(){if(mt){const S=Nf(mt,n,v.x,v.z);if(S)return{pts:Is(S[0],S[1]),label:""}}if(tt){const S=bi();return S?{pts:tt.key==="sea"?[S]:Is(S[0],S[1]),label:""}:null}return L?b?{pts:[b,...D],label:L.label}:{pts:Is(L.x,L.z),label:L.label}:null}function Ju(){const S=wa.width,P=S/2/rs,H=Math.cos(C),Q=Math.sin(C),yt=(Qt,Ye)=>{const xt=(Qt-v.x)*P,re=(Ye-v.z)*P;return[S/2+xt*H-re*Q,S/2+xt*Q+re*H]},at=([Qt,Ye],xt)=>{const re=Qt-S/2,pe=Ye-S/2,Oe=Math.hypot(re,pe),nn=S/2-xt;return Oe>nn?[S/2+re/Oe*nn,S/2+pe/Oe*nn]:[Qt,Ye]};kt.setTransform(1,0,0,1,0,0),kt.fillStyle="#9ed8e6",kt.fillRect(0,0,S,S),kt.save(),kt.translate(S/2,S/2),kt.rotate(C),kt.scale(P/He,P/He),kt.translate(-(v.x-$n)*He,-(v.z-fo)*He),kt.drawImage(ss,0,0),kt.restore();const le=Ku();if(le){const Qt=[yt(v.x,v.z),...le.pts.map(([xt,re])=>yt(xt,re))];for(const[xt,re]of[[9,"rgba(66, 32, 6, 0.55)"],[5,"#facc15"]])kt.lineWidth=xt,kt.strokeStyle=re,kt.lineJoin="round",kt.lineCap="round",kt.beginPath(),Qt.forEach(([pe,Oe],nn)=>nn?kt.lineTo(pe,Oe):kt.moveTo(pe,Oe)),kt.stroke();const Ye=at(Qt[Qt.length-1],14);kt.beginPath(),kt.arc(Ye[0],Ye[1],9,0,Math.PI*2),kt.fillStyle="#facc15",kt.fill(),kt.lineWidth=3,kt.strokeStyle="#422006",kt.stroke()}kt.fillStyle="#eab308",Dn.forEach((Qt,Ye)=>{if(pt.has(Ye)||Math.hypot(Qt.x-v.x,Qt.z-v.z)>rs)return;const[xt,re]=yt(Qt.x,Qt.z);kt.beginPath(),kt.arc(xt,re,4.5,0,Math.PI*2),kt.fill()});for(const Qt of tn){if(Qt.id===Le||Math.hypot(Qt.x-v.x,Qt.z-v.z)>rs)continue;const[Ye,xt]=yt(Qt.x,Qt.z);kt.fillStyle="#0d9488",kt.fillRect(Ye-5,xt-5,10,10)}for(const Qt of _s){if(Math.hypot(Qt.x-v.x,Qt.z-v.z)>rs)continue;const[Ye,xt]=yt(Qt.x,Qt.z);kt.beginPath(),kt.arc(Ye,xt,5,0,Math.PI*2),kt.fillStyle="#ffffff",kt.fill(),kt.lineWidth=2.5,kt.strokeStyle="#7c3aed",kt.stroke()}const Yt=(Qt,Ye,xt,re=16)=>{kt.beginPath(),kt.arc(Qt[0],Qt[1],re,0,Math.PI*2),kt.fillStyle=Ye,kt.fill(),kt.lineWidth=3,kt.strokeStyle="#ffffff",kt.stroke(),kt.fillStyle="#ffffff",kt.font=`bold ${re+1}px sans-serif`,kt.textAlign="center",kt.textBaseline="middle",kt.fillText(xt,Qt[0],Qt[1]+1)};if(!mt&&_t==="tour")for(const Qt of Hn)Math.hypot(Qt.start[0]-v.x,Qt.start[1]-v.z)<rs*1.6&&Yt(at(yt(...Qt.start),18),"#eab308",Qt.emoji,13);if(!tt&&_t==="story")for(const Qt of gn()){const Ye=fi(Qt);Math.hypot(Ye.start[0]-v.x,Ye.start[1]-v.z)<rs*2.5&&Yt(at(yt(...Ye.start),18),"#7c3aed",Ye.emoji,13)}(tt==null?void 0:tt.key)==="home"&&R!=="wait"&&Yt(at(yt(...lt),14),"#78716c","🏠",10);for(const Qt of Ce)Yt(at(yt(Qt.x,Qt.z),20),ct.has(Qt.key)?"#059669":"#4f46e5",String(Qt.no));const $e=at(yt(v.x,v.z-rs*3),13),Fe=Rt("map-n");Fe.style.left=`${$e[0]/S*100}%`,Fe.style.top=`${$e[1]/S*100}%`;const en=Math.sin(v.heading),ri=Math.cos(v.heading),oi=en*H-ri*Q,ln=en*Q+ri*H;kt.save(),kt.translate(S/2,S/2),kt.rotate(Math.atan2(oi,-ln)),kt.beginPath(),kt.moveTo(0,-17),kt.lineTo(12,12),kt.lineTo(0,6),kt.lineTo(-12,12),kt.closePath(),kt.fillStyle=Le!==null?"#0d9488":"#18181b",kt.fill(),kt.strokeStyle="#ffffff",kt.lineWidth=3,kt.stroke(),kt.restore()}wa.addEventListener("click",()=>Ls(!0));const Fi=Rt("bigmap-canvas"),Xe=Fi.getContext("2d"),uo=Fi.width/jl,Ei=(S,P)=>[(S-$n)*uo,(P-fo)*uo];function Qu(){Xe.drawImage(ss,0,0,Fi.width,Fi.height),Xe.font="700 16px Pretendard, sans-serif",Xe.textAlign="center",Xe.fillStyle="rgba(24, 24, 27, 0.75)";const[S,P]=Ei(An.x+95,An.z-150);Xe.fillText("🏯 한옥 마을",S,P);const[H,Q]=Ei($t.x+30,($t.z0+$t.z1)/2);Xe.fillText("돌다리",H,Q);const yt=(Yt,$e,Fe,en)=>{Xe.beginPath(),Xe.arc(Yt[0],Yt[1],en,0,Math.PI*2),Xe.fillStyle=$e,Xe.fill(),Xe.lineWidth=3,Xe.strokeStyle="#fff",Xe.stroke(),Xe.fillStyle="#fff",Xe.font=`bold ${en}px sans-serif`,Xe.textBaseline="middle",Xe.fillText(Fe,Yt[0],Yt[1]+1)};if(_t==="tour")for(const Yt of Hn)yt(Ei(...Yt.start),"#eab308",Yt.emoji,15);else for(const Yt of gn())yt(Ei(...fi(Yt).start),"#7c3aed",fi(Yt).emoji,15);for(const Yt of Ce)yt(Ei(Yt.x,Yt.z),ct.has(Yt.key)?"#059669":"#4f46e5",String(Yt.no),15);const[at,le]=Ei(v.x,v.z);Xe.beginPath(),Xe.arc(at,le,8,0,Math.PI*2),Xe.fillStyle="#18181b",Xe.fill(),Xe.lineWidth=3,Xe.strokeStyle="#facc15",Xe.stroke()}function Ls(S=Rt("bigmap").hidden){Rt("bigmap").hidden=!S,S?Qu():i.focus()}Rt("bigmap-close").addEventListener("click",()=>Ls(!1)),Rt("bigmap").addEventListener("click",S=>{S.target===Rt("bigmap")&&Ls(!1)}),Fi.addEventListener("click",S=>{const P=Fi.getBoundingClientRect(),H=(S.clientX-P.left)/P.width*Fi.width,Q=(S.clientY-P.top)/P.height*Fi.height;Ls(!1);for(const le of Ce){const[Yt,$e]=Ei(le.x,le.z);if(Math.hypot(H-Yt,Q-$e)<22)return Ar(le.key)}if(_t==="story")for(const le of gn()){const Yt=fi(le),[$e,Fe]=Ei(...Yt.start);if(Math.hypot(H-$e,Q-Fe)<22&&!tt)return ns(Yt.start[0],Yt.start[1],`${Yt.emoji} ${Wi(Yt)} ${Yt.title}`)}for(const le of Hn){const[Yt,$e]=Ei(...le.start);if(_t==="tour"&&Math.hypot(H-Yt,Q-$e)<22&&!mt)return ns(le.start[0],le.start[1],`${le.emoji} ${le.title}`)}const yt=H/uo+$n,at=Q/uo+fo;ro(yt,at,m)||ns(yt,at,"📍 고른 곳")});const td=new Kt("#d4eaf7"),ed=new Kt("#f7c59f"),nd=new Kt("#1b2140"),Ta=new Kt,id=h.material,sd=new Kt("#7cc6e2"),rd=new Kt("#1e3a5f");let Kl="";function od(){const S=_c(ce);Ta.copy(td).lerp(ed,S.dusk*.85).lerp(nd,S.night),o.background.copy(Ta),o.fog.color.copy(Ta),c.intensity=.15+2.3*S.sun,c.color.set("#fff6e8").lerp(new Kt("#ffb070"),S.dusk),l.intensity=.5+1.4*S.sun,l.color.set("#ffffff").lerp(new Kt("#7d8ad6"),S.night),l.groundColor.set("#a9c99a").lerp(new Kt("#2b3350"),S.night),id.color.copy(sd).lerp(rd,S.night),f.setNight(S.night),d.setNight(S.night);for(const H of qn)H.setHeadlight(S.night);const P=S.night>.5?"🌙 밤":S.dusk>.4?S.phase<.5?"🌅 새벽":"🌇 노을":"☀️ 낮";return P!==Kl&&(Kl=P,Rt("clock").textContent=P),S.night}function Jl(){const S=i.getBoundingClientRect();t.setSize(S.width,S.height,!1),_.aspect=S.width/Math.max(1,S.height),_.fov=_.aspect<.8?70:55,_.updateProjectionMatrix()}addEventListener("resize",Jl),Jl();const Ql=new N,th=new N,Yn=new N;let Aa=!0,Ra=0,eh=0;const nh=new vm,Ca=new Yh,ih=[];o.traverse(S=>{["buildings","landmark","houses","gate","pavilion"].includes(S.name)&&ih.push(S)});function ad(S){const P=Le!==null?Math.max(T,16):T,H=Le!==null?Math.min(U,.32):U,Q=v.x+Math.sin(C)*Math.cos(H)*P,yt=v.z+Math.cos(C)*Math.cos(H)*P;let at=v.y+1.7+Math.sin(H)*P;const le=new N(v.x,v.y+1.6,v.z),Yt=new N(Q,at,yt),$e=Yt.distanceTo(le);Ca.set(le,Yt.sub(le).normalize()),Ca.far=$e;const Fe=Ca.intersectObjects(ih,!0)[0],en=Fe?Math.max(2.2,Fe.distance-.7)/$e:1,ri=v.x+(Q-v.x)*en,oi=v.z+(yt-v.z)*en;at=v.y+1.7+(at-v.y-1.7)*en,at=Math.max(at,oe(ri,oi)+1.2),Yn.set(ri,at,oi);const ln=Aa||vc?1:1-Math.exp(-S*10);Ql.lerp(Yn,ln),th.lerp(Yn.set(v.x,v.y+1.6,v.z),Aa?1:1-Math.exp(-S*14)),_.position.copy(Ql),_.lookAt(th),Aa=!1}function sh(S,P,H,Q){Yn.set(S,P,H);const yt=Yn.distanceTo(_.position);return Yn.project(_),Yn.z<1&&yt<Q&&Math.abs(Yn.x)<1.1&&Math.abs(Yn.y)<1.1?[(Yn.x+1)/2*i.clientWidth,(1-Yn.y)/2*i.clientHeight]:null}let rh="";function oh(){const S=nh.getDelta(),P=Math.min(.05,S),H=nh.elapsedTime;It+=P,st!==null?(ce=Math.min(st,ce+Math.min(1,S)*Kn*.12),ce>=st&&(st=null)):vc||(ce+=P),eh=od(),ee.has("q")&&(C+=P*1.8),ee.has("c")&&(C-=P*1.8);const Q=(ee.has("f")?1:0)-(ee.has("b")?1:0)+J.y,yt=(ee.has("r")?1:0)-(ee.has("l")?1:0)+J.x;let at=0;if(Le!==null){const xt=gM(tn[Le],{throttle:Math.max(-1,Math.min(1,Q)),steer:Math.max(-1,Math.min(1,yt))},P,m);if(tn[Le]=xt,xt.bumped&&Math.abs(xt.speed)>2&&Ge("쿵! 💥",700),v={...v,x:xt.x,z:xt.z,y:xt.y,heading:xt.heading,moving:Math.abs(xt.speed)>.2,grounded:!0,vy:0},at=Math.abs(xt.speed),As+=(yt-As)*Math.min(1,P*8),!is&&!ee.has("q")&&!ee.has("c")&&Math.abs(xt.speed)>1){const re=xt.heading+Math.PI,pe=Math.atan2(Math.sin(re-C),Math.cos(re-C));C+=pe*Math.min(1,P*2.5)}}else{const xt=W||ee.has("shift")||Math.hypot(J.x,J.y)>.95;let[re,pe]=Tv({forward:Q,right:yt,run:xt,yaw:C});if(re===0&&pe===0&&b){const nn=Rv(v,b,xt||z);nn?[re,pe]=nn:b=D.shift()??null}const Oe=[v.x,v.z];v=Av(v,re,pe,G&&!it,P,m),G=!1,b&&Math.hypot(v.x-Oe[0],v.z-Oe[1])<.01?(B+=P,B>.6&&(b=null,D=[])):B=0,at=Math.hypot(re,pe)*(v.moving?1:0),at>.5&&it&&(it=0)}it&&It>wt&&(it=0),v.grounded&&!ne&&(Ut=H),ne=v.grounded;const le=Le!==null?tn[Le]:null;V.position.set(v.x,v.y+(le?.55:0),v.z);const Yt=v.heading-V.rotation.y;V.rotation.y+=Math.atan2(Math.sin(Yt),Math.cos(Yt))*Math.min(1,P*(le?20:12)),le&&V.position.add(Yn.set(-Math.sin(le.heading)*.25,0,-Math.cos(le.heading)*.25)),V.animate(H,{speed:at,grounded:v.grounded,emote:it,riding:!!le,landed:H-Ut}),tn.forEach((xt,re)=>{const pe=qn[re];pe.position.set(xt.x,xt.y,xt.z),pe.rotation.y=xt.heading,pe.setSpeed(xt.speed*P*20,re===Le?As:0)}),_s.forEach((xt,re)=>{const pe=Ve[re],nn=Math.hypot(v.x-xt.x,v.z-xt.z)<6?Math.atan2(v.x-xt.x,v.z-xt.z):xt.heading,po=Math.atan2(Math.sin(nn-pe.rotation.y),Math.cos(nn-pe.rotation.y));pe.rotation.y+=po*Math.min(1,P*4),pe.animate(H+re*1.7,{speed:0,grounded:!0,emote:(te==null?void 0:te.npc)===xt?1:0,riding:!1,landed:9})}),te&&Math.hypot(v.x-te.npc.x,v.z-te.npc.z)>ku+2&&k();const $e=SM(Dn,pt,v.x,v.z);if($e.length){for(const re of $e)pt.add(re),ts.pop(re);tr(M,[...pt]),On();const xt=Rt("coin-count");xt.classList.remove("bump"),xt.offsetWidth,xt.classList.add("bump"),pt.size>=Yr?w("ok","COLLECTION","🪙 엽전 30개 완성!","섬 구석구석을 다 돌아봤네요. 고마워요!"):Ge(`🪙 엽전 ${pt.size}/${Yr}`,900)}We(),Cn(),ts.update(H,pt),Rs.visible=_t==="tour",Rs.update(H,(mt==null?void 0:mt.key)??(tt?"delivery":null)),wr.update(H,(mt==null?void 0:mt.key)==="errors"?mt.done:Bt.errors?new Set([0,1,2,3,4]):new Set,(mt==null?void 0:mt.key)==="errors");const Fe=mt?Nf(mt,n,v.x,v.z):bi();es.place((Fe==null?void 0:Fe[0])??0,(Fe==null?void 0:Fe[1])??0,!!Fe&&(mt==null?void 0:mt.key)!=="errors",H);const en=_t==="story";if(Tt.visible=Vt.visible=en,Dt.visible=en&&(R==="feast"||nt.includes("home")),xe.update(H,tt||!en?new Set:gn()),ft.update(H,P),ae.visible=de.visible=F.visible=vt.visible=en,en)if(ae.update(H),F.update(H),de.update(H,P,V.position),Y.length&&(et=kf(et,[v.x,v.z],2.6),Y.forEach((xt,re)=>{const pe=de.pairs[xt],[Oe,nn]=et[re],po=Math.hypot(Oe-pe.position.x,nn-pe.position.z);po>.001&&(pe.rotation.y=Math.atan2(Oe-pe.position.x,nn-pe.position.z)),pe.position.set(Oe,oe(Oe,nn),nn),pe.animals.forEach(cd=>cd.animate(H,po/Math.max(P,.001)/4))})),de.pairs.forEach((xt,re)=>{Y.includes(re)||xt.animals.forEach(pe=>pe.animate(H,0))}),(tt==null?void 0:tt.key)==="samaritan"&&Mt){const xt=Mt;Mt=kf([Mt],[v.x,v.z],2.2)[0];const re=Math.hypot(Mt[0]-xt[0],Mt[1]-xt[1]);re>.001&&(Ct=Math.atan2(Mt[0]-xt[0],Mt[1]-xt[1])),vt.update(H,Mt,Ct,re/Math.max(P,.001)/4)}else vt.update(H,null,0,0);en&&(Tt.update(H),Vt.update(H));const ri=en&&((tt==null?void 0:tt.key)==="home"||R==="feast");if(jt.visible=ri,ri){const xt=lt;let re=0;const pe=Math.min(.5,S);R==="run"?lt=Bf(lt,[v.x,v.z],pe):R==="walk"&&Math.hypot(lt[0]-v.x,lt[1]-v.z)>2.4?lt=Bf(lt,[v.x,v.z],pe,8):R==="feast"&&(lt=[ha[0]-2.5,ha[1]+2]),re=Math.hypot(lt[0]-xt[0],lt[1]-xt[1])/Math.max(pe,.001),jt.position.set(lt[0],oe(lt[0],lt[1]),lt[1]);const Oe=re>.3?Math.atan2(lt[0]-xt[0],lt[1]-xt[1]):R==="wait"?Math.PI:Math.atan2(v.x-lt[0],v.z-lt[1]),nn=Math.atan2(Math.sin(Oe-jt.rotation.y),Math.cos(Oe-jt.rotation.y));jt.rotation.y+=nn*Math.min(1,P*8),jt.animate(H,{speed:re,grounded:!0,emote:(tt==null?void 0:tt.key)==="home"&&tt.step===2&&re<.3?1:0,riding:!1,landed:9})}if(c.position.set(v.x+60,v.y+110,v.z+40),c.target.position.set(v.x,v.y,v.z),!vc){for(const xt of r.animated)xt.update(H,P);for(const xt of f.animated)xt.update(H,P)}ad(P);const oi=te?null:_v(v.x,v.z);oi!==Z&&(Z=oi,O(oi));const ln=dc(v.x,v.z);ln!==ot&&ln!=="바다"&&(ot=ln,Rt("region").textContent=ln,It-I>6&&(ln==="한옥 마을"||ln==="돌다리"||ln==="전망 언덕"||ln==="프로젝트 캠퍼스"||ln==="바닷길")&&(I=It,!mt&&!tt?w("region","AREA",ln,ln==="한옥 마을"?"기와지붕 사이로 청사초롱이 걸린 마을":""):ln==="바닷길"&&w("region","AREA","🌊 바닷길","양옆으로 바닷물이 벽처럼 섰어요")));const Qt=Nt(),Ye=Qt?Qt.label:"";if(Ye!==rh){rh=Ye,Rt("prompt").hidden=!Qt||er,Rt("prompt").innerHTML=Qt?`<kbd>E</kbd>${Qt.label}`:"";const xt=Rt("btn-act");xt.hidden=!Qt,xt.textContent=Qt?Qt.label.replace(/^\S+\s/,"").slice(0,6)||Qt.label:""}t.render(o,_),Ce.forEach((xt,re)=>{const pe=sh(xt.x,oe(xt.x,xt.z)+(xt.key==="map"?23:13),xt.z,460),Oe=Tr[re];Oe.style.display=pe?"":"none",pe&&(Oe.style.transform=`translate(${pe[0]}px, ${pe[1]}px) translate(-50%, -100%)`)}),_s.forEach((xt,re)=>{const Oe=Math.hypot(v.x-xt.x,v.z-xt.z)<16?sh(xt.x,oe(xt.x,xt.z)+3,xt.z,60):null,nn=mn[re];nn.style.display=Oe&&(te==null?void 0:te.npc)!==xt?"":"none",Oe&&(nn.style.transform=`translate(${Oe[0]}px, ${Oe[1]}px) translate(-50%, -100%)`)}),Ra+=P,Ra>.06&&(Ra=0,Ju()),requestAnimationFrame(oh)}window.__world={ready:!1,player:()=>({x:v.x,z:v.z,y:v.y}),nearby:()=>(Z==null?void 0:Z.key)??null,visited:()=>[...ct],go:Ar,warp:S=>{const P=Ce.find(H=>H.key===S);P&&(Le!==null&&St(),v=qo(P.door[0],P.door[1]),b=null,D=[],C=Math.atan2(P.door[0]-P.x,P.door[1]-P.z))},warpTo:(S,P)=>{Le!==null&&St(),v=qo(S,P),b=null,D=[]},character:()=>X,riding:()=>Le!==null,act:zt,coins:()=>pt.size,mission:()=>(mt==null?void 0:mt.key)??null,region:()=>dc(v.x,v.z),night:()=>eh,camera:()=>({x:_.position.x,y:_.position.y,z:_.position.z}),nextCoin:()=>{const S=Dn.findIndex((P,H)=>!pt.has(H));return S<0?null:[Dn[S].x,Dn[S].z]},mode:()=>_t,setMode:Cs,story:()=>tt?{key:tt.key,step:tt.step}:null,storyDone:()=>[...nt],storyTarget:()=>tt?jr(tt).targets.includes("father")?lt:Ff(tt,v.x,v.z):null,father:()=>lt},document.querySelectorAll(".mode-item").forEach(S=>{S.setAttribute("aria-checked",String(S.dataset.mode===_t)),S.addEventListener("click",()=>Cs(S.dataset.mode))}),document.querySelectorAll(".pick-item").forEach(S=>{S.addEventListener("click",()=>rt(S.dataset.char))}),rt(X),On(),requestAnimationFrame(oh);const Rr=Rt("enter");Rr.disabled=!1,Rr.textContent="들어가기",Rr.focus(),Rr.addEventListener("click",()=>{var S;Rt("intro").hidden=!0;for(const P of["quest","minimap-wrap"])Rt(P).hidden=!1;er?Rt("touch").hidden=!1:Rt("help").hidden=!1,i.focus(),window.__world.ready=!0,(S=window.portalBeacon)==null||S.trackAction(),_t==="story"?(Ps(),w("story","이야기 여정","📖 여덟 장면을 걸어요","보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요.",4e3)):A||w("region","WELCOME","프로젝트 캠퍼스","스쿠터를 타고 섬을 둘러보세요 🛴")}),A&&Rr.click()}
