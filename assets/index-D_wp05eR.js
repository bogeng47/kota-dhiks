(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=t(a);fetch(a.href,s)}})();const Ul="187",Ia={ROTATE:0,DOLLY:1,PAN:2},Ca={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qh=0,Lc=1,Zh=2,hr=1,Ku=2,rs=3,aa=0,cn=1,Kn=2,Na=0,ds=1,Fo=2,Dc=3,Ic=4,jh=5,wa=100,$h=101,Jh=102,Qh=103,ef=104,tf=200,nf=201,af=202,sf=203,Yu=204,qu=205,rf=206,of=207,lf=208,cf=209,uf=210,df=211,hf=212,ff=213,pf=214,Bo=0,zo=1,Ho=2,ps=3,Go=4,Vo=5,Wo=6,Xo=7,Zu=0,mf=1,gf=2,vi=0,ju=1,$u=2,Ju=3,Qu=4,ed=5,td=6,nd=7,id=300,Fa=301,ms=302,no=303,io=304,Sr=1e3,mi=1001,Ko=1002,Ct=1003,_f=1004,Os=1005,pn=1006,ao=1007,Ni=1008,_n=1009,ad=1010,sd=1011,gs=1012,kl=1013,Jn=1014,Zn=1015,Qn=1016,Ol=1017,Fl=1018,Ba=1020,rd=35902,od=35899,ld=1021,cd=1022,jn=1023,zi=1026,Ui=1027,ud=1028,Bl=1029,sa=1030,zl=1031,Hl=1033,fr=33776,pr=33777,mr=33778,gr=33779,Yo=35840,qo=35841,Zo=35842,jo=35843,$o=36196,Jo=37492,Qo=37496,el=37488,tl=37489,br=37490,nl=37491,il=37808,al=37809,sl=37810,rl=37811,ol=37812,ll=37813,cl=37814,ul=37815,dl=37816,hl=37817,fl=37818,pl=37819,ml=37820,gl=37821,_l=36492,xl=36494,vl=36495,Ml=36283,Sl=36284,yr=36285,bl=36286,xf=3200,yl=0,vf=1,Di="",rn="srgb",Er="srgb-linear",Tr="linear",rt="srgb",so=7680,Mf=519,Sf=512,bf=513,yf=514,dd=515,Ef=516,Tf=517,hd=518,fd=519,pd=35044,Nc="300 es",Fn=2e3,_s=2001;function Af(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ar(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wf(){const n=Ar("canvas");return n.style.display="block",n}const Uc={};function wr(...n){const e="THREE."+n.shift();console.log(e,...n)}function md(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=md(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function tt(...n){n=md(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function _r(...n){const e=n.join(" ");e in Uc||(Uc[e]=!0,Ue(...n))}function Rf(n,e,t){return new Promise(function(i,a){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Pf={[Bo]:Bo,[Ho]:Wo,[Go]:Go,[ps]:Vo,[zo]:zo,[Wo]:Ho,[Xo]:Xo,[Vo]:ps};class Xi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const a=i[e];if(a!==void 0){const s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xr=Math.PI/180,El=180/Math.PI;function oa(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function qe(n,e,t){return Math.max(e,Math.min(t,n))}function Cf(n,e){return(n%e+e)%e}function ro(n,e,t){return(1-t)*n+t*e}function Lf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Or(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gd(n,e){if(e.constructor===Float32Array)return n;const t=Or(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function _d(n,e){if(e.constructor===Float32Array)return n;const t=Or(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Df={DEG2RAD:xr},gc=class gc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*a+e.x,this.y=s*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gc.prototype.isVector2=!0;let Ce=gc;class Hi{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,s,r,o){let l=i[a+0],c=i[a+1],h=i[a+2],d=i[a+3],u=s[r+0],p=s[r+1],_=s[r+2],M=s[r+3];if(d!==M||l!==u||c!==p||h!==_){let m=l*u+c*p+h*_+d*M;m<0&&(u=-u,p=-p,_=-_,M=-M,m=-m);let f=1-o;if(m<.9995){const S=Math.acos(m),A=Math.sin(S);f=Math.sin(f*S)/A,o=Math.sin(o*S)/A,l=l*f+u*o,c=c*f+p*o,h=h*f+_*o,d=d*f+M*o}else{l=l*f+u*o,c=c*f+p*o,h=h*f+_*o,d=d*f+M*o;const S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,a,s,r){const o=i[a],l=i[a+1],c=i[a+2],h=i[a+3],d=s[r],u=s[r+1],p=s[r+2],_=s[r+3];return e[t]=o*_+h*d+l*p-c*u,e[t+1]=l*_+h*u+c*d-o*p,e[t+2]=c*_+h*p+o*u-l*d,e[t+3]=h*_-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(a/2),d=o(s/2),u=l(i/2),p=l(a/2),_=l(s/2);switch(r){case"XYZ":this._x=u*h*d+c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d-u*p*_;break;case"YXZ":this._x=u*h*d+c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d+u*p*_;break;case"ZXY":this._x=u*h*d-c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d-u*p*_;break;case"ZYX":this._x=u*h*d-c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d+u*p*_;break;case"YZX":this._x=u*h*d+c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d-u*p*_;break;case"XZY":this._x=u*h*d-c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d+u*p*_;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],a=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(r-a)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(r-a)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,a=e._y,s=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+r*o+a*c-s*l,this._y=a*h+r*l+s*o-i*c,this._z=s*h+r*c+i*l-a*o,this._w=r*h-i*o-a*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,a=-a,s=-s,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const _c=class _c{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*a,this.y=s[1]*t+s[4]*i+s[7]*a,this.z=s[2]*t+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,a=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*a-o*i),h=2*(o*t-s*a),d=2*(s*i-r*t);return this.x=t+l*c+r*d-o*h,this.y=i+l*h+o*c-s*d,this.z=a+l*d+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a,this.y=s[1]*t+s[5]*i+s[9]*a,this.z=s[2]*t+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,a=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oo.copy(this).projectOnVector(e),this.sub(oo)}reflect(e){return this.sub(oo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_c.prototype.isVector3=!0;let F=_c;const oo=new F,kc=new Hi,xc=class xc{constructor(e,t,i,a,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,l,c)}set(e,t,i,a,s,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],_=i[8],M=a[0],m=a[3],f=a[6],S=a[1],A=a[4],y=a[7],w=a[2],T=a[5],g=a[8];return s[0]=r*M+o*S+l*w,s[3]=r*m+o*A+l*T,s[6]=r*f+o*y+l*g,s[1]=c*M+h*S+d*w,s[4]=c*m+h*A+d*T,s[7]=c*f+h*y+d*g,s[2]=u*M+p*S+_*w,s[5]=u*m+p*A+_*T,s[8]=u*f+p*y+_*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-i*s*h+i*o*l+a*s*c-a*r*l}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*r-o*c,u=o*l-h*s,p=c*s-r*l,_=t*d+i*u+a*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=d*M,e[1]=(a*c-h*i)*M,e[2]=(o*i-a*r)*M,e[3]=u*M,e[4]=(h*t-a*l)*M,e[5]=(a*s-o*t)*M,e[6]=p*M,e[7]=(i*l-c*t)*M,e[8]=(r*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-a*c,a*l,-a*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return _r("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lo.makeScale(e,t)),this}rotate(e){return _r("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lo.makeRotation(-e)),this}translate(e,t){return _r("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};xc.prototype.isMatrix3=!0;let Fe=xc;const lo=new Fe,Oc=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fc=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function If(){const n={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===rt&&(a.r=Mi(a.r),a.g=Mi(a.g),a.b=Mi(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===rt&&(a.r=Ua(a.r),a.g=Ua(a.g),a.b=Ua(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Di?Tr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Er]:{primaries:e,whitePoint:i,transfer:Tr,toXYZ:Oc,fromXYZ:Fc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:Oc,fromXYZ:Fc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}const Je=If();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ua(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ua;class Nf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ua===void 0&&(ua=Ar("canvas")),ua.width=e.width,ua.height=e.height;const a=ua.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=ua}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ar("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=Mi(s[r]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Uf=0;class Gl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=oa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(co(a[r].image)):s.push(co(a[r]))}else s=co(a);i.url=s}return t||(e.images[this.uuid]=i),i}}function co(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}let kf=0;const uo=new F;class $t extends Xi{constructor(e=$t.DEFAULT_IMAGE,t=$t.DEFAULT_MAPPING,i=mi,a=mi,s=pn,r=Ni,o=jn,l=_n,c=$t.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=oa(),this.name="",this.source=new Gl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uo).x}get height(){return this.source.getSize(uo).y}get depth(){return this.source.getSize(uo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sr:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case Ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sr:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case Ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=id;$t.DEFAULT_ANISOTROPY=1;const vc=class vc{constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],_=l[9],M=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,y=(p+1)/2,w=(f+1)/2,T=(h+u)/4,g=(d+M)/4,b=(_+m)/4;return A>y&&A>w?A<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(A),a=T/i,s=g/i):y>w?y<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(y),i=T/a,s=b/a):w<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(w),i=g/s,a=b/s),this.set(i,a,s,t),this}let S=Math.sqrt((m-_)*(m-_)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(d-M)/S,this.z=(u-h)/S,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vc.prototype.isVector4=!0;let vt=vc;class Of extends Xi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];const a=i.count;for(let s=0;s<a;s++)this.textures[s]=new $t({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new Gl(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $n extends Of{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class xd extends $t{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ff extends $t{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const kr=class kr{constructor(e,t,i,a,s,r,o,l,c,h,d,u,p,_,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,l,c,h,d,u,p,_,M,m)}set(e,t,i,a,s,r,o,l,c,h,d,u,p,_,M,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=a,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=_,f[11]=M,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kr().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,a=1/da.setFromMatrixColumn(e,0).length(),s=1/da.setFromMatrixColumn(e,1).length(),r=1/da.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,a=e.y,s=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=r*h,p=r*d,_=o*h,M=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+_*c,t[5]=u-M*c,t[9]=-o*l,t[2]=M-u*c,t[6]=_+p*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*h,p=l*d,_=c*h,M=c*d;t[0]=u+M*o,t[4]=_*o-p,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=p*o-_,t[6]=M+u*o,t[10]=r*l}else if(e.order==="ZXY"){const u=l*h,p=l*d,_=c*h,M=c*d;t[0]=u-M*o,t[4]=-r*d,t[8]=_+p*o,t[1]=p+_*o,t[5]=r*h,t[9]=M-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const u=r*h,p=r*d,_=o*h,M=o*d;t[0]=l*h,t[4]=_*c-p,t[8]=u*c+M,t[1]=l*d,t[5]=M*c+u,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,p=r*c,_=o*l,M=o*c;t[0]=l*h,t[4]=M-u*d,t[8]=_*d+p,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+_,t[10]=u-M*d}else if(e.order==="XZY"){const u=r*l,p=r*c,_=o*l,M=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+M,t[5]=r*h,t[9]=p*d-_,t[2]=_*d-p,t[6]=o*h,t[10]=M*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bf,e,zf)}lookAt(e,t,i){const a=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ei.crossVectors(i,mn),Ei.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ei.crossVectors(i,mn)),Ei.normalize(),Fs.crossVectors(mn,Ei),a[0]=Ei.x,a[4]=Fs.x,a[8]=mn.x,a[1]=Ei.y,a[5]=Fs.y,a[9]=mn.y,a[2]=Ei.z,a[6]=Fs.z,a[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],_=i[2],M=i[6],m=i[10],f=i[14],S=i[3],A=i[7],y=i[11],w=i[15],T=a[0],g=a[4],b=a[8],k=a[12],L=a[1],O=a[5],z=a[9],K=a[13],C=a[2],W=a[6],P=a[10],D=a[14],N=a[3],B=a[7],$=a[11],te=a[15];return s[0]=r*T+o*L+l*C+c*N,s[4]=r*g+o*O+l*W+c*B,s[8]=r*b+o*z+l*P+c*$,s[12]=r*k+o*K+l*D+c*te,s[1]=h*T+d*L+u*C+p*N,s[5]=h*g+d*O+u*W+p*B,s[9]=h*b+d*z+u*P+p*$,s[13]=h*k+d*K+u*D+p*te,s[2]=_*T+M*L+m*C+f*N,s[6]=_*g+M*O+m*W+f*B,s[10]=_*b+M*z+m*P+f*$,s[14]=_*k+M*K+m*D+f*te,s[3]=S*T+A*L+y*C+w*N,s[7]=S*g+A*O+y*W+w*B,s[11]=S*b+A*z+y*P+w*$,s[15]=S*k+A*K+y*D+w*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],a=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],_=e[3],M=e[7],m=e[11],f=e[15],S=l*p-c*u,A=o*p-c*d,y=o*u-l*d,w=r*p-c*h,T=r*u-l*h,g=r*d-o*h;return t*(M*S-m*A+f*y)-i*(_*S-m*w+f*T)+a*(_*A-M*w+f*g)-s*(_*y-M*T+m*g)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],a=e[8],s=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-i*(s*h-o*l)+a*(s*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],_=e[12],M=e[13],m=e[14],f=e[15],S=t*o-i*r,A=t*l-a*r,y=t*c-s*r,w=i*l-a*o,T=i*c-s*o,g=a*c-s*l,b=h*M-d*_,k=h*m-u*_,L=h*f-p*_,O=d*m-u*M,z=d*f-p*M,K=u*f-p*m,C=S*K-A*z+y*O+w*L-T*k+g*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/C;return e[0]=(o*K-l*z+c*O)*W,e[1]=(a*z-i*K-s*O)*W,e[2]=(M*g-m*T+f*w)*W,e[3]=(u*T-d*g-p*w)*W,e[4]=(l*L-r*K-c*k)*W,e[5]=(t*K-a*L+s*k)*W,e[6]=(m*y-_*g-f*A)*W,e[7]=(h*g-u*y+p*A)*W,e[8]=(r*z-o*L+c*b)*W,e[9]=(i*L-t*z-s*b)*W,e[10]=(_*T-M*y+f*S)*W,e[11]=(d*y-h*T-p*S)*W,e[12]=(o*k-r*O-l*b)*W,e[13]=(t*O-i*k+a*b)*W,e[14]=(M*A-_*w-m*S)*W,e[15]=(h*w-d*A+u*S)*W,this}scale(e){const t=this.elements,i=e.x,a=e.y,s=e.z;return t[0]*=i,t[4]*=a,t[8]*=s,t[1]*=i,t[5]*=a,t[9]*=s,t[2]*=i,t[6]*=a,t[10]*=s,t[3]*=i,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),a=Math.sin(t),s=1-i,r=e.x,o=e.y,l=e.z,c=s*r,h=s*o;return this.set(c*r+i,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+i,h*l-a*r,0,c*l-a*o,h*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,s,r){return this.set(1,i,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){const a=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,c=s+s,h=r+r,d=o+o,u=s*c,p=s*h,_=s*d,M=r*h,m=r*d,f=o*d,S=l*c,A=l*h,y=l*d,w=i.x,T=i.y,g=i.z;return a[0]=(1-(M+f))*w,a[1]=(p+y)*w,a[2]=(_-A)*w,a[3]=0,a[4]=(p-y)*T,a[5]=(1-(u+f))*T,a[6]=(m+S)*T,a[7]=0,a[8]=(_+A)*g,a[9]=(m-S)*g,a[10]=(1-(u+M))*g,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let r=da.set(a[0],a[1],a[2]).length();const o=da.set(a[4],a[5],a[6]).length(),l=da.set(a[8],a[9],a[10]).length();s<0&&(r=-r),In.copy(this);const c=1/r,h=1/o,d=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,t.setFromRotationMatrix(In),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,a,s,r,o=Fn,l=!1){const c=this.elements,h=2*s/(t-e),d=2*s/(i-a),u=(t+e)/(t-e),p=(i+a)/(i-a);let _,M;if(l)_=s/(r-s),M=r*s/(r-s);else if(o===Fn)_=-(r+s)/(r-s),M=-2*r*s/(r-s);else if(o===_s)_=-r/(r-s),M=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,a,s,r,o=Fn,l=!1){const c=this.elements,h=2/(t-e),d=2/(i-a),u=-(t+e)/(t-e),p=-(i+a)/(i-a);let _,M;if(l)_=1/(r-s),M=r/(r-s);else if(o===Fn)_=-2/(r-s),M=-(r+s)/(r-s);else if(o===_s)_=-1/(r-s),M=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};kr.prototype.isMatrix4=!0;let ut=kr;const da=new F,In=new ut,Bf=new F(0,0,0),zf=new F(1,1,1),Ei=new F,Fs=new F,mn=new F,Bc=new ut,zc=new Hi;class Gi{constructor(e=0,t=0,i=0,a=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const a=e.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],h=a[9],d=a[2],u=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zc.setFromEuler(this),this.setFromQuaternion(zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class Vl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hf=0;const Hc=new F,ha=new Hi,si=new ut,Bs=new F,ja=new F,Gf=new F,Vf=new Hi,Gc=new F(1,0,0),Vc=new F(0,1,0),Wc=new F(0,0,1),Xc={type:"added"},Wf={type:"removed"},fa={type:"childadded",child:null},ho={type:"childremoved",child:null};class Ot extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=oa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new F,t=new Gi,i=new Hi,a=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ut},normalMatrix:{value:new Fe}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ha.setFromAxisAngle(e,t),this.quaternion.multiply(ha),this}rotateOnWorldAxis(e,t){return ha.setFromAxisAngle(e,t),this.quaternion.premultiply(ha),this}rotateX(e){return this.rotateOnAxis(Gc,e)}rotateY(e){return this.rotateOnAxis(Vc,e)}rotateZ(e){return this.rotateOnAxis(Wc,e)}translateOnAxis(e,t){return Hc.copy(e).applyQuaternion(this.quaternion),this.position.add(Hc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gc,e)}translateY(e){return this.translateOnAxis(Vc,e)}translateZ(e){return this.translateOnAxis(Wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Bs.copy(e):Bs.set(e,t,i);const a=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(ja,Bs,this.up):si.lookAt(Bs,ja,this.up),this.quaternion.setFromRotationMatrix(si),a&&(si.extractRotation(a.matrixWorld),ha.setFromRotationMatrix(si),this.quaternion.premultiply(ha.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xc),fa.child=e,this.dispatchEvent(fa),fa.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wf),ho.child=e,this.dispatchEvent(ho),ho.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xc),fa.child=e,this.dispatchEvent(fa),fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,e,Gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,Vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*a,s[13]+=i-s[1]*t-s[5]*i-s[9]*a,s[14]+=a-s[2]*t-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),p=r(e.animations),_=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=a,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ot.DEFAULT_UP=new F(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ke extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xf={type:"move"};class fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,i),f=this._getHandJoint(c,M);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xf)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ke;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},zs={h:0,s:0,l:0};function po(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Be{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=Je.workingColorSpace){if(e=Cf(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=po(r,s,e+1/3),this.g=po(r,s,e),this.b=po(r,s,e-1/3)}return Je.colorSpaceToWorking(this,a),this}setStyle(e,t=rn){function i(s){s!==void 0&&parseFloat(s)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){const i=vd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Ua(e.r),this.g=Ua(e.g),this.b=Ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return Je.workingToColorSpace(Kt.copy(this),e),Math.round(qe(Kt.r*255,0,255))*65536+Math.round(qe(Kt.g*255,0,255))*256+Math.round(qe(Kt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Kt.copy(this),t);const i=Kt.r,a=Kt.g,s=Kt.b,r=Math.max(i,a,s),o=Math.min(i,a,s);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case i:l=(a-s)/d+(a<s?6:0);break;case a:l=(s-i)/d+2;break;case s:l=(i-a)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=rn){Je.workingToColorSpace(Kt.copy(this),e);const t=Kt.r,i=Kt.g,a=Kt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(zs);const i=ro(Ti.h,zs.h,t),a=ro(Ti.s,zs.s,t),s=ro(Ti.l,zs.l,t);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*a,this.g=s[1]*t+s[4]*i+s[7]*a,this.b=s[2]*t+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new Be;Be.NAMES=vd;class Fr{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=i}clone(){return new Fr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Kf extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Nn=new F,ri=new F,mo=new F,oi=new F,pa=new F,ma=new F,Kc=new F,go=new F,_o=new F,xo=new F,vo=new vt,Mo=new vt,So=new vt;class Pn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),Nn.subVectors(e,t),a.cross(Nn);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,i,a,s){Nn.subVectors(a,t),ri.subVectors(i,t),mo.subVectors(e,t);const r=Nn.dot(Nn),o=Nn.dot(ri),l=Nn.dot(mo),c=ri.dot(ri),h=ri.dot(mo),d=r*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,p=(c*l-o*h)*u,_=(r*h-o*l)*u;return s.set(1-p-_,_,p)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,i,a,s,r,o,l){return this.getBarycoord(e,t,i,a,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,oi.x),l.addScaledVector(r,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(e,t,i,a,s,r){return vo.setScalar(0),Mo.setScalar(0),So.setScalar(0),vo.fromBufferAttribute(e,t),Mo.fromBufferAttribute(e,i),So.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(vo,s.x),r.addScaledVector(Mo,s.y),r.addScaledVector(So,s.z),r}static isFrontFacing(e,t,i,a){return Nn.subVectors(i,t),ri.subVectors(e,t),Nn.cross(ri).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Nn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,s){return Pn.getInterpolation(e,this.a,this.b,this.c,t,i,a,s)}containsPoint(e){return Pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,a=this.b,s=this.c;let r,o;pa.subVectors(a,i),ma.subVectors(s,i),go.subVectors(e,i);const l=pa.dot(go),c=ma.dot(go);if(l<=0&&c<=0)return t.copy(i);_o.subVectors(e,a);const h=pa.dot(_o),d=ma.dot(_o);if(h>=0&&d<=h)return t.copy(a);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(i).addScaledVector(pa,r);xo.subVectors(e,s);const p=pa.dot(xo),_=ma.dot(xo);if(_>=0&&p<=_)return t.copy(s);const M=p*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(ma,o);const m=h*_-p*d;if(m<=0&&d-h>=0&&p-_>=0)return Kc.subVectors(s,a),o=(d-h)/(d-h+(p-_)),t.copy(a).addScaledVector(Kc,o);const f=1/(m+M+u);return r=M*f,o=u*f,t.copy(i).addScaledVector(pa,r).addScaledVector(ma,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ps{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Un):Un.fromBufferAttribute(s,r),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hs.copy(i.boundingBox)),Hs.applyMatrix4(e.matrixWorld),this.union(Hs)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($a),Gs.subVectors(this.max,$a),ga.subVectors(e.a,$a),_a.subVectors(e.b,$a),xa.subVectors(e.c,$a),Ai.subVectors(_a,ga),wi.subVectors(xa,_a),ji.subVectors(ga,xa);let t=[0,-Ai.z,Ai.y,0,-wi.z,wi.y,0,-ji.z,ji.y,Ai.z,0,-Ai.x,wi.z,0,-wi.x,ji.z,0,-ji.x,-Ai.y,Ai.x,0,-wi.y,wi.x,0,-ji.y,ji.x,0];return!bo(t,ga,_a,xa,Gs)||(t=[1,0,0,0,1,0,0,0,1],!bo(t,ga,_a,xa,Gs))?!1:(Vs.crossVectors(Ai,wi),t=[Vs.x,Vs.y,Vs.z],bo(t,ga,_a,xa,Gs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const li=[new F,new F,new F,new F,new F,new F,new F,new F],Un=new F,Hs=new Ps,ga=new F,_a=new F,xa=new F,Ai=new F,wi=new F,ji=new F,$a=new F,Gs=new F,Vs=new F,$i=new F;function bo(n,e,t,i,a){for(let s=0,r=n.length-3;s<=r;s+=3){$i.fromArray(n,s);const o=a.x*Math.abs($i.x)+a.y*Math.abs($i.y)+a.z*Math.abs($i.z),l=e.dot($i),c=t.dot($i),h=i.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Tt=new F,Ws=new Ce;let Yf=0;class Fi extends Xi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pd,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?Or(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ws.fromBufferAttribute(this,t),Ws.applyMatrix3(e),this.setXY(t,Ws.x,Ws.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gd(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):_d(e,this.array)}}class Md extends Fi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Sd extends Fi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ft extends Fi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const qf=new Ps,Ja=new F,yo=new F;class Wl{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):qf.setFromPoints(e).getCenter(i);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ja.subVectors(e,this.center);const t=Ja.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(Ja,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ja.copy(e.center).add(yo)),this.expandByPoint(Ja.copy(e.center).sub(yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Zf=0;const Tn=new ut,Eo=new Ot,va=new F,gn=new Ps,Qa=new Ps,kt=new F;class Hn extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=oa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Af(e)?Sd:Md)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Fe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,i){return Tn.makeTranslation(e,t,i),this.applyMatrix4(Tn),this}scale(e,t,i){return Tn.makeScale(e,t,i),this.applyMatrix4(Tn),this}lookAt(e){return Eo.lookAt(e),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(va).negate(),this.translate(va.x,va.y,va.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ft(i,3))}else{const i=Math.min(e.length,t.count);for(let a=0;a<i;a++){const s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){const s=t[i];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const o=t[s];Qa.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(gn.min,Qa.min),gn.expandByPoint(kt),kt.addVectors(gn.max,Qa.max),gn.expandByPoint(kt)):(gn.expandByPoint(Qa.min),gn.expandByPoint(Qa.max))}gn.getCenter(i);let a=0;for(let s=0,r=e.count;s<r;s++)kt.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared(kt));if(t)for(let s=0,r=t.length;s<r;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)kt.fromBufferAttribute(o,c),l&&(va.fromBufferAttribute(e,c),kt.add(va)),a=Math.max(a,i.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,a=t.normal,s=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Fi(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let k=0;k<i.count;k++)o[k]=new F,l[k]=new F;const h=new F,d=new F,u=new F,p=new Ce,_=new Ce,M=new Ce,m=new F,f=new F;function S(k,L,O){c[k]=c[L]=c[O]=1,h.fromBufferAttribute(i,k),d.fromBufferAttribute(i,L),u.fromBufferAttribute(i,O),p.fromBufferAttribute(s,k),_.fromBufferAttribute(s,L),M.fromBufferAttribute(s,O),d.sub(h),u.sub(h),_.sub(p),M.sub(p);const z=1/(_.x*M.y-M.x*_.y);isFinite(z)&&(m.copy(d).multiplyScalar(M.y).addScaledVector(u,-_.y).multiplyScalar(z),f.copy(u).multiplyScalar(_.x).addScaledVector(d,-M.x).multiplyScalar(z),o[k].add(m),o[L].add(m),o[O].add(m),l[k].add(f),l[L].add(f),l[O].add(f))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let k=0,L=A.length;k<L;++k){const O=A[k],z=O.start,K=O.count;for(let C=z,W=z+K;C<W;C+=3)S(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const y=new F,w=new F,T=new F,g=new F;function b(k){T.fromBufferAttribute(a,k),g.copy(T);const L=o[k];y.copy(L),y.sub(T.multiplyScalar(T.dot(L))).normalize(),w.crossVectors(g,L);const z=w.dot(l[k])<0?-1:1;r.setXYZW(k,y.x,y.y,y.z,z)}for(let k=0,L=i.count;k<L;++k)c[k]&&b(k);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Fi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const a=new F,s=new F,r=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,p=e.count;u<p;u+=3){const _=e.getX(u+0),M=e.getX(u+1),m=e.getX(u+2);a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,M),r.fromBufferAttribute(t,m),h.subVectors(r,s),d.subVectors(a,s),h.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)a.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,s),d.subVectors(a,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let p=0,_=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*h;for(let f=0;f<h;f++)u[_++]=c[p++]}return new Fi(u,h,d)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Hn,i=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(a[l]=h,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const a=e.attributes;for(const c in a){const h=a[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pd,this.updateRanges=[],this.version=0,this.uuid=oa()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let a=0,s=this.stride;a<s;a++)this.array[e+a]=t.array[i+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Yc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),a=new this.constructor(i,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Yc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Yc(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=oa()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const tn=new F;class Rr{constructor(e,t,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=a,this._normalizationScale=e!==void 0?Or(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this.data.array[e+3]=s,this}clone(e){if(e===void 0){wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return new Fi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Rr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gd(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):_d(e,this.data.array)}}const To=new F,$f=new F,Jf=new Fe;class hi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const a=To.subVectors(i,t).cross($f.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const a=e.delta(To),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Jf.getNormalMatrix(e),a=this.coplanarPoint(To).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Qf=0;class Xa extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=oa(),this.name="",this.type="Material",this.blending=ds,this.side=aa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yu,this.blendDst=qu,this.blendEquation=wa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(t){const s=a(e.textures),r=a(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new hi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const a=t.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Xl extends Xa{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ma;const es=new F,Sa=new F,ba=new F,ya=new Ce,ts=new Ce,bd=new ut,Xs=new F,ns=new F,Ks=new F,qc=new Ce,Ao=new Ce,Zc=new Ce;class yd extends Ot{constructor(e=new Xl){if(super(),this.isSprite=!0,this.type="Sprite",Ma===void 0){Ma=new Hn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new jf(t,5);Ma.setIndex([0,1,2,0,2,3]),Ma.setAttribute("position",new Rr(i,3,0,!1)),Ma.setAttribute("uv",new Rr(i,2,3,!1))}this.geometry=Ma,this.material=e,this.center=new Ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sa.setFromMatrixScale(this.matrixWorld),bd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ba.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sa.multiplyScalar(-ba.z);const i=this.material.rotation;let a,s;i!==0&&(s=Math.cos(i),a=Math.sin(i));const r=this.center;Ys(Xs.set(-.5,-.5,0),ba,r,Sa,a,s),Ys(ns.set(.5,-.5,0),ba,r,Sa,a,s),Ys(Ks.set(.5,.5,0),ba,r,Sa,a,s),qc.set(0,0),Ao.set(1,0),Zc.set(1,1);let o=e.ray.intersectTriangle(Xs,ns,Ks,!1,es);if(o===null&&(Ys(ns.set(-.5,.5,0),ba,r,Sa,a,s),Ao.set(0,1),o=e.ray.intersectTriangle(Xs,Ks,ns,!1,es),o===null))return;const l=e.ray.origin.distanceTo(es);l<e.near||l>e.far||t.push({distance:l,point:es.clone(),uv:Pn.getInterpolation(es,Xs,ns,Ks,qc,Ao,Zc,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Ys(n,e,t,i,a,s){ya.subVectors(n,t).addScalar(.5).multiply(i),a!==void 0?(ts.x=s*ya.x-a*ya.y,ts.y=a*ya.x+s*ya.y):ts.copy(ya),n.copy(e),n.x+=ts.x,n.y+=ts.y,n.applyMatrix4(bd)}const ci=new F,wo=new F,qs=new F,Zs=new F;class Kl{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){wo.copy(e).add(t).multiplyScalar(.5),qs.copy(t).sub(e).normalize(),Zs.copy(this.origin).sub(wo);const s=e.distanceTo(t)*.5,r=-this.direction.dot(qs),o=Zs.dot(this.direction),l=-Zs.dot(qs),c=Zs.lengthSq(),h=Math.abs(1-r*r);let d,u,p,_;if(h>0)if(d=r*l-o,u=r*o-l,_=s*h,d>=0)if(u>=-_)if(u<=_){const M=1/h;d*=M,u*=M,p=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-r*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(r*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=r>0?-s:s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(wo).addScaledVector(qs,u),p}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);const i=ci.dot(this.direction),a=ci.dot(ci)-i*i,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,s,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,a=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,a=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,i,a,s){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-r.x,u=e.y-r.y,p=e.z-r.z,_=t.x-r.x,M=t.y-r.y,m=t.z-r.z,f=i.x-r.x,S=i.y-r.y,A=i.z-r.z,y=Math.abs(l),w=Math.abs(c),T=Math.abs(h);let g,b,k,L,O,z,K,C,W,P,D,N;if(y>=w&&y>=T?(k=l,z=d,W=_,N=f,l>=0?(g=c,b=h,L=u,O=p,K=M,C=m,P=S,D=A):(g=h,b=c,L=p,O=u,K=m,C=M,P=A,D=S)):w>=T?(k=c,z=u,W=M,N=S,c>=0?(g=h,b=l,L=p,O=d,K=m,C=_,P=A,D=f):(g=l,b=h,L=d,O=p,K=_,C=m,P=f,D=A)):(k=h,z=p,W=m,N=A,h>=0?(g=l,b=c,L=d,O=u,K=_,C=M,P=f,D=S):(g=c,b=l,L=u,O=d,K=M,C=_,P=S,D=f)),k===0)return null;const B=g/k,$=b/k,te=1/k,Se=L-B*z,ke=O-$*z,j=K-B*W,Y=C-$*W,ae=P-B*N,Te=D-$*N,re=ae*Y-Te*j,Ne=Se*Te-ke*ae,Mt=j*ke-Y*Se;if(a){if(re<0||Ne<0||Mt<0)return null}else if((re<0||Ne<0||Mt<0)&&(re>0||Ne>0||Mt>0))return null;const Pe=re+Ne+Mt;if(Pe===0)return null;const at=te*(re*z+Ne*W+Mt*N);return(Pe>0?at<0:at>0)?null:this.at(at/Pe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ei extends Xa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jc=new ut,Ji=new Kl,js=new Wl,$c=new F,$s=new F,Js=new F,Qs=new F,Ro=new F,er=new F,Jc=new F,tr=new F;class Me extends Ot{constructor(e=new Hn,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(a,e);const o=this.morphTargetInfluences;if(s&&o){er.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(Ro.fromBufferAttribute(d,e),r?er.addScaledVector(Ro,h):er.addScaledVector(Ro.sub(t),h))}t.add(er)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),js.copy(i.boundingSphere),js.applyMatrix4(s),Ji.copy(e.ray).recast(e.near),!(js.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(js,$c)===null||Ji.origin.distanceToSquared($c)>(e.far-e.near)**2))&&(jc.copy(s).invert(),Ji.copy(e.ray).applyMatrix4(jc),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,i){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,M=u.length;_<M;_++){const m=u[_],f=r[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=S,w=A;y<w;y+=3){const T=o.getX(y),g=o.getX(y+1),b=o.getX(y+2);a=nr(this,f,e,i,c,h,d,T,g,b),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const _=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=_,f=M;m<f;m+=3){const S=o.getX(m),A=o.getX(m+1),y=o.getX(m+2);a=nr(this,r,e,i,c,h,d,S,A,y),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,M=u.length;_<M;_++){const m=u[_],f=r[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=S,w=A;y<w;y+=3){const T=y,g=y+1,b=y+2;a=nr(this,f,e,i,c,h,d,T,g,b),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=_,f=M;m<f;m+=3){const S=m,A=m+1,y=m+2;a=nr(this,r,e,i,c,h,d,S,A,y),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}}function ep(n,e,t,i,a,s,r,o){let l;if(e.side===cn?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,e.side===aa,o),l===null)return null;tr.copy(o),tr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(tr);return c<t.near||c>t.far?null:{distance:c,point:tr.clone(),object:n}}function nr(n,e,t,i,a,s,r,o,l,c){n.getVertexPosition(o,$s),n.getVertexPosition(l,Js),n.getVertexPosition(c,Qs);const h=ep(n,e,t,i,$s,Js,Qs,Jc);if(h){const d=new F;Pn.getBarycoord(Jc,$s,Js,Qs,d),a&&(h.uv=Pn.getInterpolatedAttribute(a,o,l,c,d,new Ce)),s&&(h.uv1=Pn.getInterpolatedAttribute(s,o,l,c,d,new Ce)),r&&(h.normal=Pn.getInterpolatedAttribute(r,o,l,c,d,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new F,materialIndex:0};Pn.getNormal($s,Js,Qs,u.normal),h.face=u,h.barycoord=d}return h}class tp extends $t{constructor(e=null,t=1,i=1,a,s,r,o,l,c=Ct,h=Ct,d,u){super(null,r,o,l,c,h,a,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qi=new Wl,np=new Ce(.5,.5),ir=new F;class xs{constructor(e=new hi,t=new hi,i=new hi,a=new hi,s=new hi,r=new hi){this.planes=[e,t,i,a,s,r]}set(e,t,i,a,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fn,i=!1){const a=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],p=s[7],_=s[8],M=s[9],m=s[10],f=s[11],S=s[12],A=s[13],y=s[14],w=s[15];if(a[0].setComponents(c-r,p-h,f-_,w-S).normalize(),a[1].setComponents(c+r,p+h,f+_,w+S).normalize(),a[2].setComponents(c+o,p+d,f+M,w+A).normalize(),a[3].setComponents(c-o,p-d,f-M,w-A).normalize(),i)a[4].setComponents(l,u,m,y).normalize(),a[5].setComponents(c-l,p-u,f-m,w-y).normalize();else if(a[4].setComponents(c-l,p-u,f-m,w-y).normalize(),t===Fn)a[5].setComponents(c+l,p+u,f+m,w+y).normalize();else if(t===_s)a[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);const t=np.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){const t=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const a=t[i];if(ir.x=a.normal.x>0?e.max.x:e.min.x,ir.y=a.normal.y>0?e.max.y:e.min.y,ir.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(ir)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Qc=new ut;class Yl{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let a=0;a<t.length;a++){const s=t[a];Qc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new xs),i[a].setFromProjectionMatrix(Qc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new xs),t[a].copy(i[a]);return this._count=e._count,this}clone(){return new Yl().copy(this)}}class Ed extends $t{constructor(e=[],t=Fa,i,a,s,r,o,l,c,h){super(e,t,i,a,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Br extends $t{constructor(e,t,i,a,s,r,o,l,c){super(e,t,i,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class za extends $t{constructor(e,t,i=Jn,a,s,r,o=Ct,l=Ct,c,h=zi,d=1){if(h!==zi&&h!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,a,s,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Td extends za{constructor(e,t=Jn,i=Fa,a,s,r=Ct,o=Ct,l,c=zi){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,a,s,r,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ad extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ie extends Hn{constructor(e=1,t=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,p=0;_("z","y","x",-1,-1,i,t,e,r,s,0),_("z","y","x",1,-1,i,t,-e,r,s,1),_("x","z","y",1,1,e,i,t,a,r,2),_("x","z","y",1,-1,e,i,-t,a,r,3),_("x","y","z",1,-1,e,t,i,a,s,4),_("x","y","z",-1,-1,e,t,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(d,2));function _(M,m,f,S,A,y,w,T,g,b,k){const L=y/g,O=w/b,z=y/2,K=w/2,C=T/2,W=g+1,P=b+1;let D=0,N=0;const B=new F;for(let $=0;$<P;$++){const te=$*O-K;for(let Se=0;Se<W;Se++){const ke=Se*L-z;B[M]=ke*S,B[m]=te*A,B[f]=C,c.push(B.x,B.y,B.z),B[M]=0,B[m]=0,B[f]=T>0?1:-1,h.push(B.x,B.y,B.z),d.push(Se/g),d.push(1-$/b),D+=1}}for(let $=0;$<b;$++)for(let te=0;te<g;te++){const Se=u+te+W*$,ke=u+te+W*($+1),j=u+(te+1)+W*($+1),Y=u+(te+1)+W*$;l.push(Se,ke,Y),l.push(ke,j,Y),N+=6}o.addGroup(p,N,k),p+=N,u+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ie(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ii extends Hn{constructor(e=1,t=1,i=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;a=Math.floor(a),s=Math.floor(s);const h=[],d=[],u=[],p=[];let _=0;const M=[],m=i/2;let f=0;S(),r===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Ft(d,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(p,2));function S(){const y=new F,w=new F;let T=0;const g=(t-e)/i;for(let b=0;b<=s;b++){const k=[],L=b/s,O=L*(t-e)+e;for(let z=0;z<=a;z++){const K=z/a,C=K*l+o,W=Math.sin(C),P=Math.cos(C);w.x=O*W,w.y=-L*i+m,w.z=O*P,d.push(w.x,w.y,w.z),y.set(W,g,P).normalize(),u.push(y.x,y.y,y.z),p.push(K,1-L),k.push(_++)}M.push(k)}for(let b=0;b<a;b++)for(let k=0;k<s;k++){const L=M[k][b],O=M[k+1][b],z=M[k+1][b+1],K=M[k][b+1];(e>0||k!==0)&&(h.push(L,O,K),T+=3),(t>0||k!==s-1)&&(h.push(O,z,K),T+=3)}c.addGroup(f,T,0),f+=T}function A(y){const w=_,T=new Ce,g=new F;let b=0;const k=y===!0?e:t,L=y===!0?1:-1;for(let z=1;z<=a;z++)d.push(0,m*L,0),u.push(0,L,0),p.push(.5,.5),_++;const O=_;for(let z=0;z<=a;z++){const C=z/a*l+o,W=Math.cos(C),P=Math.sin(C);g.x=k*P,g.y=m*L,g.z=k*W,d.push(g.x,g.y,g.z),u.push(0,L,0),T.x=W*.5+.5,T.y=P*.5*L+.5,p.push(T.x,T.y),_++}for(let z=0;z<a;z++){const K=w+z,C=O+z;y===!0?h.push(C,C+1,K):h.push(C+1,C,K),b+=3}c.addGroup(f,b,y===!0?1:2),f+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pr extends Ii{constructor(e=1,t=1,i=32,a=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,i,a,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:a,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Pr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jt extends Hn{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};const s=e/2,r=t/2,o=Math.floor(i),l=Math.floor(a),c=o+1,h=l+1,d=e/o,u=t/l,p=[],_=[],M=[],m=[];for(let f=0;f<h;f++){const S=f*u-r;for(let A=0;A<c;A++){const y=A*d-s;_.push(y,-S,0),M.push(0,0,1),m.push(A/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){const A=S+c*f,y=S+c*(f+1),w=S+1+c*(f+1),T=S+1+c*f;p.push(A,y,T),p.push(y,w,T)}this.setIndex(p),this.setAttribute("position",new Ft(_,3)),this.setAttribute("normal",new Ft(M,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.width,e.height,e.widthSegments,e.heightSegments)}}class ql extends Hn{constructor(e=.5,t=1,i=32,a=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:a,thetaStart:s,thetaLength:r},i=Math.max(3,i),a=Math.max(1,a);const o=[],l=[],c=[],h=[];let d=e;const u=(t-e)/a,p=new F,_=new Ce;for(let M=0;M<=a;M++){for(let m=0;m<=i;m++){const f=s+m/i*r;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,h.push(_.x,_.y)}d+=u}for(let M=0;M<a;M++){const m=M*(i+1);for(let f=0;f<i;f++){const S=f+m,A=S,y=S+i+1,w=S+i+2,T=S+1;o.push(A,y,T),o.push(y,w,T)}}this.setIndex(o),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ql(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Zl extends Hn{constructor(e=1,t=32,i=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new F,u=new F,p=[],_=[],M=[],m=[];for(let f=0;f<=i;f++){const S=[],A=f/i,y=r+A*o,w=e*Math.cos(y),T=Math.sqrt(e*e-w*w);let g=0;f===0&&r===0?g=.5/t:f===i&&l===Math.PI&&(g=-.5/t);for(let b=0;b<=t;b++){const k=b/t,L=a+k*s;d.x=-T*Math.cos(L),d.y=w,d.z=T*Math.sin(L),_.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),m.push(k+g,1-A),S.push(c++)}h.push(S)}for(let f=0;f<i;f++)for(let S=0;S<t;S++){const A=h[f][S+1],y=h[f][S],w=h[f+1][S],T=h[f+1][S+1];(f!==0||r>0)&&p.push(A,y,T),(f!==i-1||l<Math.PI)&&p.push(y,w,T)}this.setIndex(p),this.setAttribute("position",new Ft(_,3)),this.setAttribute("normal",new Ft(M,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ha(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const a=n[t][i];if(eu(a))a.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(eu(a[0])){const s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][i]=s}else e[t][i]=a.slice();else e[t][i]=a}}return e}function nn(n){const e={};for(let t=0;t<n.length;t++){const i=Ha(n[t]);for(const a in i)e[a]=i[a]}return e}function eu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ip(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const ap={clone:Ha,merge:nn};var sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vi extends Xa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sp,this.fragmentShader=rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ha(e.uniforms),this.uniformsGroups=ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(a.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(a.value);break;case"v3":this.uniforms[i].value=new F().fromArray(a.value);break;case"v4":this.uniforms[i].value=new vt().fromArray(a.value);break;case"m3":this.uniforms[i].value=new Fe().fromArray(a.value);break;case"m4":this.uniforms[i].value=new ut().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class op extends Vi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ve extends Xa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lp extends Xa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cp extends Xa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class jl extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class up extends jl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Po=new ut,tu=new F,nu=new F;class dp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(tu),nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,a){Po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Po,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,l=a?a.x/s.x:0,c=a?a.y/s.y:0;e.coordinateSystem===_s||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Po)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ar=new F,sr=new Hi,Vn=new F;class Rd extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ar,sr,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ar,sr,Vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ar,sr,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ar,sr,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ri=new F,iu=new Ce,au=new Ce;class kn extends Rd{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=El*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return El*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,iu,au),t.subVectors(au,iu)}setViewOffset(e,t,i,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xr*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,t-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Pd extends Rd{constructor(e=-1,t=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-e,r=i+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class hp extends dp{constructor(){super(new Pd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fp extends jl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new hp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class pp extends jl{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ea=-90,Ta=1;class Tl extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new kn(Ea,Ta,e,t);a.layers=this.layers,this.add(a);const s=new kn(Ea,Ta,e,t);s.layers=this.layers,this.add(s);const r=new kn(Ea,Ta,e,t);r.layers=this.layers,this.add(r);const o=new kn(Ea,Ta,e,t);o.layers=this.layers,this.add(o);const l=new kn(Ea,Ta,e,t);l.layers=this.layers,this.add(l);const c=new kn(Ea,Ta,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,a,s,r,o,l]=t;for(const c of t)this.remove(c);if(e===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_s)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class mp extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const su=new ut;class gp{constructor(e,t,i=0,a=1/0){this.ray=new Kl(e,t),this.near=i,this.far=a,this.camera=null,this.layers=new Vl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return su.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(su),this}intersectObject(e,t=!0,i=[]){return Al(e,this,i,t),i.sort(ru),i}intersectObjects(e,t=!0,i=[]){for(let a=0,s=e.length;a<s;a++)Al(e[a],this,i,t);return i.sort(ru),i}}function ru(n,e){return n.distance-e.distance}function Al(n,e,t,i){let a=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(a=!1),a===!0&&i===!0){const s=n.children;for(let r=0,o=s.length;r<o;r++)Al(s[r],e,t,!0)}}class _p{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ue("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class ou{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class xp extends Xi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function lu(n,e,t,i){const a=vp(i);switch(t){case ld:return n*e;case ud:return n*e/a.components*a.byteLength;case Bl:return n*e/a.components*a.byteLength;case sa:return n*e*2/a.components*a.byteLength;case zl:return n*e*2/a.components*a.byteLength;case cd:return n*e*3/a.components*a.byteLength;case jn:return n*e*4/a.components*a.byteLength;case Hl:return n*e*4/a.components*a.byteLength;case fr:case pr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mr:case gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qo:case jo:return Math.max(n,16)*Math.max(e,8)/4;case Yo:case Zo:return Math.max(n,8)*Math.max(e,8)/2;case $o:case Jo:case el:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qo:case br:case nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ol:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ll:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case cl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case pl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ml:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case gl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _l:case xl:case vl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ml:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yr:case bl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vp(n){switch(n){case _n:case ad:return{byteLength:1,components:1};case gs:case sd:case Qn:return{byteLength:2,components:1};case Ol:case Fl:return{byteLength:2,components:4};case Jn:case kl:case Zn:return{byteLength:4,components:1};case rd:case od:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ul}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ul);function Cd(){let n=null,e=!1,t=null,i=null;function a(s,r){i=n.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Mp(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<d.length;p++){const _=d[u],M=d[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++u,d[u]=M)}d.length=u+1;for(let p=0,_=d.length;p<_;p++){const M=d[p];n.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}var Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bp=`#ifdef USE_ALPHAHASH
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
#endif`,yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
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
#endif`,Rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Np=`#ifdef USE_IRIDESCENCE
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
#endif`,Up=`#ifdef USE_BUMPMAP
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Xp=`vec3 transformedNormal = objectNormal;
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
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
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
}`,lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,hm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,xm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vm=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cm=`#if defined( USE_POINTS_UV )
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,Om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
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
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,s0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,r0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,v0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,w0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,P0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,I0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,U0=`uniform vec3 diffuse;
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
}`,k0=`#define LAMBERT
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
}`,O0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,F0=`#define MATCAP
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
}`,B0=`#define MATCAP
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
}`,z0=`#define NORMAL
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
}`,H0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,G0=`#define PHONG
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
}`,V0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,W0=`#define STANDARD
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
}`,X0=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,K0=`#define TOON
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
}`,Y0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,q0=`uniform float size;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,$0=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,J0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Sp,alphahash_pars_fragment:bp,alphamap_fragment:yp,alphamap_pars_fragment:Ep,alphatest_fragment:Tp,alphatest_pars_fragment:Ap,aomap_fragment:wp,aomap_pars_fragment:Rp,batching_pars_vertex:Pp,batching_vertex:Cp,begin_vertex:Lp,beginnormal_vertex:Dp,bsdfs:Ip,iridescence_fragment:Np,bumpmap_pars_fragment:Up,clipping_planes_fragment:kp,clipping_planes_pars_fragment:Op,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Bp,color_fragment:zp,color_pars_fragment:Hp,color_pars_vertex:Gp,color_vertex:Vp,common:Wp,defaultnormal_vertex:Xp,displacementmap_pars_vertex:Kp,displacementmap_vertex:Yp,emissivemap_fragment:qp,emissivemap_pars_fragment:Zp,colorspace_fragment:jp,colorspace_pars_fragment:$p,envmap_fragment:Jp,envmap_common_pars_fragment:Qp,envmap_pars_fragment:em,envmap_pars_vertex:tm,envmap_physical_pars_fragment:hm,envmap_vertex:nm,fog_vertex:im,fog_pars_vertex:am,fog_fragment:sm,fog_pars_fragment:rm,gradientmap_pars_fragment:om,lightmap_pars_fragment:lm,lights_lambert_fragment:cm,lights_lambert_pars_fragment:um,lights_pars_begin:dm,lights_toon_fragment:fm,lights_toon_pars_fragment:pm,lights_phong_fragment:mm,lights_phong_pars_fragment:gm,lights_physical_fragment:_m,lights_physical_pars_fragment:xm,lights_fragment_begin:vm,lights_fragment_maps:Mm,lights_fragment_end:Sm,lightprobes_pars_fragment:bm,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:Em,logdepthbuf_pars_vertex:Tm,logdepthbuf_vertex:Am,map_fragment:wm,map_pars_fragment:Rm,map_particle_fragment:Pm,map_particle_pars_fragment:Cm,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Im,morphcolor_vertex:Nm,morphnormal_vertex:Um,morphtarget_pars_vertex:km,morphtarget_vertex:Om,normal_fragment_begin:Fm,normal_fragment_maps:Bm,normal_pars_fragment:zm,normal_pars_vertex:Hm,normal_vertex:Gm,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:Km,iridescence_pars_fragment:Ym,opaque_fragment:qm,packing:Zm,premultiplied_alpha_fragment:jm,project_vertex:$m,dithering_fragment:Jm,dithering_pars_fragment:Qm,roughnessmap_fragment:e0,roughnessmap_pars_fragment:t0,shadowmap_pars_fragment:n0,shadowmap_pars_vertex:i0,shadowmap_vertex:a0,shadowmask_pars_fragment:s0,skinbase_vertex:r0,skinning_pars_vertex:o0,skinning_vertex:l0,skinnormal_vertex:c0,specularmap_fragment:u0,specularmap_pars_fragment:d0,tonemapping_fragment:h0,tonemapping_pars_fragment:f0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:g0,uv_pars_vertex:_0,uv_vertex:x0,worldpos_vertex:v0,background_vert:M0,background_frag:S0,backgroundCube_vert:b0,backgroundCube_frag:y0,cube_vert:E0,cube_frag:T0,depth_vert:A0,depth_frag:w0,distance_vert:R0,distance_frag:P0,equirect_vert:C0,equirect_frag:L0,linedashed_vert:D0,linedashed_frag:I0,meshbasic_vert:N0,meshbasic_frag:U0,meshlambert_vert:k0,meshlambert_frag:O0,meshmatcap_vert:F0,meshmatcap_frag:B0,meshnormal_vert:z0,meshnormal_frag:H0,meshphong_vert:G0,meshphong_frag:V0,meshphysical_vert:W0,meshphysical_frag:X0,meshtoon_vert:K0,meshtoon_frag:Y0,points_vert:q0,points_frag:Z0,shadow_vert:j0,shadow_frag:$0,sprite_vert:J0,sprite_frag:Q0},xe={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Xn={basic:{uniforms:nn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:nn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:nn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:nn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:nn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Be(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:nn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:nn([xe.points,xe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:nn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:nn([xe.common,xe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:nn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:nn([xe.sprite,xe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:nn([xe.common,xe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:nn([xe.lights,xe.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Xn.physical={uniforms:nn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const rr={r:0,b:0,g:0},eg=new ut,Ld=new Fe;Ld.set(-1,0,0,0,1,0,0,0,1);function tg(n,e,t,i,a,s){const r=new Be(0);let o=a===!0?0:1,l,c,h=null,d=0,u=null;function p(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){const y=S.backgroundBlurriness>0;A=e.get(A,y)}return A}function _(S){let A=!1;const y=p(S);y===null?m(r,o):y&&y.isColor&&(m(y,1),A=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(S,A){const y=p(A);y&&y.isCubeTexture?(c===void 0&&(c=new Me(new Ie(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:Ha(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(A.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ld),c.material.toneMapped=Je.getTransfer(y.colorSpace)!==rt,(h!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Me(new Jt(2,2),new Vi({name:"BackgroundMaterial",uniforms:Ha(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:aa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Je.getTransfer(y.colorSpace)!==rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,A){S.getRGB(rr,wd(n)),t.buffers.color.setClear(rr.r,rr.g,rr.b,A,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(S,A=1){r.set(S),o=A,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(r,o)},render:_,addToRenderList:M,dispose:f}}function ng(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=u(null);let s=a,r=!1;function o(O,z,K,C,W){let P=!1;const D=d(O,C,K,z);s!==D&&(s=D,c(s.object)),P=p(O,C,K,W),P&&_(O,C,K,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(P||r)&&(r=!1,y(O,z,K,C),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function d(O,z,K,C){const W=C.wireframe===!0;let P=i[z.id];P===void 0&&(P={},i[z.id]=P);const D=O.isInstancedMesh===!0?O.id:0;let N=P[D];N===void 0&&(N={},P[D]=N);let B=N[K.id];B===void 0&&(B={},N[K.id]=B);let $=B[W];return $===void 0&&($=u(l()),B[W]=$),$}function u(O){const z=[],K=[],C=[];for(let W=0;W<t;W++)z[W]=0,K[W]=0,C[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:K,attributeDivisors:C,object:O,attributes:{},index:null}}function p(O,z,K,C){const W=s.attributes,P=z.attributes;let D=0;const N=K.getAttributes();for(const B in N)if(N[B].location>=0){const te=W[B];let Se=P[B];if(Se===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&(Se=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&(Se=O.instanceColor)),te===void 0||te.attribute!==Se||Se&&te.data!==Se.data)return!0;D++}return s.attributesNum!==D||s.index!==C}function _(O,z,K,C){const W={},P=z.attributes;let D=0;const N=K.getAttributes();for(const B in N)if(N[B].location>=0){let te=P[B];te===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&(te=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&(te=O.instanceColor));const Se={};Se.attribute=te,te&&te.data&&(Se.data=te.data),W[B]=Se,D++}s.attributes=W,s.attributesNum=D,s.index=C}function M(){const O=s.newAttributes;for(let z=0,K=O.length;z<K;z++)O[z]=0}function m(O){f(O,0)}function f(O,z){const K=s.newAttributes,C=s.enabledAttributes,W=s.attributeDivisors;K[O]=1,C[O]===0&&(n.enableVertexAttribArray(O),C[O]=1),W[O]!==z&&(n.vertexAttribDivisor(O,z),W[O]=z)}function S(){const O=s.newAttributes,z=s.enabledAttributes;for(let K=0,C=z.length;K<C;K++)z[K]!==O[K]&&(n.disableVertexAttribArray(K),z[K]=0)}function A(O,z,K,C,W,P,D){D===!0?n.vertexAttribIPointer(O,z,K,W,P):n.vertexAttribPointer(O,z,K,C,W,P)}function y(O,z,K,C){M();const W=C.attributes,P=K.getAttributes(),D=z.defaultAttributeValues;for(const N in P){const B=P[N];if(B.location>=0){let $=W[N];if($===void 0&&(N==="instanceMatrix"&&O.instanceMatrix&&($=O.instanceMatrix),N==="instanceColor"&&O.instanceColor&&($=O.instanceColor)),$!==void 0){const te=$.normalized,Se=$.itemSize,ke=e.get($);if(ke===void 0)continue;const j=ke.buffer,Y=ke.type,ae=ke.bytesPerElement,Te=Y===n.INT||Y===n.UNSIGNED_INT||$.gpuType===kl;if($.isInterleavedBufferAttribute){const re=$.data,Ne=re.isInterleavedBuffer===!0?re.stride:re.itemSize,Mt=$.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let Pe=0;Pe<B.locationSize;Pe++)f(B.location+Pe,re.meshPerAttribute);O.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Pe=0;Pe<B.locationSize;Pe++)m(B.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Pe=0;Pe<B.locationSize;Pe++)A(B.location+Pe,Se/B.locationSize,Y,te,Ne*ae,(Mt+Se/B.locationSize*Pe)*ae,Te)}else{if($.isInstancedBufferAttribute){for(let re=0;re<B.locationSize;re++)f(B.location+re,$.meshPerAttribute);O.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let re=0;re<B.locationSize;re++)m(B.location+re);n.bindBuffer(n.ARRAY_BUFFER,j);for(let re=0;re<B.locationSize;re++)A(B.location+re,Se/B.locationSize,Y,te,Se*ae,Se/B.locationSize*re*ae,Te)}}else if(D!==void 0){const te=D[N];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(B.location,te);break;case 3:n.vertexAttrib3fv(B.location,te);break;case 4:n.vertexAttrib4fv(B.location,te);break;default:n.vertexAttrib1fv(B.location,te)}}}}S()}function w(){k();for(const O in i){const z=i[O];for(const K in z){const C=z[K];for(const W in C){const P=C[W];for(const D in P)h(P[D].object),delete P[D];delete C[W]}}delete i[O]}}function T(O){if(i[O.id]===void 0)return;const z=i[O.id];for(const K in z){const C=z[K];for(const W in C){const P=C[W];for(const D in P)h(P[D].object),delete P[D];delete C[W]}}delete i[O.id]}function g(O){for(const z in i){const K=i[z];for(const C in K){const W=K[C];if(W[O.id]===void 0)continue;const P=W[O.id];for(const D in P)h(P[D].object),delete P[D];delete W[O.id]}}}function b(O){for(const z in i){const K=i[z],C=O.isInstancedMesh===!0?O.id:0,W=K[C];if(W!==void 0){for(const P in W){const D=W[P];for(const N in D)h(D[N].object),delete D[N];delete W[P]}delete K[C],Object.keys(K).length===0&&delete i[z]}}}function k(){L(),r=!0,s!==a&&(s=a,c(s.object))}function L(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:k,resetDefaultState:L,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:m,disableUnusedAttributes:S}}function ig(n,e,t){let i;function a(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function ag(n,e,t,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(g){return!(g!==jn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const b=g===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==_n&&g!==Zn&&!b&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:y,maxSamples:w,samples:T}}function sg(n){const e=this;let t=null,i=0,a=!1,s=!1;const r=new hi,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||i!==0||a;return a=u,i=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){const _=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!a||_===null||_.length===0||s&&!m)s?h(null):c();else{const S=s?0:i,A=S*4;let y=f.clippingState||null;l.value=y,y=h(_,u,A,p);for(let w=0;w!==A;++w)y[w]=t[w];f.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,p,_){const M=d!==null?d.length:0;let m=null;if(M!==0){if(m=l.value,_!==!0||m===null){const f=p+M*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let A=0,y=p;A!==M;++A,y+=4)r.copy(d[A]).applyMatrix4(S,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}class $l extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new Ed(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Ie(5,5,5),s=new Vi({name:"CubemapFromEquirect",uniforms:Ha(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Na});s.uniforms.tEquirect.value=t;const r=new Me(a,s),o=t.minFilter;return t.minFilter===Ni&&(t.minFilter=pn),new Tl(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,a);e.setRenderTarget(s)}}const cu=256,rg=3,og=20,Dd=256,Id=16,lg=3,cg=new F,ug=new Be;class Cr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Tl(1,10,null),this._boxMesh=new Me(new Ie(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,a=100,s={}){const{size:r=256,position:o=cg}=s,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(ug));const m=new Tl(i,a,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=_,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cu,Lf(e))}_fromTexture(e,t){e.mapping===Fa||e.mapping===ms?this._setSize(e.image.length===0?cu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=uu(e,!1,!1),i=Math.log2(e)-rg;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=uu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Fa||e.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=du()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dg(),this._integrationMaterial=hg());const t=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Id);for(let r=0;r<=i;r++){const o=Cr.lodToRoughness(r,i);if(r>i-lg)s.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Dd*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fg());const i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(e,0,i),a.envMap.value=e.texture,this._renderCube(s,0,i)}}function uu(n,e,t){return new $l(n,{minFilter:Ni,generateMipmaps:e,type:Qn,colorSpace:Er,depthBuffer:t})}function Cs(n,e,t){return new Vi({name:n,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:cn,blending:Na,depthTest:!1,depthWrite:!1})}function dg(){return Cs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function hg(){return Cs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Id}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fg(){return Cs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${og}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function du(){return Cs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function hu(){return Cs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pg(n){let e=new WeakMap,t=new WeakMap,i=null;function a(u,p=!1){return u==null?null:p?r(u):s(u)}function s(u){if(u&&u.isTexture){const p=u.mapping;if(p===no||p===io)if(e.has(u)){const _=e.get(u).texture;return o(_,u.mapping)}else{const _=u.image;if(_&&_.height>0){const M=new $l(_.height);return M.fromEquirectangularTexture(n,u),e.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const p=u.mapping,_=p===no||p===io,M=p===Fa||p===ms;if(_||M){let m=t.get(u);const f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new Cr(n)),m=_?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const S=u.image;return _&&S&&S.height>0||M&&S&&l(S)?(i===null&&(i=new Cr(n)),m=_?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===no?u.mapping=Fa:p===io&&(u.mapping=ms),u}function l(u){let p=0;const _=6;for(let M=0;M<_;M++)u[M]!==void 0&&p++;return p===_}function c(u){const p=u.target;p.removeEventListener("dispose",c);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(u){const p=u.target;p.removeEventListener("dispose",h);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:d}}function mg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&_r("WebGLRenderer: "+i+" extension not supported."),a}}}function gg(n,e,t,i){const a={},s=new WeakMap,r=new FinalizationRegistry(_=>delete a[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete a[_.id],r.unregister(_);const M=s.get(_);M&&(e.remove(M),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,M){return a[M.id]!==void 0||(M.addEventListener("dispose",o),a[M.id]=new WeakRef(M),r.register(M,M.id,M),t.memory.geometries++),M}function h(_){const M=_.attributes;for(const m in M)e.update(M[m],n.ARRAY_BUFFER)}function d(_){const M=_.index,m=_.attributes.position;let f=0;if(m===void 0)return;const S=M!==null?M.array.length:m.array.length/3-1,A=m.count>=65535?Sd:Md,y=new A(Math.ceil(S/3)*6,1),w=y.array;if(M!==null){const g=M.array;f=M.version;for(let b=0,k=0;b<S;b+=3){const L=g[b+0],O=g[b+1],z=g[b+2];w[k++]=L,w[k++]=O,w[k++]=O,w[k++]=z,w[k++]=z,w[k++]=L}}else{f=m.version;for(let g=0,b=0;g<S;g+=3){const k=g+0,L=g+1,O=g+2;w[b++]=k,w[b++]=L,w[b++]=L,w[b++]=O,w[b++]=O,w[b++]=k}}y.version=f;const T=s.get(_);T&&e.remove(T),s.set(_,y)}function u(_){const M=s.get(_);if(M){const m=_.index;m!==null&&M.version<m.version&&d(_)}else d(_);return s.get(_)}function p(){for(const _ in a){const M=a[_].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function _g(n,e,t){let i;function a(d){i=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,u){n.drawElements(i,u,s,d*r),t.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,s,d*r,p),t.update(u,i,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,p);let M=0;for(let m=0;m<p;m++)M+=u[m];t.update(M,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function xg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:tt("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function vg(n,e,t){const i=new WeakMap,a=new vt;function s(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let k=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",k)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let A=0;p===!0&&(A=1),_===!0&&(A=2),M===!0&&(A=3);let y=o.attributes.position.count*A,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const T=new Float32Array(y*w*4*d),g=new xd(T,y,w,d);g.type=Zn,g.needsUpdate=!0;const b=A*4;for(let L=0;L<d;L++){const O=m[L],z=f[L],K=S[L],C=y*w*4*L;for(let W=0;W<O.count;W++){const P=W*b;p===!0&&(a.fromBufferAttribute(O,W),T[C+P+0]=a.x,T[C+P+1]=a.y,T[C+P+2]=a.z,T[C+P+3]=0),_===!0&&(a.fromBufferAttribute(z,W),T[C+P+4]=a.x,T[C+P+5]=a.y,T[C+P+6]=a.z,T[C+P+7]=0),M===!0&&(a.fromBufferAttribute(K,W),T[C+P+8]=a.x,T[C+P+9]=a.y,T[C+P+10]=a.z,T[C+P+11]=K.itemSize===4?a.w:1)}}u={count:d,texture:g,size:new Ce(y,w)},i.set(o,u),o.addEventListener("dispose",k)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];const _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function Mg(n,e,t,i,a){let s=new WeakMap;function r(c){const h=a.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}const Sg={[ju]:"LINEAR_TONE_MAPPING",[$u]:"REINHARD_TONE_MAPPING",[Ju]:"CINEON_TONE_MAPPING",[Qu]:"ACES_FILMIC_TONE_MAPPING",[td]:"AGX_TONE_MAPPING",[nd]:"NEUTRAL_TONE_MAPPING",[ed]:"CUSTOM_TONE_MAPPING"};function bg(n,e,t,i,a,s){const r=new $n(e,t,{type:n,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Hn;h.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ft([0,2,0,0,2,0],2));const d=new op({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Me(h,d),p=new Pd(-1,1,1,-1,0,1);let _=null,M=null,m=!1,f,S=null,A=[],y=!1;this.setSize=function(w,T){r.setSize(w,T),o!==null&&o.setSize(w,T),l!==null&&l.setSize(w,T);for(let g=0;g<A.length;g++){const b=A[g];b.setSize&&b.setSize(w,T)}},this.setEffects=function(w){A=w,y=A.length>0&&A[0].isRenderPass===!0;const T=r.width,g=r.height;A.length>0&&o===null&&(o=new $n(T,g,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new $n(T,g,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));const b=a===!0&&A.some(k=>k.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&c===null&&(c=new za(T,g),s===!0&&(c.format=Ui,c.type=Ba)),r.dispose(),r.depthTexture=b?c:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let k=0;k<A.length;k++){const L=A[k];L.setSize&&L.setSize(T,g),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,T){if(m||w.toneMapping===vi&&A.length===0)return!1;if(S=T,T!==null){const g=T.width,b=T.height;(r.width!==g||r.height!==b)&&this.setSize(g,b)}return y===!1&&w.setRenderTarget(r),f=w.toneMapping,w.toneMapping=vi,!0},this.hasRenderPass=function(){return y},this.end=function(w,T){w.toneMapping=f,m=!0;let g=r,b=o;for(let k=0;k<A.length;k++){const L=A[k];L.enabled!==!1&&(L.render(w,b,g,T),L.needsSwap!==!1&&(g=b,b=b===o?l:o))}if(_!==w.outputColorSpace||M!==w.toneMapping){_=w.outputColorSpace,M=w.toneMapping,d.defines={},Je.getTransfer(_)===rt&&(d.defines.SRGB_TRANSFER="");const k=Sg[M];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(S),w.render(u,p),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const Nd=new $t,Ud=new za(1,1),kd=new Td(1),Od=new xd,Fd=new Ff,Bd=new Ed,fu=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),_u=new Float32Array(4);function Ka(n,e,t){const i=n[0];if(i<=0||i>0)return n;const a=e*t;let s=fu[a];if(s===void 0&&(s=new Float32Array(a),fu[a]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zr(n,e){let t=pu[e];t===void 0&&(t=new Int32Array(e),pu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function yg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Eg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function Tg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function Ag(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function wg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;_u.set(i),n.uniformMatrix2fv(this.addr,!1,_u),Dt(t,i)}}function Rg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;gu.set(i),n.uniformMatrix3fv(this.addr,!1,gu),Dt(t,i)}}function Pg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;mu.set(i),n.uniformMatrix4fv(this.addr,!1,mu),Dt(t,i)}}function Cg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Lg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function Dg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function Ig(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function Ng(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ug(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function kg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function Og(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function Hr(n){return n.version===0&&(n.compareFunction=fd,n.needsUpdate=!0),n}function Fg(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?s=Hr(Ud):s=Nd,t.setTexture2D(e||s,a)}function Bg(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||Fd,a)}function zg(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Hr(kd):s=Bd,t.setTextureCube(e||s,a)}function Hg(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||Od,a)}function Gg(n){switch(n){case 5126:return yg;case 35664:return Eg;case 35665:return Tg;case 35666:return Ag;case 35674:return wg;case 35675:return Rg;case 35676:return Pg;case 5124:case 35670:return Cg;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ig;case 5125:return Ng;case 36294:return Ug;case 36295:return kg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Hg}}function Vg(n,e){n.uniform1fv(this.addr,e)}function Wg(n,e){const t=Ka(e,this.size,2);n.uniform2fv(this.addr,t)}function Xg(n,e){const t=Ka(e,this.size,3);n.uniform3fv(this.addr,t)}function Kg(n,e){const t=Ka(e,this.size,4);n.uniform4fv(this.addr,t)}function Yg(n,e){const t=Ka(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function qg(n,e){const t=Ka(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Zg(n,e){const t=Ka(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function jg(n,e){n.uniform1iv(this.addr,e)}function $g(n,e){n.uniform2iv(this.addr,e)}function Jg(n,e){n.uniform3iv(this.addr,e)}function Qg(n,e){n.uniform4iv(this.addr,e)}function e_(n,e){n.uniform1uiv(this.addr,e)}function t_(n,e){n.uniform2uiv(this.addr,e)}function n_(n,e){n.uniform3uiv(this.addr,e)}function i_(n,e){n.uniform4uiv(this.addr,e)}function a_(n,e,t){const i=this.cache,a=e.length,s=zr(t,a);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=Hr(Ud):r=Nd;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function s_(n,e,t){const i=this.cache,a=e.length,s=zr(t,a);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||Fd,s[r])}function r_(n,e,t){const i=this.cache,a=e.length,s=zr(t,a);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Hr(kd):r=Bd;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||r,s[o])}function o_(n,e,t){const i=this.cache,a=e.length,s=zr(t,a);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||Od,s[r])}function l_(n){switch(n){case 5126:return Vg;case 35664:return Wg;case 35665:return Xg;case 35666:return Kg;case 35674:return Yg;case 35675:return qg;case 35676:return Zg;case 5124:case 35670:return jg;case 35667:case 35671:return $g;case 35668:case 35672:return Jg;case 35669:case 35673:return Qg;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return o_}}class c_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gg(t.type)}}class u_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l_(t.type)}}class d_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(e,t[o.id],i)}}}const Co=/(\w+)(\])?(\[|\.)?/g;function xu(n,e){n.seq.push(e),n.map[e.id]=e}function h_(n,e,t){const i=n.name,a=i.length;for(Co.lastIndex=0;;){const s=Co.exec(i),r=Co.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){xu(t,c===void 0?new c_(o,n,e):new u_(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new d_(o),xu(t,d)),t=d}}}class vr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);h_(o,l,this)}const a=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,i,a){const s=this.map[t];s!==void 0&&s.setValue(e,i,a)}setOptional(e,t,i){const a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let s=0,r=t.length;s!==r;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){const i=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in t&&i.push(r)}return i}}function vu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const f_=37297;let p_=0;function m_(n,e){const t=n.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const Mu=new Fe;function g_(n){Je._getMatrix(Mu,Je.workingColorSpace,n);const e=`mat3( ${Mu.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case Tr:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Su(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+m_(n.getShaderSource(e),o)}else return s}function __(n,e){const t=g_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const x_={[ju]:"Linear",[$u]:"Reinhard",[Ju]:"Cineon",[Qu]:"ACESFilmic",[td]:"AgX",[nd]:"Neutral",[ed]:"Custom"};function v_(n,e){const t=x_[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const or=new F;function M_(){Je.getLuminanceCoefficients(or);const n=or.x.toFixed(4),e=or.y.toFixed(4),t=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(os).join(`
`)}function b_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function y_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=n.getActiveAttrib(e,a),r=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function os(n){return n!==""}function bu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(n){return n.replace(E_,T_)}function T_(n,e){const t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wl(t)}const A_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eu(n){return n.replace(A_,w_)}function w_(n,e,t,i){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Tu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const R_={[hr]:"SHADOWMAP_TYPE_PCF",[rs]:"SHADOWMAP_TYPE_VSM"};function P_(n){return R_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const C_={[ms]:"ENVMAP_MODE_REFRACTION"};function L_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":C_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const D_={[Zu]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[gf]:"ENVMAP_BLENDING_ADD"};function I_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":D_[n.combine]||"ENVMAP_BLENDING_NONE"}function N_(n,e,t,i){const a=n.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=P_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=L_(t),d=I_(t),u=S_(t),p=b_(s),_=a.createProgram();let M,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(os).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(os).join(`
`),m.length>0&&(m+=`
`)):(M=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),m=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==vi?v_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,__("linearToOutputTexel",t.outputColorSpace),M_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(os).join(`
`)),r=wl(r),r=bu(r,t),r=yu(r,t),o=wl(o),o=bu(o,t),o=yu(o,t),r=Eu(r),o=Eu(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=f+M+r,A=f+m+o,y=vu(a,a.VERTEX_SHADER,S),w=vu(a,a.FRAGMENT_SHADER,A);a.attachShader(_,y),a.attachShader(_,w),t.index0AttributeName!==void 0?a.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function T(L){if(n.debug.checkShaderErrors){const O=a.getProgramInfoLog(_)||"",z=a.getShaderInfoLog(y)||"",K=a.getShaderInfoLog(w)||"",C=O.trim(),W=z.trim(),P=K.trim();let D=!0,N=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,_,y,w);else{const B=Su(a,y,"vertex"),$=Su(a,w,"fragment");tt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+C+`
`+B+`
`+$)}else C!==""?Ue("WebGLProgram: Program Info Log:",C):(W===""||P==="")&&(N=!1);N&&(L.diagnostics={runnable:D,programLog:C,vertexShader:{log:W,prefix:M},fragmentShader:{log:P,prefix:m}})}a.deleteShader(y),a.deleteShader(w),g=new vr(a,_),b=y_(a,_)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=a.getProgramParameter(_,f_)),k},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=w,this}let U_=0;class k_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new O_(e),t.set(e,i)),i}}class O_{constructor(e){this.id=U_++,this.code=e,this.usedTimes=0}}function F_(n){return n===sa||n===br||n===yr}function B_(n,e,t,i,a,s){const r=new Vl,o=new k_,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,b,k,L,O,z){const K=L.fog,C=O.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,P=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,D=e.get(g.envMap||W,P),N=u[g.type];let B=i.precision;g.precision!==null&&(B=i.getMaxPrecision(g.precision),B!==g.precision&&Ue("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));const $=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,te=$!==void 0?$.length:0;let Se=0;C.morphAttributes.position!==void 0&&(Se=1),C.morphAttributes.normal!==void 0&&(Se=2),C.morphAttributes.color!==void 0&&(Se=3);let ke,j,Y,ae;if(N){const _e=Xn[N];ke=_e.vertexShader,j=_e.fragmentShader}else{ke=g.vertexShader,j=g.fragmentShader;const _e=o.getVertexShaderStage(g),st=o.getFragmentShaderStage(g);o.update(g,_e,st),Y=_e.id,ae=st.id}const Te=n.getRenderTarget(),re=n.state.buffers.depth.getReversed(),Ne=O.isInstancedMesh===!0,Mt=O.isBatchedMesh===!0,Pe=!!g.map,at=!!g.matcap,ot=!!D,Ze=ot&&D.isPMREMTexture===!0,zt=!!g.aoMap,wt=!!g.lightMap,un=!!g.bumpMap&&g.wireframe===!1,gt=!!g.normalMap,Gn=!!g.displacementMap,It=!!g.emissiveMap,Sn=!!g.metalnessMap,bn=!!g.roughnessMap,yn=g.anisotropy>0,U=g.clearcoat>0,En=g.diffuseRoughness>0,ht=g.dispersion>0,ft=g.retroreflectivity>0,pe=g.iridescence>0,Rt=g.sheen>0,De=g.transmission>0,Oe=yn&&!!g.anisotropyMap,E=U&&!!g.clearcoatMap,x=U&&!!g.clearcoatNormalMap,G=U&&!!g.clearcoatRoughnessMap,ne=En&&!!g.diffuseRoughnessMap,ee=pe&&!!g.iridescenceMap,oe=pe&&!!g.iridescenceThicknessMap,he=Rt&&!!g.sheenColorMap,Z=Rt&&!!g.sheenRoughnessMap,J=!!g.specularMap,ce=!!g.specularColorMap,R=!!g.specularIntensityMap,Q=De&&!!g.transmissionMap,q=De&&!!g.thicknessMap,ue=!!g.gradientMap,se=!!g.alphaMap,le=g.alphaTest>0,Re=!!g.alphaHash,We=!!g.extensions;let ie=vi;g.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(ie=n.toneMapping);const Le=Ze?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Ge={shaderID:N,shaderType:g.type,shaderName:g.name,vertexShader:ke,fragmentShader:j,defines:g.defines,customVertexShaderID:Y,customFragmentShaderID:ae,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:Mt,batchingColor:Mt&&O._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&O.instanceColor!==null,instancingMorph:Ne&&O.morphTexture!==null,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Pe,matcap:at,envMap:ot,envMapMode:ot&&D.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Le.length-1:null,envMapSize:Ze?Le[0].width:null,aoMap:zt,lightMap:wt,bumpMap:un,normalMap:gt,displacementMap:Gn,emissiveMap:It,normalMapObjectSpace:gt&&g.normalMapType===vf,normalMapTangentSpace:gt&&g.normalMapType===yl,packedNormalMap:gt&&g.normalMapType===yl&&F_(g.normalMap.format),metalnessMap:Sn,roughnessMap:bn,anisotropy:yn,anisotropyMap:Oe,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:x,clearcoatRoughnessMap:G,diffuseRoughness:En,diffuseRoughnessMap:ne,dispersion:ht,retroreflection:ft,iridescence:pe,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:Rt,sheenColorMap:he,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ce,specularIntensityMap:R,transmission:De,transmissionMap:Q,thicknessMap:q,gradientMap:ue,opaque:g.transparent===!1&&g.blending===ds&&g.alphaToCoverage===!1,alphaMap:se,alphaTest:le,alphaHash:Re,combine:g.combine,mapUv:Pe&&p(g.map.channel),aoMapUv:zt&&p(g.aoMap.channel),lightMapUv:wt&&p(g.lightMap.channel),bumpMapUv:un&&p(g.bumpMap.channel),normalMapUv:gt&&p(g.normalMap.channel),displacementMapUv:Gn&&p(g.displacementMap.channel),emissiveMapUv:It&&p(g.emissiveMap.channel),metalnessMapUv:Sn&&p(g.metalnessMap.channel),roughnessMapUv:bn&&p(g.roughnessMap.channel),anisotropyMapUv:Oe&&p(g.anisotropyMap.channel),clearcoatMapUv:E&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(g.sheenRoughnessMap.channel),specularMapUv:J&&p(g.specularMap.channel),specularColorMapUv:ce&&p(g.specularColorMap.channel),specularIntensityMapUv:R&&p(g.specularIntensityMap.channel),transmissionMapUv:Q&&p(g.transmissionMap.channel),thicknessMapUv:q&&p(g.thicknessMap.channel),alphaMapUv:se&&p(g.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(gt||yn),vertexNormals:!!C.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!C.attributes.uv&&(Pe||se),fog:!!K,useFog:g.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||C.attributes.normal===void 0&&gt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Se,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:z.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:Pe&&g.map.isVideoTexture===!0&&Je.getTransfer(g.map.colorSpace)===rt,decodeVideoTextureEmissive:It&&g.emissiveMap.isVideoTexture===!0&&Je.getTransfer(g.emissiveMap.colorSpace)===rt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Kn,flipSided:g.side===cn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:We&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&g.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function M(g){const b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(const k in g.defines)b.push(k),b.push(g.defines[k]);return g.isRawShaderMaterial===!1&&(m(b,g),f(b,g),b.push(n.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function f(g,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function S(g){const b=u[g.type];let k;if(b){const L=Xn[b];k=ap.clone(L.uniforms)}else k=g.uniforms;return k}function A(g,b){let k=h.get(b);return k!==void 0?++k.usedTimes:(k=new N_(n,b,g,a),c.push(k),h.set(b,k)),k}function y(g){if(--g.usedTimes===0){const b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:S,acquireProgram:A,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:T}}function z_(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function a(r,o,l){n.get(r)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:s}}function H_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Au(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wu(){const n=[];let e=0;const t=[],i=[],a=[];function s(){e=0,t.length=0,i.length=0,a.length=0}function r(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,_,M,m,f){let S=n[e];return S===void 0?(S={id:u.id,object:u,geometry:p,material:_,materialVariant:r(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:f},n[e]=S):(S.id=u.id,S.object=u,S.geometry=p,S.material=_,S.materialVariant=r(u),S.groupOrder=M,S.renderOrder=u.renderOrder,S.z=m,S.group=f),e++,S}function l(u,p,_,M,m,f,S){S.reversedDepth===!0&&(m=-m);const A=o(u,p,_,M,m,f);_.transmission>0?i.push(A):_.transparent===!0?a.push(A):t.push(A)}function c(u,p,_,M,m,f){const S=o(u,p,_,M,m,f);_.transmission>0?i.unshift(S):_.transparent===!0?a.unshift(S):t.unshift(S)}function h(u,p){t.length>1&&t.sort(u||H_),i.length>1&&i.sort(p||Au),a.length>1&&a.sort(p||Au)}function d(){for(let u=e,p=n.length;u<p;u++){const _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:a,init:s,push:l,unshift:c,finish:d,sort:h}}function G_(){let n=new WeakMap;function e(i,a){const s=n.get(i);let r;return s===void 0?(r=new wu,n.set(i,[r])):a>=s.length?(r=new wu,s.push(r)):r=s[a],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function V_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Be};break;case"SpotLight":t={position:new F,direction:new F,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function W_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let X_=0;function K_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Y_(n){const e=new V_,t=W_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const a=new F,s=new ut,r=new ut;function o(c){let h=0,d=0,u=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let p=0,_=0,M=0,m=0,f=0,S=0,A=0,y=0,w=0,T=0,g=0,b=0,k=0,L=0;c.sort(K_);for(let z=0,K=c.length;z<K;z++){const C=c[z],W=C.color,P=C.intensity,D=C.distance;let N=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===sa?N=C.shadow.map.texture:N=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=W.r*P,d+=W.g*P,u+=W.b*P;else if(C.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(C.sh.coefficients[B],P);L++}else if(C.isSunLight){const B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,te=t.get(C);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[_]=te,i.sunShadowMap[_]=N;const Se=$.getViewportCount();for(let ke=0;ke<Se;ke++)i.sunShadowMatrix[M+ke]=$.getMatrix(ke),i.sunShadowCascade[M+ke]=$._cascadeData[ke];M+=Se,_++}i.sun[p]=B,p++}else if(C.isDirectionalLight){const B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,te=t.get(C);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=N,i.directionalShadowMatrix[m]=C.shadow.matrix,w++}i.directional[m]=B,m++}else if(C.isSpotLight){const B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(W).multiplyScalar(P),B.distance=D,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,i.spot[S]=B;const $=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,$.updateMatrices(C),C.castShadow&&k++),i.spotLightMatrix[S]=$.matrix,C.castShadow){const te=t.get(C);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,i.spotShadow[S]=te,i.spotShadowMap[S]=N,g++}S++}else if(C.isRectAreaLight){const B=e.get(C);B.color.copy(W).multiplyScalar(P),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),i.rectArea[A]=B,A++}else if(C.isPointLight){const B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){const $=C.shadow,te=t.get(C);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,te.shadowCameraNear=$.camera.near,te.shadowCameraFar=$.camera.far,i.pointShadow[f]=te,i.pointShadowMap[f]=N,i.pointShadowMatrix[f]=C.shadow.matrix,T++}i.point[f]=B,f++}else if(C.isHemisphereLight){const B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(P),B.groundColor.copy(C.groundColor).multiplyScalar(P),i.hemi[y]=B,y++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const O=i.hash;(O.sunLength!==p||O.directionalLength!==m||O.pointLength!==f||O.spotLength!==S||O.rectAreaLength!==A||O.hemiLength!==y||O.numSunShadows!==_||O.numDirectionalShadows!==w||O.numPointShadows!==T||O.numSpotShadows!==g||O.numSpotMaps!==b||O.numLightProbes!==L)&&(i.sun.length=p,i.directional.length=m,i.spot.length=S,i.rectArea.length=A,i.point.length=f,i.hemi.length=y,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-k,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=L,O.sunLength=p,O.directionalLength=m,O.pointLength=f,O.spotLength=S,O.rectAreaLength=A,O.hemiLength=y,O.numSunShadows=_,O.numDirectionalShadows=w,O.numPointShadows=T,O.numSpotShadows=g,O.numSpotMaps=b,O.numLightProbes=L,i.version=X_++)}function l(c,h){let d=0,u=0,p=0,_=0,M=0,m=0;const f=h.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){const y=c[S];if(y.isSunLight){const w=i.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),d++}else if(y.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(f),u++}else if(y.isSpotLight){const w=i.spot[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(f),_++}else if(y.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),r.identity(),s.copy(y.matrixWorld),s.premultiply(f),r.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),M++}else if(y.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){const w=i.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:i}}function Ru(n){const e=new Y_(n),t=[],i=[],a=[];function s(d){h.camera=d,t.length=0,i.length=0,a.length=0}function r(d){d.isLightProbeGrid?a.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),a.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function q_(n){let e=new WeakMap;function t(a,s=0){const r=e.get(a);let o;return r===void 0?(o=new Ru(n),e.set(a,[o])):s>=r.length?(o=new Ru(n),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,$_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],J_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Pu=new ut,is=new F,Lo=new F;function Q_(n,e,t){let i=new xs;const a=new Ce,s=new Ce,r=new vt,o=new lp,l=new cp,c={},h=t.maxTextureSize,d={[aa]:cn,[cn]:aa,[Kn]:Kn},u=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Z_,fragmentShader:j_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const _=new Hn;_.setAttribute("position",new Fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Me(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let f=this.type;this.render=function(T,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Ku&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hr);const k=n.getRenderTarget(),L=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Na),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const K=f!==this.type;K&&g.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(W=>W.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,W=T.length;C<W;C++){const P=T[C],D=P.shadow;if(D===void 0){Ue("WebGLShadowMap:",P,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;a.copy(D.mapSize);const N=D.getFrameExtents();a.multiply(N),s.copy(D.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/N.x),a.x=s.x*N.x,D.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/N.y),a.y=s.y*N.y,D.mapSize.y=s.y));const B=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=B,D.map===null||K===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===rs){if(P.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new $n(a.x,a.y,{format:sa,type:Qn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),D.map.texture.name=P.name+".shadowMap",D.map.depthTexture=new za(a.x,a.y,Zn),D.map.depthTexture.name=P.name+".shadowMapDepth",D.map.depthTexture.format=zi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ct,D.map.depthTexture.magFilter=Ct}else P.isPointLight?(D.map=new $l(a.x),D.map.depthTexture=new Td(a.x,Jn)):(D.map=new $n(a.x,a.y),D.map.depthTexture=new za(a.x,a.y,Jn)),D.map.depthTexture.name=P.name+".shadowMap",D.map.depthTexture.format=zi,this.type===hr?(D.map.depthTexture.compareFunction=B?hd:dd,D.map.depthTexture.minFilter=pn,D.map.depthTexture.magFilter=pn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ct,D.map.depthTexture.magFilter=Ct);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==a.x||D.map.height!==a.y)&&D.map.setSize(a.x,a.y);const $=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();P.isPointLight!==!0&&D.updateMatrices(P,b);const te=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:b.layers;for(let Se=0;Se<$;Se++){const ke=D.getCamera(Se);if(P.isPointLight){const j=D.camera,Y=D.matrix,ae=P.distance||j.far;ae!==j.far&&(j.far=ae,j.updateProjectionMatrix()),is.setFromMatrixPosition(P.matrixWorld),j.position.copy(is),Lo.copy(j.position),Lo.add($_[Se]),j.up.copy(J_[Se]),j.lookAt(Lo),j.updateMatrixWorld(),Y.makeTranslation(-is.x,-is.y,-is.z),Pu.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Pu,j.coordinateSystem,j.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,Se),n.clear();else{Se===0&&(n.setRenderTarget(D.map),n.clear());const j=D.getViewport(Se);r.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),z.viewport(r)}i=D.getFrustum(Se),y(g,b,ke,P,te,this.type)}D.isPointLightShadow!==!0&&this.type===rs&&S(D,b),D.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(k,L,O)};function S(T,g){const b=e.update(M);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new $n(a.x,a.y,{format:sa,type:Qn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(g,null,b,u,M,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(g,null,b,p,M,null)}function A(T,g,b,k){let L=null;const O=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)L=O;else if(L=b.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const z=L.uuid,K=g.uuid;let C=c[z];C===void 0&&(C={},c[z]=C);let W=C[K];W===void 0&&(W=L.clone(),C[K]=W,g.addEventListener("dispose",w)),L=W}if(L.visible=g.visible,L.wireframe=g.wireframe,k===rs?L.side=g.shadowSide!==null?g.shadowSide:g.side:L.side=g.shadowSide!==null?g.shadowSide:d[g.side],L.alphaMap=g.alphaMap,L.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,L.map=g.map,L.clipShadows=g.clipShadows,L.clippingPlanes=g.clippingPlanes,L.clipIntersection=g.clipIntersection,L.displacementMap=g.displacementMap,L.displacementScale=g.displacementScale,L.displacementBias=g.displacementBias,L.wireframeLinewidth=g.wireframeLinewidth,L.linewidth=g.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const z=n.properties.get(L);z.light=b}return L}function y(T,g,b,k,L,O){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===rs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);const C=e.update(T),W=T.material;if(Array.isArray(W)){const P=C.groups;for(let D=0,N=P.length;D<N;D++){const B=P[D],$=W[B.materialIndex];if($&&$.visible){const te=A(T,$,k,O);T.onBeforeShadow(n,T,g,b,C,te,B),n.renderBufferDirect(b,null,C,te,T,B),T.onAfterShadow(n,T,g,b,C,te,B)}}}else if(W.visible){const P=A(T,W,k,O);T.onBeforeShadow(n,T,g,b,C,P,null),n.renderBufferDirect(b,null,C,P,T,null),T.onAfterShadow(n,T,g,b,C,P,null)}}const K=T.children;for(let C=0,W=K.length;C<W;C++)y(K[C],g,b,k,L,O)}function w(T){T.target.removeEventListener("dispose",w);for(const b in c){const k=c[b],L=T.target.uuid;L in k&&(k[L].dispose(),delete k[L])}}}function ex(n,e){function t(){let R=!1;const Q=new vt;let q=null;const ue=new vt(0,0,0,0);return{setMask:function(se){q!==se&&!R&&(n.colorMask(se,se,se,se),q=se)},setLocked:function(se){R=se},setClear:function(se,le,Re,We,ie){ie===!0&&(se*=We,le*=We,Re*=We),Q.set(se,le,Re,We),ue.equals(Q)===!1&&(n.clearColor(se,le,Re,We),ue.copy(Q))},reset:function(){R=!1,q=null,ue.set(-1,0,0,0)}}}function i(){let R=!1,Q=!1,q=null,ue=null,se=null;return{setReversed:function(le){if(Q!==le){const Re=e.get("EXT_clip_control");le?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),Q=le;const We=se;se=null,this.setClear(We)}},getReversed:function(){return Q},setTest:function(le){le?re(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(le){q!==le&&!R&&(n.depthMask(le),q=le)},setFunc:function(le){if(Q&&(le=Pf[le]),ue!==le){switch(le){case Bo:n.depthFunc(n.NEVER);break;case zo:n.depthFunc(n.ALWAYS);break;case Ho:n.depthFunc(n.LESS);break;case ps:n.depthFunc(n.LEQUAL);break;case Go:n.depthFunc(n.EQUAL);break;case Vo:n.depthFunc(n.GEQUAL);break;case Wo:n.depthFunc(n.GREATER);break;case Xo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=le}},setLocked:function(le){R=le},setClear:function(le){se!==le&&(se=le,Q&&(le=1-le),n.clearDepth(le))},reset:function(){R=!1,q=null,ue=null,se=null,Q=!1}}}function a(){let R=!1,Q=null,q=null,ue=null,se=null,le=null,Re=null,We=null,ie=null;return{setTest:function(Le){R||(Le?re(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(Le){Q!==Le&&!R&&(n.stencilMask(Le),Q=Le)},setFunc:function(Le,Ge,_e){(q!==Le||ue!==Ge||se!==_e)&&(n.stencilFunc(Le,Ge,_e),q=Le,ue=Ge,se=_e)},setOp:function(Le,Ge,_e){(le!==Le||Re!==Ge||We!==_e)&&(n.stencilOp(Le,Ge,_e),le=Le,Re=Ge,We=_e)},setLocked:function(Le){R=Le},setClear:function(Le){ie!==Le&&(n.clearStencil(Le),ie=Le)},reset:function(){R=!1,Q=null,q=null,ue=null,se=null,le=null,Re=null,We=null,ie=null}}}const s=new t,r=new i,o=new a;let l={};const c=new WeakMap;let h={},d={},u={},p=new WeakMap,_=[],M=null,m=!1,f=null,S=null,A=null,y=null,w=null,T=null,g=null,b=new Be(0,0,0),k=0,L=!1,O=null,z=null,K=null,C=null,W=null;const P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,N=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(B)[1]),D=N>=1):B.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),D=N>=2);let $=null,te={};const Se=n.getParameter(n.SCISSOR_BOX),ke=n.getParameter(n.VIEWPORT),j=new vt().fromArray(Se),Y=new vt().fromArray(ke);function ae(R,Q,q,ue){const se=new Uint8Array(4),le=n.createTexture();n.bindTexture(R,le),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<q;Re++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(Q+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return le}const Te={};Te[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),Te[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Te[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),re(n.DEPTH_TEST),r.setFunc(ps),un(!1),gt(Lc),re(n.CULL_FACE),zt(Na);function re(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function Ne(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function Mt(R,Q){return u[R]!==Q?(n.bindFramebuffer(R,Q),u[R]=Q,R===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Q),R===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function Pe(R,Q){let q=_,ue=!1;if(R){q=p.get(Q),q===void 0&&(q=[],p.set(Q,q));const se=R.textures;if(q.length!==se.length||q[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Re=se.length;le<Re;le++)q[le]=n.COLOR_ATTACHMENT0+le;q.length=se.length,ue=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,ue=!0);ue&&n.drawBuffers(q)}function at(R){return M!==R?(n.useProgram(R),M=R,!0):!1}const ot={[wa]:n.FUNC_ADD,[$h]:n.FUNC_SUBTRACT,[Jh]:n.FUNC_REVERSE_SUBTRACT};ot[Qh]=n.MIN,ot[ef]=n.MAX;const Ze={[tf]:n.ZERO,[nf]:n.ONE,[af]:n.SRC_COLOR,[Yu]:n.SRC_ALPHA,[uf]:n.SRC_ALPHA_SATURATE,[lf]:n.DST_COLOR,[rf]:n.DST_ALPHA,[sf]:n.ONE_MINUS_SRC_COLOR,[qu]:n.ONE_MINUS_SRC_ALPHA,[cf]:n.ONE_MINUS_DST_COLOR,[of]:n.ONE_MINUS_DST_ALPHA,[df]:n.CONSTANT_COLOR,[hf]:n.ONE_MINUS_CONSTANT_COLOR,[ff]:n.CONSTANT_ALPHA,[pf]:n.ONE_MINUS_CONSTANT_ALPHA};function zt(R,Q,q,ue,se,le,Re,We,ie,Le){if(R===Na){m===!0&&(Ne(n.BLEND),m=!1);return}if(m===!1&&(re(n.BLEND),m=!0),R!==jh){if(R!==f||Le!==L){if((S!==wa||w!==wa)&&(n.blendEquation(n.FUNC_ADD),S=wa,w=wa),Le)switch(R){case ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fo:n.blendFunc(n.ONE,n.ONE);break;case Dc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ic:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:tt("WebGLState: Invalid blending: ",R);break}else switch(R){case ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dc:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ic:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",R);break}A=null,y=null,T=null,g=null,b.set(0,0,0),k=0,f=R,L=Le}return}se=se||Q,le=le||q,Re=Re||ue,(Q!==S||se!==w)&&(n.blendEquationSeparate(ot[Q],ot[se]),S=Q,w=se),(q!==A||ue!==y||le!==T||Re!==g)&&(n.blendFuncSeparate(Ze[q],Ze[ue],Ze[le],Ze[Re]),A=q,y=ue,T=le,g=Re),(We.equals(b)===!1||ie!==k)&&(n.blendColor(We.r,We.g,We.b,ie),b.copy(We),k=ie),f=R,L=!1}function wt(R,Q){R.side===Kn?Ne(n.CULL_FACE):re(n.CULL_FACE);let q=R.side===cn;Q&&(q=!q),un(q),R.blending===ds&&R.transparent===!1?zt(Na):zt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),r.setFunc(R.depthFunc),r.setTest(R.depthTest),r.setMask(R.depthWrite),s.setMask(R.colorWrite);const ue=R.stencilWrite;o.setTest(ue),ue&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),It(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function un(R){O!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),O=R)}function gt(R){R!==qh?(re(n.CULL_FACE),R!==z&&(R===Lc?n.cullFace(n.BACK):R===Zh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),z=R}function Gn(R){R!==K&&(D&&n.lineWidth(R),K=R)}function It(R,Q,q){R?(re(n.POLYGON_OFFSET_FILL),(C!==Q||W!==q)&&(C=Q,W=q,r.getReversed()&&(Q=-Q,q=-q),n.polygonOffset(Q,q))):Ne(n.POLYGON_OFFSET_FILL)}function Sn(R){R?re(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function bn(R){R===void 0&&(R=n.TEXTURE0+P-1),$!==R&&(n.activeTexture(R),$=R)}function yn(R,Q,q){q===void 0&&($===null?q=n.TEXTURE0+P-1:q=$);let ue=te[q];ue===void 0&&(ue={type:void 0,texture:void 0},te[q]=ue),(ue.type!==R||ue.texture!==Q)&&($!==q&&(n.activeTexture(q),$=q),n.bindTexture(R,Q||Te[R]),ue.type=R,ue.texture=Q)}function U(){const R=te[$];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function En(){try{n.compressedTexImage2D(...arguments)}catch(R){tt("WebGLState:",R)}}function ht(){try{n.compressedTexImage3D(...arguments)}catch(R){tt("WebGLState:",R)}}function ft(){try{n.texSubImage2D(...arguments)}catch(R){tt("WebGLState:",R)}}function pe(){try{n.texSubImage3D(...arguments)}catch(R){tt("WebGLState:",R)}}function Rt(){try{n.compressedTexSubImage2D(...arguments)}catch(R){tt("WebGLState:",R)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(R){tt("WebGLState:",R)}}function Oe(){try{n.texStorage2D(...arguments)}catch(R){tt("WebGLState:",R)}}function E(){try{n.texStorage3D(...arguments)}catch(R){tt("WebGLState:",R)}}function x(){try{n.texImage2D(...arguments)}catch(R){tt("WebGLState:",R)}}function G(){try{n.texImage3D(...arguments)}catch(R){tt("WebGLState:",R)}}function ne(R){return d[R]!==void 0?d[R]:n.getParameter(R)}function ee(R,Q){d[R]!==Q&&(n.pixelStorei(R,Q),d[R]=Q)}function oe(R){j.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),j.copy(R))}function he(R){Y.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),Y.copy(R))}function Z(R,Q){let q=c.get(Q);q===void 0&&(q=new WeakMap,c.set(Q,q));let ue=q.get(R);ue===void 0&&(ue=n.getUniformBlockIndex(Q,R.name),n.uniformBlockBinding(Q,ue,ue),q.set(R,ue))}function J(R,Q,q){const se=c.get(Q).get(R);l[se]!==q&&(n.bindBufferBase(n.UNIFORM_BUFFER,se,q),l[se]=q)}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,te={},u={},l={},p=new WeakMap,_=[],M=null,m=!1,f=null,S=null,A=null,y=null,w=null,T=null,g=null,b=new Be(0,0,0),k=0,L=!1,O=null,z=null,K=null,C=null,W=null,j.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:re,disable:Ne,bindFramebuffer:Mt,drawBuffers:Pe,useProgram:at,setBlending:zt,setMaterial:wt,setFlipSided:un,setCullFace:gt,setLineWidth:Gn,setPolygonOffset:It,setScissorTest:Sn,activeTexture:bn,bindTexture:yn,unbindTexture:U,compressedTexImage2D:En,compressedTexImage3D:ht,texImage2D:x,texImage3D:G,pixelStorei:ee,getParameter:ne,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Oe,texStorage3D:E,texSubImage2D:ft,texSubImage3D:pe,compressedTexSubImage2D:Rt,compressedTexSubImage3D:De,scissor:oe,viewport:he,reset:ce}}function tx(n,e,t,i,a,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,d=new Set;let u;const p=new WeakMap,_=new Set,M=new FinalizationRegistry(E=>_.delete(E));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,x){return m?new OffscreenCanvas(E,x):Ar("canvas")}function S(E,x,G){let ne=1;const ee=Oe(E);if((ee.width>G||ee.height>G)&&(ne=G/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const oe=Math.floor(ne*ee.width),he=Math.floor(ne*ee.height);u===void 0&&(u=f(oe,he));const Z=x?f(oe,he):u;return Z.width=oe,Z.height=he,Z.getContext("2d").drawImage(E,0,0,oe,he),Ue("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+he+")."),Z}else return"data"in E&&Ue("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function A(E){return E.generateMipmaps}function y(E){n.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(E,x,G,ne,ee,oe=!1){if(E!==null){if(n[E]!==void 0)return n[E];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let he;ne&&(he=e.get("EXT_texture_norm16"),he||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8),G===n.UNSIGNED_SHORT&&he&&(Z=he.R16_EXT),G===n.SHORT&&he&&(Z=he.R16_SNORM_EXT)),x===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),x===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8),G===n.UNSIGNED_SHORT&&he&&(Z=he.RG16_EXT),G===n.SHORT&&he&&(Z=he.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),x===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),x===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),x===n.RGB&&(G===n.UNSIGNED_SHORT&&he&&(Z=he.RGB16_EXT),G===n.SHORT&&he&&(Z=he.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),x===n.RGBA){const J=oe?Tr:Je.getTransfer(ee);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=J===rt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&he&&(Z=he.RGBA16_EXT),G===n.SHORT&&he&&(Z=he.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function g(E,x){let G;return E?x===null||x===Jn||x===Ba?G=n.DEPTH24_STENCIL8:x===Zn?G=n.DEPTH32F_STENCIL8:x===gs&&(G=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Jn||x===Ba?G=n.DEPTH_COMPONENT24:x===Zn?G=n.DEPTH_COMPONENT32F:x===gs&&(G=n.DEPTH_COMPONENT16),G}function b(E,x){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ct&&E.minFilter!==pn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function k(E){const x=new WeakRef(E);i.get(E).__ref=x,_.add(x),M.register(E,x,x)}function L(E){const x=i.get(E).__ref;x!==void 0&&(_.delete(x),M.unregister(x))}function O(E){K(E.target)}function z(E){C(E.target)}function K(E){E.removeEventListener("dispose",O),L(E),P(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function C(E){E.removeEventListener("dispose",z),L(E),N(E)}function W(){for(const E of _){const x=E.deref();x!==void 0&&(x.isRenderTarget===!0?C(x):K(x))}_.clear(),d.clear()}function P(E){const x=i.get(E);if(x.__webglInit===void 0)return;const G=E.source,ne=p.get(G);if(ne){const ee=ne[x.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&D(E),Object.keys(ne).length===0&&p.delete(G)}i.remove(E)}function D(E){const x=i.get(E);n.deleteTexture(x.__webglTexture);const G=E.source,ne=p.get(G);delete ne[x.__cacheKey],r.memory.textures--}function N(E){const x=i.get(E);x.__depthDisposeCallback&&x.__depthDisposeCallback();const G=E.depthTexture;if(G&&G.renderTarget===E&&K(G),E.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(x.__webglFramebuffer[ee]))for(let oe=0;oe<x.__webglFramebuffer[ee].length;oe++)n.deleteFramebuffer(x.__webglFramebuffer[ee][oe]);else n.deleteFramebuffer(x.__webglFramebuffer[ee]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[ee])}else{if(Array.isArray(x.__webglFramebuffer))for(let ee=0;ee<x.__webglFramebuffer.length;ee++)n.deleteFramebuffer(x.__webglFramebuffer[ee]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ee=0;ee<x.__webglColorRenderbuffer.length;ee++)x.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[ee]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const ne=E.textures;for(let ee=0,oe=ne.length;ee<oe;ee++){const he=i.get(ne[ee]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),r.memory.textures--),i.remove(ne[ee])}i.remove(E)}let B=0;function $(){B=0}function te(){return B}function Se(E){B=E}function ke(){const E=B;return E>=a.maxTextures&&Ue("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+a.maxTextures),B+=1,E}function j(E){const x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.mipmapsAutoUpdate),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function Y(E,x){const G=i.get(E);if(E.isVideoTexture&&Rt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){const ne=E.image;if(ne===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(G,E,x);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+x)}function ae(E,x){const G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){wt(G,E,x);return}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+x)}function Te(E,x){const G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){wt(G,E,x);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+x)}function re(E,x){const G=i.get(E);if(E.version>0&&G.__version!==E.version){un(G,E,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+x)}const Ne={[Sr]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[Ko]:n.MIRRORED_REPEAT},Mt={[Ct]:n.NEAREST,[_f]:n.NEAREST_MIPMAP_NEAREST,[Os]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[ao]:n.LINEAR_MIPMAP_NEAREST,[Ni]:n.LINEAR_MIPMAP_LINEAR},Pe={[Sf]:n.NEVER,[fd]:n.ALWAYS,[bf]:n.LESS,[dd]:n.LEQUAL,[yf]:n.EQUAL,[hd]:n.GEQUAL,[Ef]:n.GREATER,[Tf]:n.NOTEQUAL};function at(E,x){if(x.type===Zn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===pn||x.magFilter===ao||x.magFilter===Os||x.magFilter===Ni||x.minFilter===pn||x.minFilter===ao||x.minFilter===Os||x.minFilter===Ni)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,Ne[x.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Ne[x.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Ne[x.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Mt[x.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Mt[x.minFilter]),x.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Pe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ct||x.minFilter!==Os&&x.minFilter!==Ni||x.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,a.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ot(E,x){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",O),k(x));const ne=x.source;let ee=p.get(ne);ee===void 0&&(ee={},p.set(ne,ee));const oe=j(x);if(oe!==E.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,G=!0),ee[oe].usedTimes++;const he=ee[E.__cacheKey];he!==void 0&&(ee[E.__cacheKey].usedTimes--,he.usedTimes===0&&D(x)),E.__cacheKey=oe,E.__webglTexture=ee[oe].texture}return G}function Ze(E,x,G){return Math.floor(Math.floor(E/G)/x)}function zt(E,x,G,ne){const oe=E.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,G,ne,x.data);else{oe.sort((R,Q)=>R.start-Q.start);let he=0;for(let R=1;R<oe.length;R++){const Q=oe[he],q=oe[R],ue=Q.start+Q.count,se=Ze(q.start,x.width,4),le=Ze(Q.start,x.width,4);q.start<=ue+1&&se===le&&Ze(q.start+q.count-1,x.width,4)===se?Q.count=Math.max(Q.count,q.start+q.count-Q.start):(++he,oe[he]=q)}oe.length=he+1;const Z=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let R=0,Q=oe.length;R<Q;R++){const q=oe[R],ue=Math.floor(q.start/4),se=Math.ceil(q.count/4),le=ue%x.width,Re=Math.floor(ue/x.width),We=se,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,le,Re,We,ie,G,ne,x.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function wt(E,x,G){let ne=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ne=n.TEXTURE_3D);const ee=ot(E,x),oe=x.source;t.bindTexture(ne,E.__webglTexture,n.TEXTURE0+G);const he=i.get(oe);if(oe.version!==he.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const ie=Je.getPrimaries(Je.workingColorSpace),Le=x.colorSpace===Di?null:Je.getPrimaries(x.colorSpace),Ge=x.colorSpace===Di||ie===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let J=S(x.image,!1,a.maxTextureSize);J=De(x,J);const ce=s.convert(x.format,x.colorSpace),R=s.convert(x.type);let Q=T(x.internalFormat,ce,R,x.normalized,x.colorSpace,x.isVideoTexture);at(ne,x);let q;const ue=x.mipmaps,se=x.isVideoTexture!==!0,le=he.__version===void 0||ee===!0,Re=oe.dataReady,We=b(x,J);if(x.isDepthTexture)Q=g(x.format===Ui,x.type),le&&(se?t.texStorage2D(n.TEXTURE_2D,1,Q,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,ce,R,null));else if(x.isDataTexture)if(ue.length>0){se&&le&&t.texStorage2D(n.TEXTURE_2D,We,Q,ue[0].width,ue[0].height);for(let ie=0,Le=ue.length;ie<Le;ie++)q=ue[ie],se?Re&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,q.width,q.height,ce,R,q.data):t.texImage2D(n.TEXTURE_2D,ie,Q,q.width,q.height,0,ce,R,q.data);x.generateMipmaps=!1}else se?(le&&t.texStorage2D(n.TEXTURE_2D,We,Q,J.width,J.height),Re&&zt(x,J,ce,R)):t.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,ce,R,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){se&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,Q,ue[0].width,ue[0].height,J.depth);for(let ie=0,Le=ue.length;ie<Le;ie++)if(q=ue[ie],x.format!==jn)if(ce!==null)if(se){if(Re)if(x.layerUpdates.size>0){const Ge=lu(q.width,q.height,x.format,x.type);for(const _e of x.layerUpdates){const st=q.data.subarray(_e*Ge/q.data.BYTES_PER_ELEMENT,(_e+1)*Ge/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,_e,q.width,q.height,1,ce,st)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,J.depth,ce,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,Q,q.width,q.height,J.depth,0,q.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,J.depth,ce,R,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,Q,q.width,q.height,J.depth,0,ce,R,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{se&&le&&t.texStorage2D(n.TEXTURE_2D,We,Q,ue[0].width,ue[0].height);for(let ie=0,Le=ue.length;ie<Le;ie++)q=ue[ie],x.format!==jn?ce!==null?se?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,q.width,q.height,ce,q.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,Q,q.width,q.height,0,q.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?Re&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,q.width,q.height,ce,R,q.data):t.texImage2D(n.TEXTURE_2D,ie,Q,q.width,q.height,0,ce,R,q.data)}else if(x.isDataArrayTexture)if(se){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,Q,J.width,J.height,J.depth),Re)if(x.layerUpdates.size>0){const ie=lu(J.width,J.height,x.format,x.type);for(const Le of x.layerUpdates){const Ge=J.data.subarray(Le*ie/J.data.BYTES_PER_ELEMENT,(Le+1)*ie/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Le,J.width,J.height,1,ce,R,Ge)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ce,R,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,ce,R,J.data);else if(x.isData3DTexture)se?(le&&t.texStorage3D(n.TEXTURE_3D,We,Q,J.width,J.height,J.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ce,R,J.data)):t.texImage3D(n.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,ce,R,J.data);else if(x.isFramebufferTexture){if(le)if(se)t.texStorage2D(n.TEXTURE_2D,We,Q,J.width,J.height);else{let ie=J.width,Le=J.height;for(let Ge=0;Ge<We;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,Q,ie,Le,0,ce,R,null),ie>>=1,Le>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){const ie=n.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),J.parentNode!==ie){ie.appendChild(J),d.add(x),ie.onpaint=Le=>{const Ge=Le.changedElements;for(const _e of d)Ge.includes(_e.image)&&(_e.needsUpdate=!0)},ie.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{const Ge=n.RGBA,_e=n.RGBA,st=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ge,_e,st,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(se&&le){const ie=Oe(ue[0]);t.texStorage2D(n.TEXTURE_2D,We,Q,ie.width,ie.height)}for(let ie=0,Le=ue.length;ie<Le;ie++)q=ue[ie],se?Re&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,ce,R,q):t.texImage2D(n.TEXTURE_2D,ie,Q,ce,R,q);x.generateMipmaps=!1}else if(se){if(le){const ie=Oe(J);t.texStorage2D(n.TEXTURE_2D,We,Q,ie.width,ie.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,R,J)}else t.texImage2D(n.TEXTURE_2D,0,Q,ce,R,J);A(x)&&x.mipmapsAutoUpdate===!0&&y(ne),he.__version=oe.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function un(E,x,G){if(x.image.length!==6)return;const ne=ot(E,x),ee=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+G);const oe=i.get(ee);if(ee.version!==oe.__version||ne===!0){t.activeTexture(n.TEXTURE0+G);const he=Je.getPrimaries(Je.workingColorSpace),Z=x.colorSpace===Di?null:Je.getPrimaries(x.colorSpace),J=x.colorSpace===Di||he===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ce=x.isCompressedTexture||x.image[0].isCompressedTexture,R=x.image[0]&&x.image[0].isDataTexture,Q=[];for(let _e=0;_e<6;_e++)!ce&&!R?Q[_e]=S(x.image[_e],!0,a.maxCubemapSize):Q[_e]=R?x.image[_e].image:x.image[_e],Q[_e]=De(x,Q[_e]);const q=Q[0],ue=s.convert(x.format,x.colorSpace),se=s.convert(x.type);let le=T(x.internalFormat,ue,se,x.normalized,x.colorSpace);const Re=x.isVideoTexture!==!0,We=oe.__version===void 0||ne===!0,ie=ee.dataReady;let Le=b(x,q);at(n.TEXTURE_CUBE_MAP,x);let Ge;if(x.isDepthTexture){if(le=g(x.format===Ui,x.type),We)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,le,q.width,q.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,le,q.width,q.height,0,ue,se,null)}else if(ce){Re&&We&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,le,q.width,q.height);for(let _e=0;_e<6;_e++){Ge=Q[_e].mipmaps;for(let st=0;st<Ge.length;st++){const Nt=Ge[st];x.format!==jn?ue!==null?Re?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,0,0,Nt.width,Nt.height,ue,Nt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,le,Nt.width,Nt.height,0,Nt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,0,0,Nt.width,Nt.height,ue,se,Nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,le,Nt.width,Nt.height,0,ue,se,Nt.data)}}}else{if(Ge=x.mipmaps,Re&&We){Ge.length>0&&Le++;const _e=Oe(Q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,le,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(R){Re?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Q[_e].width,Q[_e].height,ue,se,Q[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,le,Q[_e].width,Q[_e].height,0,ue,se,Q[_e].data);for(let st=0;st<Ge.length;st++){const bi=Ge[st].image[_e].image;Re?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,0,0,bi.width,bi.height,ue,se,bi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,le,bi.width,bi.height,0,ue,se,bi.data)}}else{Re?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ue,se,Q[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,le,ue,se,Q[_e]);for(let st=0;st<Ge.length;st++){const Nt=Ge[st];Re?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,0,0,ue,se,Nt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,le,ue,se,Nt.image[_e])}}}A(x)&&x.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),oe.__version=ee.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function gt(E,x,G,ne,ee,oe){const he=s.convert(G.format,G.colorSpace),Z=s.convert(G.type),J=T(G.internalFormat,he,Z,G.normalized,G.colorSpace),ce=i.get(x),R=i.get(G);if(R.__renderTarget=x,!ce.__hasExternalTextures){const Q=Math.max(1,x.width>>oe),q=Math.max(1,x.height>>oe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,J,Q,q,x.depth,0,he,Z,null):t.texImage2D(ee,oe,J,Q,q,0,he,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),pe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ee,R.__webglTexture,0,ft(x)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ee,R.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Gn(E,x,G){if(n.bindRenderbuffer(n.RENDERBUFFER,E),x.depthBuffer){const ne=x.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,oe=g(x.stencilBuffer,ee),he=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(x),oe,x.width,x.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(x),oe,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,oe,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,E)}else{const ne=x.textures;for(let ee=0;ee<ne.length;ee++){const oe=ne[ee],he=s.convert(oe.format,oe.colorSpace),Z=s.convert(oe.type),J=T(oe.internalFormat,he,Z,oe.normalized,oe.colorSpace);pe(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(x),J,x.width,x.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(x),J,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,J,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(E,x,G){const ne=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(x.depthTexture);ee.__renderTarget=x;const oe=ne?x.depthTexture.image[0]:x.depthTexture.image;(!ee.__webglTexture||oe.width!==x.width||oe.height!==x.height)&&(oe.width=x.width,oe.height=x.height,x.depthTexture.needsUpdate=!0),ne?re(x.depthTexture,0):Y(x.depthTexture,0);const he=ee.__webglTexture,Z=ft(x),J=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ce=x.depthTexture.format===Ui?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===zi)pe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,J,he,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ce,J,he,0);else if(x.depthTexture.format===Ui)pe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,J,he,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ce,J,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Sn(E){const x=i.get(E),G=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){const ne=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ne){const ee=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),x.__depthDisposeCallback=ee}x.__boundDepthTexture=ne}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let ne=0;ne<6;ne++)It(x.__webglFramebuffer[ne],E,ne);else E.texture.mipmaps.length>0?It(x.__webglFramebuffer[0],E,0):It(x.__webglFramebuffer,E,0);else if(G){x.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[ne]),x.__webglDepthbuffer[ne]===void 0)x.__webglDepthbuffer[ne]=n.createRenderbuffer(),Gn(x.__webglDepthbuffer[ne],E,!1);else{const ee=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Gn(x.__webglDepthbuffer,E,!1);else{const ee=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function bn(E,x,G){const ne=i.get(E);x!==void 0&&gt(ne.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Sn(E)}function yn(E){const x=E.texture,G=i.get(E),ne=i.get(x);E.addEventListener("dispose",z),k(E);const ee=E.textures,oe=E.isWebGLCubeRenderTarget===!0,he=ee.length>1;if(he||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=x.version,r.memory.textures++),oe){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let J=0;J<x.mipmaps.length;J++)G.__webglFramebuffer[Z][J]=n.createFramebuffer()}else G.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(x.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)G.__webglFramebuffer[Z]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(he)for(let Z=0,J=ee.length;Z<J;Z++){const ce=i.get(ee[Z]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),r.memory.textures++)}if(E.samples>0&&pe(E)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<ee.length;Z++){const J=ee[Z];G.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);const ce=s.convert(J.format,J.colorSpace),R=s.convert(J.type),Q=T(J.internalFormat,ce,R,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),q=ft(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,Q,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Gn(G.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),at(n.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)gt(G.__webglFramebuffer[Z][J],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else gt(G.__webglFramebuffer[Z],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);A(x)?y(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(he){for(let Z=0,J=ee.length;Z<J;Z++){const ce=ee[Z],R=i.get(ce);let Q=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Q=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,R.__webglTexture),at(Q,ce),gt(G.__webglFramebuffer,E,ce,n.COLOR_ATTACHMENT0+Z,Q,0),A(ce)&&y(Q)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,ne.__webglTexture),at(Z,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)gt(G.__webglFramebuffer[J],E,x,n.COLOR_ATTACHMENT0,Z,J);else gt(G.__webglFramebuffer,E,x,n.COLOR_ATTACHMENT0,Z,0);A(x)?y(Z):x.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Sn(E)}function U(E){const x=E.textures;for(let G=0,ne=x.length;G<ne;G++){const ee=x[G];if(A(ee)&&ee.mipmapsAutoUpdate===!0){const oe=w(E),he=i.get(ee).__webglTexture;t.bindTexture(oe,he),y(oe),t.unbindTexture()}}}const En=[];function ht(E){if(E.samples>0){if(pe(E)===!1){const x=E.textures,G=E.width,ne=E.height;let ee=n.COLOR_BUFFER_BIT;const oe=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(E),Z=x.length>1;if(Z)for(let ce=0;ce<x.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<x.length;ce++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);const R=i.get(x[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0)}n.blitFramebuffer(0,0,G,ne,0,0,G,ne,ee,n.NEAREST),l===!0&&(En.length=0,En.push(n.COLOR_ATTACHMENT0+ce),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&En.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,En))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ce=0;ce<x.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);const R=i.get(x[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,R,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){const x=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function ft(E){return Math.min(a.maxSamples,E.samples)}function pe(E){const x=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Rt(E){const x=r.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function De(E,x){const G=E.colorSpace,ne=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==Er&&G!==Di&&(Je.getTransfer(G)===rt?(ne!==jn||ee!==_n)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",G)),x}function Oe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=$,this.getTextureUnits=te,this.setTextureUnits=Se,this.setTexture2D=Y,this.setTexture2DArray=ae,this.setTexture3D=Te,this.setTextureCube=re,this.rebindTextures=bn,this.setupRenderTarget=yn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Sn,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=pe,this.dispose=W}function nx(n,e){function t(i,a=Di){let s;const r=Je.getTransfer(a);if(i===_n)return n.UNSIGNED_BYTE;if(i===Ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===od)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ad)return n.BYTE;if(i===sd)return n.SHORT;if(i===gs)return n.UNSIGNED_SHORT;if(i===kl)return n.INT;if(i===Jn)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===Qn)return n.HALF_FLOAT;if(i===ld)return n.ALPHA;if(i===cd)return n.RGB;if(i===jn)return n.RGBA;if(i===zi)return n.DEPTH_COMPONENT;if(i===Ui)return n.DEPTH_STENCIL;if(i===ud)return n.RED;if(i===Bl)return n.RED_INTEGER;if(i===sa)return n.RG;if(i===zl)return n.RG_INTEGER;if(i===Hl)return n.RGBA_INTEGER;if(i===fr||i===pr||i===mr||i===gr)if(r===rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===fr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===fr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yo||i===qo||i===Zo||i===jo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Yo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$o||i===Jo||i===Qo||i===el||i===tl||i===br||i===nl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===$o||i===Jo)return r===rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Qo)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===el)return s.COMPRESSED_R11_EAC;if(i===tl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===br)return s.COMPRESSED_RG11_EAC;if(i===nl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===il||i===al||i===sl||i===rl||i===ol||i===ll||i===cl||i===ul||i===dl||i===hl||i===fl||i===pl||i===ml||i===gl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===il)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===al)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ol)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ll)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ul)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ml)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_l||i===xl||i===vl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===_l)return r===rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ml||i===Sl||i===yr||i===bl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ml)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Sl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ba?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ax=`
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

}`;class sx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Ad(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Vi({vertexShader:ix,fragmentShader:ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Me(new Jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rx extends Xi{constructor(e,t){super();const i=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,_=null;const M=typeof XRWebGLBinding<"u",m=new sx,f={},S=t.getContextAttributes();let A=null,y=null;const w=[],T=[],g=new Ce;let b=null,k=null;const L=new kn;L.viewport=new vt;const O=new kn;O.viewport=new vt;const z=[L,O],K=new mp;let C=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Y=w[j];return Y===void 0&&(Y=new fo,w[j]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(j){let Y=w[j];return Y===void 0&&(Y=new fo,w[j]=Y),Y.getGripSpace()},this.getHand=function(j){let Y=w[j];return Y===void 0&&(Y=new fo,w[j]=Y),Y.getHandSpace()};function P(j){const Y=T.indexOf(j.inputSource);if(Y===-1)return;const ae=w[Y];ae!==void 0&&(ae.update(j.inputSource,j.frame,c||r),ae.dispatchEvent({type:j.type,data:j.inputSource}))}function D(){a.removeEventListener("select",P),a.removeEventListener("selectstart",P),a.removeEventListener("selectend",P),a.removeEventListener("squeeze",P),a.removeEventListener("squeezestart",P),a.removeEventListener("squeezeend",P),a.removeEventListener("end",D),a.removeEventListener("inputsourceschange",N);for(let j=0;j<w.length;j++){const Y=T[j];Y!==null&&(T[j]=null,w[j].disconnect(Y))}C=null,W=null,m.reset();for(const j in f)delete f[j];if(e.setRenderTarget(A),p=null,u=null,d=null,a=null,y=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(g.width,g.height,!1),k!==null){const j=k.camera;j.fov=k.fov,j.zoom=k.zoom,j.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(a,t)),d},this.getFrame=function(){return _},this.getSession=function(){return a},this.setSession=async function(j){if(a=j,a!==null){if(A=e.getRenderTarget(),a.addEventListener("select",P),a.addEventListener("selectstart",P),a.addEventListener("selectend",P),a.addEventListener("squeeze",P),a.addEventListener("squeezestart",P),a.addEventListener("squeezeend",P),a.addEventListener("end",D),a.addEventListener("inputsourceschange",N),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Te=null,re=null;S.depth&&(re=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=S.stencil?Ui:zi,Te=S.stencil?Ba:Jn);const Ne={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Ne),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new $n(u.textureWidth,u.textureHeight,{format:jn,type:_n,depthTexture:new za(u.textureWidth,u.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ae={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,t,ae),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new $n(p.framebufferWidth,p.framebufferHeight,{format:jn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),ke.setContext(a),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(j){for(let Y=0;Y<j.removed.length;Y++){const ae=j.removed[Y],Te=T.indexOf(ae);Te>=0&&(T[Te]=null,w[Te].disconnect(ae))}for(let Y=0;Y<j.added.length;Y++){const ae=j.added[Y];let Te=T.indexOf(ae);if(Te===-1){for(let Ne=0;Ne<w.length;Ne++)if(Ne>=T.length){T.push(ae),Te=Ne;break}else if(T[Ne]===null){T[Ne]=ae,Te=Ne;break}if(Te===-1)break}const re=w[Te];re&&re.connect(ae)}}function B(j,Y){Y===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Y.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(a===null)return;let Y=j.near,ae=j.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),K.near=O.near=L.near=Y,K.far=O.far=L.far=ae,(C!==K.near||W!==K.far)&&(a.updateRenderState({depthNear:K.near,depthFar:K.far}),C=K.near,W=K.far),K.layers.mask=j.layers.mask|6,L.layers.mask=K.layers.mask&-5,O.layers.mask=K.layers.mask&-3;const Te=j.parent,re=K.cameras;B(K,Te);for(let Ne=0;Ne<re.length;Ne++)B(re[Ne],Te);K.projectionMatrix.copy(L.projectionMatrix),K.projectionMatrixInverse.copy(L.projectionMatrixInverse),k===null&&j.isPerspectiveCamera&&(k={camera:j,fov:j.fov,zoom:j.zoom}),$(j,K,Te)};function $(j,Y,ae){ae===null?j.matrix.copy(Y.matrixWorld):(j.matrix.copy(ae.matrixWorld),j.matrix.invert(),j.matrix.multiply(Y.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Y.projectionMatrix),j.projectionMatrixInverse.copy(Y.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=El*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(K)},this.getCameraTexture=function(j){return f[j]};let te=null;function Se(j,Y){if(h=Y.getViewerPose(c||r),_=Y,h!==null){const ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Te=!1;ae.length!==K.cameras.length&&(K.cameras.length=0,Te=!0);for(let Pe=0;Pe<ae.length;Pe++){const at=ae[Pe];let ot=null;if(p!==null)ot=p.getViewport(at);else{const zt=d.getViewSubImage(u,at);ot=zt.viewport,Pe===0&&(e.setRenderTargetTextures(y,zt.colorTexture,zt.depthStencilTexture),e.setRenderTarget(y))}let Ze=z[Pe];Ze===void 0&&(Ze=new kn,Ze.layers.enable(Pe),Ze.viewport=new vt,z[Pe]=Ze),Ze.matrix.fromArray(at.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(at.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(ot.x,ot.y,ot.width,ot.height),Pe===0&&(K.matrix.copy(Ze.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Te===!0&&K.cameras.push(Ze)}const re=a.enabledFeatures;if(re&&re.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&M){d=i.getBinding();const Pe=d.getDepthInformation(ae[0]);Pe&&Pe.isValid&&Pe.texture&&m.init(Pe,a.renderState)}if(re&&re.includes("camera-access")&&M){e.state.unbindTexture(),d=i.getBinding();for(let Pe=0;Pe<ae.length;Pe++){const at=ae[Pe].camera;if(at){let ot=f[at];ot||(ot=new Ad,f[at]=ot);const Ze=d.getCameraImage(at);ot.sourceTexture=Ze}}}}for(let ae=0;ae<w.length;ae++){const Te=T[ae],re=w[ae];Te!==null&&re!==void 0&&re.update(Te,Y,c||r)}te&&te(j,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),_=null}const ke=new Cd;ke.setAnimationLoop(Se),this.setAnimationLoop=function(j){te=j},this.dispose=function(){}}}const ox=new ut,zd=new Fe;zd.set(-1,0,0,0,1,0,0,0,1);function lx(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,wd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,S,A,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(m,f):f.isMeshLambertMaterial?(s(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(s(m,f),_(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),M(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,S,A):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===cn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===cn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const S=e.get(f),A=S.envMap,y=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(ox.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zd),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,S,A){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=A*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,S){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function M(m,f){const S=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function cx(n,e,t,i){let a={},s={};function r(S,A){const y=A.program;i.uniformBlockBinding(S,y,a[S.id])}function o(S,A){let y=a[S.id];y===void 0&&(_(S),y=l(S),a[S.id]=y,S.addEventListener("dispose",m));const w=A.program;i.updateUBOMapping(S,w);const T=e.render.frame;s[S.id]!==T&&(c(S),s[S.id]=T)}function l(S){const A=n.createBuffer(),y=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(S){const A=a[S.id],y=S.uniforms,w=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,g=y.length;T<g;T++){const b=y[T];if(Array.isArray(b))for(let k=0,L=b.length;k<L;k++)h(b[k],T,k,w);else h(b,T,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,A,y,w){if(u(S,A,y,w)===!0){const T=S.__offset,g=S.value;if(Array.isArray(g)){let b=0;for(let k=0;k<g.length;k++){const L=g[k],O=M(L,!0);d(L,S.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,S.__data)}}function d(S,A,y){typeof S=="number"||typeof S=="boolean"?A[y]=S:S.isMatrix3?(A[y]=S.elements[0],A[y+1]=S.elements[1],A[y+2]=S.elements[2],A[y+3]=0,A[y+4]=S.elements[3],A[y+5]=S.elements[4],A[y+6]=S.elements[5],A[y+7]=0,A[y+8]=S.elements[6],A[y+9]=S.elements[7],A[y+10]=S.elements[8],A[y+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-y),y):S.toArray(A,y)}function u(S,A,y,w){const T=S.value,g=A+"_"+y;if(Array.isArray(T)){w[g]===void 0&&(w[g]=[]);const b=w[g];let k=!1;for(let L=0;L<T.length;L++)p(T[L],b,L)===!0&&(k=!0);return k}return p(T,w,g)}function p(S,A,y){if(A[y]===void 0)return typeof S=="number"||typeof S=="boolean"?A[y]=S:ArrayBuffer.isView(S)?A[y]=S.slice():A[y]=S.clone(),!0;{const w=A[y];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return A[y]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function _(S){const A=S.uniforms;let y=0;const w=16;for(let g=0,b=A.length;g<b;g++){const k=Array.isArray(A[g])?A[g]:[A[g]];for(let L=0,O=k.length;L<O;L++){const z=k[L],K=Array.isArray(z.value)?z.value:[z.value],C=Array.isArray(A[g])||Array.isArray(z.value);let W=y;for(let D=0,N=K.length;D<N;D++){const B=K[D],$=M(B,C),te=y%w,Se=te%$.boundary,ke=te+Se;y+=Se,ke!==0&&w-ke<$.storage&&(y+=w-ke),D===0&&(W=y),y+=$.storage}const P=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new P((y-W)/Float32Array.BYTES_PER_ELEMENT),z.__offset=W}}const T=y%w;return T>0&&(y+=w-T),S.__size=y,S.__cache={},this}function M(S,A){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=16,y.storage=48):S.isMatrix4?(y.boundary=16,y.storage=64):S.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(y.boundary=16,y.storage=S.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(S){const A=S.target;A.removeEventListener("dispose",m),n.deleteBuffer(a[A.id]),delete a[A.id],delete s[A.id]}function f(){for(const S in a)n.deleteBuffer(a[S]);a={},s={}}return{bind:r,update:o,dispose:f}}const ux=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wn=null;function dx(){return Wn===null&&(Wn=new tp(ux,16,16,sa,Qn),Wn.name="DFG_LUT",Wn.minFilter=pn,Wn.magFilter=pn,Wn.wrapS=mi,Wn.wrapT=mi,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}class hx{constructor(e={}){const{canvas:t=wf(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=_n}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=r;const M=p,m=new Set([Hl,zl,Bl]),f=new Set([_n,Jn,gs,Ba,Ol,Fl]),S=new Uint32Array(4),A=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let w=null,T=null;const g=[],b=[];let k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let O=!1,z=null,K=null,C=null,W=null;this._outputColorSpace=rn;let P=0,D=0,N=null,B=-1,$=null;const te=new vt,Se=new vt;let ke=null;const j=new Be(0);let Y=0,ae=t.width,Te=t.height,re=1,Ne=null,Mt=null;const Pe=new vt(0,0,ae,Te),at=new vt(0,0,ae,Te);let ot=!1;const Ze=new xs,zt=new Yl;let wt=!1,un=!1;const gt=new ut,Gn=new F,It=new vt,Sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bn=!1;function yn(){return N===null?re:1}let U=i;function En(v,I){return t.getContext(v,I)}let ht,ft,pe,Rt,De,Oe,E,x,G,ne,ee,oe,he,Z,J,ce,R,Q,q,ue,se,le,Re;try{const v={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ul}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",_e,!1),U===null){const I="webgl2";if(U=En(I,v),U===null)throw En(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(v){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),tt("WebGLRenderer: "+v.message),v}function We(){ht=new mg(U),ht.init(),se=new nx(U,ht),ft=new ag(U,ht,e,se),pe=new ex(U,ht),ft.reversedDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),K=U.createFramebuffer(),C=U.createFramebuffer(),W=U.createFramebuffer(),Rt=new xg(U),De=new z_,Oe=new tx(U,ht,pe,De,ft,se,Rt),E=new pg(L),x=new Mp(U),le=new ng(U,x),G=new gg(U,x,Rt,le),ne=new Mg(U,G,x,le,Rt),Q=new vg(U,ft,Oe),J=new sg(De),ee=new B_(L,E,ht,ft,le,J),oe=new lx(L,De),he=new G_,Z=new q_(ht),R=new tg(L,E,pe,ne,_,l),ce=new Q_(L,ne,ft),Re=new cx(U,Rt,ft,pe),q=new ig(U,ht,Rt),ue=new _g(U,ht,Rt),Rt.programs=ee.programs,L.capabilities=ft,L.extensions=ht,L.properties=De,L.renderLists=he,L.shadowMap=ce,L.state=pe,L.info=Rt}M!==_n&&(k=new bg(M,t.width,t.height,o,a,s));const ie=new rx(L,U);this.xr=ie,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const v=ht.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=ht.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(v){v!==void 0&&(re=v,this.setSize(ae,Te,!1))},this.getSize=function(v){return v.set(ae,Te)},this.setSize=function(v,I,X=!0){if(ie.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=v,Te=I,t.width=Math.floor(v*re),t.height=Math.floor(I*re),X===!0&&(t.style.width=v+"px",t.style.height=I+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(ae*re,Te*re).floor()},this.setDrawingBufferSize=function(v,I,X){ae=v,Te=I,re=X,t.width=Math.floor(v*X),t.height=Math.floor(I*X),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(M===_n){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(te)},this.getViewport=function(v){return v.copy(Pe)},this.setViewport=function(v,I,X,H){v.isVector4?Pe.set(v.x,v.y,v.z,v.w):Pe.set(v,I,X,H),pe.viewport(te.copy(Pe).multiplyScalar(yn()).round())},this.getScissor=function(v){return v.copy(at)},this.setScissor=function(v,I,X,H){v.isVector4?at.set(v.x,v.y,v.z,v.w):at.set(v,I,X,H),pe.scissor(Se.copy(at).multiplyScalar(yn()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(v){pe.setScissorTest(ot=v)},this.setOpaqueSort=function(v){Ne=v},this.setTransparentSort=function(v){Mt=v},this.getClearColor=function(v){return v.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,X=!0){let H=0;if(v){let V=!1;if(N!==null){const fe=N.texture.format;V=m.has(fe)}if(V){const fe=N.texture.type,be=f.has(fe),de=R.getClearColor(),ve=R.getClearAlpha(),Ae=de.r,ze=de.g,je=de.b;be?(S[0]=Ae,S[1]=ze,S[2]=je,S[3]=ve,U.clearBufferuiv(U.COLOR,0,S)):(A[0]=Ae,A[1]=ze,A[2]=je,A[3]=ve,U.clearBufferiv(U.COLOR,0,A))}else H|=U.COLOR_BUFFER_BIT}I&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),z=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),R.dispose(),he.dispose(),Z.dispose(),Oe.dispose(),De.dispose(),E.dispose(),ne.dispose(),G.dispose(),le.dispose(),Re.dispose(),ee.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Sc),ie.removeEventListener("sessionend",bc),Yi.stop()};function Le(v){v.preventDefault(),wr("WebGLRenderer: Context Lost."),O=!0}function Ge(){wr("WebGLRenderer: Context Restored."),O=!1;const v=Rt.autoReset,I=ce.enabled,X=ce.autoUpdate,H=ce.needsUpdate,V=ce.type;We(),Rt.autoReset=v,ce.enabled=I,ce.autoUpdate=X,ce.needsUpdate=H,ce.type=V}function _e(v){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function st(v){const I=v.target;I.removeEventListener("dispose",st),Nt(I)}function Nt(v){bi(v),De.remove(v)}function bi(v){const I=De.get(v).programs;I!==void 0&&(I.forEach(function(X){ee.releaseProgram(X)}),v.isShaderMaterial&&ee.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,X,H,V,fe){I===null&&(I=Sn);const be=V.isMesh&&V.matrixWorld.determinantAffine()<0,de=Xh(v,I,X,H,V);pe.setMaterial(H,be);let ve=X.index,Ae=1;if(H.wireframe===!0){if(ve=G.getWireframeAttribute(X),ve===void 0)return;Ae=2}const ze=X.drawRange,je=X.attributes.position;let ye=ze.start*Ae,$e=(ze.start+ze.count)*Ae;fe!==null&&(ye=Math.max(ye,fe.start*Ae),$e=Math.min($e,(fe.start+fe.count)*Ae)),ve!==null?(ye=Math.max(ye,0),$e=Math.min($e,ve.count)):je!=null&&(ye=Math.max(ye,0),$e=Math.min($e,je.count));const Et=$e-ye;if(Et<0||Et===1/0)return;le.setup(V,H,de,X,ve);let ct,lt=q;if(ve!==null&&(ct=x.get(ve),lt=ue,lt.setIndex(ct)),V.isMesh)H.wireframe===!0?(pe.setLineWidth(H.wireframeLinewidth*yn()),lt.setMode(U.LINES)):lt.setMode(U.TRIANGLES);else if(V.isLine){let Vt=H.linewidth;Vt===void 0&&(Vt=1),pe.setLineWidth(Vt*yn()),V.isLineSegments?lt.setMode(U.LINES):V.isLineLoop?lt.setMode(U.LINE_LOOP):lt.setMode(U.LINE_STRIP)}else V.isPoints?lt.setMode(U.POINTS):V.isSprite&&lt.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))lt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Vt=V._multiDrawStarts,Ee=V._multiDrawCounts,en=V._multiDrawCount,nt=ve?x.get(ve).bytesPerElement:1,qi=De.get(H).currentProgram.getUniforms();for(let Wt=0;Wt<en;Wt++)qi.setValue(U,"_gl_DrawID",Wt),lt.render(Vt[Wt]/nt,Ee[Wt])}else if(V.isInstancedMesh)lt.renderInstances(ye,Et,V.count);else if(X.isInstancedBufferGeometry){const Vt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ee=Math.min(X.instanceCount,Vt);lt.renderInstances(ye,Et,Ee)}else lt.render(ye,Et)};function Mc(v,I,X,H){z!==null&&v.isNodeMaterial&&z.setObject(H,v),wt===!0&&J.setState(v,X,!1),v.transparent===!0&&v.side===Kn&&v.forceSinglePass===!1?(v.side=cn,v.needsUpdate=!0,Za(v,I,H),v.side=aa,v.needsUpdate=!0,Za(v,I,H),v.side=Kn):Za(v,I,H)}this.compile=function(v,I,X=null){X===null&&(X=v),z!==null&&z.renderStart(v,I,X),T=Z.get(X),T.init(I),b.push(T),X.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),v!==X&&v.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),un=this.localClippingEnabled,wt=J.init(this.clippingPlanes,un),wt===!0&&J.setGlobalState(this.clippingPlanes,I),z!==null&&ce.render(T.state.shadowsArray,X,I);const H=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const fe=V.material;if(fe)if(Array.isArray(fe))for(let be=0;be<fe.length;be++){const de=fe[be];Mc(de,X,I,V),H.add(de)}else Mc(fe,X,I,V),H.add(fe)}),T=b.pop(),z!==null&&z.renderEnd(),H},this.compileAsync=function(v,I,X=null){const H=this.compile(v,I,X);return new Promise(V=>{function fe(){if(H.forEach(function(be){const ve=De.get(be).currentProgram;(ve===void 0||ve.isReady())&&H.delete(be)}),H.size===0){V(v);return}setTimeout(fe,10)}ht.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let eo=null;function Vh(v){eo&&eo(v)}function Sc(){Yi.stop()}function bc(){Yi.start()}const Yi=new Cd;Yi.setAnimationLoop(Vh),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(v){eo=v,ie.setAnimationLoop(v),v===null?Yi.stop():Yi.start()},ie.addEventListener("sessionstart",Sc),ie.addEventListener("sessionend",bc),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;z!==null&&z.renderStart(v,I);const X=ie.enabled===!0&&ie.isPresenting===!0,H=k!==null&&(N===null||X)&&k.begin(L,N);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(I),I=ie.getCamera()),v.isScene===!0&&v.onBeforeRender(L,v,I,N),T=Z.get(v,b.length),T.init(I),T.state.textureUnits=Oe.getTextureUnits(),b.push(T),gt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?zt.setFromArrayCamera(I):Ze.setFromProjectionMatrix(gt,Fn,I.reversedDepth),un=this.localClippingEnabled,wt=J.init(this.clippingPlanes,un),w=he.get(v,g.length),w.init(),g.push(w),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){const be=L.xr.getDepthSensingMesh();be!==null&&to(be,I,-1/0,L.sortObjects)}to(v,I,0,L.sortObjects),w.finish(),z!==null&&z.updateLights(T.state.lightsArray),L.sortObjects===!0&&w.sort(Ne,Mt),bn=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,bn&&R.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),wt===!0&&J.beginShadows();const V=T.state.shadowsArray;if(ce.render(V,v,I),wt===!0&&J.endShadows(),(H&&k.hasRenderPass())===!1){const be=w.opaque,de=w.transmissive;if(T.setupLights(),I.isArrayCamera){const ve=I.cameras;if(de.length>0)for(let Ae=0,ze=ve.length;Ae<ze;Ae++){const je=ve[Ae];Ec(be,de,v,je)}bn&&R.render(v);for(let Ae=0,ze=ve.length;Ae<ze;Ae++){const je=ve[Ae];yc(w,v,je,je.viewport)}}else de.length>0&&Ec(be,de,v,I),bn&&R.render(v),yc(w,v,I)}N!==null&&D===0&&(Oe.updateMultisampleRenderTarget(N),Oe.updateRenderTargetMipmap(N)),H&&k.end(L),v.isScene===!0&&v.onAfterRender(L,v,I),le.resetDefaultState(),B=-1,$=null,b.pop(),b.length>0?(T=b[b.length-1],Oe.setTextureUnits(T.state.textureUnits),wt===!0&&J.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,z!==null&&z.renderEnd()};function to(v,I,X,H){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)X=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){const be=I.isArrayCamera?zt:Ze;if(!v.frustumCulled||v.intersectsFrustum(be)){H&&It.setFromMatrixPosition(v.matrixWorld).applyMatrix4(gt);const de=ne.update(v),ve=v.material;ve.visible&&w.push(v,de,ve,X,It.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){const be=I.isArrayCamera?zt:Ze;if(!v.frustumCulled||v.intersectsFrustum(be)){const de=ne.update(v),ve=v.material;if(H&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),It.copy(v.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),It.copy(de.boundingSphere.center)),It.applyMatrix4(v.matrixWorld).applyMatrix4(gt)),Array.isArray(ve)){const Ae=de.groups;for(let ze=0,je=Ae.length;ze<je;ze++){const ye=Ae[ze],$e=ve[ye.materialIndex];$e&&$e.visible&&w.push(v,de,$e,X,It.z,ye,I)}}else ve.visible&&w.push(v,de,ve,X,It.z,null,I)}}}const fe=v.children;for(let be=0,de=fe.length;be<de;be++)to(fe[be],I,X,H)}function yc(v,I,X,H){const{opaque:V,transmissive:fe,transparent:be}=v;T.setupLightsView(X),wt===!0&&J.setGlobalState(L.clippingPlanes,X),H&&pe.viewport(te.copy(H)),V.length>0&&Us(V,I,X),fe.length>0&&Us(fe,I,X),be.length>0&&Us(be,I,X),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Ec(v,I,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){const ye=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new $n(1,1,{generateMipmaps:!0,type:ye?Qn:_n,minFilter:Ni,samples:Math.max(4,ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}const fe=T.state.transmissionRenderTarget[H.id],be=H.viewport||te;fe.setSize(be.z*L.transmissionResolutionScale,be.w*L.transmissionResolutionScale);const de=L.getRenderTarget(),ve=L.getActiveCubeFace(),Ae=L.getActiveMipmapLevel();L.setRenderTarget(fe),L.getClearColor(j),Y=L.getClearAlpha(),Y<1&&L.setClearColor(16777215,.5),L.clear(),bn&&R.render(X);const ze=L.toneMapping;L.toneMapping=vi;const je=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),wt===!0&&J.setGlobalState(L.clippingPlanes,H),Us(v,X,H),Oe.updateMultisampleRenderTarget(fe),Oe.updateRenderTargetMipmap(fe),ht.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let $e=0,Et=I.length;$e<Et;$e++){const ct=I[$e],{object:lt,geometry:Vt,material:Ee,group:en}=ct;if(Ee.side===Kn&&lt.layers.test(H.layers)){const nt=Ee.side;Ee.side=cn,Ee.needsUpdate=!0,Tc(lt,X,H,Vt,Ee,en),Ee.side=nt,Ee.needsUpdate=!0,ye=!0}}ye===!0&&(Oe.updateMultisampleRenderTarget(fe),Oe.updateRenderTargetMipmap(fe))}L.setRenderTarget(de,ve,Ae),L.setClearColor(j,Y),je!==void 0&&(H.viewport=je),L.toneMapping=ze}function Us(v,I,X){const H=I.isScene===!0?I.overrideMaterial:null;for(let V=0,fe=v.length;V<fe;V++){const be=v[V],{object:de,geometry:ve,group:Ae}=be;let ze=be.material;ze.allowOverride===!0&&H!==null&&(ze=H),de.layers.test(X.layers)&&Tc(de,I,X,ve,ze,Ae)}}function Tc(v,I,X,H,V,fe){z!==null&&V.isNodeMaterial&&z.setObject(v,V),v.onBeforeRender(L,I,X,H,V,fe),v.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(L,I,X,H,v,fe),V.transparent===!0&&V.side===Kn&&V.forceSinglePass===!1?(V.side=cn,V.needsUpdate=!0,L.renderBufferDirect(X,I,H,V,v,fe),V.side=aa,V.needsUpdate=!0,L.renderBufferDirect(X,I,H,V,v,fe),V.side=Kn):L.renderBufferDirect(X,I,H,V,v,fe),v.onAfterRender(L,I,X,H,V,fe)}function Ac(v){let I=0;for(const X of v)X.texture!==null&&I++;return I}function Za(v,I,X){I.isScene!==!0&&(I=Sn);const H=De.get(v),V=T.state.lights,fe=T.state.shadowsArray,be=V.state.version,de=ee.getParameters(v,V.state,fe,I,X,T.state.lightProbeGridArray),ve=ee.getProgramCacheKey(de);let Ae=H.programs;H.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,H.fog=I.fog;const ze=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;H.envMap=E.get(v.envMap||H.environment,ze),H.envMapRotation=H.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Ae===void 0&&(v.addEventListener("dispose",st),Ae=new Map,H.programs=Ae,H.programVariants=new Map);let je=Ae.get(ve);if(je!==void 0){if(H.currentProgram===je&&H.lightsStateVersion===be)return Rc(v,de),je}else de.uniforms=ee.getUniforms(v),z!==null&&v.isNodeMaterial&&z.build(v,X,de),v.onBeforeCompile(de,L),je=ee.acquireProgram(de,ve),Ae.set(ve,je),H.uniforms=de.uniforms;const ye=H.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(ye.clippingPlanes=J.uniform),Rc(v,de),H.needsLights=Yh(v),H.lightsStateVersion=be,H.needsLights&&(ye.ambientLightColor.value=V.state.ambient,ye.lightProbe.value=V.state.probe,ye.sunLights.value=V.state.sun,ye.sunLightShadows.value=V.state.sunShadow,ye.directionalLights.value=V.state.directional,ye.directionalLightShadows.value=V.state.directionalShadow,ye.spotLights.value=V.state.spot,ye.spotLightShadows.value=V.state.spotShadow,ye.rectAreaLights.value=V.state.rectArea,ye.ltc_1.value=V.state.rectAreaLTC1,ye.ltc_2.value=V.state.rectAreaLTC2,ye.pointLights.value=V.state.point,ye.pointLightShadows.value=V.state.pointShadow,ye.hemisphereLights.value=V.state.hemi,ye.sunShadowMatrix.value=V.state.sunShadowMatrix,ye.sunShadowCascade.value=V.state.sunShadowCascade,ye.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ye.spotLightMatrix.value=V.state.spotLightMatrix,ye.spotLightMap.value=V.state.spotLightMap,ye.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Ac(T.state.lightProbeGridArray),H.currentProgram=je,H.uniformsList=null,je}function Wh(v,I,X,H,V){const fe=De.get(v),be=fe.currentProgram.id+","+H+","+V;let de=fe.programVariants.get(be);return de===void 0?(de=Za(v,I,X),fe.programVariants.set(be,de)):(fe.currentProgram=de,fe.uniformsList=null,fe.outputColorSpace=H,fe.toneMapping=V),de}function wc(v){if(v.uniformsList===null){const I=v.currentProgram.getUniforms();v.uniformsList=vr.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function Rc(v,I){const X=De.get(v);X.outputColorSpace=I.outputColorSpace,X.batching=I.batching,X.batchingColor=I.batchingColor,X.instancing=I.instancing,X.instancingColor=I.instancingColor,X.instancingMorph=I.instancingMorph,X.skinning=I.skinning,X.morphTargets=I.morphTargets,X.morphNormals=I.morphNormals,X.morphColors=I.morphColors,X.morphTargetsCount=I.morphTargetsCount,X.numClippingPlanes=I.numClippingPlanes,X.numIntersection=I.numClipIntersection,X.vertexAlphas=I.vertexAlphas,X.vertexTangents=I.vertexTangents,X.toneMapping=I.toneMapping}function Xh(v,I,X,H,V){I.isScene!==!0&&(I=Sn),Oe.resetTextureUnits();const fe=I.fog,be=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?I.environment:null,de=N===null?L.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Je.workingColorSpace,ve=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ae=E.get(H.envMap||be,ve),ze=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,je=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ye=!!X.morphAttributes.position,$e=!!X.morphAttributes.normal,Et=!!X.morphAttributes.color;let ct=vi;H.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(ct=L.toneMapping);const lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Vt=lt!==void 0?lt.length:0,Ee=De.get(H),en=T.state.lights;if(wt===!0&&(un===!0||v!==$)){const _t=v===$&&H.id===B;J.setState(H,v,_t)}let nt=!1,qi=!1;H.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==en.state.version||V.isBatchedMesh&&Ee.batching===!1||!V.isBatchedMesh&&Ee.batching===!0||V.isBatchedMesh&&Ee.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ee.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ee.instancing===!1||!V.isInstancedMesh&&Ee.instancing===!0||V.isSkinnedMesh&&Ee.skinning===!1||!V.isSkinnedMesh&&Ee.skinning===!0||V.isInstancedMesh&&Ee.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ee.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ee.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ee.instancingMorph===!1&&V.morphTexture!==null||Ee.envMap!==Ae||H.fog===!0&&Ee.fog!==fe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==J.numPlanes||Ee.numIntersection!==J.numIntersection)||Ee.vertexAlphas!==ze||Ee.vertexTangents!==je||Ee.morphTargets!==ye||Ee.morphNormals!==$e||Ee.morphColors!==Et||Ee.morphTargetsCount!==Vt||Ee.numLightProbeGrids!==Ac(T.state.lightProbeGridArray)?nt=!0:(Ee.outputColorSpace!==de||Ee.toneMapping!==ct)&&(qi=!0):(nt=!0,Ee.__version=H.version);let Wt=Ee.currentProgram;(nt===!0||qi===!0)&&(Wt=qi===!0?Wh(H,I,V,de,ct):Za(H,I,V),z&&H.isNodeMaterial&&z.onUpdateProgram(H,Wt,Ee));let ks=!1,yi=!1,Zi=!1;const et=Wt.getUniforms(),Ht=Ee.uniforms;if(pe.useProgram(Wt.program)&&(ks=!0,yi=!0,Zi=!0),H.id!==B&&(B=H.id,yi=!0),ks||$!==v){pe.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),et.setValue(U,"projectionMatrix",v.projectionMatrix),et.setValue(U,"viewMatrix",v.matrixWorldInverse);const Ut=et.map.cameraPosition;Ut!==void 0&&Ut.setValue(U,Gn.setFromMatrixPosition(v.matrixWorld)),ft.logarithmicDepthBuffer&&et.setValue(U,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&et.setValue(U,"isOrthographic",v.isOrthographicCamera===!0),$!==v&&($=v,yi=!0,Zi=!0)}if(Ee.needsLights&&(en.state.sunShadowMap.length>0&&et.setValue(U,"sunShadowMap",en.state.sunShadowMap,Oe),en.state.directionalShadowMap.length>0&&et.setValue(U,"directionalShadowMap",en.state.directionalShadowMap,Oe),en.state.spotShadowMap.length>0&&et.setValue(U,"spotShadowMap",en.state.spotShadowMap,Oe),en.state.pointShadowMap.length>0&&et.setValue(U,"pointShadowMap",en.state.pointShadowMap,Oe)),V.isSkinnedMesh){et.setOptional(U,V,"bindMatrix"),et.setOptional(U,V,"bindMatrixInverse");const _t=V.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),et.setValue(U,"boneTexture",_t.boneTexture,Oe))}V.isBatchedMesh&&(et.setOptional(U,V,"batchingTexture"),et.setValue(U,"batchingTexture",V._matricesTexture,Oe),et.setOptional(U,V,"batchingIdTexture"),et.setValue(U,"batchingIdTexture",V._indirectTexture,Oe),et.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&et.setValue(U,"batchingColorTexture",V._colorsTexture,Oe));const Dn=X.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&Q.update(V,X,Wt),(yi||Ee.receiveShadow!==V.receiveShadow)&&(Ee.receiveShadow=V.receiveShadow,et.setValue(U,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&I.environment!==null&&(Ht.envMapIntensity.value=I.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=dx()),yi){if(et.setValue(U,"toneMappingExposure",L.toneMappingExposure),Ee.needsLights&&Kh(Ht,Zi),fe&&H.fog===!0&&oe.refreshFogUniforms(Ht,fe),oe.refreshMaterialUniforms(Ht,H,re,Te,T.state.transmissionRenderTarget[v.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const _t=y;let Ut=0;for(const ai of T.state.lightProbeGridArray)ai.texture!==null&&(_t.textures[Ut]=ai.texture,_t.min[Ut]=ai.boundingBox.min,_t.max[Ut]=ai.boundingBox.max,_t.resolution[Ut]=ai.resolution,Ut++);for(const ai in _t)_t[ai].length=Ut;Ht.probesSH.value=_t.textures,Ht.probesMin.value=_t.min,Ht.probesMax.value=_t.max,Ht.probesResolution.value=_t.resolution}vr.upload(U,wc(Ee),Ht,Oe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(vr.upload(U,wc(Ee),Ht,Oe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&et.setValue(U,"center",V.center),et.setValue(U,"modelViewMatrix",V.modelViewMatrix),et.setValue(U,"normalMatrix",V.normalMatrix),et.setValue(U,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const _t=H.uniformsGroups;for(let Ut=0,ai=_t.length;Ut<ai;Ut++){const Cc=_t[Ut];Re.update(Cc,Wt),Re.bind(Cc,Wt)}}return Wt}function Kh(v,I){v.ambientLightColor.needsUpdate=I,v.lightProbe.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function Yh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(v,I,X){const H=De.get(v);H.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),De.get(v.texture).__webglTexture=I,De.get(v.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){const X=De.get(v);X.__webglFramebuffer=I,X.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,X=0){N=v,P=I,D=X;let H=null,V=!1,fe=!1;if(v){const de=De.get(v);if(de.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(U.FRAMEBUFFER,de.__webglFramebuffer),te.copy(v.viewport),Se.copy(v.scissor),ke=v.scissorTest,pe.viewport(te),pe.scissor(Se),pe.setScissorTest(ke),B=-1;return}else if(de.__webglFramebuffer===void 0)Oe.setupRenderTarget(v);else if(de.__hasExternalTextures)Oe.rebindTextures(v,De.get(v.texture).__webglTexture,De.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const ze=v.depthTexture;if(de.__boundDepthTexture!==ze){if(ze!==null&&De.has(ze)&&(v.width!==ze.image.width||v.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(v)}}const ve=v.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(fe=!0);const Ae=De.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ae[I])?H=Ae[I][X]:H=Ae[I],V=!0):v.samples>0&&Oe.useMultisampledRTT(v)===!1?H=De.get(v).__webglMultisampledFramebuffer:Array.isArray(Ae)?H=Ae[X]:H=Ae,te.copy(v.viewport),Se.copy(v.scissor),ke=v.scissorTest}else te.copy(Pe).multiplyScalar(re).floor(),Se.copy(at).multiplyScalar(re).floor(),ke=ot;if(X!==0&&(H=K),pe.bindFramebuffer(U.FRAMEBUFFER,H)&&pe.drawBuffers(v,H),pe.viewport(te),pe.scissor(Se),pe.setScissorTest(ke),V){const de=De.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+I,de.__webglTexture,X)}else if(fe){const de=I;for(let ve=0;ve<v.textures.length;ve++){const Ae=De.get(v.textures[ve]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ve,Ae.__webglTexture,X,de)}}else if(v!==null&&X!==0){const de=De.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,de.__webglTexture,X)}B=-1};function Pc(v){const I=De.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=ft.textureFormatReadable(v.format),I.__typeReadable=ft.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,X,H,V,fe,be,de=0){if(!(v&&v.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=De.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&be!==void 0&&(ve=ve[be],Array.isArray(ve)&&(ve=ve[0])),ve){pe.bindFramebuffer(U.FRAMEBUFFER,ve);try{const Ae=v.textures[de],ze=Ae.format,je=Ae.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);const ye=Pc(Ae);if(ye.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-H&&X>=0&&X<=v.height-V&&U.readPixels(I,X,H,V,se.convert(ze),se.convert(je),fe)}finally{const Ae=N!==null?De.get(N).__webglFramebuffer:null;pe.bindFramebuffer(U.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(v,I,X,H,V,fe,be,de=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=De.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&be!==void 0&&(ve=ve[be],Array.isArray(ve)&&(ve=ve[0])),ve)if(I>=0&&I<=v.width-H&&X>=0&&X<=v.height-V){pe.bindFramebuffer(U.FRAMEBUFFER,ve);const Ae=v.textures[de],ze=Ae.format,je=Ae.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);const ye=Pc(Ae);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,$e),U.bufferData(U.PIXEL_PACK_BUFFER,fe.byteLength,U.STREAM_READ),U.readPixels(I,X,H,V,se.convert(ze),se.convert(je),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const Et=N!==null?De.get(N).__webglFramebuffer:null;pe.bindFramebuffer(U.FRAMEBUFFER,Et);const ct=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Rf(U,ct,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,$e),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,fe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer($e),U.deleteSync(ct),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,X=0){const H=Math.pow(2,-X),V=Math.floor(v.image.width*H),fe=Math.floor(v.image.height*H),be=I!==null?I.x:0,de=I!==null?I.y:0;Oe.setTexture2D(v,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,be,de,V,fe),pe.unbindTexture()},this.copyTextureToTexture=function(v,I,X=null,H=null,V=0,fe=0){let be,de,ve,Ae,ze,je,ye,$e,Et;const ct=v.isCompressedTexture?v.mipmaps[fe]:v.image;if(X!==null)be=X.max.x-X.min.x,de=X.max.y-X.min.y,ve=X.isBox3?X.max.z-X.min.z:1,Ae=X.min.x,ze=X.min.y,je=X.isBox3?X.min.z:0;else{const et=Math.pow(2,-V);be=Math.floor(ct.width*et),de=Math.floor(ct.height*et),v.isDataArrayTexture?ve=ct.depth:v.isData3DTexture?ve=Math.floor(ct.depth*et):ve=1,Ae=0,ze=0,je=0}H!==null?(ye=H.x,$e=H.y,Et=H.z):(ye=0,$e=0,Et=0);const lt=se.convert(I.format),Vt=se.convert(I.type);let Ee;I.isData3DTexture?(Oe.setTexture3D(I,0),Ee=U.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Oe.setTexture2DArray(I,0),Ee=U.TEXTURE_2D_ARRAY):(Oe.setTexture2D(I,0),Ee=U.TEXTURE_2D),pe.activeTexture(U.TEXTURE0),pe.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,I.flipY),pe.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),pe.pixelStorei(U.UNPACK_ALIGNMENT,I.unpackAlignment);const en=pe.getParameter(U.UNPACK_ROW_LENGTH),nt=pe.getParameter(U.UNPACK_IMAGE_HEIGHT),qi=pe.getParameter(U.UNPACK_SKIP_PIXELS),Wt=pe.getParameter(U.UNPACK_SKIP_ROWS),ks=pe.getParameter(U.UNPACK_SKIP_IMAGES);pe.pixelStorei(U.UNPACK_ROW_LENGTH,ct.width),pe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ct.height),pe.pixelStorei(U.UNPACK_SKIP_PIXELS,Ae),pe.pixelStorei(U.UNPACK_SKIP_ROWS,ze),pe.pixelStorei(U.UNPACK_SKIP_IMAGES,je);const yi=v.isDataArrayTexture||v.isData3DTexture,Zi=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){const et=De.get(v),Ht=De.get(I),Dn=De.get(et.__renderTarget),_t=De.get(Ht.__renderTarget);pe.bindFramebuffer(U.READ_FRAMEBUFFER,Dn.__webglFramebuffer),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Ut=0;Ut<ve;Ut++)yi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.get(v).__webglTexture,V,je+Ut),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.get(I).__webglTexture,fe,Et+Ut)),U.blitFramebuffer(Ae,ze,Ae+be,ze+de,ye,$e,ye+be,$e+de,U.DEPTH_BUFFER_BIT,U.NEAREST);pe.bindFramebuffer(U.READ_FRAMEBUFFER,null),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||De.has(v)){const et=De.get(v),Ht=De.get(I);pe.bindFramebuffer(U.READ_FRAMEBUFFER,C),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let Dn=0;Dn<ve;Dn++)yi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,et.__webglTexture,V,je+Dn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,et.__webglTexture,V),Zi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.__webglTexture,fe,Et+Dn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ht.__webglTexture,fe),V!==0?U.blitFramebuffer(Ae,ze,Ae+be,ze+de,ye,$e,ye+be,$e+de,U.COLOR_BUFFER_BIT,U.NEAREST):Zi?U.copyTexSubImage3D(Ee,fe,ye,$e,Et+Dn,Ae,ze,be,de):U.copyTexSubImage2D(Ee,fe,ye,$e,Ae,ze,be,de);pe.bindFramebuffer(U.READ_FRAMEBUFFER,null),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Zi?v.isDataTexture||v.isData3DTexture?U.texSubImage3D(Ee,fe,ye,$e,Et,be,de,ve,lt,Vt,ct.data):I.isCompressedArrayTexture?U.compressedTexSubImage3D(Ee,fe,ye,$e,Et,be,de,ve,lt,ct.data):U.texSubImage3D(Ee,fe,ye,$e,Et,be,de,ve,lt,Vt,ct):v.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,fe,ye,$e,be,de,lt,Vt,ct.data):v.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,fe,ye,$e,ct.width,ct.height,lt,ct.data):U.texSubImage2D(U.TEXTURE_2D,fe,ye,$e,be,de,lt,Vt,ct);pe.pixelStorei(U.UNPACK_ROW_LENGTH,en),pe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,nt),pe.pixelStorei(U.UNPACK_SKIP_PIXELS,qi),pe.pixelStorei(U.UNPACK_SKIP_ROWS,Wt),pe.pixelStorei(U.UNPACK_SKIP_IMAGES,ks),fe===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&U.generateMipmap(Ee),pe.unbindTexture()},this.initRenderTarget=function(v){De.get(v).__webglFramebuffer===void 0&&Oe.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Oe.setTextureCube(v,0):v.isData3DTexture?Oe.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Oe.setTexture2DArray(v,0):Oe.setTexture2D(v,0),pe.unbindTexture()},this.resetState=function(){P=0,D=0,N=null,pe.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}const Cu={type:"change"},Jl={type:"start"},Hd={type:"end"},lr=new Kl,Lu=new hi,fx=Math.cos(70*Df.DEG2RAD),Pt=new F,dn=2*Math.PI,it={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Do=1e-6;class px extends xp{constructor(e,t=null){super(e,t),this.state=it.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ia.ROTATE,MIDDLE:Ia.DOLLY,RIGHT:Ia.PAN},this.touches={ONE:Ca.ROTATE,TWO:Ca.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Hi,this._lastTargetPosition=new F,this._quat=new Hi().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ou,this._sphericalDelta=new ou,this._scale=1,this._panOffset=new F,this._rotateStart=new Ce,this._rotateEnd=new Ce,this._rotateDelta=new Ce,this._panStart=new Ce,this._panEnd=new Ce,this._panDelta=new Ce,this._dollyStart=new Ce,this._dollyEnd=new Ce,this._dollyDelta=new Ce,this._dollyDirection=new F,this._mouse=new Ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gx.bind(this),this._onPointerDown=mx.bind(this),this._onPointerUp=_x.bind(this),this._onContextMenu=Ex.bind(this),this._onMouseWheel=Mx.bind(this),this._onKeyDown=Sx.bind(this),this._onTouchStart=bx.bind(this),this._onTouchMove=yx.bind(this),this._onMouseDown=xx.bind(this),this._onMouseMove=vx.bind(this),this._interceptControlDown=Tx.bind(this),this._interceptControlUp=Ax.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=it.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cu),this.update(),this.state=it.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Pt.copy(t).sub(this.target),Pt.applyQuaternion(this._quat),this._spherical.setFromVector3(Pt),this.autoRotate&&this.state===it.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(i)&&isFinite(a)&&(i<-Math.PI?i+=dn:i>Math.PI&&(i-=dn),a<-Math.PI?a+=dn:a>Math.PI&&(a-=dn),i<=a?this._spherical.theta=Math.max(i,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+a)/2?Math.max(i,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Pt.setFromSpherical(this._spherical),Pt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Pt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=Pt.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=Pt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(lr.origin.copy(this.object.position),lr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(lr.direction))<fx?this.object.lookAt(this.target):(Lu.setFromNormalAndCoplanarPoint(this.object.up,this.target),lr.intersectPlane(Lu,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Do||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Do||this._lastTargetPosition.distanceToSquared(this.target)>Do?(this.dispatchEvent(Cu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?dn/60*this.autoRotateSpeed*e:dn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Pt.setFromMatrixColumn(t,0),Pt.multiplyScalar(-e),this._panOffset.add(Pt)}_panUp(e,t){this.screenSpacePanning===!0?Pt.setFromMatrixColumn(t,1):(Pt.setFromMatrixColumn(t,0),Pt.crossVectors(this.object.up,Pt)),Pt.multiplyScalar(e),this._panOffset.add(Pt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;Pt.copy(a).sub(this.target);let s=Pt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),a=e-i.left,s=t-i.top,r=i.width,o=i.height;this._mouse.x=a/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(i,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(i,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,a=e.pageY-t.y,s=Math.sqrt(i*i+a*a);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),a=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(a,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(i,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,a=e.pageY-t.y,s=Math.sqrt(i*i+a*a);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function mx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function gx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function _x(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hd),this.state=it.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function xx(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ia.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=it.DOLLY;break;case Ia.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=it.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=it.ROTATE}break;case Ia.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=it.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=it.PAN}break;default:this.state=it.NONE}this.state!==it.NONE&&this.dispatchEvent(Jl)}function vx(n){switch(this.state){case it.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case it.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case it.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Mx(n){this.enabled===!1||this.enableZoom===!1||this.state!==it.NONE||(n.preventDefault(),this.dispatchEvent(Jl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Hd))}function Sx(n){this.enabled!==!1&&this._handleKeyDown(n)}function bx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ca.ROTATE:if(this.enableRotate===!1){this.state=it.NONE;break}this._handleTouchStartRotate(n),this.state=it.TOUCH_ROTATE;break;case Ca.PAN:if(this.enablePan===!1){this.state=it.NONE;break}this._handleTouchStartPan(n),this.state=it.TOUCH_PAN;break;default:this.state=it.NONE}break;case 2:switch(this.touches.TWO){case Ca.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=it.TOUCH_DOLLY_PAN;break;case Ca.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=it.TOUCH_DOLLY_ROTATE;break;default:this.state=it.NONE}break;default:this.state=it.NONE}this.state!==it.NONE&&this.dispatchEvent(Jl)}function yx(n){switch(this._trackPointer(n),this.state){case it.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case it.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case it.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case it.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=it.NONE}}function Ex(n){this.enabled!==!1&&n.preventDefault()}function Tx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ax(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wx(){try{const n=location.hostname||"";if(/crazygames\.com$/i.test(n))return"crazygames";if(/poki\.com$/i.test(n))return"poki";if(/itch\.io$/i.test(n)||/\.itch\.zone$/i.test(n))return"itch"}catch{}return"web"}const Rx={nama:wx(),get isPortal(){return this.nama!=="web"},loadingSelesai(){},gameplayMulai(){}};function Px(n){const{kepalaAksi:e,barisPanel:t,infoAksi:i,escHtml:a,fmt:s,aksiPanel:r,aksiIsi:o,panggilAksi:l,toast:c,lepasPointerLock:h}=n,d=()=>window.__pemainGame||{},u=P=>"Rp"+s(P||0),p=P=>P?new Date(P).toLocaleString("id-ID",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",timeZone:"Asia/Jakarta"}):"-";function _(P,D){const N=document.createElement("input");return N.type="number",N.min="0",N.placeholder=P,N.value=D||"",N.style.cssText="width:100%;box-sizing:border-box;margin-top:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);color:var(--txt);border-radius:10px;padding:9px 11px;font-family:inherit;font-size:13px",o.appendChild(N),N}function M(P,D){const N=document.createElement("button");return N.className="abtn",N.innerHTML=P,N.onclick=()=>D(N),o.appendChild(N),N}function m(){return d().token?!1:(t("🔐 Login dulu: chat .web di WA, tap link Game dari DM — abis itu tombol di sini langsung jalan."),!0)}function f(){const P=d().eventKota;if(e("🎉 Event Kota — Alun-Alun","Proyek kota bareng warga + festival/krisis pasar dari berita bot. Reward dari APBN, ada batasnya, bukan duit dari udara."),!P){t("Data event lagi nyambung ke bot… login .web dulu / tunggu bentar."),r.style.display="block";return}const D=P.proyek;if(D){if(t("🏗️ PROYEK: "+D.nama+" ["+D.id+"]",!0),t("💰 Dana terkumpul "+u(D.terkumpulDana)+" / "+u(D.targetDana)+" ("+D.persenDana+`%)
🧱 Bahan: `+D.bahan.map(N=>N.nama+" "+N.terkumpul+"/"+N.target).join(" • ")+`
👥 `+D.kontributor+" kontributor • reward pool est. "+u(D.rewardPoolEst)+` dari APBN (maks Rp10jt, dibagi pro-rata)
⏰ Deadline `+p(D.deadline)+` WIB — gagal target = setoran balik penuh
Kontribusi lu: ±`+u(D.sayaNilai)+" (cap nilai dihitung "+u(D.capNilai)+"/pemain, min "+u(D.minReward)+" buat ikut reward)").style.whiteSpace="pre-line",!m()){const N=_("Nominal setor dana (min 10.000)",1e5);M("🏗️ <b>Setor Dana Proyek</b>",B=>l({aksi:"event_setor_dana",nominal:Math.floor(Number(N.value)||0)},B));for(const B of D.bahan)B.terkumpul>=B.target||M("🧱 <b>Setor "+a(B.nama)+" ×10</b><br><span style='color:var(--mut);font-size:11.5px'>Dari tas barang lu • terkumpul "+B.terkumpul+"/"+B.target+"</span>",$=>l({aksi:"event_setor_bahan",barang:B.id,qty:10},$))}}else t("🏗️ Lagi ga ada proyek kota aktif — proyek baru dibuka besok. Cek lagi nanti!");if(P.festival&&(t("🎉 FESTIVAL BURSA lagi jalan!",!0),t("📰 "+P.festival.teks+`
Kumpul di Alun-Alun — klaim jajan Rp10–25rb dari APBN (1x/pemain, budget total Rp1jt/event).`).style.whiteSpace="pre-line",m()||M(P.festival.sudahKlaim?"🎉 <b>Jajan festival udah diklaim</b>":"🎉 <b>Klaim Jajan Festival</b>",N=>{P.festival.sudahKlaim||l({aksi:"event_klaim_festival"},N)})),P.krisis&&(t("🆘 KRISIS PASAR!",!0),t("📰 "+P.krisis.teks+`
Bantuan Rp15–30rb dari APBN buat warga saldo < Rp5jt (1x/pemain, budget total Rp1jt/event).`).style.whiteSpace="pre-line",m()||M(P.krisis.sudahKlaim?"🆘 <b>Bantuan krisis udah diklaim</b>":"🆘 <b>Klaim Bantuan Krisis</b>",N=>{P.krisis.sudahKlaim||l({aksi:"event_klaim_krisis"},N)})),P.berita&&P.berita.length){t("📰 Kabar pasar terakhir:",!0);for(const N of P.berita)t("• "+N.teks)}if(P.riwayat&&P.riwayat.length){t("🏁 Proyek sebelumnya:",!0);for(const N of P.riwayat)t((N.sukses?"✅ ":"↩️ ")+N.nama+" — "+N.kontributor+" kontributor"+(N.sukses?", reward "+u(N.reward):", setoran dikembalikan"))}r.style.display="block"}function S(){const P=d().perusahaanSaya;if(e("🏢 Panel CEO Perusahaan","Dana, karyawan, produksi — aksi dasar sama persis kayak WA (.perusahaan / .pabrik)."),!P){t("Lu belum punya perusahaan. Bikin lewat WA: .perusahaan buat NAMA / KODE (tier Basic ke atas, 1 orang 1 perusahaan) — habis itu panel ini langsung keisi."),r.style.display="block";return}t("🏢 "+P.nama+" ("+P.kode+")"+(P.listing?" • saham "+u(P.hargaSaham):" • belum listing"),!0),t("💼 Dana perusahaan: "+u(P.dana)+`
📊 Arus tercatat: masuk `+u(P.masukTotal)+" • keluar "+u(P.keluarTotal)+" (laba/rugi "+u(P.masukTotal-P.keluarTotal)+`)
🏭 Pabrik `+P.pabrik+" • 🏪 cabang "+P.cabang+(P.toko?" • toko "+P.toko:"")+" • kinerja untung "+P.kinerja.untung+" / rugi "+P.kinerja.rugi).style.whiteSpace="pre-line",t("👥 Karyawan ("+P.karyawan.length+"):",!0),P.karyawan.length||t("Belum ada karyawan — warga bisa lamar lewat panel Lowongan.");for(const D of P.karyawan)t("• "+D.nama+" — "+D.jabatan+" • Lv"+D.level);if(P.produksi&&P.produksi.length){t("🏭 Lini produksi:",!0);for(const D of P.produksi)t(D.ikon+" "+D.nama+" ×"+D.jumlah+(D.cdSisaMenit>0?" — siap lagi "+D.cdSisaMenit+" menit":" — SIAP produksi"))}if(!m()){const D=_("Nominal setor / prive",1e6);M("💼 <b>Setor ke Dana Perusahaan</b>",N=>l({aksi:"ceo_setor",nominal:Math.floor(Number(D.value)||0)},N)),M("🧾 <b>Ambil Prive</b> (maks "+u(P.priveMaks)+", pending ±2 jam)",N=>l({aksi:"ceo_prive",nominal:Math.floor(Number(D.value)||0)},N)),M("📦 <b>Rilis Produk</b> — "+u(2e6)+(P.produkCdMenit>0?" (cooldown "+P.produkCdMenit+" mnt)":""),N=>l({aksi:"ceo_rilis_produk"},N));for(const[N,B,$]of[["siaran","📻 Komersil Siaran",1e6],["viral","📱 Komersil Viral",5e6],["billboard","🏙️ Komersil Billboard",15e6]])M("<b>"+B+"</b> — "+u($)+(P.komersilCdMenit>0?" (cooldown "+P.komersilCdMenit+" mnt)":""),te=>l({aksi:"ceo_komersil",paket:N},te));for(const N of P.produksi||[])M("🏭 <b>Produksi "+a(N.nama)+"</b>"+(N.cdSisaMenit>0?" (siap "+N.cdSisaMenit+" mnt lagi)":" — gas!"),B=>l({aksi:"ceo_produksi",jenis:N.jenis},B))}r.style.display="block"}function A(){const P=d().bankSaya;if(e("🏦 Bank Negara — Deposito & Obligasi","Aturan sama persis WA (.deposito / .obligasi). Bunga deposito dari pendapatan bank (bisa diskala), obligasi dijamin APBN."),!P){t("Data bank lagi nyambung ke bot… login .web dulu / tunggu bentar."),r.style.display="block";return}if(t("Tier lu: "+P.tier+" • bunga deposito "+P.persen+"%/minggu • slot deposito "+P.deposito.length+"/"+(P.maksDepo===null?"bebas":P.maksDepo)+`
🏦 Dana Bank Negara: `+u(P.danaBank),!0).style.whiteSpace="pre-line",t("💰 Deposito lu:",!0),P.deposito.length||t("Belum punya deposito. Min Rp1jt, maks Rp10jt/deposito, kunci 7 hari."),P.deposito.forEach((D,N)=>t(N+1+". "+u(D.nominal)+" — bunga "+D.persen+"%, tempo "+p(D.tempo)+(D.siap?" ✅ bisa dicairkan":""))),t("📜 Obligasi negara lu (beredar "+u(P.obligasiBeredar)+" / plafon "+u(P.obligasiPlafon)+"):",!0),P.obligasi.length||t("Belum punya obligasi. Min Rp10jt, tenor 7 hari bunga 2% / 30 hari bunga 10%, pajak final bunga 10%."),P.obligasi.forEach((D,N)=>t(N+1+". "+u(D.nominal)+" — tenor "+D.tenor+" hari, bunga "+D.bunga+"%, cair "+p(D.tglCair))),!m()){const D=_("Nominal deposito (1jt–10jt)",1e6);M("🏦 <b>Buka Deposito</b>",B=>l({aksi:"deposito_buat",nominal:Math.floor(Number(D.value)||0)},B)),M("💸 <b>Cairkan Deposito Jatuh Tempo</b>",B=>l({aksi:"deposito_cair"},B));const N=_("Nominal obligasi (min 10jt)",1e7);M("📜 <b>Beli Obligasi 7 Hari</b> (bunga 2%)",B=>l({aksi:"obligasi_beli",nominal:Math.floor(Number(N.value)||0),tenor:7},B)),M("📜 <b>Beli Obligasi 30 Hari</b> (bunga 10%)",B=>l({aksi:"obligasi_beli",nominal:Math.floor(Number(N.value)||0),tenor:30},B))}r.style.display="block"}function y(){const P=d().lowongan||[];e("💼 Lowongan Kerja","Lamar dari sini = sama kayak .lowongan apply di WA. Perusahaan pemain nunggu ACC CEO via DM, perusahaan bot langsung diterima."),P.length||t("Data lowongan lagi nyambung ke bot… login .web dulu / tunggu bentar."),m();for(const D of P){t("🏢 "+D.nama+" ("+D.kode+")"+(D.bot?" — perusahaan bot, auto-terima":""),!0);for(const N of D.jabatan){const B=N.isi>=N.slot;M("👔 <b>"+a(N.nama)+"</b> — gaji "+u(N.min)+"–"+u(N.max)+"/shift<br><span style='color:var(--mut);font-size:11.5px'>Slot "+N.isi+"/"+N.slot+" • syarat Lv"+N.syarat+(B?" • PENUH":" • tap buat lamar")+"</span>",$=>{B?i("Slot "+N.nama+" di "+D.kode+" udah penuh.",!1):l({aksi:"lamar",kode:D.kode,jabatan:N.key},$)})}}r.style.display="block"}function w(){const P=d().pasarBarang||[],D=d().barangSaya||[];e("🏪 Pasar Barang Antar Pemain","Listing escrow: barang ditahan bot sampe laku/dibatalin. Laku = duit full ke penjual tanpa potongan (sama kayak .jual WA). Kedaluwarsa 7 hari, barang balik."),m(),t("🛒 Listing warga ("+P.length+"):",!0),P.length||t("Belum ada yang jual barang. Pasang listing pertama dari tas barang lu di bawah!");for(const N of P){const B="📦 <b>"+a(N.nama)+" ×"+N.jumlah+"</b> — "+u(N.harga)+"<br><span style='color:var(--mut);font-size:11.5px'>["+a(N.id)+"] penjual: "+a(N.penjual)+"</span>";N.saya?M(B+"<br><b>Listing lu — tap buat batalin (barang balik)</b>",$=>l({aksi:"pasar_batal",listingId:N.id},$)):M(B+"<br><b>Tap buat beli</b>",$=>l({aksi:"pasar_beli",listingId:N.id},$))}t("🎒 Jual dari tas barang lu:",!0),D.length||t("Tas barang lu kosong. Belanja di toko / panen / produksi dulu.");for(const N of D.slice(0,20)){const B=Math.max(100,Math.floor((N.grosir||1e3)*Math.min(N.jumlah,10)*1.2));M("🏷️ <b>Jual "+a(N.nama)+"</b> (punya ×"+N.jumlah+")<br><span style='color:var(--mut);font-size:11.5px'>Tap = pasang listing ×"+Math.min(N.jumlah,10)+" seharga "+u(B)+" (grosir +20%)</span>",$=>l({aksi:"pasar_jual",barang:N.id,qty:Math.min(N.jumlah,10),harga:B},$))}r.style.display="block"}const T=document.getElementById("chatBox"),g=document.getElementById("chatIsi"),b=document.getElementById("chatInput");let k=0,L=!1;function O(P){if(g){for(const D of P){if(D.id<=k)continue;k=Math.max(k,D.id);const N=document.createElement("div");N.style.cssText="margin-top:4px;font-size:12.5px;line-height:1.45;word-break:break-word";const B=document.createElement("b");B.textContent=D.nama+(D.ruang?" 🏠"+D.ruang:"")+": ",B.style.color="var(--amber)",N.appendChild(B),N.appendChild(document.createTextNode(D.teks)),g.appendChild(N)}for(;g.children.length>50;)g.removeChild(g.firstChild);g.scrollTop=g.scrollHeight}}async function z(){const P=d();if(!(!P.base||!P.token||document.hidden))try{const D=await fetch(P.base+"/api/chat?sejak="+k,{headers:{"X-Pinggy-No-Screen":"1",Authorization:"Bearer "+P.token}});if(!D.ok)return;const N=await D.json().catch(()=>({}));Array.isArray(N.pesan)&&N.pesan.length&&(O(N.pesan),L||c("💬 "+N.pesan[N.pesan.length-1].nama+": "+N.pesan[N.pesan.length-1].teks))}catch{}}async function K(){const P=d(),D=(b.value||"").trim();if(D){if(!P.base||!P.token){c("🔐 Login .web dulu buat chat.");return}b.value="";try{const N=await fetch(P.base+"/api/chat",{method:"POST",headers:{"X-Pinggy-No-Screen":"1",Authorization:"Bearer "+P.token,"Content-Type":"application/json"},body:JSON.stringify({teks:D,ruang:n.ruangSekarang?n.ruangSekarang():null})}),B=await N.json().catch(()=>({}));if(!N.ok||!B.ok){c("⚠️ "+(B.pesan||"Chat gagal terkirim."));return}B.pesan&&O([B.pesan])}catch{c("⚠️ Jembatan ke bot offline.")}}}function C(){L=!L,T&&(T.style.display=L?"block":"none"),L&&(h(),z(),b&&b.focus())}b&&b.addEventListener("keydown",P=>{P.stopPropagation(),P.key==="Enter"&&K(),P.key==="Escape"&&C()});const W=document.getElementById("chatKirim");return W&&(W.onclick=K),setInterval(z,2e3),z(),{bukaPanelEvent:f,bukaPanelCeo:S,bukaPanelBank:A,bukaPanelLowongan:y,bukaPanelPasarBarang:w,toggleChat:C}}window.__platformGame=Rx;const vn=n=>Math.floor(n).toLocaleString("id-ID"),Du=document.getElementById("err");function Gd(n){Du.style.display="block",Du.textContent=n}if(typeof KOTA>"u")throw Gd("Data kota gagal dimuat (kota-data.js). Coba refresh."),new Error("no data");const gi=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);if(!await window.__cekAksesGame())throw new Error("akses ditolak");const Bn={TANAH:{nama:"Tanah Kavling",w:11,d:11,h:.4,warna:4881497,atap:null},KONTRAKAN:{nama:"Kontrakan",w:7,d:6,h:8.5,warna:13201226,atap:9059114},KOS:{nama:"Kos-kosan",w:6.5,d:5.5,h:3.2,warna:12101768,atap:null},RUKO:{nama:"Ruko",w:7.5,d:6,h:6.8,warna:4886722,atap:null},RUMAH:{nama:"Rumah",w:8.5,d:7,h:4.6,warna:14726506,atap:10242607},APARTEMEN:{nama:"Apartemen",w:9.5,d:9.5,h:27,warna:9280437,atap:null},KOSPREM:{nama:"Kos Eksklusif",w:8,d:7,h:14,warna:7324639,atap:null},RUKOPREM:{nama:"Ruko Premium",w:8.5,d:7,h:11,warna:8019920,atap:null},APARTPREM:{nama:"Apartemen Premium",w:10.5,d:10.5,h:39,warna:11046751,atap:null},KANTOR:{nama:"Kantor Perusahaan",w:11,d:11,h:47,warna:3820131,atap:null},BALAI:{nama:"Balai Kota",w:13,d:10,h:9,warna:15261900,atap:9059114},BANK:{nama:"Bank Negara",w:12,d:10,h:13,warna:10466504,atap:null},BURSA:{nama:"Gedung Bursa",w:12,d:10,h:17,warna:3033658,atap:null},PABRIK:{nama:"Pabrik",w:11,d:9,h:4.6,warna:9080726,atap:null}},Iu=[16757844,7324639,10479728,16748451,12819455,16769126,8185796,16752488];let mt;try{mt=new hx({antialias:!0})}catch(n){throw Gd("Browser ini ga dukung WebGL — kota 3D-nya ga bisa jalan di sini."),n}mt.setPixelRatio(Math.min(devicePixelRatio,2));mt.setSize(innerWidth,innerHeight);mt.shadowMap.enabled=!0;mt.shadowMap.type=Ku;document.getElementById("scene").appendChild(mt.domElement);const Qe=new Kf;Qe.background=new Be(1252398);Qe.fog=new Fr(1252398,190,420);let Yn=(()=>{try{const n=localStorage.getItem("kotaDhiksKualitas");if(n==="tinggi")return!0;if(n==="rendah")return!1}catch{}return!(matchMedia("(pointer: coarse)").matches&&Math.min(innerWidth,innerHeight)<820)})();const Ra={warnaZenit:{value:new Be(396573)},warnaHorizon:{value:new Be(1780292)}},Vd=new Me(new Zl(480,24,14),new Vi({uniforms:Ra,side:cn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 warnaZenit; uniform vec3 warnaHorizon; varying vec3 vPos;void main(){ float h = clamp(normalize(vPos).y, 0.0, 1.0); float f = pow(1.0 - h, 1.6); gl_FragColor = vec4(mix(warnaZenit, warnaHorizon, f), 1.0); }"}));Vd.renderOrder=-10;Qe.add(Vd);const Wd=[],Cx=(()=>{const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);return t.addColorStop(0,"rgba(255,214,150,0.85)"),t.addColorStop(.4,"rgba(255,190,110,0.32)"),t.addColorStop(1,"rgba(255,180,90,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Br(n)})(),Xd=new Xl({map:Cx,transparent:!0,opacity:0,depthWrite:!1,blending:Fo,fog:!1});function Kd(n,e,t,i,a){const s=new yd(Xd);return s.position.set(e,t,i),s.scale.set(a,a,1),n.add(s),Wd.push(s),s}const St=new kn(50,innerWidth/innerHeight,.1,1e3);St.position.set(58,52,78);const Bt=new px(St,mt.domElement);Bt.enableDamping=!0;Bt.dampingFactor=.06;Bt.maxPolarAngle=Math.PI*.46;Bt.minDistance=18;Bt.maxDistance=260;Bt.target.set(0,4,6);Bt.autoRotate=!matchMedia("(prefers-reduced-motion: reduce)").matches;Bt.autoRotateSpeed=.55;addEventListener("pointerdown",()=>{Bt.autoRotate=!1},{once:!0});const ls=new up(9413580,2760984,.85);Qe.add(ls);const Gt=new fp(16767400,1.5);Gt.position.set(-70,95,45);Gt.castShadow=!0;Gt.shadow.mapSize.set(2048,2048);Gt.shadow.camera.left=-120;Gt.shadow.camera.right=120;Gt.shadow.camera.top=120;Gt.shadow.camera.bottom=-120;Gt.shadow.camera.near=10;Gt.shadow.camera.far=320;Gt.shadow.bias=-4e-4;Gt.shadow.normalBias=.6;Qe.add(Gt);const Yd=new pp(3359070,.7);Qe.add(Yd);const cr=[[0,857380,10336488,.35,.55,1,396573,1780292],[4.8,857380,10336488,.35,.55,1,396573,1780292],[6,4610442,16757626,.85,.75,.45,4020886,16757626],[7.5,7972607,16773848,1.6,1.1,.06,5214199,13625087],[15.5,7972607,16773848,1.6,1.1,.06,5214199,13625087],[17.3,13082731,16763274,1.25,.95,.3,7309240,16763274],[18.6,2898526,16751196,.55,.7,.9,1845837,16747085],[19.6,857380,10336488,.35,.55,1,396573,1780292],[24,857380,10336488,.35,.55,1,396573,1780292]],Pi=new Be,Ci=new Be,ur=(()=>{const n=String(location.search||"").match(/[?&]jam=(\d{1,2}(?:\.\d+)?)/);if(!n)return null;const e=parseFloat(n[1]);return e>=0&&e<24?e:null})();function Ql(){const n=new Date(Date.now()+252e5),e=ur!==null?ur:n.getUTCHours()+n.getUTCMinutes()/60;let t=0;for(;t<cr.length-2&&e>=cr[t+1][0];)t++;const i=cr[t],a=cr[t+1],s=Math.min(1,Math.max(0,(e-i[0])/(a[0]-i[0])));Pi.setHex(i[1]),Ci.setHex(a[1]),Qe.background.copy(Pi).lerp(Ci,s),Pi.setHex(i[6]),Ci.setHex(a[6]),Ra.warnaZenit.value.copy(Pi).lerp(Ci,s),Pi.setHex(i[7]),Ci.setHex(a[7]),Ra.warnaHorizon.value.copy(Pi).lerp(Ci,s),Qe.fog&&Qe.fog.color.copy(Ra.warnaHorizon.value),ls.color.copy(Ra.warnaZenit.value).lerp(new Be(16777215),.45),ls.groundColor.copy(Ra.warnaHorizon.value).multiplyScalar(.35),Pi.setHex(i[2]),Ci.setHex(a[2]),Gt.color.copy(Pi).lerp(Ci,s),Gt.intensity=i[3]+(a[3]-i[3])*s,ls.intensity=i[4]+(a[4]-i[4])*s,Yd.intensity=ls.intensity*.75;const r=i[5]+(a[5]-i[5])*s;for(const c of ec)c.emissiveIntensity=.85*r;Xd.opacity=Yn?.55*r:0;for(const c of Wd)c.visible=Yn&&r>.08;if(e>=5.5&&e<=18.5){const c=(e-6)/12*Math.PI;Gt.position.set(-Math.cos(c)*110,Math.max(18,Math.sin(c)*110+14),45)}else{const c=(e+24-18.5)%24/11*Math.PI;Gt.position.set(-Math.cos(c)*90,Math.max(35,Math.sin(c)*90+30),-40)}const o=e<4.5?"Tengah Malam":e<10?"Pagi":e<15?"Siang":e<18?"Sore":e<19.5?"Senja":"Malam",l=document.getElementById("stJam");l&&(l.textContent="🕐 "+String(n.getUTCHours()).padStart(2,"0")+":"+String(n.getUTCMinutes()).padStart(2,"0")+" WIB · "+o+(ur!==null?" — preview jam "+ur:" — langit kota ngikutin waktu nyata"))}const ec=[],ka={};function qd(n,e){return"#"+new Be(n).multiplyScalar(e).getHexString()}function Lr(n,e,t,i,a={}){const s="f"+n+":"+e+"x"+t+":"+i+":"+(a.pintu?1:0);if(ka[s])return ka[s];const r=16,o=document.createElement("canvas");o.width=e*r,o.height=t*r;const l=o.getContext("2d");let c=i*7919+13;const h=()=>(c=c*16807%2147483647,c/2147483647);for(let u=0;u<t;u++)for(let p=0;p<e;p++)if(l.fillStyle=qd(n,.92+h()*.16),l.fillRect(p*r,u*r,r,r),l.fillStyle="rgba(0,0,0,.18)",l.fillRect(p*r,u*r+r-2,r,2),l.fillRect(p*r+r-2,u*r,2,r),!(u===t-1)&&p%2===1&&h()<.85){const M=h();l.fillStyle="#3a2c1c",l.fillRect(p*r+2,u*r+2,r-4,r-4),l.fillStyle=M<.45?"#ffd9a0":M<.6?"#bcd6ff":"#1c2733",l.fillRect(p*r+4,u*r+4,r-8,r-8),l.fillStyle="rgba(58,44,28,.9)",l.fillRect(p*r+r/2-1,u*r+4,2,r-8)}if(a.pintu){const u=Math.floor(e/2)*r;l.fillStyle="#6e4a26",l.fillRect(u+1,(t-1)*r,r-2,r),l.fillStyle="#54371c",l.fillRect(u+r/2-1,(t-1)*r,2,r),l.fillStyle="#ffd9a0",l.fillRect(u+r-5,(t-1)*r+r/2,3,3)}const d=new Br(o);return d.colorSpace=rn,d.magFilter=Ct,ka[s]=d,d}function Lx(n,e,t,i){const a="t"+n+":"+e+":"+t+":"+(i||"");if(ka[a])return ka[a];const s=8,r=16,o=document.createElement("canvas");o.width=s*r,o.height=s*r;const l=o.getContext("2d");let c=t*104729+7;const h=()=>(c=c*16807%2147483647,c/2147483647);for(let u=0;u<s;u++)for(let p=0;p<s;p++)l.fillStyle=qd(h()<.5?n:e,.9+h()*.2),l.fillRect(p*r,u*r,r,r),i&&(l.fillStyle=i,l.fillRect(p*r,u*r+r-2,r,2),l.fillRect(p*r+r-2,u*r,2,r));const d=new Br(o);return d.colorSpace=rn,d.magFilter=Ct,d.wrapS=d.wrapT=Sr,ka[a]=d,d}function ni(n,e,t,i,a){const s=Lx(n,e,t,a).clone();return s.needsUpdate=!0,s.repeat.set(i,i),new Ve({map:s,roughness:1})}const Zd=[],Nu=new F;function yt(n,{size:e=44,color:t="#ffffff",bold:i=!0,h:a=1.5,maxW:s=12,jarakMaks:r=220}={}){const o=document.createElement("canvas"),l=o.getContext("2d");l.font=`${i?"700":"400"} ${e}px 'Segoe UI', sans-serif`;const c=Math.ceil(l.measureText(n).width)+30;o.width=c,o.height=e+30;const h=o.getContext("2d");h.font=`${i?"700":"400"} ${e}px 'Segoe UI', sans-serif`,h.textAlign="center",h.textBaseline="middle",h.shadowColor="rgba(0,0,0,.85)",h.shadowBlur=10,h.fillStyle=t,h.fillText(n,c/2,o.height/2);const d=new Br(o);d.colorSpace=rn;const u=new yd(new Xl({map:d,transparent:!0,depthWrite:!1}));let p=a,_=p*c/o.height;return _>s&&(p*=s/_,_=s),u.scale.set(_,p,1),u.userData.labelDasar={x:_,y:p},u.userData.labelJarakMaks=r,Zd.push(u),u}function Dx(){for(const n of Zd){if(!n.parent)continue;n.getWorldPosition(Nu);const e=St.position.distanceTo(Nu);if(e>(n.userData.labelJarakMaks||220)){n.visible=!1,n.userData.labelSembunyiJarak=!0;continue}n.userData.labelSembunyiJarak&&(n.visible=!0,n.userData.labelSembunyiJarak=!1);const t=Math.min(1.35,Math.max(.45,e/26));n.scale.set(n.userData.labelDasar.x*t,n.userData.labelDasar.y*t,1)}}const jd=ni(9276819,8026752,5,6,"rgba(0,0,0,.25)"),Ix=ni(6136636,5017393,9,6);new Ve({color:5915184,roughness:1});const Uu=new Ve({color:4095276,roughness:1}),Nx=new Ve({color:5018688,roughness:1}),pt=new Ve({color:7227942,roughness:1});function Gr(){const n=new Ke,e=(t,i,a,s,r)=>{const o=new Me(new Ie(t,t,t),i);return o.position.set(a,s,r),o.castShadow=!0,n.add(o),o};return e(.55,pt,0,.55,0),e(.55,pt,0,1.1,0),e(.55,pt,0,1.65,0),e(2.5,Uu,0,2.9,0),e(1.9,Nx,0,4.15,0),e(1.15,Uu,0,5.15,0),n}function tc(n,e){const t=Bn[n],i=new Ke,a=new Me(new Ie(13,.5,13),n==="RUMAH"||n==="TANAH"?Ix:jd);if(a.position.y=.25,a.receiveShadow=!0,i.add(a),n==="TANAH"){for(let y=-2;y<=2;y++){for(const w of[-5.6,5.6]){const T=new Me(new Ie(.32,1.15,.32),pt);T.position.set(y*2.8,1.05,w),i.add(T)}for(const w of[-5.6,5.6]){const T=new Me(new Ie(.32,1.15,.32),pt);T.position.set(w,1.05,y*2.8),i.add(T)}}const f=new Me(new Ie(2.8,1.5,.18),new Ve({color:14208960}));f.position.set(0,1.6,-3.4),i.add(f);const S=new Me(new Ie(.28,1.7,.28),pt);S.position.set(0,.85,-3.4),i.add(S);const A=yt("DIJUAL",{size:40,color:"#7a4a21",h:.85,maxW:2.4});return A.position.set(0,1.65,-3.25),i.add(A),i}const s=Math.max(3,Math.round(t.w/1.55)),r=Math.max(2,Math.round(t.h/1.55)),o=Lr(t.warna,s,r,e),l=Lr(t.warna,s,r,e,{pintu:!0}),c=f=>{const S=new Ve({map:f,roughness:.95,emissive:16763274,emissiveMap:f,emissiveIntensity:.35});return ec.push(S),S},h=c(o),d=c(l),u=new Ve({color:new Be(t.atap||t.warna).multiplyScalar(.6),roughness:1}),p=new Me(new Ie(t.w,t.h,t.d),[h,h,u,u,d,h]);p.position.y=.5+t.h/2,p.castShadow=!0,p.receiveShadow=!0,i.add(p);const _=t.atap||new Be(t.warna).multiplyScalar(.55).getHex(),M=new Ve({color:_,roughness:1}),m=t.atap?3:1;for(let f=0;f<m;f++){const S=f*1.7,A=new Me(new Ie(t.w+.9-S,.85,t.d+.9-S),M);A.position.y=.5+t.h+.42+f*.85,A.castShadow=!0,i.add(A)}for(const f of[-1,1])for(const S of[-1,1]){const A=new Me(new Ie(.55,t.h,.55),pt);A.position.set(f*(t.w/2-.1),.5+t.h/2,S*(t.d/2-.1)),i.add(A)}if(n==="RUKO"||n==="RUKOPREM"){const f=new Me(new Ie(t.w*.92,.4,2.4),new Ve({color:n==="RUKOPREM"?13938487:14178122,roughness:.9}));f.position.set(0,2.9,t.d/2+1.1),f.castShadow=!0,i.add(f);for(const S of[-1,1]){const A=new Me(new Ie(.35,2.9,.35),pt);A.position.set(S*t.w*.42,1.45,t.d/2+2.1),i.add(A)}}if(n==="KOS"){const f=new Me(new Ie(1.7,1.7,1.7),new Ve({color:14249004,roughness:.9}));f.position.set(t.w/4,.5+t.h+1.7,0),f.castShadow=!0,i.add(f)}if(n==="KANTOR"){for(let S=0;S<4;S++){const A=new Me(new Ie(.4,1.5,.4),pt);A.position.y=.5+t.h+1.6+S*1.5,i.add(A)}const f=new Me(new Ie(.7,.7,.7),new ei({color:16736086}));f.position.y=.5+t.h+7.9,i.add(f)}if(n==="RUMAH"||n==="KONTRAKAN"){const f=Gr();f.position.set(t.w/2+1.9,.5,t.d/2-.8),i.add(f)}return i}const Ux={makanan:14252847,berat:10504794,teknologi:3116974};function kx(n){const e=new Ke,t=new Me(new Ie(13,.5,13),jd);t.position.y=.25,t.receiveShadow=!0,e.add(t);const i=Ux[n]||7829367,a=Lr(9080726,7,3,n.length*31),s=new Ve({map:a,roughness:.95,emissive:16763274,emissiveMap:a,emissiveIntensity:.3});ec.push(s);const r=new Ve({color:5001559,roughness:1}),o=new Me(new Ie(11,4.6,9),[s,s,r,r,s,s]);o.position.y=.5+2.3,o.castShadow=!0,o.receiveShadow=!0,e.add(o);const l=new Me(new Ie(11.3,1.1,9.3),new Ve({color:i,roughness:.9}));l.position.y=.5+3.9,e.add(l);for(let p=0;p<4;p++){const _=new Me(new Ie(1.5-p*.12,1.5,1.5-p*.12),new Ve({color:p===3?i:5922662,roughness:1}));_.position.set(-3.6,.5+4.6+.75+p*1.5,-2),_.castShadow=!0,e.add(_)}for(let p=0;p<3;p++){const _=new Me(new Ie(.9+p*.45,.9+p*.45,.9+p*.45),new Ve({color:14212578,roughness:1,transparent:!0,opacity:.75-p*.18}));_.position.set(-3.6+p*.55,.5+4.6+6.6+p*1.15,-2),e.add(_)}const c=new Ve({color:12172998,roughness:.9}),h=new Me(new Ie(3,6.4,3),c);h.position.set(3.9,.5+3.2,-2.4),h.castShadow=!0,e.add(h);const d=new Me(new Ie(2.2,1,2.2),new Ve({color:i,roughness:.9}));d.position.set(3.9,.5+6.9,-2.4),e.add(d);const u=new Me(new Ie(4.4,3,.3),new Ve({color:3817286,roughness:.95}));return u.position.set(.6,.5+1.5,4.6),e.add(u),e}const nc=[];let qn=0;const Ox=new Ie(1,1,1),He={beton:new Ve({color:12172480,roughness:1}),bata:new Ve({color:11100220,roughness:1}),sengOranye:new Ve({color:15234604,roughness:.9}),sengPutih:new Ve({color:15262420,roughness:.9}),besi:new Ve({color:7041664,roughness:.7}),crane:new Ve({color:15906565,roughness:.8}),papan:new Ve({color:16117984,roughness:.95}),pasir:new Ve({color:14268536,roughness:1}),semen:new Ve({color:13620440,roughness:1}),drum:new Ve({color:3108275,roughness:.85}),barBg:new ei({color:2237998}),barIsi:new ei({color:8315560})};function we(n,e,t,i,a,s,r,o,l){const c=new Me(Ox,e);return c.scale.set(t,i,a),c.position.set(s,r,o),l&&(c.castShadow=!0,c.receiveShadow=!0),n.add(c),c}function $d(n){const e=new Ke,t=h=>new Ve({color:h,roughness:.95}),i=t(15251594),a=t(15234604),s=t(n||3820131),r=t(15909424),o=t(2237998);we(e,a,.62,.72,.34,0,1.28,0,!0),we(e,t(16118504),.64,.12,.36,0,1.32,0),we(e,i,.44,.44,.42,0,1.88,0,!0),we(e,r,.56,.2,.54,0,2.16,0),we(e,r,.66,.07,.64,0,2.05,0),we(e,o,.09,.09,.04,-.11,1.92,.22),we(e,o,.09,.09,.04,.11,1.92,.22);const l=h=>{const d=new Ke;return d.position.set(h*.4,1.56,0),we(d,a,.18,.62,.2,0,-.28,0),we(d,i,.16,.18,.18,0,-.66,0),e.add(d),d},c=h=>{const d=new Ke;return d.position.set(h*.17,.94,0),we(d,s,.22,.8,.24,0,-.4,0),we(d,o,.24,.14,.38,0,-.87,.06),e.add(d),d};return{grup:e,lenganL:l(-1),lenganR:l(1),kakiL:c(-1),kakiR:c(1)}}function Vr(n){return!n||!n.butuhJam?0:Math.max(0,Math.min(99,((n.progres||0)+(Date.now()-n.mulai)/36e5)/n.butuhJam*100))}function Jd(n,e,t){const i=n==="PABRIK"?{w:11,d:9,h:4.6}:Bn[n],a=new Ke,s=e.persenTetap!=null?e.persenTetap:Vr(e),r=new Me(new Ie(13,.5,13),ni(9069122,7819823,31,5,"rgba(0,0,0,.2)"));r.position.y=.25,r.receiveShadow=!0,a.add(r),we(a,He.beton,i.w+1.2,.7,i.d+1.2,0,.85,0,!0);const o=Math.max(2,Math.round(i.h/3.1)),l=i.h/o,c=Lr(11100220,Math.max(3,Math.round(i.w/1.55)),2,777),h=new Ve({map:c,roughness:1}),d=[];for(let Y=0;Y<o;Y++){const ae=new Ke,Te=1.2+Y*l;we(ae,He.beton,i.w+.4,.35,i.d+.4,0,Te,0,!0);for(const re of[-1,1])for(const Ne of[-1,1])we(ae,He.beton,.5,l,.5,re*(i.w/2-.25),Te+l/2,Ne*(i.d/2-.25),!0);if(Y<o-1){const re=new Me(new Ie(i.w-.4,l-.3,i.d-.4),h);re.position.y=Te+l/2,re.castShadow=!0,re.receiveShadow=!0,ae.add(re)}a.add(ae),d.push(ae)}const u=new Ke;for(let Y=0;Y<8;Y++)we(u,He.besi,.09,1.7,.09,-i.w/2+.6+Y*(i.w-1.2)/7,.85,(Y%2?1:-1)*(i.d/2-.5));a.add(u);const p=Math.min(i.h+2,3+s/100*i.h+4),_=new Ke,M=(Y,ae)=>we(_,He.besi,.16,p,.16,Y,p/2,ae);for(let Y=0;Y<=4;Y++){const ae=-i.w/2-.4+Y*(i.w+.8)/4;M(ae,i.d/2+1.3),M(ae,i.d/2+2.3)}for(let Y=0;Y<=3;Y++){const ae=-i.d/2+Y*i.d/3;M(i.w/2+1.3,ae),M(i.w/2+2.3,ae)}for(let Y=1;Y<=Math.floor(p/2.6);Y++){const ae=Y*2.6;we(_,He.besi,i.w+1.2,.13,.13,0,ae,i.d/2+1.3),we(_,He.besi,i.w+1.2,.13,.13,0,ae,i.d/2+2.3),we(_,pt,i.w+.8,.14,1.1,0,ae+.12,i.d/2+1.8),we(_,He.besi,.13,.13,i.d+.6,i.w/2+1.3,ae,0),we(_,pt,1.1,.14,i.d+.4,i.w/2+1.8,ae+.12,0)}a.add(_);const m=new Ke,f=Math.min(36,i.h*.85+9);m.position.set(i.w/2+3.4,0,-i.d/2+.5),we(m,He.beton,2.4,.8,2.4,0,.4,0,!0);for(const Y of[-.55,.55])for(const ae of[-.55,.55])we(m,He.crane,.2,f,.2,Y,f/2,ae,!0);for(let Y=2.2;Y<f;Y+=2.6)we(m,He.crane,1.3,.16,.16,0,Y,-.55),we(m,He.crane,1.3,.16,.16,0,Y,.55),we(m,He.crane,.16,.16,1.3,-.55,Y,0),we(m,He.crane,.16,.16,1.3,.55,Y,0);const S=new Ke;S.position.y=f,m.add(S),we(S,He.crane,1.5,1.1,1.5,0,.55,0,!0);const A=i.w+6;we(S,He.crane,A,.32,.32,-A/2+.6,1.35,0,!0),we(S,He.crane,A,.18,.18,-A/2+.6,.75,0),we(S,He.crane,4.6,.32,.32,2.9,1.35,0),we(S,He.beton,1.1,1.7,1.3,4.9,.6,0),we(S,He.crane,.24,3.4,.24,0,2.6,0);const y=new Ke;S.add(y);const w=we(y,He.besi,.07,1,.07,0,-.5,0),T=new Ke;y.add(T),we(T,pt,1.7,.16,1.3,0,0,0),we(T,He.bata,1.5,.85,1.1,0,.52,0,!0),a.add(m);const g=new Ke;let b=0;const k=(Y,ae,Te)=>{const re=we(g,b++%2?He.sengPutih:He.sengOranye,3.05,2.1,.12,Y,1.05,ae,!0);re.rotation.y=Te};for(let Y=-2;Y<=2;Y++)Y!==0&&k(Y*3.1,7.7,0),k(Y*3.1,-7.7,0),k(-7.7,Y*3.1,Math.PI/2),k(7.7,Y*3.1,Math.PI/2);a.add(g);const L=new Ke;L.position.set(-4.4,0,7.55),a.add(L),we(L,pt,.22,3.4,.22,-1.5,1.7,0),we(L,pt,.22,3.4,.22,1.5,1.7,0),we(L,He.papan,3.9,1.9,.16,0,3.1,0,!0);const O=yt("🏗️ PROYEK",{size:42,color:"#b3540a",h:.95,maxW:3.5});O.position.set(0,3.45,.35),L.add(O);const z=yt(Math.floor(s)+"%",{size:44,color:"#333333",h:.85,maxW:2.2});z.position.set(0,2.45,.35),L.add(z);const K=new Ke;K.position.set(3.6,2.9,7.55),a.add(K),we(K,He.barBg,5.6,.55,.18,0,0,0);const C=new Ie(1,1,1);C.translate(.5,0,0);const W=new Me(C,He.barIsi);W.scale.set(5.3*s/100,.38,.22),W.position.set(-2.65,0,.02),K.add(W);const P=new Ke;a.add(P);for(let Y=0;Y<3;Y++)we(P,He.bata,1.9-Y*.25,.55,1.3,-5.6,.78+Y*.56,4.6,!0);for(let Y=0;Y<4;Y++)we(P,He.semen,1.15,.42,.75,-5.7+Y%2*1.25,.72+Math.floor(Y/2)*.44,1.8,!0);for(let Y=0;Y<3;Y++)we(P,He.pasir,2.5-Y*.7,.55,2.5-Y*.7,5.9,.78+Y*.5,4.9,!0);for(const Y of[0,1.05])we(P,He.drum,.85,1.25,.85,6.1+Y,1.13,1.6,!0);if(t){const Y=yt(t,{color:"#ffb454",size:38,h:1.35,maxW:11});Y.position.set(0,Math.min(i.h,8+s/100*i.h)+5.5,2),a.add(Y)}const D=[],N=(Y,ae,Te,re,Ne,Mt)=>{const Pe=$d(Mt);return Pe.grup.position.set(ae,Te,re),Pe.grup.rotation.y=Ne,a.add(Pe.grup),D.push({...Pe,peran:Y,x0:ae,y0:Te,z0:re,fase:Math.random()*6.28}),Pe},B=N("angkat",-4.6,.5,5.9,Math.PI/2,3820131);we(B.grup,He.bata,.85,.5,.55,0,1.15,.42,!0);const $=Math.max(2.8,Math.min(p-1.2,1.2+s/100*i.h));N("palu",i.w/4,$,i.d/2+1.8,Math.PI,5915184);const te=N("gerobak",4.8,.5,6.1,-Math.PI/2,3036721),Se=new Ke;Se.position.set(0,0,.95),te.grup.add(Se),we(Se,He.besi,1.05,.5,1.35,0,.62,0,!0),we(Se,He.pasir,.9,.35,1.15,0,.95,0),we(Se,pt,.12,.12,.9,-.42,.72,-.95),we(Se,pt,.12,.12,.9,.42,.72,-.95);const ke=we(Se,He.barBg,.55,.55,.16,0,.3,.72);ke.rotation.z=Math.PI/4,N("mandor",-2.6,.5,6.9,Math.PI+.5,2568778);const j={data:e,lantaiList:d,totalLantai:o,tinggiLantai:l,rebar:u,craneAtas:S,beban:y,kabel:w,pallet:T,panjangJib:A,barIsi:W,kuliList:D,persenTampil:-1,fase:Math.random()*6.28};return nc.push(j),Qd(j,s),a}function Qd(n,e){const t=Math.max(1,Math.ceil(e/100*n.totalLantai));n.lantaiList.forEach((i,a)=>{i.visible=a<t}),n.rebar.position.y=1.2+t*n.tinggiLantai,n.barIsi.scale.x=Math.max(.02,5.3*e/100),n.persenTampil=e}function Fx(n){qn+=n;for(const e of nc){const t=e.data.persenTetap!=null?e.data.persenTetap:Vr(e.data);Math.abs(t-e.persenTampil)>.4&&Qd(e,t),e.craneAtas.rotation.y=Math.sin(qn*.14+e.fase)*.75;const i=-e.panjangJib*(.45+.3*Math.sin(qn*.21+e.fase*2));e.beban.position.set(i+.6,.75,0);const a=4.5+2.6*(.5+.5*Math.sin(qn*.33+e.fase));e.kabel.scale.y=a,e.kabel.position.y=-a/2,e.pallet.position.y=-a-.1,e.pallet.rotation.y=Math.sin(qn*.5+e.fase)*.14;for(const s of e.kuliList)ku(s)}for(const e of ic)ku(e)}const ic=[];function ku(n){const e=qn*2.4+n.fase;if(n.peran==="angkat"||n.peran==="gerobak"){const t=Math.sin(qn*.32+n.fase);n.grup.position.x=n.x0+t*2.6,n.grup.rotation.y=(Math.cos(qn*.32+n.fase)>=0?1:-1)*Math.PI/2,n.kakiL.rotation.x=Math.sin(e*1.7)*.62,n.kakiR.rotation.x=-Math.sin(e*1.7)*.62,n.lenganL.rotation.x=n.peran==="angkat"?-1.15:-.85,n.lenganR.rotation.x=n.peran==="angkat"?-1.15:-.85,n.grup.position.y=(n.y0||.5)+Math.abs(Math.sin(e*1.7))*.07}else n.peran==="palu"?(n.lenganR.rotation.x=-1.9+Math.sin(e*2.6)*.85,n.lenganL.rotation.x=-.5+Math.sin(e*2.6+1)*.2,n.grup.rotation.x=.1+Math.sin(e*2.6)*.05):(n.lenganR.rotation.x=-1.35+Math.sin(qn*.9+n.fase)*.3,n.lenganL.rotation.x=.15,n.grup.rotation.y=Math.PI+.5+Math.sin(qn*.45+n.fase)*.35)}const Wr=new Me(new Jt(560,760),ni(6136636,5017393,3,190));Wr.rotation.x=-Math.PI/2;Wr.position.z=-80;Wr.receiveShadow=!0;Qe.add(Wr);const eh=ni(3947584,3355448,7,90,"rgba(0,0,0,.3)"),th=new ei({color:15917985});function Xr(n,e){const t=new Me(new Jt(560,e),eh);t.rotation.x=-Math.PI/2,t.position.set(0,.02,n),t.receiveShadow=!0,Qe.add(t);for(let i=-276;i<=276;i+=8){const a=new Me(new Jt(4,.5),th);a.rotation.x=-Math.PI/2,a.position.set(i,.04,n),Qe.add(a)}}Xr(10,7);function nh(n,e,t,i){const a=new Me(new Jt(e,i),eh);a.rotation.x=-Math.PI/2,a.position.set(n,.02,t),a.receiveShadow=!0,Qe.add(a);for(let s=t-i/2+2;s<=t+i/2-2;s+=8){const r=new Me(new Jt(.5,4),th);r.rotation.x=-Math.PI/2,r.position.set(n,.04,s),Qe.add(r)}}Xr(56,6);nh(-52,6,-2,176);nh(52,6,-2,176);function Ln(n,e){const t=new Ke;for(let s=0;s<4;s++){const r=new Me(new Ie(.34,1.15,.34),pt);r.position.y=.57+s*1.15,t.add(r)}const i=new Me(new Ie(.85,.85,.85),new ei({color:16767392}));i.position.y=5.05,t.add(i),Kd(t,0,5.05,0,4.6);const a=new Me(new Ie(1.25,.3,1.25),pt);a.position.y=5.62,t.add(a),t.position.set(n,0,e),Qe.add(t)}for(let n=-96;n<=96;n+=24)Ln(n,5.8),Ln(n,14.2);const Bx=ni(12104872,11052184,21,60,"rgba(0,0,0,.18)");function ii(n,e,t,i){const a=new Me(new Jt(t,i),Bx);a.rotation.x=-Math.PI/2,a.position.set(n,.035,e),a.receiveShadow=!0,Qe.add(a)}ii(0,4.6,280,1.8);ii(0,15.4,280,1.8);ii(0,52.2,280,1.6);ii(0,59.8,280,1.6);ii(0,62.2,280,1.6);ii(0,69.8,280,1.6);ii(-55.8,-2,1.6,176);ii(-48.2,-2,1.6,176);ii(48.2,-2,1.6,176);ii(55.8,-2,1.6,176);const ih=new ei({color:16118504});for(let n=-2;n<=2;n++){const e=new Me(new Jt(1.1,6.2),ih);e.rotation.x=-Math.PI/2,e.position.set(n*2.1,.05,10),Qe.add(e)}for(let n=-2;n<=2;n++){const e=new Me(new Jt(1.1,5.2),ih);e.rotation.x=-Math.PI/2,e.position.set(52+n*2.1,.05,56),Qe.add(e)}function ac(n,e,t){const i=new Ke,a=new Me(new Ie(.22,3.2,.22),pt);a.position.y=1.6,i.add(a);const s=new Me(new Ie(4.6,1.05,.16),new Ve({color:1988145,roughness:.9}));s.position.y=3.1,i.add(s);const r=yt(n,{size:40,color:"#ffffff",h:.8,maxW:4.2});r.position.set(0,3.1,.35),i.add(r),i.position.set(e,0,t),Qe.add(i)}ac("Jl. Utama",7,15.4);ac("Jl. Niaga",7,59.8);ac("Jl. Industri",7,69.8);for(let n=-96;n<=96;n+=32)Ln(n,52.4);for(let n=-76;n<=44;n+=24)Ln(-48.4,n),Ln(48.4,n);const _i=17,Ls=[],zn={},dt=new Ke;Qe.add(dt);const zx=ni(7315014,6130234,11,5),Hx=ni(9069122,7819823,13,5,"rgba(0,0,0,.2)");function Oa(n,e,t){const i=new Me(new Jt(_i-2.5,_i-2.5),t?zx:Hx);if(i.rotation.x=-Math.PI/2,i.position.set(n,.015,e),i.receiveShadow=!0,dt.add(i),!t){const a=yt("kavling kosong",{color:"#5d6b80",size:26,bold:!1,h:.65,maxW:4});a.position.set(n,2.4,e),dt.add(a)}}const Kr=[],Ds=[];function Ga(n,e,t,i){n.position.set(e,0,t),i.x=e,i.z=t;const a=i.kode==="PABRIK"?{w:11,d:9}:Bn[i.kode];return a&&i.kode!=="TANAH"&&Ds.push({minX:e-a.w/2,maxX:e+a.w/2,minZ:t-a.d/2,maxZ:t+a.d/2,info:i}),n.traverse(s=>{s.isMesh&&(s.userData.info=i,Ls.push(s))}),a&&i.kode!=="TANAH"&&Kd(n,0,Math.min(a.h||6,14)*.55+.5,(a.d||6)/2+.7,Math.max(5,(a.w||7)*.9)),dt.add(n),Kr.push(i),n}let Yr=0,Gx=11,Rl=-13;KOTA.owners.forEach((n,e)=>{const t=Iu[e%Iu.length],i=[];for(const[_,M]of Object.entries(n.items))if(_!=="TANAH")for(let m=0;m<M;m++)i.push(_);const a=n.items.TANAH||0,s=Math.min(a,8),r=(KOTA.proyek||[]).filter(_=>_.pemilik===n.jid),o=i.length+s+r.length,l=Math.max(4,Math.min(6,Math.ceil(Math.sqrt(Math.max(1,o))*1.4))),c=Math.max(1,Math.ceil(o/l)),h=Rl;let d=0;const u={};i.forEach((_,M)=>{const m=u[_]=(u[_]||0)+1,f=M%l,S=Math.floor(M/l),A=(f-(l-1)/2)*_i,y=h-S*18;d+=A,Oa(A,y,!0),Ga(tc(_,Gx++),A,y,{judul:Bn[_].nama,pemilik:n.nama,kode:_,jid:n.jid,bid:"M:"+n.jid+":"+_+":"+(m-1),nilai:KOTA.harga[_]||0,penghuni:KOTA.penghuni[_]??0,contoh:!1}),Yr++});const p=i.length+s;for(let _=i.length;_<p;_++){const M=_%l,m=Math.floor(_/l);Oa((M-(l-1)/2)*_i,h-m*18,!1)}if(r.forEach((_,M)=>{const m=p+M,f=m%l,S=Math.floor(m/l),A=(f-(l-1)/2)*_i,y=h-S*18;Oa(A,y,!0),Ga(Jd(_.kode,_,`🏗️ ${Bn[_.kode].nama} — ${n.nama}`),A,y,{judul:"🏗️ Proyek "+Bn[_.kode].nama,pemilik:n.nama,kode:_.kode,jid:n.jid,bid:"PR:"+_.id,nilai:KOTA.harga[_.kode]||0,penghuni:0,contoh:!1,proyek:!0,proyekData:_}),zn["proyek-"+_.id]={x:A,z:y,tinggi:36,jarak:40}}),i.length||s||r.length){d/=Math.max(1,i.length);const _=yt(`${n.nama} — ${i.length} bangunan${a>0?` • ${a} tanah kosong`:""}${r.length?` • 🏗️ ${r.length} proyek`:""}`,{color:"#"+t.toString(16).padStart(6,"0"),h:1.5,maxW:16});_.position.set(d,13.5,h+2),dt.add(_);const M=new Me(new ql(1,1.35,40),new ei({color:t,transparent:!0,opacity:0,side:Kn}));M.rotation.x=-Math.PI/2,M.position.set(d,.06,h-4),M.scale.setScalar(l*_i*.52),dt.add(M),zn[n.jid]={x:d,z:h-4,ring:M}}Rl-=c*18+8});const sc=Rl-12;Xr(sc,6);for(let n=-96;n<=96;n+=32)Ln(n,sc+3.6);const cs=34,qr=typeof KOTA<"u"&&KOTA.toko||[],Ou=Math.max(6,qr.length);for(let n=0;n<Ou;n++){const e=(n-(Ou-1)/2)*_i,t=qr[n];if(Oa(e,cs,!!t),!t)continue;Ga(tc("RUKO",700+n*13),e,cs,{judul:"🏬 "+t.nama,pemilik:t.perusahaan+" ("+t.kode+")",kode:"RUKO",jid:t.owner,bid:"T:"+t.kode,nilai:KOTA.harga.RUKO||0,penghuni:0,contoh:!1,toko:!0,tokoKode:t.kode,tokoJenis:t.jenis||null}),Yr++;const i=yt(t.nama,{color:"#7ee2a8",size:38,h:1.3,maxW:9});i.position.set(e,10.5,cs+1),dt.add(i),zn["toko-"+t.kode]={x:e,z:cs}}if(qr.length){const n=yt("KAWASAN NIAGA",{color:"#7ee2a8",size:40,h:1.9,maxW:16});n.position.set(0,15,cs+7),dt.add(n)}const ea=76;Xr(66,6);for(let n=-96;n<=96;n+=32)Ln(n,62.4);const Va=typeof KOTA<"u"&&KOTA.pabrik||[],hs={makanan:"Makanan",berat:"Berat",teknologi:"Teknologi"},Vx={makanan:"#ffb454",berat:"#ff8fa3",teknologi:"#4dd0e1"},ah=KOTA.proyekPabrik||[],Io=Math.max(6,Va.length+ah.length);for(let n=0;n<Io;n++){const e=(n-(Io-1)/2)*_i-(Io>8?_i:0),t=Va[n],i=t?null:ah[n-Va.length];if(Oa(e,ea,!!(t||i)),i){Ga(Jd("PABRIK",{mulai:i.mulai,butuhJam:72,progres:0},`🏗️ Pabrik ${i.kode} — ${i.perusahaan}`),e,ea,{judul:"🏗️ Proyek Pabrik "+(hs[i.jenis]||i.jenis),pemilik:i.perusahaan+" ("+i.kode+")",kode:"PABRIK",jid:i.owner,bid:"PP:"+i.kode,nilai:5e7,penghuni:0,contoh:!1,proyek:!0,proyekData:{mulai:i.mulai,butuhJam:72,progres:0}}),zn["proyekpabrik-"+i.kode]={x:e,z:ea,tinggi:26,jarak:36};continue}if(!t)continue;Ga(kx(t.jenis),e,ea,{judul:"🏭 Pabrik "+(hs[t.jenis]||t.jenis),pemilik:t.perusahaan+" ("+t.kode+")",kode:"PABRIK",jid:t.owner,bid:"P:"+t.kode+":"+n,nilai:5e7,penghuni:0,contoh:!1,pabrik:!0}),Yr++;const a=yt(t.kode+" • "+(hs[t.jenis]||t.jenis),{color:Vx[t.jenis]||"#ffa94d",size:38,h:1.3,maxW:9});a.position.set(e,11.5,ea+1),dt.add(a),zn["pabrik-"+t.kode+"-"+n]={x:e,z:ea}}if(Va.length){const n=yt("KAWASAN INDUSTRI",{color:"#ffa94d",size:40,h:1.9,maxW:16});n.position.set(0,16,ea+7),dt.add(n)}const sh=[];{const n=new ei({color:16777215,transparent:!0,opacity:.88});let e=4242;const t=()=>(e=e*16807%2147483647,e/2147483647);for(let i=0;i<16;i++){const a=new Ke,s=3+Math.floor(t()*3);for(let r=0;r<s;r++){const o=new Me(new Ie(7+t()*9,1.6,5+t()*5),n);o.position.set(r*5.5-s*2.5,t()*.8,t()*3-1.5),a.add(o)}a.position.set(t()*340-170,62+t()*22,t()*300-180),Qe.add(a),sh.push(a)}}const rh=yt("KAWASAN MEMBER",{color:"#ffb454",size:40,h:1.9,maxW:16});rh.position.set(0,17,-8);dt.add(rh);for(let n=0;n<7;n++){const e=Gr();e.position.set(-100+n*33+n%3*5,0,22+n%2*3),e.scale.setScalar(1.3),dt.add(e)}const Zr=new Me(new Jt(56,34),ni(6795844,5741622,17,16));Zr.rotation.x=-Math.PI/2;Zr.position.set(-84,.03,34);Zr.receiveShadow=!0;dt.add(Zr);const oh=yt("TAMAN KOTA",{color:"#8fce9f",size:36,h:1.5,maxW:12});oh.position.set(-84,9,34);dt.add(oh);for(let n=0;n<6;n++){const e=Gr();e.position.set(-104+n%3*20,0,26+Math.floor(n/3)*16),e.scale.setScalar(1.6),dt.add(e)}Ln(-62,22);Ln(-62,46);Ln(-106,22);Ln(-106,46);for(const[n,e]of[[-72,28],[-96,28],[-72,42],[-96,42]]){const t=new Ke,i=new Me(new Ie(3.2,.22,.9),pt);i.position.y=.75,t.add(i);const a=new Me(new Ie(3.2,.9,.18),pt);a.position.set(0,1.25,-.42),t.add(a);for(const s of[-1.35,1.35]){const r=new Me(new Ie(.24,.75,.8),pt);r.position.set(s,.38,0),t.add(r)}t.position.set(n,0,e),dt.add(t)}const jr=new Me(new Jt(46,30),ni(13288110,12103318,23,12,"rgba(0,0,0,.15)"));jr.rotation.x=-Math.PI/2;jr.position.set(92,.03,10);jr.receiveShadow=!0;dt.add(jr);const lh=yt("ALUN-ALUN KOTA",{color:"#ffd9a0",size:38,h:1.5,maxW:12});lh.position.set(92,8,22);dt.add(lh);for(const[n,e]of[[76,0],[108,0],[76,20],[108,20]]){const t=Gr();t.position.set(n,0,e),t.scale.setScalar(1.35),dt.add(t),Ln(n+3,e+2)}{const n=new Me(new Ie(.3,13,.3),new Ve({color:14212578,roughness:.6}));n.position.set(92,6.5,10),dt.add(n);const e=new Me(new Ie(3.6,1.1,.08),new Ve({color:13644844,roughness:.9}));e.position.set(93.9,12.2,10),dt.add(e);const t=new Me(new Ie(3.6,1.1,.08),new Ve({color:16118504,roughness:.9}));t.position.set(93.9,11.1,10),dt.add(t)}const ch=[["BALAI",92,-16,"🏛️ Balai Kota","Pemerintah Kota Dhiks"],["BANK",92,34,"🏦 Bank Negara","Bank sentral + Bank Antonesia"],["BURSA",92,76,"📈 Gedung Bursa","Bursa Dhiks"]];{const n=new Ke,e=new Ve({color:5915184,roughness:1});for(const r of[-2.6,2.6]){const o=new Me(new Ie(.35,4.6,.35),e);o.position.set(r,2.3,0),o.castShadow=!0,n.add(o)}const t=new Me(new Ie(6.4,3.4,.25),new Ve({color:2062925,roughness:.9}));t.position.y=4.6,t.castShadow=!0,n.add(t);const i=yt("💬 GRUP WHATSAPP",{color:"#ffffff",size:42,h:1.05,maxW:5.8});i.position.set(0,5.3,.4),n.add(i);const a=yt("Roleplay Bot — klik papan ini",{color:"#d8f3e3",size:34,h:.8,maxW:5.8});a.position.set(0,4.1,.4),n.add(a),n.position.set(80,0,16),n.rotation.y=Math.PI/5,dt.add(n);const s={judul:"💬 Papan Grup WhatsApp",pemilik:"Grup Roleplay Bot",kode:"PAPAN",jid:null,nilai:0,penghuni:0,contoh:!1,papan:!0,x:80,z:16};n.traverse(r=>{r.isMesh&&(r.userData.info=s,Ls.push(r))}),Ds.push({minX:77,maxX:83,minZ:15,maxZ:17,info:s}),Kr.push(s)}for(const[n,e,t,i,a]of ch){Oa(e,t,!0),Ga(tc(n,900+e+t),e,t,{judul:i,pemilik:a,kode:n,jid:null,bid:"L:"+n,nilai:0,penghuni:0,contoh:!1,landmark:!0});const s=yt(i,{color:"#ffd9a0",size:40,h:1.5,maxW:11});s.position.set(e,Bn[n].h+4.5,t+1),dt.add(s),zn["landmark-"+n]={x:e,z:t}}if(KOTA.proyekKota){const n=KOTA.proyekKota,e=new Ke;e.position.set(92,0,10),dt.add(e);for(const r of[-3.4,3.4])for(const o of[-3.4,3.4])we(e,He.besi,.18,9,.18,r,4.5,o);for(const r of[2.6,5.2,7.8])we(e,He.besi,7.2,.15,.15,0,r,-3.4),we(e,He.besi,7.2,.15,.15,0,r,3.4),we(e,pt,7.2,.15,1.1,0,r+.14,3.4),we(e,pt,1.1,.15,7.2,3.4,r+.14,0);for(let r=0;r<3;r++)we(e,He.bata,1.9-r*.25,.55,1.3,-6.4,.28+r*.56,5.4,!0);for(let r=0;r<3;r++)we(e,He.pasir,2.4-r*.65,.55,2.4-r*.65,6.6,.28+r*.5,5.6,!0);for(let r=-1;r<=1;r++)we(e,r%2?He.sengPutih:He.sengOranye,3.05,2.1,.12,r*3.1,1.05,8.6,!0);const t=yt(`🏗️ ${n.nama} • ${n.persen}%`,{color:"#ffb454",size:38,h:1.35,maxW:12});t.position.set(0,11.5,2),e.add(t);const i=(r,o,l,c,h)=>{const d=$d(3820131);return d.grup.position.set(o,l,c),d.grup.rotation.y=h,e.add(d.grup),ic.push({...d,peran:r,x0:o,y0:l,z0:c,fase:Math.random()*6.28}),d},a=i("angkat",-4.8,0,6.8,Math.PI/2);we(a.grup,He.bata,.85,.5,.55,0,1.15,.42,!0),i("palu",1.8,5.45,3.4,Math.PI),i("mandor",-2.2,0,7.6,Math.PI+.5);const s={judul:"🏗️ "+n.nama,pemilik:"Proyek Kota Dhiks",kode:"PROYEKKOTA",jid:null,nilai:0,penghuni:0,contoh:!1,proyek:!0,proyekKota:n,x:92,z:10};e.traverse(r=>{r.isMesh&&(r.userData.info=s,Ls.push(r))}),Ds.push({minX:88.4,maxX:95.6,minZ:6.4,maxZ:13.6,info:s}),Kr.push(s),zn.proyekkota={x:92,z:10,tinggi:24,jarak:34}}document.getElementById("stOwner").textContent=KOTA.owners.length;document.getElementById("stBangunan").textContent=Yr;document.getElementById("stNilai").textContent="Rp"+vn(KOTA.owners.reduce((n,e)=>n+e.totalNilai,0)).replace(/(\.\d{3})(\.\d{3})$/,"$1 jt+").replace(/^Rp(\d{1,3})\.(\d{3})\.(\d{3})$/,(n,e,t)=>"Rp"+e+","+t[0]+" M");document.getElementById("stUpdate").textContent=((KOTA.proyek||[]).length+(KOTA.proyekPabrik||[]).length?`🏗️ ${(KOTA.proyek||[]).length+(KOTA.proyekPabrik||[]).length} proyek konstruksi lagi jalan • `:"")+"Data per "+new Date(KOTA.updated).toLocaleString("id-ID",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})+" — kota nambah rame tiap member beli properti di bot.";const la=document.getElementById("mlist");for(const n of KOTA.owners){const e=document.createElement("button");e.className="mbtn";const t=Object.entries(n.items).map(([i,a])=>`${Bn[i].nama} ×${a}`).join(" • ");e.innerHTML="🏠 <b></b><small></small>",e.querySelector("b").textContent=n.nama,e.querySelector("small").textContent=t+" — total Rp"+vn(n.totalNilai),e.onclick=()=>Si(n.jid),la.appendChild(e)}for(const n of qr){const e=document.createElement("button");e.className="mbtn",e.innerHTML="🏬 <b></b><small></small>",e.querySelector("b").textContent=n.nama,e.querySelector("small").textContent=n.perusahaan+" ("+n.kode+") — toko member, klik buat terbang ke sana",e.onclick=()=>Si("toko-"+n.kode),la.appendChild(e)}for(let n=0;n<Va.length;n++){const e=Va[n],t=document.createElement("button");t.className="mbtn",t.innerHTML="🏭 <b></b><small></small>",t.querySelector("b").textContent="Pabrik "+e.kode,t.querySelector("small").textContent=e.perusahaan+" — pabrik "+(hs[e.jenis]||e.jenis)+", klik buat terbang ke sana",t.onclick=()=>Si("pabrik-"+e.kode+"-"+n),la.appendChild(t)}for(const[n,,,e,t]of ch){const i=document.createElement("button");i.className="mbtn",i.innerHTML="<b></b><small></small>",i.querySelector("b").textContent=e,i.querySelector("small").textContent=t+" — bangunan publik, klik buat terbang ke sana",i.onclick=()=>Si("landmark-"+n),la.appendChild(i)}for(const n of KOTA.proyek||[]){const e=document.createElement("button");e.className="mbtn",e.innerHTML="🏗️ <b></b><small></small>",e.querySelector("b").textContent="Proyek "+Bn[n.kode].nama,e.querySelector("small").textContent=n.nama+" — lagi dibangun "+Math.floor(Vr(n))+"%, kuli kerja di sana, klik buat terbang",e.onclick=()=>Si("proyek-"+n.id),la.appendChild(e)}for(const n of KOTA.proyekPabrik||[]){const e=document.createElement("button");e.className="mbtn",e.innerHTML="🏗️ <b></b><small></small>",e.querySelector("b").textContent="Proyek Pabrik "+n.kode,e.querySelector("small").textContent=n.perusahaan+" — pabrik "+(hs[n.jenis]||n.jenis)+" lagi dibangun, klik buat terbang",e.onclick=()=>Si("proyekpabrik-"+n.kode),la.appendChild(e)}if(KOTA.proyekKota){const n=document.createElement("button");n.className="mbtn",n.innerHTML="🏗️ <b></b><small></small>",n.querySelector("b").textContent=KOTA.proyekKota.nama,n.querySelector("small").textContent="Proyek kota di Alun-Alun — dana "+KOTA.proyekKota.persen+"%, klik buat terbang",n.onclick=()=>Si("proyekkota"),la.appendChild(n)}let hn=null;function Si(n){const e=zn[n];if(e){hn={t:0,fromT:Bt.target.clone(),toT:new F(e.x,3,e.z),fromC:St.position.clone(),toC:new F(e.x+(e.jarak?e.jarak*.72:26),e.tinggi||24,e.z+(e.jarak||34))},Bt.autoRotate=!1;for(const t of Object.values(zn))t.ring&&(t.ring.material.opacity=0);e.ring&&(e.ring.material.opacity=.85)}}const ca=document.getElementById("info");document.getElementById("infoX").onclick=()=>{ca.style.display="none"};const La=new gp,fi=new Ce;let na=null;mt.domElement.addEventListener("pointerdown",n=>{na=[n.clientX,n.clientY]});mt.domElement.addEventListener("pointerup",n=>{if(!na||Math.hypot(n.clientX-na[0],n.clientY-na[1])>6)return;if(Ye==="dalam"){fi.x=n.clientX/innerWidth*2-1,fi.y=-(n.clientY/innerHeight)*2+1,La.setFromCamera(fi,St);const t=La.intersectObjects(uc,!1)[0];t&&t.object.userData.aksi==="masak"?dc():t&&t.object.userData.aksi==="tidur"?Sh():t&&t.object.userData.aksi==="toko"?bh(Dr):t&&t.object.userData.aksi==="kerja"&&pc();return}if(Ye!=="kota"||bt)return;fi.x=n.clientX/innerWidth*2-1,fi.y=-(n.clientY/innerHeight)*2+1,La.setFromCamera(fi,St);const e=La.intersectObjects(Ls,!1)[0];if(!e||!e.object.userData.info){ca.style.display="none";return}rc(e.object.userData.info)});function uh(n){if(n.proyekKota)return`Proyek kota lagi jalan 🏗️ — dana terkumpul ${n.proyekKota.persen}%, setor lewat panel Event di Balai Kota / .eventkota di WA`;if(n.proyek){const e=n.proyekData||{},t=Math.floor(Vr(e)),i=Math.max(0,(e.butuhJam||0)-(e.progres||0)-(Date.now()-e.mulai)/36e5);return`Lagi dibangun 🏗️ — progres ${t}%, sisa ±${i.toFixed(1)} jam, kuli kerja di lokasi (percepat: .kerja parttime kuli)`}return n.toko?"Toko asli member ✅ — klik 2x buat masuk & belanja":n.pabrik?"Pabrik asli perusahaan member ✅ — klik 2x masuk, kerja dari tombol 💼":n.landmark?"Bangunan publik kota — klik 2x buat masuk":"Properti asli member ✅"}function rc(n){Is(),document.getElementById("infoTitle").innerHTML="";const e=document.getElementById("infoTitle");e.textContent=n.judul+" ";const t=document.createElement("span");t.className="a",t.textContent="("+n.kode+")",e.appendChild(t),document.getElementById("infoTable").innerHTML=`<tr><td>Pemilik</td><td>${gi(n.pemilik)}</td></tr><tr><td>Nilai pasar</td><td>Rp${vn(n.nilai)}</td></tr><tr><td>Penghuni NPC</td><td>${n.penghuni} orang</td></tr><tr><td>Status</td><td>${uh(n)}</td></tr>`;const i=document.getElementById("infoAksi");i.innerHTML="";const a=(s,r)=>{const o=document.createElement("button");o.textContent=s,o.style.cssText="margin-top:8px;width:100%;background:rgba(255,180,84,.16);border:1px solid var(--amber);color:var(--txt);border-radius:10px;padding:8px;cursor:pointer;font-size:13px;font-family:inherit",o.onclick=r,i.appendChild(o)};n.kode==="BALAI"&&(a("🏛️ Panel Pemerintahan & Pajak",Th),a("🎉 Event Kota (proyek/festival/krisis)",()=>Zt.bukaPanelEvent()),a("💼 Lowongan Kerja",()=>Zt.bukaPanelLowongan())),n.kode==="BANK"&&a("🏦 Deposito & Obligasi",()=>Zt.bukaPanelBank()),n.kode==="BURSA"&&(a("📈 Panel Saham (live)",Eh),a("🏠 Pasar Properti Pemain",Ah),a("🏪 Pasar Barang Antar Pemain",()=>Zt.bukaPanelPasarBarang())),(n.kode==="KANTOR"||n.kode==="PABRIK")&&a("🏢 Panel CEO Perusahaan",()=>Zt.bukaPanelCeo()),n.papan&&a("💬 Lihat Grup WhatsApp",Jx),ca.style.display="block",ta=n,document.getElementById("btnMasuk").style.display=!n.proyek&&mh.includes(n.kode)?"block":"none"}Ql();setInterval(Ql,6e4);const dh=()=>window.SNAPSHOT&&SNAPSHOT.bridgeUrl?String(SNAPSHOT.bridgeUrl).replace(/\/+$/,""):null,Wx=document.getElementById("pasarIsi"),hh={},Fu={};function oc(n,e){const t=document.createElement("div");t.className="prow";const i=document.createElement("span");i.textContent=e;const a=document.createElement("b");a.textContent="–",t.appendChild(i),t.appendChild(a),Wx.appendChild(t),hh[n]=a}for(const n of["TANAH","KONTRAKAN","KOS","RUKO","RUMAH","APARTEMEN","KOSPREM","RUKOPREM","APARTPREM","KANTOR"])oc("P:"+n,Bn[n].nama);for(const[n,e]of[["SEPEDA","Sepeda (pasar)"],["MOTOR","Motor (pasar)"],["MOBIL","Mobil (pasar)"]])oc("K:"+n,e);oc("BENSIN","Bensin /liter");let Bu=!1,Pl={},fh={},Ya=!1;function No(n,e){const t=hh[n];if(!t||e==null)return;const i=Fu[n];t.textContent="Rp"+vn(e),t.style.color=i==null||e===i?"":e>i?"#7ee2a8":"#ff9d8a",Fu[n]=e}function ph(n){if(n){if(n.properti){Object.assign(KOTA.harga,n.properti);for(const e of Kr)KOTA.harga[e.kode]!=null&&(e.nilai=KOTA.harga[e.kode]);for(const[e,t]of Object.entries(n.properti))No("P:"+e,t)}if(n.kendaraan)for(const[e,t]of Object.entries(n.kendaraan))No("K:"+e,t);n.bensin&&No("BENSIN",n.bensin),n.saham&&(Pl=n.saham),n.sahamInfo&&(fh=n.sahamInfo),Ya&&Qt.style.display==="block"&&yh();try{document.getElementById("stNilai").textContent="Rp"+vn(KOTA.owners.reduce((e,t)=>e+Object.entries(t.items||{}).reduce((i,[a,s])=>i+(KOTA.harga[a]||0)*s,0),0)).replace(/(\.\d{3})(\.\d{3})$/,"$1 jt+").replace(/^Rp(\d{1,3})\.(\d{3})\.(\d{3})$/,(e,t,i)=>"Rp"+t+","+i[0]+" M")}catch{}if(ta&&ca.style.display==="block"&&(document.getElementById("infoTable").innerHTML=`<tr><td>Pemilik</td><td>${gi(ta.pemilik)}</td></tr><tr><td>Nilai pasar</td><td>Rp${vn(ta.nilai)}</td></tr><tr><td>Penghuni NPC</td><td>${ta.penghuni} orang</td></tr><tr><td>Status</td><td>${uh(ta)}</td></tr>`),!Bu){Bu=!0;const e=document.getElementById("pasarLive");e.textContent="🔴 LIVE",e.style.color="#7ee2a8"}document.getElementById("stUpdate").textContent="🔴 LIVE — harga pasar kota gerak per detik • "+new Date(n.ts||Date.now()).toLocaleTimeString("id-ID")}}async function zu(){const n=dh();if(!n)return!1;try{const e=await fetch(n+"/api/market-stream",{headers:{"X-Pinggy-No-Screen":"1"}});if(!e.ok||!e.body)return!1;const t=e.body.getReader(),i=new TextDecoder;let a="";for(;;){const{done:s,value:r}=await t.read();if(s)break;a+=i.decode(r,{stream:!0});const o=a.split(`

`);a=o.pop();for(const l of o){const c=l.split(`
`).find(h=>h.indexOf("data: ")===0);if(c)try{ph(JSON.parse(c.slice(6)))}catch{}}}}catch{}return!1}async function Xx(){const n=dh();if(n)try{const e=await fetch(n+"/api/market",{headers:{"X-Pinggy-No-Screen":"1"}});e.ok&&ph(await e.json())}catch{}}(async()=>{let n=await zu();for(;!n;)await Xx(),await new Promise(e=>setTimeout(e,2e3)),n=await zu()})();const mh=["KONTRAKAN","KOS","KOSPREM","APARTEMEN","APARTPREM","RUMAH","RUKO","RUKOPREM","KANTOR","PABRIK","BALAI","BANK","BURSA"];let Ye="kota",Yt=null,Hu=null,Dr=null,ta=null,Wa=null,xi=null,Rn=null;const xt=new F(0,0,385),ra=[];function ui(n,e=.9){const t=new Ve({color:n,roughness:e});return ra.push(t),t}function di(n){return ra.push(n),n}function ge(n,e,t,i,a,s,r){const o=new Me(di(new Ie(n,e,t)),ui(i));return o.position.set(a,s,r),o.castShadow=!0,o.receiveShadow=!0,o}function gh(n,e){const t=yt(n,e);return ra.push(t.material,t.material.map),t}function _h(n){const e=new Ke;if(n==="kasur")e.add(ge(2.2,.45,3.4,8029856,0,.35,0)),e.add(ge(2.2,.18,3.2,15262420,0,.66,0)),e.add(ge(1.7,.22,.8,16777215,0,.82,-1.2));else if(n==="meja")e.add(ge(2.2,.12,1.1,9069122,0,.95,0)),e.add(ge(.12,.9,.12,7229235,-1,.45,-.45)),e.add(ge(.12,.9,.12,7229235,1,.45,-.45)),e.add(ge(.12,.9,.12,7229235,-1,.45,.45)),e.add(ge(.12,.9,.12,7229235,1,.45,.45));else if(n==="kursi")e.add(ge(.85,.1,.85,9069122,0,.62,0)),e.add(ge(.85,1,.1,9069122,0,1.1,-.38)),e.add(ge(.09,.6,.09,7229235,-.35,.3,-.35)),e.add(ge(.09,.6,.09,7229235,.35,.3,-.35)),e.add(ge(.09,.6,.09,7229235,-.35,.3,.35)),e.add(ge(.09,.6,.09,7229235,.35,.3,.35));else if(n==="lemari")e.add(ge(1.8,2.6,.7,7229235,0,1.3,0)),e.add(ge(.06,1.8,.05,14208960,0,1.3,.37));else if(n==="sofa")e.add(ge(3,.7,1.2,11556410,0,.5,0)),e.add(ge(3,1,.3,11556410,0,1.1,-.5)),e.add(ge(.35,.5,1.2,10242607,-1.5,.85,0)),e.add(ge(.35,.5,1.2,10242607,1.5,.85,0));else if(n==="tv"){e.add(ge(1.6,.7,.45,5915184,0,.35,0));const t=ge(2.4,1.35,.08,1053983,0,1.6,0);t.material=ui(1713977,.35),ra.push(t.material),e.add(t)}else if(n==="kompor"){e.add(ge(2.4,.95,1.1,10134702,0,.48,0));const t=new Me(di(new Ii(.32,.32,.05,14)),ui(1316895));t.position.set(-.55,.99,0),e.add(t);const i=t.clone();i.position.x=.55,e.add(i);const a=new Me(di(new Ii(.3,.26,.3,12)),ui(13159634,.4));a.position.set(-.55,1.16,0),e.add(a)}else if(n==="kulkas")e.add(ge(1.1,2.2,1,12174543,0,1.1,0)),e.add(ge(.9,.05,.03,8161172,0,1.5,.51));else if(n==="mejaMakan")e.add(ge(2.6,.12,1.5,9069122,0,.95,0)),e.add(ge(.12,.9,.12,7229235,-1.15,.45,-.6)),e.add(ge(.12,.9,.12,7229235,1.15,.45,-.6)),e.add(ge(.12,.9,.12,7229235,-1.15,.45,.6)),e.add(ge(.12,.9,.12,7229235,1.15,.45,.6)),e.add(ge(.7,.25,.7,15262420,0,1.13,0));else if(n==="bak"){e.add(ge(1.8,.75,1.1,14674158,0,.38,0));const t=new Me(di(new Jt(1.55,.85)),new ei({color:7321561}));ra.push(t.material),t.rotation.x=-Math.PI/2,t.position.set(0,.72,0),e.add(t)}else if(n==="kloset")e.add(ge(.62,.5,.85,15659765,0,.25,0)),e.add(ge(.62,.85,.22,15002351,0,.95,-.32));else if(n==="rak"){e.add(ge(2,2.4,.6,8018488,0,1.2,0));const t=[14178122,4886722,10479728,16757844,12819455,7324639];for(let i=0;i<3;i++)for(let a=0;a<3;a++)e.add(ge(.5,.5,.4,t[(i*3+a)%t.length],-.62+a*.62,.55+i*.75,.05))}else if(n==="kasir")e.add(ge(2,1,.8,5925501,0,.5,0)),e.add(ge(.7,.5,.06,1053983,0,1.35,-.1));else if(n==="tanaman"){const t=new Me(di(new Ii(.32,.24,.5,8)),ui(10506797));t.position.y=.25,e.add(t);const i=new Me(di(new Pr(.55,1.2,7)),ui(3107642));i.position.y=1.05,e.add(i)}else if(n==="lampu"){e.add(ge(.5,.1,.5,3355453,0,.05,0)),e.add(ge(.09,1.5,.09,5592415,0,.8,0));const t=new Me(di(new Pr(.42,.55,8)),ui(16767392));t.position.y=1.75,e.add(t)}else if(n==="karpet")e.add(ge(2.6,.06,1.8,11556410,0,.03,0)),e.add(ge(2.2,.07,1.4,14196826,0,.035,0));else if(n==="mejaLayanan")e.add(ge(3.4,1.05,.9,5915184,0,.53,0)),e.add(ge(3.6,.12,1.05,14208960,0,1.12,0)),e.add(ge(.8,.5,.06,1053983,-.9,1.5,-.2)),e.add(ge(.8,.5,.06,1053983,.9,1.5,-.2));else if(n==="kursiTunggu"){for(let t=0;t<3;t++)e.add(ge(.85,.1,.85,4876938,-1+t,.62,0)),e.add(ge(.85,.9,.1,4876938,-1+t,1.05,-.38));e.add(ge(3.1,.12,.12,3355453,0,.3,0))}else if(n==="papanInfo")e.add(ge(2.6,1.7,.12,3033658,0,1.7,0)),e.add(ge(2.3,.28,.05,16118504,0,2.15,.08)),e.add(ge(2.3,.2,.05,16767392,0,1.7,.08)),e.add(ge(2.3,.2,.05,10479728,0,1.32,.08)),e.add(ge(.14,.9,.14,3355453,-1.1,.45,0)),e.add(ge(.14,.9,.14,3355453,1.1,.45,0));else if(n==="brankas"){e.add(ge(1.9,2.5,1.1,3817286,0,1.25,0)),e.add(ge(1.5,2.1,.08,5660006,0,1.25,.57));const t=new Me(di(new Ii(.34,.34,.1,14)),ui(13938487,.4));t.rotation.x=Math.PI/2,t.position.set(0,1.35,.66),e.add(t)}else if(n==="layarBursa"){e.add(ge(3.6,2,.14,859926,0,1.9,0));const t=[8315560,14701909,8315560,16767392,8315560,14701909];for(let i=0;i<6;i++)e.add(ge(.42,.35+i%3*.4,.05,t[i],-1.45+i*.58,1.35+i%3*.2,.1));e.add(ge(.16,.95,.16,3355453,-1.5,.48,0)),e.add(ge(.16,.95,.16,3355453,1.5,.48,0))}else if(n==="mesin"){e.add(ge(2.6,1.7,1.5,6975608,0,.85,0)),e.add(ge(2.6,.35,1.5,14252847,0,1.85,0));const t=new Me(di(new Ii(.55,.3,.8,10)),ui(9080984));t.position.set(-.7,2.4,0),e.add(t),e.add(ge(.7,.7,.7,13148250,1.9,.35,.3)),e.add(ge(.7,.7,.7,12095560,1.9,1.05,.3))}else n==="mejaKerja"&&(e.add(ge(2.4,.12,1.1,4868693,0,.95,0)),e.add(ge(.12,.9,.12,3355453,-1.05,.45,0)),e.add(ge(.12,.9,.12,3355453,1.05,.45,0)),e.add(ge(.85,.55,.05,1053983,0,1.35,-.25)));return e}const xh={RUMAH:[["Ruang Tamu",6.5,6.5,14208960,[["sofa",-1.4,.6],["meja",.6,.4],["tv",2.2,-2.6],["tanaman",2.6,2.4]]],["Kamar Tidur",6,6.5,13621478,[["kasur",-1.4,0],["lemari",2.2,-2.6],["meja",1.9,2.3]]],["Dapur",5.5,6.5,15786696,[["kompor",-1.5,-2.7],["kulkas",2,-2.7],["mejaMakan",0,.9]]],["Kamar Mandi",4,6.5,13954284,[["bak",-.9,-2.2],["kloset",1.1,-2.6]]]],KONTRAKAN:[["Ruang Utama",6,6,15129032,[["kasur",-1.5,0],["meja",1.7,1.9],["lemari",2.2,-2.4]]],["Dapur",4.2,6,15786696,[["kompor",-.6,-2.5],["kulkas",1.4,-2.5]]],["Kamar Mandi",3.4,6,13954284,[["bak",-.5,-2],["kloset",.9,-2.4]]]],KOS:[["Kamar Kos",6.5,6,15261900,[["kasur",-1.7,0],["mejaKerja",1.9,1.8],["lemari",2.4,-2.4],["kursi",1.1,.6]]],["Kamar Mandi",3.4,6,13954284,[["bak",-.5,-2],["kloset",.9,-2.4]]]],KOSPREM:[["Kamar Premium",7.5,6.5,14477557,[["kasur",-2,0],["sofa",1.9,1.6],["mejaKerja",2.4,-1.8],["lemari",-3,-2.6],["tv",.2,-2.9]]],["Dapur Mini",4.2,6.5,15786696,[["kompor",-.8,-2.7],["kulkas",1.4,-2.7]]],["Kamar Mandi",3.6,6.5,13954284,[["bak",-.6,-2.2],["kloset",1,-2.6]]]],APARTEMEN:[["Ruang Tamu",6.5,6.5,14208960,[["sofa",-1.4,.6],["meja",.6,.4],["tv",2.2,-2.6]]],["Kamar Tidur",6,6.5,13621478,[["kasur",-1.4,0],["lemari",2.2,-2.6]]],["Dapur",5.5,6.5,15786696,[["kompor",-1.5,-2.7],["kulkas",2,-2.7],["mejaMakan",0,.9]]],["Kamar Mandi",4,6.5,13954284,[["bak",-.9,-2.2],["kloset",1.1,-2.6]]]],APARTPREM:[["Ruang Tamu",7,7,14931384,[["sofa",-1.6,.6],["meja",.6,.4],["tv",2.5,-3],["tanaman",2.8,2.6]]],["Kamar Tidur",6.5,7,13621478,[["kasur",-1.5,0],["lemari",2.4,-3],["meja",2,2.5]]],["Ruang Kerja",5.5,7,14275304,[["mejaKerja",0,-2.2],["kursi",0,-.8],["lemari",-2,-3]]],["Dapur",6,7,15786696,[["kompor",-1.8,-3],["kulkas",2.3,-3],["mejaMakan",0,1]]],["Kamar Mandi",4.2,7,13954284,[["bak",-1,-2.4],["kloset",1.2,-2.8]]]],RUKO:[["Ruang Toko",9,6.5,16116434,[["rak",-3,0],["rak",0,0],["rak",3,0],["kasir",3.2,-2.6]]],["Gudang",5.5,6.5,14209732,[["rak",-1.4,0],["rak",1.2,0]]]],RUKOPREM:[["Ruang Toko",9.5,7,16116434,[["rak",-3.2,0],["rak",0,0],["rak",3.2,0],["kasir",3.4,-2.8],["tanaman",-4,2.6]]],["Ruang Kantor",5.5,7,14275304,[["mejaKerja",0,-2.4],["sofa",0,1.8],["lemari",-2.2,-3]]],["Gudang",5,7,14209732,[["rak",-1.2,0],["rak",1.2,0]]]],KANTOR:[["Ruang Kerja",9,7,14275304,[["mejaKerja",-3,-2.2],["mejaKerja",0,-2.2],["mejaKerja",3,-2.2],["kursi",-3,-.9],["kursi",0,-.9],["kursi",3,-.9],["papanInfo",0,2.6]]],["Ruang Rapat",6.5,7,14931384,[["mejaMakan",0,0],["kursiTunggu",0,2.6],["layarBursa",0,-3]]],["Lobi",5.5,7,14208960,[["mejaLayanan",0,-2.4],["sofa",0,1.8],["tanaman",-2.2,2.6]]]],PABRIK:[["Lini Produksi",10,7,14209732,[["mesin",-3.2,-1.6],["mesin",.4,-1.6],["mesin",-1.4,1.8],["papanInfo",3.6,2.4]]],["Gudang Bahan",6,7,13617336,[["rak",-1.6,-1.4],["rak",1.2,-1.4],["rak",-.2,1.6]]],["Kantor Pabrik",5.5,7,14275304,[["mejaKerja",0,-2.4],["kursi",0,-1.1],["lemari",-2.2,-3]]]],BALAI:[["Lobi Pelayanan",9,7,15261900,[["mejaLayanan",-2.2,-2.6],["mejaLayanan",2.2,-2.6],["kursiTunggu",-2.4,1.6],["kursiTunggu",2.4,1.6],["papanInfo",0,2.8]]],["Ruang Walikota",6.5,7,14931384,[["mejaKerja",0,-2.4],["kursi",0,-1.1],["sofa",0,1.9],["lemari",-2.6,-3],["tanaman",2.6,2.6]]],["Aula",8,7,14208960,[["kursiTunggu",-2.2,.4],["kursiTunggu",2.2,.4],["kursiTunggu",-2.2,2.2],["kursiTunggu",2.2,2.2],["layarBursa",0,-3]]]],BANK:[["Lobi Bank",9,7,14477557,[["mejaLayanan",-2.2,-2.6],["mejaLayanan",2.2,-2.6],["kursiTunggu",0,1.8],["papanInfo",-3.4,2.6],["tanaman",3.6,2.6]]],["Ruang Brankas",6,7,13159634,[["brankas",-1.6,-2.4],["brankas",1.2,-2.4],["rak",0,1.8]]],["Ruang Kredit",6,7,14275304,[["mejaKerja",-1.6,-2.2],["mejaKerja",1.8,-2.2],["kursi",-1.6,-.9],["kursi",1.8,-.9],["sofa",0,2]]]],BURSA:[["Lantai Bursa",10,7,14215388,[["layarBursa",-2.6,-3],["layarBursa",2.6,-3],["mejaKerja",-2.6,.2],["mejaKerja",2.6,.2],["kursiTunggu",0,2.6]]],["Ruang Trader",7,7,14275304,[["mejaKerja",-2,-2.2],["mejaKerja",1.6,-2.2],["layarBursa",0,2.6],["sofa",-2.4,.8]]]]};function Cl(n,e){hn={t:0,fromT:Bt.target.clone(),toT:n,fromC:St.position.clone(),toC:e},Bt.autoRotate=!1}const us=document.getElementById("roombar"),vs=document.getElementById("chipMasak"),lc=document.getElementById("members"),$r=document.getElementById("hint");function Kx(n){us.innerHTML="";for(const e of n){const t=document.createElement("button");t.className="rbtn"+(e.kelas?" "+e.kelas:""),t.textContent=e.teks,t.onclick=i=>{us.querySelectorAll(".rbtn").forEach(a=>a.classList.remove("aktif")),e.kelas||i.currentTarget.classList.add("aktif"),e.aksi()},us.appendChild(t)}us.style.display="flex"}function vh(){for(const n of[Yt,Hu])n&&Qe.remove(n);Yt=Hu=null,uc.length=0,qa();for(const n of ra)n&&n.dispose&&n.dispose();ra.length=0}function cc(){const n=Dr;vh(),Ye="kota",Dr=null,Wa=null,Rn=null,typeof me<"u"&&me&&(n&&n.x!==void 0?me.position.set(n.x,0,n.z+((Bn[n.kode]||{}).d||7)/2+3):xi&&me.position.set(xi.x,0,xi.z),me.rotation.y=0,Bi=0,Wi=!0),us.style.display="none",vs.style.display="none",lc.style.display=bt?"none":"",$r.style.display="",bt?(hn=null,Oi()):Cl(new F(0,4,6),new F(58,52,78))}async function Ms(n,e){if(!n||!n.bid){pi("🚪 Bangunan ini belum punya data pintu.");return}ca.style.display="none",Mn("🚪 Pintu — "+n.judul,"Pilih pintu: tulisan Pintu 1 sampai terakhir + penghuninya. Pintu sendiri langsung masuk, pintu orang lain harus izin dulu."),qt("⏳ Ngambil daftar pintu dari bot…"),Qt.style.display="block";const t=e?{ok:!0,data:e}:await Ss({aksi:"pintu_daftar",bid:n.bid},null,{diam:!0}),i=t&&t.data;if(Mn("🚪 Pintu — "+(i&&i.judul||n.judul),i&&i.publik?"Bangunan publik — bebas masuk.":"Pintu sendiri langsung masuk. Pintu orang lain: minta izin dulu, penghuninya mutusin lewat DM bot (izin 30 menit)."),!i||!i.ok||!Array.isArray(i.pintu))qt("⚠️ "+(t&&t.pesan||i&&i.pesan||"Daftar pintu gagal diambil — bot/jembatan lagi offline, coba lagi."));else for(const s of i.pintu){const r={publik:"✅ bebas masuk",sendiri:"✅ pintu lu — tap buat masuk",izin:"✅ izin berlaku — tap buat masuk",minta:"🔒 tap buat minta izin",pending:"⏳ izin lagi nunggu jawaban",kosong:"🚫 kosong"}[s.status]||s.status,o=document.createElement("button");o.className="abtn",o.innerHTML="<b>Pintu "+s.no+"</b> — "+gi(s.nama)+" <span style='color:var(--mut);font-size:11.5px'>("+gi(s.peran)+")</span><br><span style='color:var(--mut);font-size:11.5px'>"+r+"</span>",o.onclick=async()=>{if(["publik","sendiri","izin"].includes(s.status))Yx(n,s.no,o);else if(s.status==="minta"){const l=await Ss({aksi:"pintu_minta",bid:n.bid,pintuNo:s.no},o);Ms(n,l&&l.data&&l.data.ok?l.data:null)}else ki(s.status==="pending"?"⏳ Izin Pintu "+s.no+" lagi nunggu jawaban "+s.nama+" — refresh daftar pintu bentar lagi.":"🚫 Pintu "+s.no+" kosong, belum ada penghuninya.",!1)},jt.appendChild(o)}const a=document.createElement("button");a.className="abtn",a.textContent="🔄 Refresh daftar pintu",a.onclick=()=>Ms(n),jt.appendChild(a),Qt.style.display="block"}async function Yx(n,e,t){const i=await Ss({aksi:"pintu_masuk",bid:n.bid,pintuNo:e},t,{diam:!0});i&&i.ok&&i.data&&i.data.ruang?(qa(),jx(n,e,i.data.ruang,i.data.daftar)):(ki("⚠️ "+(i&&i.pesan||"Pintu belum bisa dibuka."),!1),i&&i.data&&i.data.pintu&&Ms(n,i.data))}function qx(n){Ms(n)}function Zx(n){const e=new Ke,t=xh[n],i=t.reduce((h,d)=>h+d[1],0),a=ge(i+8,.22,13,2305085,0,.05,.5);e.add(a);let s=-i/2;const r=[];for(const[h,d,u,p,_]of t){const M=s+d/2,m=ge(d-.15,.14,u-.15,p,M,.2,0);e.add(m);const f=ge(d-.15,2.7,.18,15262420,M,1.55,-u/2);e.add(f);const S=ge(d-.15,1.05,.18,14275266,M,.72,u/2);e.add(S);for(const[y,w,T]of _){const g=_h(y);g.position.set(M+w,.27,T);const b=y==="kompor"?"masak":y==="kasur"?"tidur":y==="rak"||y==="kasir"?"toko":y==="mesin"||y==="mejaKerja"?"kerja":null;b&&g.traverse(k=>{k.userData.aksi=b,k.isMesh&&uc.push(k)}),e.add(g)}const A=gh(h,{size:38,color:"#ffd9a0",h:.85,maxW:4.5});A.position.set(M,3.6,-u/2+.3),e.add(A),r.push({nama:h,cx:M,d:u}),s+=d}const o=ge(.18,2.7,t[0][2],15262420,-i/2,1.55,0);e.add(o);const l=ge(.18,2.7,t[0][2],15262420,i/2,1.55,0);e.add(l);let c=-i/2;for(let h=0;h<t.length-1;h++){c+=t[h][1];const d=ge(.14,2.7,t[h][2]-2.2,14603974,c,1.55,-1.1);e.add(d)}e.userData.pusat=r,e.userData.totalW=i,e.userData.partisiX=[];{let h=-i/2;for(let d=0;d<t.length-1;d++)h+=t[d][1],e.userData.partisiX.push(h)}return e.userData.dalamD=Math.max(...t.map(h=>h[2])),e}function jx(n,e,t,i){vh(),Ye="dalam",Dr=n,Yt=Zx(n.kode);try{const c=window.__pemainGame||{};if(i&&(i.pintu||[]).some(h=>h.status==="sendiri")){const h={kasur:-7.5,meja:-4.5,kursi:-2.2,lampu:.2,tanaman:2.4,karpet:5.2};for(const[d,u]of Object.entries(h))if((c.dekor||{})[d]){const p=_h(d);p.position.set(u,.27,4.6),Yt.add(p)}}}catch{}Yt.position.copy(xt),Qe.add(Yt),typeof me<"u"&&me&&((!xi||!Wa)&&(xi={x:me.position.x,z:me.position.z}),Wa=t||(n.bid||n.kode)+"#"+(e||1),Rn={minX:xt.x-Yt.userData.totalW/2+.7,maxX:xt.x+Yt.userData.totalW/2-.7,minZ:xt.z-Yt.userData.dalamD/2+.7,maxZ:xt.z+Yt.userData.dalamD/2-.4,partisiX:Yt.userData.partisiX.map(c=>xt.x+c)},me.position.set(xt.x,.27,xt.z+Yt.userData.dalamD/2-1.1),me.rotation.y=Math.PI,Bi=0,Wi=!0,typeof ln<"u"&&(ln=0,xn=.42,At=Math.min(At||9,10)));const a=gh(n.judul+(e?" — Pintu "+e:"")+" • "+n.pemilik,{size:42,color:"#ffb454",h:1.1,maxW:12});a.position.set(0,6.4,-3),Yt.add(a),lc.style.display="none",$r.style.display="none";const s=Yt.userData.pusat,r=Yt.userData.totalW,o=()=>{vs.style.display="none",bt&&typeof me<"u"&&me?(me.position.set(xt.x,.27,xt.z+Yt.userData.dalamD/2-1.1),me.rotation.y=Math.PI,typeof Oi=="function"&&Oi()):Cl(new F(xt.x,.8,xt.z),new F(xt.x,r*.52+6,xt.z+r*.62+7))},l=[{teks:"🏠 Semua",aksi:o}];s.some(c=>c.nama.includes("Dapur"))&&l.push({teks:"🍳 Masak",aksi:dc}),xh[n.kode].some(c=>c[4].some(h=>h[0]==="kasur"))&&l.push({teks:"🛏️ Tidur",aksi:Sh}),(n.kode==="RUKO"||n.kode==="RUKOPREM")&&l.push({teks:"🛒 Belanja",aksi:()=>bh(n)}),["KANTOR","PABRIK","BALAI","BANK","BURSA"].includes(n.kode)&&l.push({teks:"💼 Kerja",aksi:pc}),n.kode==="BALAI"&&(l.push({teks:"🏛️ Pemerintahan",aksi:Th}),l.push({teks:"🎉 Event Kota",aksi:()=>Zt.bukaPanelEvent()}),l.push({teks:"💼 Lowongan",aksi:()=>Zt.bukaPanelLowongan()})),n.kode==="BANK"&&l.push({teks:"🏦 Deposito & Obligasi",aksi:()=>Zt.bukaPanelBank()}),n.kode==="BURSA"&&(l.push({teks:"📈 Saham",aksi:Eh}),l.push({teks:"🏠 Pasar Properti",aksi:Ah}),l.push({teks:"🏪 Pasar Barang",aksi:()=>Zt.bukaPanelPasarBarang()})),(n.kode==="KANTOR"||n.kode==="PABRIK")&&l.push({teks:"🏢 Panel CEO",aksi:()=>Zt.bukaPanelCeo()});for(const c of s)l.push({teks:c.nama,aksi:()=>{vs.style.display=c.nama==="Dapur"?"block":"none",bt&&typeof me<"u"&&me?(me.position.set(xt.x+c.cx,.27,xt.z+1.6),me.rotation.y=Math.PI,typeof Oi=="function"&&Oi()):Cl(new F(xt.x+c.cx,.8,xt.z),new F(xt.x+c.cx,7.6,xt.z+10.5))}});l.push({teks:"🚪 Ganti Pintu",kelas:"keluar",aksi:()=>qx(n)}),l.push({teks:"⬅ Keluar",kelas:"keluar",aksi:cc}),Kx(l),o()}function Mh(n){!n||n.proyek||!mh.includes(n.kode)||(Is(),ca.style.display="none",Ms(n))}mt.domElement.addEventListener("dblclick",n=>{if(Ye!=="kota"||bt)return;fi.x=n.clientX/innerWidth*2-1,fi.y=-(n.clientY/innerHeight)*2+1,La.setFromCamera(fi,St);const e=La.intersectObjects(Ls,!1)[0];e&&e.object.userData.info&&Mh(e.object.userData.info)});document.getElementById("btnMasuk").onclick=()=>Mh(ta);const $x=[["nasi-goreng","Nasi Goreng Spesial",60,"Beras ×1, Telur ×2, Minyak ×1, Kecap ×1, Bumbu ×1"],["mie-goreng","Mie Goreng Telur",45,"Mie ×2, Telur ×1, Kecap ×1"],["sop-ayam","Sop Ayam",70,"Ayam ×1, Sayur ×1, Bumbu ×1"],["nasi-ayam","Nasi Ayam Goreng",80,"Beras ×1, Ayam ×1, Minyak ×1"],["telur-dadar","Nasi Telur Dadar",50,"Beras ×1, Telur ×2, Minyak ×1"]];let uc=[];const Qt=document.getElementById("aksiPanel"),Uo=document.getElementById("aksiJudul"),jt=document.getElementById("aksiIsi");function qa(){Qt.style.display="none",Ya=!1}function Mn(n,e){Is(),Uo.innerHTML="";const t=document.createElement("div"),i=document.createElement("b");i.textContent=n,t.appendChild(i);const a=document.createElement("span");a.textContent="✕",a.style.cssText="float:right;cursor:pointer;color:var(--mut)",a.onclick=qa,t.appendChild(a);const s=document.createElement("div");s.style.cssText="color:var(--mut);font-size:12px;margin-top:2px",s.textContent=e,Uo.appendChild(t),Uo.appendChild(s),jt.innerHTML=""}function ki(n,e){const t=document.createElement("div");t.style.cssText="margin:8px 0;padding:9px 10px;border-radius:10px;font-size:13px;line-height:1.45;background:var(--panel);border:1px solid "+(e===!1?"#e05555":"var(--line)")+";color:var(--txt)",t.textContent=n,jt.prepend(t)}async function Ss(n,e,t){const i=window.__pemainGame;if(!i||!i.token||!i.base)return ki("🔐 Lu belum login web. Chat bot di WA pake perintah .web — tap link Game dari DM, abis itu tombol di sini langsung jalan.",!1),null;const a=e?e.innerHTML:"";e&&(e.disabled=!0,e.innerHTML="⏳ Proses...");let s=null;try{const r=await fetch(i.base+"/api/aksi",{method:"POST",headers:{"X-Pinggy-No-Screen":"1",Authorization:"Bearer "+i.token,"Content-Type":"application/json"},body:JSON.stringify(n)}),o=await r.json().catch(()=>({}));if(!r.ok||!o.ok)s={ok:!1,pesan:o.pesan||"Aksi gagal dikirim."};else for(let l=0;l<25&&!s;l++){await new Promise(d=>setTimeout(d,700));const h=await(await fetch(i.base+"/api/aksi/"+o.aksiId,{headers:{"X-Pinggy-No-Screen":"1",Authorization:"Bearer "+i.token}})).json().catch(()=>({}));h.status&&h.status!=="pending"&&(s={ok:h.status==="done",pesan:h.pesan,energi:h.energi,energiMaks:h.energiMaks,saldo:h.saldo,kebutuhan:h.kebutuhan,data:h.data||null})}}catch{}return s?(t&&t.diam||ki((s.ok?"✅ ":"⚠️ ")+String(s.pesan||"—").replace(/\*/g,""),s.ok),s.energi!==void 0&&s.energi!==null&&ki("⚡ Energi: "+s.energi+"/"+(s.energiMaks||"?")+" • 💰 Uang: Rp"+Math.floor(s.saldo||0).toLocaleString("id-ID"),!0),typeof Rs=="function"&&Rs({energi:s.energi,energiMaks:s.energiMaks,saldo:s.saldo,kebutuhan:s.kebutuhan})):t&&t.diam||ki("⚠️ Bot belum balas — coba lagi sebentar.",!1),e&&(e.disabled=!1,e.innerHTML=a),s}function bs(n,e){const t=document.createElement("button");t.className="abtn",t.innerHTML=n,t.onclick=()=>Ss(e,t),jt.appendChild(t)}function dc(){Mn("🍳 Masak di Dapur","Tap resepnya — langsung dimasak dari web. Bahan dari tas barang lu (belanja di toko), masak di rumah bebas pajak.");for(const[n,e,t,i]of $x)bs("👨‍🍳 <b>"+e+"</b> ⚡+"+t+"<br><span style='color:var(--mut);font-size:11.5px'>"+i+"</span>",{aksi:"masak",resep:n});Qt.style.display="block"}function Sh(){Mn("🛏️ Tidur & Istirahat","Pulihin energi di tempat tinggal lu — langsung dari web, ga usah ke WA."),bs("😴 <b>Tidur</b> — energi FULL<br><span style='color:var(--mut);font-size:11.5px'>Cooldown 6 jam. Syarat: lagi tinggal/sewa tempat tinggal.</span>",{aksi:"tidur"}),bs("🛋️ <b>Istirahat</b> — +35 energi<br><span style='color:var(--mut);font-size:11.5px'>Rehat bentar, cooldown 1 jam.</span>",{aksi:"istirahat"}),Qt.style.display="block"}vs.style.cursor="pointer";vs.onclick=dc;function bh(n){const e=(typeof KOTA<"u"&&KOTA.toko||[]).filter(r=>r.rak&&r.rak.length),t=n&&n.jid?e.filter(r=>r.owner===n.jid):[],i=e.filter(r=>!t.includes(r)),a=r=>"Rp"+Math.floor(r||0).toLocaleString("id-ID"),s=(r,o)=>{const l=document.createElement("div");if(l.style.cssText="margin-top:10px;color:var(--mut);font-size:12px",l.textContent=o,jt.appendChild(l),!r.rak.length){const c=document.createElement("div");c.style.cssText="margin-top:4px;font-size:12.5px",c.textContent="Rak masih kosong.",jt.appendChild(c)}for(const c of r.rak)bs("🛒 <b>"+c.nama+"</b> — "+a(c.harga)+"<br><span style='color:var(--mut);font-size:11.5px'>Stok "+c.stok+" • di "+r.nama+" ("+r.kode+")</span>",{aksi:"toko",kode:r.kode,barang:c.id,qty:1})};if(Mn("🛒 Toko & Kedai/Warung","Tap barangnya — langsung kebeli dari web, barang masuk ke tas barang lu."),t.length)for(const r of t)s(r,"🏬 "+r.nama+" — toko punya pemilik bangunan ini:");else{const r=document.createElement("div");r.style.cssText="margin-top:6px;font-size:12.5px",r.textContent="Pemilik bangunan ini belum buka toko.",jt.appendChild(r)}if(i.length)for(const r of i)s(r,"🏬 "+r.nama+" ("+r.perusahaan+"):");if(!e.length){const r=document.createElement("div");r.style.cssText="margin-top:6px;font-size:12.5px",r.textContent="Belum ada toko yang buka. CEO bisa buka lewat WA: .perusahaan toko buka <nama>",jt.appendChild(r)}Qt.style.display="block"}function qt(n,e){const t=document.createElement("div");return t.style.cssText="margin-top:6px;font-size:13px;line-height:1.55"+(e?";font-weight:700":""),t.textContent=n,jt.appendChild(t),t}function yh(){jt.innerHTML="";const n=Object.keys(Pl||{});if(!n.length){qt("Data saham lagi nyambung ke bot… tunggu bentar.");return}for(const e of n){const t=fh[e]||{},i=Pl[e],a=t.prev,s=a?(i-a)/a*100:null,r=s===null?"":s>.005?" ▲ +"+s.toFixed(2)+"%":s<-.005?" ▼ "+s.toFixed(2)+"%":" • 0%",o=qt("📈 "+e+" — "+(t.nama||e)+`
Rp`+vn(i)+r+(t.owner?" • CEO/owner: "+t.owner:"")+(t.dividen?" • dividen "+t.dividen+"%":"")+(t.berita?`
📰 `+t.berita:""));o.style.whiteSpace="pre-line",o.style.borderTop="1px dashed rgba(255,255,255,.12)",o.style.paddingTop="6px",s!==null&&Math.abs(s)>.005&&(o.style.color=s>0?"#7ee2a8":"#ff9d8a")}qt("Trading saham/futures tetap di halaman Trading — panel ini cuma papan harga live dari bot.")}function Eh(){Ya=!0,Mn("📈 Papan Saham — Gedung Bursa","Harga live per detik dari bot (read-only). Beli/jual di halaman Trading."),yh(),Qt.style.display="block"}function Th(){Ya=!1;const e=(window.__pemainGame||{}).pemerintahan;if(Mn("🏛️ Balai Kota — Pemerintahan & Pajak","Data asli dari bot (read-only). Kebijakan pajak diatur Walikota lewat WA."),!e){qt("Data pemerintahan lagi nyambung ke bot… login .web dulu / tunggu bentar."),Qt.style.display="block";return}qt(e.walikota?"👑 Walikota: "+e.walikota:"👑 Kursi Walikota: KOSONG — belum ada yang dilantik. Warga bisa maju lewat .walikota di WA.",!0);for(const t of e.pejabat||[])qt((t.ikon||"🏛️")+" "+t.jabatan+": "+t.nama);qt("🧾 Pengali pajak: ×"+(e.pajak?e.pajak.mult:1)+(e.pajak&&e.pajak.libur?" • 🎉 LIBUR PAJAK lagi jalan (pajak 0)":" • libur pajak: tidak")),e.kas&&(qt("🏦 Kas negara: Rp"+vn(e.kas.kas)+`
💰 Kekayaan warga: Rp`+vn(e.kas.kaya)+`
⚖️ Rasio kas : kekayaan = `+e.kas.rasio+" (target sehat 1:4, lantai keras 1:6) — status: "+e.kas.level).style.whiteSpace="pre-line"),Qt.style.display="block"}function Ah(){Ya=!1;const n=window.__pemainGame||{},e=n.listing||[],t=new Set(n.listingSaya||[]);Mn("🏠 Pasar Properti Antar Pemain","Listing asli dari bot. Beli di sini = sama persis .properti beli <ID> di WA: duit full ke penjual tanpa potongan, bangunan butuh tanah kosong."),n.token||qt("🔐 Login dulu: chat .web di WA, tap link Game dari DM — abis itu tombol beli langsung jalan."),e.length||qt("Belum ada properti yang dijual pemain. Pasang listing lewat WA: .properti jual <KODE> <harga> — nanti muncul di sini.");for(const i of e){const a=i.hargaPasar?Math.round((i.harga-i.hargaPasar)/i.hargaPasar*100):null,s="🏠 <b>"+gi(i.kode)+"</b> ["+gi(i.id)+"] — Rp"+vn(i.harga)+"<br><span style='color:var(--mut);font-size:11.5px'>Penjual: "+gi(i.penjual)+" • harga pasar Rp"+vn(i.hargaPasar)+(a!==null?" ("+(a>0?"+":"")+a+"%)":"")+"</span>";if(t.has(i.id)){const r=qt("");r.innerHTML=s+"<br><span style='color:var(--mut);font-size:11.5px'>Listing punya lu sendiri — batalin lewat WA: .properti batal "+gi(i.id)+"</span>"}else bs(s+"<br><b>Tap buat beli</b>",{aksi:"beli_listing",listingId:i.id})}Qt.style.display="block"}function Jx(){Ya=!1,Mn("💬 Grup WhatsApp — Roleplay Bot","Grup utama warga Kota Dhiks: ngobrol, info bot, dan main bareng."),qt("👥 Grup: Roleplay Bot (WhatsApp)",!0),qt("Link invite grup belum dipasang di papan ini. Minta link join-nya ke admin grup / Dhika di WhatsApp — nanti papan ini diupdate pake link aslinya."),Qt.style.display="block"}const Zt=Px({kepalaAksi:Mn,barisPanel:qt,infoAksi:ki,escHtml:gi,fmt:vn,aksiPanel:Qt,aksiIsi:jt,panggilAksi:Ss,toast:pi,lepasPointerLock:Is,ruangSekarang:()=>Ye==="dalam"?Wa:null});let bt=!0;const An=document.getElementById("prompt"),ti=document.getElementById("joy"),wh=document.getElementById("joyKnob"),Rh=new F(0,0,10),Qx={JAWA:3055195,KMY:8019920,MJR:15889927,BGN:13644844,ZC:3832789},dr=[47305,15231656,15900679,3055195,8019920,3832789];function Ll(n){let e=0;for(const t of String(n||""))e=e*31+t.charCodeAt(0)>>>0;return e}function hc(n){return n?n.jabatan==="walikota"?12092939:n.jabatan&&n.jabatan!=="warga"?2568778:n.perusahaan?Qx[n.perusahaan]||dr[Ll(n.perusahaan)%dr.length]:n.profesi?dr[Ll(n.profesi)%dr.length]:47305:47305}function Ph(n,e,t,i){const a=t(15909424),s=t(2237998),r=t(11545124),o=t(2568778);if(!e){n.add(i(.5,.14,.48,t(14693419),0,2.14,0)),n.add(i(.5,.07,.3,t(14693419),0,2.08,.36));return}if(e.jabatan==="walikota"){n.add(i(.52,.16,.5,a,0,2.18,0));for(const c of[-.18,0,.18])n.add(i(.11,.22,.11,a,c,2.36,0));n.add(i(.7,1.15,.09,r,0,1.05,-.24)),n.add(i(.14,.5,.05,a,0,1.32,.19));return}if(e.jabatan&&e.jabatan!=="warga"){n.add(i(.52,.2,.5,o,0,2.18,0)),n.add(i(.54,.07,.52,a,0,2.06,0)),n.add(i(.12,.44,.05,r,0,1.34,.19));return}const l=t(hc(e));n.add(i(.5,.14,.48,l,0,2.14,0)),n.add(i(.5,.07,.3,l,0,2.08,.36)),e.ceo&&n.add(i(.12,.44,.05,s,0,1.34,.19))}function fc(n,e,t){const i=e?(e.titel||"Warga")+" • Lv"+(e.level||1):"",a=new Ke,s=yt(n||"Pemain",{size:40,color:t,h:.68,maxW:3.6,jarakMaks:55});if(s.position.y=i?.34:0,a.add(s),i){const r=yt(i,{size:32,color:"#ffd9a0",h:.5,maxW:3,jarakMaks:55});r.position.y=-.24,a.add(r)}return a}function Ch(n){const e=new Ke,t=d=>new Ve({color:d,roughness:.9}),i=t(15251594),a=t(hc(n)),s=t(2834390),r=t(2237998),o=(d,u,p,_,M,m,f)=>{const S=new Me(new Ie(d,u,p),_);return S.position.set(M,m,f),S.castShadow=!0,S},l=new Ke;e.add(l),l.add(o(.62,.72,.34,a,0,1.28,0)),l.add(o(.44,.44,.42,i,0,1.88,0)),Ph(l,n,t,o),l.add(o(.09,.09,.04,r,-.11,1.92,.22)),l.add(o(.09,.09,.04,r,.11,1.92,.22));const c=d=>{const u=new Ke;return u.position.set(d*.4,1.56,0),u.add(o(.18,.62,.2,a,0,-.28,0)),u.add(o(.16,.18,.18,i,0,-.66,0)),l.add(u),u},h=d=>{const u=new Ke;return u.position.set(d*.17,.94,0),u.add(o(.22,.8,.24,s,0,-.4,0)),u.add(o(.24,.14,.38,r,0,-.87,.06)),l.add(u),u};return{grup:e,badan:l,lenganL:c(-1),lenganR:c(1),kakiL:h(-1),kakiR:h(1)}}let sn=Ch((window.__pemainGame||{}).identitas||null);const me=sn.grup;me.position.copy(Rh);me.rotation.y=Math.PI;Qe.add(me);let ia=fc(window.__pemainGame&&window.__pemainGame.nama||"Pemain",(window.__pemainGame||{}).identitas||null,"#ffffff");ia.position.y=2.62;me.add(ia);let Gu="";function ev(n){if(!n)return;const e=JSON.stringify(n);if(e===Gu)return;Gu=e;const t=me.position.clone(),i=me.rotation.y;Qe.remove(me),sn=Ch(n),me.children.length=0;for(const a of[...sn.grup.children])me.add(a);sn.grup=me,me.position.copy(t),me.rotation.y=i,ia=fc(window.__pemainGame&&window.__pemainGame.nama||"Pemain",n,"#ffffff"),ia.position.y=2.62,me.add(ia),Qe.add(me)}const wn=new Set;addEventListener("keydown",n=>{if(n.target&&(n.target.tagName==="INPUT"||n.target.tagName==="TEXTAREA"))return;const e=n.key.toLowerCase();["arrowup","arrowdown","arrowleft","arrowright"," "].includes(e)&&n.preventDefault(),wn.add(e),e==="e"&&!n.repeat&&bt&&Ye==="dalam"&&Ur?(As(),cc()):e==="e"&&!n.repeat&&bt&&Ye==="kota"&&Cn&&(As(),rc(Cn)),e===" "&&bt&&(Ye==="kota"||Ye==="dalam")&&Uh();const t={1:"btnMakan",2:"btnMandi",3:"btnHiburan",4:"btnSapa",5:"btnDekor",6:"btnTidur",7:"btnIstirahat",8:"btnKerja"};!n.repeat&&bt&&(Ye==="kota"||Ye==="dalam")&&t[e]&&document.getElementById(t[e]).click(),e==="escape"&&(ca.style.display="none")});addEventListener("keyup",n=>wn.delete(n.key.toLowerCase()));addEventListener("blur",()=>wn.clear());let Ir={x:0,y:0},ys=null;function Lh(n){const e=ti.getBoundingClientRect();let t=n.clientX-(e.left+e.width/2),i=n.clientY-(e.top+e.height/2);const a=e.width/2-8,s=Math.hypot(t,i);s>a&&(t=t/s*a,i=i/s*a),wh.style.transform=`translate(${t}px, ${i}px)`,Ir={x:t/a,y:-i/a}}ti.addEventListener("pointerdown",n=>{ys=n.pointerId,ti.setPointerCapture(ys),Lh(n),n.preventDefault()});ti.addEventListener("pointermove",n=>{n.pointerId===ys&&Lh(n)});const Dh=n=>{n.pointerId===ys&&(ys=null,Ir={x:0,y:0},wh.style.transform="")};ti.addEventListener("pointerup",Dh);ti.addEventListener("pointercancel",Dh);const an=matchMedia("(pointer: coarse)").matches;let Nr=!1;function Is(){document.pointerLockElement&&document.exitPointerLock()}function tv(){if(!(an||!bt||Ye!=="kota"&&Ye!=="dalam"||document.pointerLockElement))try{const n=mt.domElement.requestPointerLock();n&&n.catch&&n.catch(()=>{})}catch{}}document.addEventListener("pointerlockchange",()=>{Nr=document.pointerLockElement===mt.domElement,bt&&!an&&($r.textContent=Nr?"⌨️ WASD: jalan • Shift: lari • Space: lompat • mouse: putar kamera • scroll: zoom (sampai first-person) • E: lihat • 1-8: aksi • Esc: cursor balik":"🖱️ klik layar: kunci cursor & main • WASD: jalan • E: lihat bangunan • 1-8: aksi")});mt.domElement.addEventListener("click",n=>{na&&Math.hypot(n.clientX-na[0],n.clientY-na[1])>6||tv()});addEventListener("mousemove",n=>{!Nr||!bt||Ye!=="kota"&&Ye!=="dalam"||(ln-=n.movementX*.0028,xn=Math.min(1.25,Math.max(At<1.4?-.9:.08,xn+n.movementY*.0022)))});let ln=0,xn=.42,fn=15,At=15;const Dl=1.4;function Jr(n){At=Math.min(30,Math.max(0,n))}let On=null;mt.domElement.addEventListener("pointerdown",n=>{bt&&(Ye==="kota"||Ye==="dalam")&&!Nr&&(On={id:n.pointerId,x:n.clientX,y:n.clientY})});addEventListener("pointermove",n=>{!On||n.pointerId!==On.id||(ln-=(n.clientX-On.x)*.005,xn=Math.min(1.25,Math.max(At<1.4?-.9:.08,xn+(n.clientY-On.y)*.004)),On.x=n.clientX,On.y=n.clientY)});addEventListener("pointerup",n=>{On&&n.pointerId===On.id&&(On=null)});mt.domElement.addEventListener("wheel",n=>{if(!bt||Ye!=="kota"&&Ye!=="dalam")return;const e=At>6?2.2:At>2.5?1.1:.55;Jr(At+Math.sign(n.deltaY)*e)},{passive:!0});const Da=new Map;let fs=0;mt.domElement.addEventListener("pointerdown",n=>{Da.set(n.pointerId,[n.clientX,n.clientY]),fs=0});mt.domElement.addEventListener("pointermove",n=>{if(Da.has(n.pointerId)&&(Da.set(n.pointerId,[n.clientX,n.clientY]),Da.size===2&&bt&&(Ye==="kota"||Ye==="dalam"))){const[e,t]=[...Da.values()],i=Math.hypot(e[0]-t[0],e[1]-t[1]);fs>0&&i>0&&Jr(At*fs/i),fs=i,On=null}});const Ih=n=>{Da.delete(n.pointerId),fs=0};mt.domElement.addEventListener("pointerup",Ih);mt.domElement.addEventListener("pointercancel",Ih);const Es=document.getElementById("btnZoomIn"),Ts=document.getElementById("btnZoomOut");Es.addEventListener("pointerdown",n=>{n.preventDefault(),Jr(At>6?At-3:At>2.5?At-1.5:0)});Ts.addEventListener("pointerdown",n=>{n.preventDefault(),Jr(At<1.4?5:At+3)});Qe.add(St);const on=new Ke;{const n=i=>new Ve({color:i,roughness:.9,emissive:i,emissiveIntensity:.18}),e=new Me(new Ie(.16,.16,.52),n(47305));e.position.set(0,-.05,.18);const t=new Me(new Ie(.17,.19,.24),n(15251594));t.position.set(0,0,-.18),on.add(e,t),on.position.set(.52,-.5,-1.05),on.rotation.set(.35,-.25,.1),on.visible=!1,St.add(on)}let Li=0;function As(){Li=1e-4}function nv(){const n=.42-xn;return{x:-Math.sin(ln)*Math.cos(n),y:Math.sin(n),z:-Math.cos(ln)*Math.cos(n)}}function Nh(){const n=1.88+me.position.y;if(fn<Dl){const t=nv();St.position.set(me.position.x+t.x*.12,n,me.position.z+t.z*.12),St.lookAt(St.position.x+t.x,n+t.y,St.position.z+t.z)}else St.position.set(me.position.x+Math.sin(ln)*Math.cos(xn)*fn,2+me.position.y+Math.sin(xn)*fn,me.position.z+Math.cos(ln)*Math.cos(xn)*fn),St.lookAt(me.position.x,2+me.position.y,me.position.z);const e=bt&&(Ye==="kota"||Ye==="dalam")&&fn<Dl;sn.badan.visible=fn>=2.1,ia.visible=fn>=2.1,on.visible=e}function Oi(){fn=At,Nh()}const as=.55;function Vu(n,e){if(Ye==="dalam"&&Rn){if(n<Rn.minX||n>Rn.maxX||e<Rn.minZ||e>Rn.maxZ)return!0;for(const t of Rn.partisiX)if(Math.abs(n-t)<as&&e<xt.z+1.2)return!0;return!1}for(const t of Ds)if(n>t.minX-as&&n<t.maxX+as&&e>t.minZ-as&&e<t.maxZ+as)return!0;return!1}let Ur=!1,Aa=0,Cn=null,Bi=0,Wi=!0;function Uh(){Wi&&(Bi=8.6,Wi=!1)}const ws=document.getElementById("btnLompat");ws.addEventListener("pointerdown",n=>{n.preventDefault(),Uh()});function iv(n){const e={x:-Math.sin(ln),z:-Math.cos(ln)},t={x:Math.cos(ln),z:-Math.sin(ln)};let i=Ir.x,a=Ir.y;(wn.has("w")||wn.has("arrowup"))&&(a+=1),(wn.has("s")||wn.has("arrowdown"))&&(a-=1),(wn.has("d")||wn.has("arrowright"))&&(i+=1),(wn.has("a")||wn.has("arrowleft"))&&(i-=1);const s=Math.hypot(i,a),r=wn.has("shift"),o=r?15:9;if(s>.12){const d=i/Math.max(1,s),u=a/Math.max(1,s),p=(e.x*u+t.x*d)*o*n,_=(e.z*u+t.z*d)*o*n,M=me.position.x,m=me.position.z;Vu(M+p,m)||(me.position.x+=p),Vu(me.position.x,m+_)||(me.position.z+=_),Ye==="kota"&&(me.position.x=Math.min(135,Math.max(-135,me.position.x)),me.position.z=Math.min(108,Math.max(sc-24,me.position.z)));let S=Math.atan2(p,_)-me.rotation.y;for(;S>Math.PI;)S-=Math.PI*2;for(;S<-Math.PI;)S+=Math.PI*2;me.rotation.y+=S*Math.min(1,n*12),Aa+=n*(r?13:9.5)}else Aa+=n*2;const l=s>.12?Math.sin(Aa)*.65:0,c=Math.min(1,n*14);if(sn.kakiL.rotation.x+=(l-sn.kakiL.rotation.x)*c,sn.kakiR.rotation.x+=(-l-sn.kakiR.rotation.x)*c,sn.lenganL.rotation.x+=(-l*.8-sn.lenganL.rotation.x)*c,sn.lenganR.rotation.x+=(l*.8-sn.lenganR.rotation.x)*c,sn.badan.position.y=s>.12?Math.abs(Math.sin(Aa))*.09:0,!Wi){Bi-=24*n,me.position.y+=Bi*n;const d=Ye==="dalam"?.27:0;me.position.y<=d&&(me.position.y=d,Bi=0,Wi=!0)}if(fn+=(At-fn)*Math.min(1,n*9),Math.abs(At-fn)<.02&&(fn=At),fn>2.5&&xn<.08&&(xn+=(.08-xn)*Math.min(1,n*6)),fn<Dl&&(me.rotation.y=Math.atan2(-Math.sin(ln),-Math.cos(ln))),Nh(),on.visible){const d=s>.12;on.position.x=.52+(d?Math.sin(Aa)*.035:0),on.position.y=-.5+(d?Math.abs(Math.cos(Aa))*.045:Math.sin(performance.now()/900)*.012),Li>0&&(Li=Math.min(1,Li+n*3.2),on.rotation.x=.35-Math.sin(Li*Math.PI)*.95,on.position.z=-1.05-Math.sin(Li*Math.PI)*.22,Li>=1&&(Li=0,on.rotation.x=.35,on.position.z=-1.05))}if(Ur=Ye==="dalam"&&Rn&&me.position.z>Rn.maxZ-1.6&&Math.abs(me.position.x-xt.x)<3.2,Ye==="dalam"){if(Ur){An.innerHTML="";const d=document.createElement("b");d.textContent=an?"👆 Keluar":"E — Keluar",An.appendChild(d),An.appendChild(document.createTextNode(" lewat pintu ke kota")),An.style.display="block"}else An.style.display="none";Il.style.display="flex",ti.style.display=an?"block":"none",ws.style.display=an?"block":"none",Es.style.display=an?"block":"none",Ts.style.display=an?"block":"none";return}Cn=null;let h=8.5;for(const d of Ds){const u=Math.max(d.minX-me.position.x,0,me.position.x-d.maxX),p=Math.max(d.minZ-me.position.z,0,me.position.z-d.maxZ),_=Math.hypot(u,p);_<h&&(h=_,Cn=d.info)}if(Cn){An.innerHTML="";const d=document.createElement("b");d.textContent=an?"👆 Lihat":"E — Lihat",An.appendChild(d),An.appendChild(document.createTextNode(" "+Cn.judul+" • "+Cn.pemilik)),An.style.display="block"}else An.style.display="none";Il.style.display="flex",ti.style.display=an?"block":"none",ws.style.display=an?"block":"none",Es.style.display=an?"block":"none",Ts.style.display=an?"block":"none"}An.onclick=()=>{Ye==="dalam"&&Ur?(As(),cc()):Cn&&(As(),rc(Cn))};const ss=document.getElementById("hudPemain"),Il=document.getElementById("aksiBar"),ko=document.getElementById("toast");let Wu=null;function pi(n){ko.textContent=String(n||"").replace(/\*/g,""),ko.style.display="block",clearTimeout(Wu),Wu=setTimeout(()=>{ko.style.display="none"},6e3)}function Rs(n){if(!n)return;const e=window.__pemainGame||{};n.saldo!==void 0&&n.saldo!==null&&(e.saldo=n.saldo),n.energi!==void 0&&n.energi!==null&&(e.energi=n.energi),n.energiMaks&&(e.energiMaks=n.energiMaks),n.rumah!==void 0&&(e.rumah=n.rumah),n.kebutuhan&&(e.kebutuhan=n.kebutuhan),n.dekor&&(e.dekor=n.dekor),n.members&&(e.members=n.members),n.kerja&&(e.kerja=n.kerja),n.identitas&&(e.identitas=n.identitas,ev(n.identitas)),n.pemerintahan!==void 0&&(e.pemerintahan=n.pemerintahan),n.perusahaanSaya!==void 0&&(e.perusahaanSaya=n.perusahaanSaya),n.bankSaya!==void 0&&(e.bankSaya=n.bankSaya),n.barangSaya!==void 0&&(e.barangSaya=n.barangSaya),n.lowongan!==void 0&&(e.lowongan=n.lowongan),n.pasarBarang!==void 0&&(e.pasarBarang=n.pasarBarang),n.eventKota!==void 0&&(e.eventKota=n.eventKota),n.listing!==void 0&&(e.listing=n.listing),n.listingSaya!==void 0&&(e.listingSaya=n.listingSaya),ss.innerHTML="";const t=document.createElement("b");t.textContent=e.nama||"Pemain",ss.appendChild(t);const i=e.kerja||{},a=e.identitas||{},s=a.titel?"  "+a.titel:i.tempat?"  💼 "+i.tempat+(i.jabatan?" • "+i.jabatan:""):i.profesi?"  💼 "+(i.emoji||"")+" "+i.profesi:"";ss.appendChild(document.createTextNode("  💰 Rp"+vn(e.saldo||0)+(e.rumah?"  🏠 "+e.rumah:"")+s+(i.level?"  ⭐ Lv"+i.level:"")));const r=document.getElementById("btnKerja");r&&(r.innerHTML=i.cdSisaMenit>0?"💼 Kerja ⏳"+i.cdSisaMenit+"m":"💼 Kerja <small>8</small>");const o=e.kebutuhan||{},l=e.energiMaks?Math.round((e.energi||0)/e.energiMaks*100):null,c=document.createElement("div");c.className="bars";for(const[h,d,u]of[["⚡","Energi",l],["🍗","Lapar",o.lapar],["😄","Senang",o.senang],["🧼","Bersih",o.bersih],["💬","Sosial",o.sosial]]){if(u==null)continue;const p=document.createElement("span");p.className="bar",p.appendChild(document.createTextNode(h+" "+d+" "));const _=document.createElement("span");_.className="track";const M=document.createElement("span");M.className="fill"+(u<30?" rendah":""),M.style.width=Math.max(0,Math.min(100,u))+"%",_.appendChild(M),p.appendChild(_),p.appendChild(document.createTextNode(" "+u)),c.appendChild(p)}ss.appendChild(c),ss.style.display="block"}async function kh(){const n=window.__pemainGame;if(!(!n||!n.base||!n.token))try{const e=await fetch(n.base+"/api/me",{headers:{"X-Pinggy-No-Screen":"1",Authorization:"Bearer "+n.token}});e.ok?Rs(await e.json()):window.__refreshBridgeUrl&&window.__refreshBridgeUrl()}catch{window.__refreshBridgeUrl&&window.__refreshBridgeUrl()}}Rs(window.__pemainGame);setInterval(kh,1e4);const Xu=[14693419,3055195,15900679,8019920,15231656,3832789],Pa=new Map;function av(n,e,t){const i=new Ke,a=d=>new Ve({color:d,roughness:.9}),s=a(t?hc(t):Xu[Ll(e)%Xu.length]),r=a(15251594),o=a(3817290),l=a(2237998),c=(d,u,p,_,M,m,f)=>{const S=new Me(new Ie(d,u,p),_);return S.position.set(M,m,f),S.castShadow=!0,S};i.add(c(.62,.72,.34,s,0,1.28,0)),i.add(c(.44,.44,.42,r,0,1.88,0)),i.add(c(.09,.09,.04,l,-.11,1.92,.22)),i.add(c(.09,.09,.04,l,.11,1.92,.22)),Ph(i,t,a,c);for(const d of[-1,1])i.add(c(.18,.62,.2,s,d*.4,1.28,0)),i.add(c(.22,.8,.24,o,d*.17,.54,0)),i.add(c(.24,.14,.38,l,d*.17,.07,.06));const h=fc(n||"Pemain",t,"#a8e6ff");return h.position.y=2.62,i.add(h),i}async function Oh(){const n=window.__pemainGame;if(!(!n||!n.base||!n.token||document.hidden))try{const e=await fetch(n.base+"/api/presence",{method:"POST",headers:{"X-Pinggy-No-Screen":"1",Authorization:"Bearer "+n.token,"Content-Type":"application/json"},body:JSON.stringify({x:me.position.x,y:me.position.y,z:me.position.z,rot:me.rotation.y,mode:Ye,ruang:Ye==="dalam"?Wa:null,kx:xi?xi.x:me.position.x,kz:xi?xi.z:me.position.z})});if(!e.ok){window.__refreshBridgeUrl&&window.__refreshBridgeUrl();return}const t=await e.json().catch(()=>({})),i=Array.isArray(t.online)?t.online:[],a=new Set;for(const r of i){a.add(r.id);let o=Pa.get(r.id);const l=JSON.stringify(r.identitas||null);o&&o.kunciIdn!==l&&(Qe.remove(o.grup),Pa.delete(r.id),o=null),o||(o={grup:av(r.nama,r.id,r.identitas||null),tx:r.x,tz:r.z,trot:r.rot||0,kunciIdn:l},o.grup.position.set(r.x,0,r.z),Qe.add(o.grup),Pa.set(r.id,o)),o.tx=r.x,o.ty=r.y||0,o.tz=r.z,o.trot=r.rot||0,o.modeLain=r.mode||"kota",o.ruangLain=r.ruang||null,o.kx=r.kx,o.kz=r.kz}for(const[r,o]of Pa)a.has(r)||(Qe.remove(o.grup),Pa.delete(r));const s=document.getElementById("chipOnline");s&&(s.style.display=Ye==="kota"?"block":"none",document.getElementById("onlineN").textContent=i.length+1)}catch{window.__refreshBridgeUrl&&window.__refreshBridgeUrl()}}Oh();setInterval(Oh,2e3);let Oo=!1;async function Ki(n,e){const t=window.__pemainGame;if(!(!t||Oo)){As(),Oo=!0,pi({tidur:"😴 Tidur…",istirahat:"🛋️ Istirahat…",makan:"🍗 Makan…",mandi:"🧼 Mandi…",hiburan:"😄 Hiburan…",sapa:"👋 Nyapa…",beli_dekor:"🛋️ Beli dekor…",kerja:"💼 Kerja…"}[n]||"⏳ Proses…");try{const i=await fetch(t.base+"/api/aksi",{method:"POST",headers:{"X-Pinggy-No-Screen":"1",Authorization:"Bearer "+t.token,"Content-Type":"application/json"},body:JSON.stringify(Object.assign({aksi:n},e||{}))}),a=await i.json().catch(()=>({}));if(!i.ok||!a.ok){pi("⚠️ "+(a.pesan||"Aksi gagal dikirim. Coba lagi."));return}for(let s=0;s<20;s++){await new Promise(l=>setTimeout(l,700));const o=await(await fetch(t.base+"/api/aksi/"+a.aksiId,{headers:{"X-Pinggy-No-Screen":"1",Authorization:"Bearer "+t.token}})).json().catch(()=>({}));if(o.status&&o.status!=="pending"){pi(o.pesan||(o.status==="done"?"✅ Beres!":"⚠️ Gagal.")),Rs({energi:o.energi,energiMaks:o.energiMaks,kebutuhan:o.kebutuhan,saldo:o.saldo,dekor:o.dekor,kerja:o.kerja}),kh();return}}pi("⏳ Bot belum balas — cek energi lu bentar lagi.")}catch{pi("⚠️ Jembatan ke bot offline. Coba lagi sebentar.")}finally{Oo=!1}}}function pc(){const n=window.__pemainGame||{},e=n.kerja||{};Mn("💼 Kerja","Shift kerja utama — sama persis kayak .kerja gas di WA. Gaji acak mentah, kena pajak penghasilan, XP +1, cooldown 30 menit.");const t=document.createElement("div");t.style.cssText="margin-top:8px;font-size:13px;line-height:1.6",t.textContent=e.tempat?"🏢 Karyawan "+e.tempat+(e.jabatan?" — "+e.jabatan:"")+" • ⭐ Level "+(e.level||1)+" (XP "+(e.xp||0)+")":e.profesi?(e.emoji||"💼")+" Profesi: "+e.profesi+" • ⭐ Level "+(e.level||1)+" (XP "+(e.xp||0)+")":"Belum punya profesi / tempat kerja. Pilih profesi lewat .kerja umum di WA, atau lamar perusahaan di .lowongan — habis itu tombol ini langsung jalan.",jt.appendChild(t);const i=document.createElement("button");i.className="abtn",e.cdSisaMenit>0?(i.innerHTML="⏳ <b>Cooldown "+e.cdSisaMenit+" menit lagi</b><br><span style='color:var(--mut);font-size:11.5px'>Sambil nunggu bisa .kerja parttime di WA (cooldown 2 menit, gaji 70%).</span>",i.onclick=()=>pi("⏳ Kerja utama cooldown "+e.cdSisaMenit+" menit lagi.")):!e.tempat&&!e.profesi?(i.innerHTML="💼 <b>Belum bisa kerja</b><br><span style='color:var(--mut);font-size:11.5px'>Ambil profesi / lamar kerja dulu di WA (.kerja umum / .lowongan).</span>",i.onclick=()=>pi("💼 Ambil profesi dulu di WA: .kerja umum")):(i.innerHTML="💼 <b>Gas Kerja</b> — ⚡-"+(e.energiBiaya||20)+" energi (+transport)<br><span style='color:var(--mut);font-size:11.5px'>Energi sekarang "+(n.energi??"?")+"/"+(n.energiMaks??"?")+" • kebutuhan jelek motong hasil maks 30% • cooldown 30 menit</span>",i.onclick=()=>{qa(),Ki("kerja")}),jt.appendChild(i),Qt.style.display="block"}document.getElementById("btnKerja").onclick=pc;document.getElementById("btnEvent").onclick=()=>Zt.bukaPanelEvent();document.getElementById("btnCeo").onclick=()=>Zt.bukaPanelCeo();document.getElementById("btnBank").onclick=()=>Zt.bukaPanelBank();document.getElementById("btnLowongan").onclick=()=>Zt.bukaPanelLowongan();document.getElementById("btnPasarBarang").onclick=()=>Zt.bukaPanelPasarBarang();document.getElementById("btnChat").onclick=()=>Zt.toggleChat();document.getElementById("btnTidur").onclick=()=>Ki("tidur");document.getElementById("btnIstirahat").onclick=()=>Ki("istirahat");document.getElementById("btnMakan").onclick=()=>Ki("makan",Cn&&Cn.tokoKode?{kode:Cn.tokoKode}:{});document.getElementById("btnMandi").onclick=()=>Ki("mandi");document.getElementById("btnHiburan").onclick=()=>Ki("hiburan");document.getElementById("btnSapa").onclick=()=>{const n=window.__pemainGame||{},e=(n.members||[]).filter(t=>t.jid!==n.jid).slice(0,20);Mn("👋 Sapa Member","Pilih member yang mau disapa — bar Sosial kalian berdua naik. Cooldown 6 jam per orang."),e.length||ki("Daftar member belum kebaca — tunggu bentar, terus coba lagi.",!1);for(const t of e){const i=document.createElement("button");i.className="abtn",i.textContent="👋 "+t.nama,i.onclick=()=>{qa(),Ki("sapa",{target:t.jid})},jt.appendChild(i)}Qt.style.display="block"};const sv=[["kasur","🛏️ Kasur Empuk","bahan Kayu+Cat dari toko bangunan + jasa Rp50.000"],["meja","🪑 Meja Kayu","bahan Kayu dari toko bangunan + jasa Rp30.000"],["kursi","💺 Kursi Santai","bahan Kayu dari toko bangunan + jasa Rp15.000"],["lampu","🛋️ Lampu Berdiri","bahan Besi+Cat dari toko bangunan + jasa Rp20.000"],["tanaman","🪴 Tanaman Hias","bahan Cat dari toko bangunan + jasa Rp10.000"],["karpet","🧶 Karpet Warna","bahan Cat dari toko bangunan + jasa Rp25.000"]];document.getElementById("btnDekor").onclick=()=>{const n=window.__pemainGame||{};Mn("🛋️ Dekor Rumah","Dekor berbayar: bahannya dibeli otomatis di toko bangunan member termurah yang stoknya ada, plus jasa pasang ke kas. Tampil di interior rumah lu.");for(const[e,t,i]of sv){const a=(n.dekor||{})[e],s=document.createElement("button");s.className="abtn",s.innerHTML="<b>"+t+"</b>"+(a?" ✅ terpasang":"")+"<br><span style='color:var(--mut);font-size:11.5px'>"+i+"</span>",s.onclick=()=>{a||(qa(),Ki("beli_dekor",{item:e}))},jt.appendChild(s)}Qt.style.display="block"};const Fh=document.getElementById("btnJalan"),Bh=document.getElementById("btnLihat"),Qr=document.getElementById("head"),zh=document.getElementById("headToggle");function Hh(){const n=Qr.classList.contains("lipat");zh.textContent=n?"buka ▾":"lipat ▴"}zh.onclick=()=>{Qr.classList.toggle("lipat"),Hh()};innerWidth<=720&&Qr.classList.add("lipat");Hh();function Ns(n){bt=n,Qr.style.display=n?"none":"",lc.style.display=n?"none":"",n||Is(),Fh.classList.toggle("aktif",n),Bh.classList.toggle("aktif",!n),n||(on.visible=!1,sn.badan.visible=!0,ia.visible=!0,Es.style.display="none",Ts.style.display="none"),Bt.enabled=!n,Bt.autoRotate=!1,hn=null,An.style.display="none",Il.style.display="none",ti.style.display=n&&an?"block":"none",ws.style.display=n&&an?"block":"none",$r.textContent=n?an?"🕹️ joystick: jalan • drag layar: putar kamera • tombol Lihat: detail bangunan":"🖱️ klik layar: kunci cursor & main • WASD: jalan • Shift: lari • Space: lompat • mouse: putar kamera • scroll: zoom (sampai first-person) • E: lihat • 1-8: aksi • Esc: cursor balik":"🖱️ drag: putar • scroll: zoom • klik: detail • klik 2x: masuk rumah",n?Oi():(Bt.target.set(me.position.x,3,me.position.z),St.position.set(me.position.x+26,24,me.position.z+34))}Fh.onclick=()=>Ns(!0);Bh.onclick=()=>Ns(!1);function Gh(){mt.shadowMap.enabled=Yn,Gt.castShadow=Yn,Qe.fog=Yn?Qe.fog||new Fr(1252398,190,420):null,mt.setPixelRatio(Math.min(devicePixelRatio,Yn?2:1.25)),Qe.traverse(e=>{e.material&&(e.material.needsUpdate=!0)});const n=document.getElementById("btnKualitas");n&&(n.textContent="✨ Kualitas: "+(Yn?"Tinggi":"Rendah")),Ql()}document.getElementById("btnKualitas").onclick=()=>{Yn=!Yn;try{localStorage.setItem("kotaDhiksKualitas",Yn?"tinggi":"rendah")}catch{}Gh()};Gh();document.getElementById("btnReset").onclick=()=>{if(Ye==="dalam"&&Rn){me.position.set(xt.x,.27,Rn.maxZ-1.1),me.rotation.y=Math.PI,Bi=0,Wi=!0,bt&&Oi();return}me.position.copy(Rh),Bi=0,Wi=!0,me.rotation.y=Math.PI,ln=0,xn=.42,At=15,bt&&Oi()};Ns(!0);window.__kotaDebug={terbangKe:Si,setModeJalan:Ns,PROYEK_ANIM:nc,KULI_KOTA:ic,renderer:mt,scene:Qe,camera:St,fokusMap:zn};{const n=String(location.search||"").match(/[?&]fokus=([\w-]+)/);n&&zn[n[1]]&&setTimeout(()=>{Ns(!1),Si(n[1])},700)}const rv=new _p;let Nl=null,Mr=!0;function mc(){if(!Mr)return;Nl=requestAnimationFrame(mc);const n=Math.min(rv.getDelta(),.05);if(hn){hn.t+=n/1.15;const e=hn.t>=1?1:1-Math.pow(1-hn.t,3);Bt.target.lerpVectors(hn.fromT,hn.toT,e),St.position.lerpVectors(hn.fromC,hn.toC,e),hn.t>=1&&(hn=null)}for(const e of sh)e.position.x+=n*1.6,e.position.x>200&&(e.position.x=-200);Fx(n),bt&&(Ye==="kota"||Ye==="dalam")?iv(n):Bt.update(),me.visible=!0;for(const e of Pa.values()){const t=Ye==="dalam"&&e.modeLain==="dalam"&&e.ruangLain&&e.ruangLain===Wa,i=Ye==="kota"&&e.modeLain==="dalam";e.grup.visible=t||i||Ye==="kota"&&e.modeLain!=="dalam";const a=i&&e.kx!==void 0?e.kx:e.tx,s=i&&e.kz!==void 0?e.kz:e.tz,r=Math.min(1,n*3);e.grup.position.x+=(a-e.grup.position.x)*r,e.grup.position.y+=(((t?e.ty:0)||0)-e.grup.position.y)*Math.min(1,n*10),e.grup.position.z+=(s-e.grup.position.z)*r,e.grup.traverse(l=>{l.material&&(l.material.transparent=i,l.material.opacity=i?.35:1)});let o=e.trot-e.grup.rotation.y;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;e.grup.rotation.y+=o*r}document.getElementById("gamebar").style.display="flex",bt||(ti.style.display="none",ws.style.display="none",Es.style.display="none",Ts.style.display="none",on.visible=!1),Dx(),mt.render(Qe,St)}mc();document.addEventListener("visibilitychange",()=>{document.hidden?(Mr=!1,Nl&&cancelAnimationFrame(Nl)):Mr||(Mr=!0,mc())});addEventListener("resize",()=>{St.aspect=innerWidth/innerHeight,St.updateProjectionMatrix(),mt.setSize(innerWidth,innerHeight)});
