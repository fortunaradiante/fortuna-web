(()=>{var nd=0,ch=1,id=2;var Pa=1,sd=2,Ur=3,Ps=0,Vn=1,_n=2,os=0,Fr=1,Ni=2,hh=3,uh=4,rd=5;var qs=100,ad=101,od=102,ld=103,cd=104,hd=200,ud=201,dd=202,fd=203,dh=204,fh=205,pd=206,md=207,gd=208,_d=209,xd=210,vd=211,yd=212,Md=213,Sd=214,qo=0,Yo=1,Zo=2,wr=3,Jo=4,$o=5,Ko=6,Qo=7,bl=0,bd=1,wd=2,Ui=0,ph=1,mh=2,gh=3,_h=4,xh=5,vh=6,yh=7;var Mh=300,ls=301,Is=302,Ia=303,La=304,ws=1e3,Ti=1001,jo=1002,hn=1003,wl=1004;var Sh=1005;var vn=1006,Td=1007;var Ys=1008;var Gn=1009,bh=1010,wh=1011,Or=1012,Tl=1013,ui=1014,Jn=1015,wn=1016,Al=1017,El=1018,Zs=1020,Th=35902,Ah=35899,Eh=1021,Ch=1022,di=1023,Ei=1026,Fi=1027,Cl=1028,Rl=1029,Ls=1030,Pl=1031;var Il=1033,Da=33776,Na=33777,Ua=33778,Fa=33779,Ll=35840,Dl=35841,Nl=35842,Ul=35843,Fl=36196,Ol=37492,Bl=37496,zl=37488,kl=37489,Oa=37490,Vl=37491,Gl=37808,Hl=37809,Wl=37810,Xl=37811,ql=37812,Yl=37813,Zl=37814,Jl=37815,$l=37816,Kl=37817,Ql=37818,jl=37819,tc=37820,ec=37821,nc=36492,ic=36494,sc=36495,rc=36283,ac=36284,Ba=36285,oc=36286;var oa=2300,tl=2301,Ho=2302,eh=2303,nh=2400,ih=2401,sh=2402;var Ad=3200;var za=0,Ed=1,cs="",bn="srgb",la="srgb-linear",ca="linear",Ge="srgb";var Wo=7680;var Cd=519,Rd=512,Pd=513,Id=514,Rh=515,Ld=516,Dd=517,Ph=518,Ih=519,Nd=35044;var Lh="300 es",jn=2e3,Tr=2001;function Of(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Bf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bf.Float16Array=Float16Array);function zf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ud(){let i=Ar("canvas");return i.style.display="block",i}var Tu={},Er=null;function Dh(...i){let t="THREE."+i.shift();Er?Er("log",t,...i):console.log(t,...i)}function Fd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ge(...i){i=Fd(i);let t="THREE."+i.shift();if(Er)Er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function me(...i){i=Fd(i);let t="THREE."+i.shift();if(Er)Er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ai(...i){let t=i.join(" ");t in Tu||(Tu[t]=!0,ge(...i))}function Od(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Bd={[qo]:qo,[Zo]:Ko,[Jo]:Jo,[wr]:$o,[Yo]:Yo,[Ko]:Zo,[Qo]:Qo,[$o]:wr},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ic=Math.PI/180,el=180/Math.PI;function ka(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function De(i,t,e){return Math.max(t,Math.min(e,i))}function kf(i,t){return(i%t+t)%t}function Lc(i,t,e){return(1-e)*i+e*t}function lc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Nh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zh=class zh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zh.prototype.isVector2=!0;var le=zh,Ri=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],d=n[s+2],g=n[s+3],f=r[a+0],x=r[a+1],p=r[a+2],v=r[a+3];if(g!==v||l!==f||h!==x||d!==p){let u=l*f+h*x+d*p+g*v;u<0&&(f=-f,x=-x,p=-p,v=-v,u=-u);let _=1-o;if(u<.9995){let N=Math.acos(u),C=Math.sin(N);_=Math.sin(_*N)/C,o=Math.sin(o*N)/C,l=l*_+f*o,h=h*_+x*o,d=d*_+p*o,g=g*_+v*o}else{l=l*_+f*o,h=h*_+x*o,d=d*_+p*o,g=g*_+v*o;let N=1/Math.sqrt(l*l+h*h+d*d+g*g);l*=N,h*=N,d*=N,g*=N}}t[e]=l,t[e+1]=h,t[e+2]=d,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],d=n[s+3],g=r[a],f=r[a+1],x=r[a+2],p=r[a+3];return t[e]=o*p+d*g+l*x-h*f,t[e+1]=l*p+d*f+h*g-o*x,t[e+2]=h*p+d*x+o*f-l*g,t[e+3]=d*p-o*g-l*f-h*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),d=o(s/2),g=o(r/2),f=l(n/2),x=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*d*g+h*x*p,this._y=h*x*g-f*d*p,this._z=h*d*p+f*x*g,this._w=h*d*g-f*x*p;break;case"YXZ":this._x=f*d*g+h*x*p,this._y=h*x*g-f*d*p,this._z=h*d*p-f*x*g,this._w=h*d*g+f*x*p;break;case"ZXY":this._x=f*d*g-h*x*p,this._y=h*x*g+f*d*p,this._z=h*d*p+f*x*g,this._w=h*d*g-f*x*p;break;case"ZYX":this._x=f*d*g-h*x*p,this._y=h*x*g+f*d*p,this._z=h*d*p-f*x*g,this._w=h*d*g+f*x*p;break;case"YZX":this._x=f*d*g+h*x*p,this._y=h*x*g+f*d*p,this._z=h*d*p-f*x*g,this._w=h*d*g-f*x*p;break;case"XZY":this._x=f*d*g-h*x*p,this._y=h*x*g-f*d*p,this._z=h*d*p+f*x*g,this._w=h*d*g+f*x*p;break;default:ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],d=e[6],g=e[10],f=n+o+g;if(f>0){let x=.5/Math.sqrt(f+1);this._w=.25/x,this._x=(d-l)*x,this._y=(r-h)*x,this._z=(a-s)*x}else if(n>o&&n>g){let x=2*Math.sqrt(1+n-o-g);this._w=(d-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+h)/x}else if(o>g){let x=2*Math.sqrt(1+o-n-g);this._w=(r-h)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+d)/x}else{let x=2*Math.sqrt(1+g-n-o);this._w=(a-s)/x,this._x=(r+h)/x,this._y=(l+d)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,d=e._w;return this._x=n*d+a*o+s*h-r*l,this._y=s*d+a*l+r*o-n*h,this._z=r*d+a*h+n*l-s*o,this._w=a*d-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),d=Math.sin(h);l=Math.sin(l*h)/d,e=Math.sin(e*h)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kh=class kh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),d=2*(o*e-r*s),g=2*(r*n-a*e);return this.x=e+l*h+a*g-o*d,this.y=n+l*d+o*h-r*g,this.z=s+l*g+r*d-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dc.copy(this).projectOnVector(t),this.sub(Dc)}reflect(t){return this.sub(Dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kh.prototype.isVector3=!0;var rt=kh,Dc=new rt,Au=new Ri,Vh=class Vh{constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],d=n[4],g=n[7],f=n[2],x=n[5],p=n[8],v=s[0],u=s[3],_=s[6],N=s[1],C=s[4],F=s[7],c=s[2],L=s[5],m=s[8];return r[0]=a*v+o*N+l*c,r[3]=a*u+o*C+l*L,r[6]=a*_+o*F+l*m,r[1]=h*v+d*N+g*c,r[4]=h*u+d*C+g*L,r[7]=h*_+d*F+g*m,r[2]=f*v+x*N+p*c,r[5]=f*u+x*C+p*L,r[8]=f*_+x*F+p*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],d=t[8];return e*a*d-e*o*h-n*r*d+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],d=t[8],g=d*a-o*h,f=o*l-d*r,x=h*r-a*l,p=e*g+n*f+s*x;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=g*v,t[1]=(s*h-d*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(d*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=x*v,t[7]=(n*l-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nc.makeScale(t,e)),this}rotate(t){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nc.makeRotation(-t)),this}translate(t,e){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Vh.prototype.isMatrix3=!0;var ye=Vh,Nc=new ye,Eu=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cu=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hf(){let i={enabled:!0,workingColorSpace:la,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ge&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ge&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[la]:{primaries:t,whitePoint:n,transfer:ca,toXYZ:Eu,fromXYZ:Cu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:n,transfer:Ge,toXYZ:Eu,fromXYZ:Cu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var Le=Hf();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{lr===void 0&&(lr=Ar("canvas")),lr.width=t.width,lr.height=t.height;let s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=is(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(is(e[n]/255)*255):e[n]=is(e[n]);return{data:e,width:t.width,height:t.height}}else return ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wf=0,Cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=ka(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uc(s[a].image)):r.push(Uc(s[a]))}else r=Uc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ge("Texture: Unable to serialize Texture."),{})}var Xf=0,Fc=new rt,Cn=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ti,s=Ti,r=vn,a=Ys,o=di,l=Gn,h=i.DEFAULT_ANISOTROPY,d=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=ka(),this.name="",this.source=new Cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ge(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ge(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Mh;Cn.DEFAULT_ANISOTROPY=1;var Gh=class Gh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=De(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],d=l[4],g=l[8],f=l[1],x=l[5],p=l[9],v=l[2],u=l[6],_=l[10];if(Math.abs(d-f)<.01&&Math.abs(g-v)<.01&&Math.abs(p-u)<.01){if(Math.abs(d+f)<.1&&Math.abs(g+v)<.1&&Math.abs(p+u)<.1&&Math.abs(h+x+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(h+1)/2,F=(x+1)/2,c=(_+1)/2,L=(d+f)/4,m=(g+v)/4,A=(p+u)/4;return C>F&&C>c?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=L/n,r=m/n):F>c?F<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(F),n=L/s,r=A/s):c<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(c),n=m/r,s=A/r),this.set(n,s,r,e),this}let N=Math.sqrt((u-p)*(u-p)+(g-v)*(g-v)+(f-d)*(f-d));return Math.abs(N)<.001&&(N=1),this.x=(u-p)/N,this.y=(g-v)/N,this.z=(f-d)/N,this.w=Math.acos((h+x+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this.w=De(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this.w=De(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gh.prototype.isVector4=!0;var Ye=Gh,il=class extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ha=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Sl=class Sl{constructor(t,e,n,s,r,a,o,l,h,d,g,f,x,p,v,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,d,g,f,x,p,v,u)}set(t,e,n,s,r,a,o,l,h,d,g,f,x,p,v,u){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=h,_[6]=d,_[10]=g,_[14]=f,_[3]=x,_[7]=p,_[11]=v,_[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),a=1/cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),d=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let f=a*d,x=a*g,p=o*d,v=o*g;e[0]=l*d,e[4]=-l*g,e[8]=h,e[1]=x+p*h,e[5]=f-v*h,e[9]=-o*l,e[2]=v-f*h,e[6]=p+x*h,e[10]=a*l}else if(t.order==="YXZ"){let f=l*d,x=l*g,p=h*d,v=h*g;e[0]=f+v*o,e[4]=p*o-x,e[8]=a*h,e[1]=a*g,e[5]=a*d,e[9]=-o,e[2]=x*o-p,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*d,x=l*g,p=h*d,v=h*g;e[0]=f-v*o,e[4]=-a*g,e[8]=p+x*o,e[1]=x+p*o,e[5]=a*d,e[9]=v-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*d,x=a*g,p=o*d,v=o*g;e[0]=l*d,e[4]=p*h-x,e[8]=f*h+v,e[1]=l*g,e[5]=v*h+f,e[9]=x*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,x=a*h,p=o*l,v=o*h;e[0]=l*d,e[4]=v-f*g,e[8]=p*g+x,e[1]=g,e[5]=a*d,e[9]=-o*d,e[2]=-h*d,e[6]=x*g+p,e[10]=f-v*g}else if(t.order==="XZY"){let f=a*l,x=a*h,p=o*l,v=o*h;e[0]=l*d,e[4]=-g,e[8]=h*d,e[1]=f*g+v,e[5]=a*d,e[9]=x*g-p,e[2]=p*g-x,e[6]=o*d,e[10]=v*g+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qf,t,Yf)}lookAt(t,e,n){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),ys.crossVectors(n,qn),ys.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),ys.crossVectors(n,qn)),ys.normalize(),mo.crossVectors(qn,ys),s[0]=ys.x,s[4]=mo.x,s[8]=qn.x,s[1]=ys.y,s[5]=mo.y,s[9]=qn.y,s[2]=ys.z,s[6]=mo.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],d=n[1],g=n[5],f=n[9],x=n[13],p=n[2],v=n[6],u=n[10],_=n[14],N=n[3],C=n[7],F=n[11],c=n[15],L=s[0],m=s[4],A=s[8],W=s[12],U=s[1],Y=s[5],q=s[9],Z=s[13],K=s[2],H=s[6],ht=s[10],tt=s[14],gt=s[3],k=s[7],$=s[11],ct=s[15];return r[0]=a*L+o*U+l*K+h*gt,r[4]=a*m+o*Y+l*H+h*k,r[8]=a*A+o*q+l*ht+h*$,r[12]=a*W+o*Z+l*tt+h*ct,r[1]=d*L+g*U+f*K+x*gt,r[5]=d*m+g*Y+f*H+x*k,r[9]=d*A+g*q+f*ht+x*$,r[13]=d*W+g*Z+f*tt+x*ct,r[2]=p*L+v*U+u*K+_*gt,r[6]=p*m+v*Y+u*H+_*k,r[10]=p*A+v*q+u*ht+_*$,r[14]=p*W+v*Z+u*tt+_*ct,r[3]=N*L+C*U+F*K+c*gt,r[7]=N*m+C*Y+F*H+c*k,r[11]=N*A+C*q+F*ht+c*$,r[15]=N*W+C*Z+F*tt+c*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],d=t[2],g=t[6],f=t[10],x=t[14],p=t[3],v=t[7],u=t[11],_=t[15],N=l*x-h*f,C=o*x-h*g,F=o*f-l*g,c=a*x-h*d,L=a*f-l*d,m=a*g-o*d;return e*(v*N-u*C+_*F)-n*(p*N-u*c+_*L)+s*(p*C-v*c+_*m)-r*(p*F-v*L+u*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],d=t[10];return e*(a*d-o*h)-n*(r*d-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],d=t[8],g=t[9],f=t[10],x=t[11],p=t[12],v=t[13],u=t[14],_=t[15],N=e*o-n*a,C=e*l-s*a,F=e*h-r*a,c=n*l-s*o,L=n*h-r*o,m=s*h-r*l,A=d*v-g*p,W=d*u-f*p,U=d*_-x*p,Y=g*u-f*v,q=g*_-x*v,Z=f*_-x*u,K=N*Z-C*q+F*Y+c*U-L*W+m*A;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/K;return t[0]=(o*Z-l*q+h*Y)*H,t[1]=(s*q-n*Z-r*Y)*H,t[2]=(v*m-u*L+_*c)*H,t[3]=(f*L-g*m-x*c)*H,t[4]=(l*U-a*Z-h*W)*H,t[5]=(e*Z-s*U+r*W)*H,t[6]=(u*F-p*m-_*C)*H,t[7]=(d*m-f*F+x*C)*H,t[8]=(a*q-o*U+h*A)*H,t[9]=(n*U-e*q-r*A)*H,t[10]=(p*L-v*F+_*N)*H,t[11]=(g*F-d*L-x*N)*H,t[12]=(o*W-a*Y-l*A)*H,t[13]=(e*Y-n*W+s*A)*H,t[14]=(v*C-p*c-u*N)*H,t[15]=(d*c-g*C+f*N)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,d=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,d*o+n,d*l-s*a,0,h*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,d=a+a,g=o+o,f=r*h,x=r*d,p=r*g,v=a*d,u=a*g,_=o*g,N=l*h,C=l*d,F=l*g,c=n.x,L=n.y,m=n.z;return s[0]=(1-(v+_))*c,s[1]=(x+F)*c,s[2]=(p-C)*c,s[3]=0,s[4]=(x-F)*L,s[5]=(1-(f+_))*L,s[6]=(u+N)*L,s[7]=0,s[8]=(p+C)*m,s[9]=(u-N)*m,s[10]=(1-(f+v))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);let h=1/a,d=1/o,g=1/l;return ai.elements[0]*=h,ai.elements[1]*=h,ai.elements[2]*=h,ai.elements[4]*=d,ai.elements[5]*=d,ai.elements[6]*=d,ai.elements[8]*=g,ai.elements[9]*=g,ai.elements[10]*=g,e.setFromRotationMatrix(ai),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=jn,l=!1){let h=this.elements,d=2*r/(e-t),g=2*r/(n-s),f=(e+t)/(e-t),x=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===jn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Tr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=g,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=jn,l=!1){let h=this.elements,d=2/(e-t),g=2/(n-s),f=-(e+t)/(e-t),x=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===jn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Tr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=g,h[9]=0,h[13]=x,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Sl.prototype.isMatrix4=!0;var Xe=Sl,cr=new rt,ai=new Xe,qf=new rt(0,0,0),Yf=new rt(1,1,1),ys=new rt,mo=new rt,qn=new rt,Ru=new Xe,Pu=new Ri,Pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],d=s[9],g=s[2],f=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-De(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-De(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,x),this._y=0);break;default:ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zf=0,Iu=new rt,hr=new Ri,Qi=new Xe,go=new rt,ea=new rt,Jf=new rt,$f=new Ri,Lu=new rt(1,0,0),Du=new rt(0,1,0),Nu=new rt(0,0,1),Uu={type:"added"},Kf={type:"removed"},ur={type:"childadded",child:null},Oc={type:"childremoved",child:null},Bc=!0,zc=!0,kn=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=ka(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new rt,e=new Pi,n=new Ri,s=new rt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new ye}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=Bc,this.matrixWorldAutoUpdate=zc,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(Lu,t)}rotateY(t){return this.rotateOnAxis(Du,t)}rotateZ(t){return this.rotateOnAxis(Nu,t)}translateOnAxis(t,e){return Iu.copy(t).applyQuaternion(this.quaternion),this.position.add(Iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lu,t)}translateY(t){return this.translateOnAxis(Du,t)}translateZ(t){return this.translateOnAxis(Nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?go.copy(t):go.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(ea,go,this.up):Qi.lookAt(go,ea,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Qi),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uu),ur.child=t,this.dispatchEvent(ur),ur.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kf),Oc.child=t,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uu),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,t,Jf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,$f,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,d=l.length;h<d;h++){let g=l[h];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),d=a(t.images),g=a(t.shapes),f=a(t.skeletons),x=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),g.length>0&&(n.shapes=g),f.length>0&&(n.skeletons=f),x.length>0&&(n.animations=x),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let h in o){let d=o[h];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zc=t}};kn.DEFAULT_UP=new rt(0,1,0);var tn=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qf={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let u=e.getJointPose(v,n),_=this._getHandJoint(h,v);u!==null&&(_.matrix.fromArray(u.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=u.radius),_.visible=u!==null}let d=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],f=d.position.distanceTo(g.position),x=.02,p=.005;h.inputState.pinching&&f>x+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=x-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},zs={h:0,s:0,l:0};function kc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Le.workingColorSpace){if(t=kf(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=kc(a,r,t+1/3),this.g=kc(a,r,t),this.b=kc(a,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=bn){function n(r){r!==void 0&&parseFloat(r)<1&&ge("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ge("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ge("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let n=zd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ge("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return Le.workingToColorSpace(Fn.copy(this),t),Math.round(De(Fn.r*255,0,255))*65536+Math.round(De(Fn.g*255,0,255))*256+Math.round(De(Fn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(Fn.copy(this),e);let n=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,d=(o+a)/2;if(o===a)l=0,h=0;else{let g=a-o;switch(h=d<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return t.h=l,t.s=h,t.l=d,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=bn){Le.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,s=Fn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(zs),oi.s===0&&(oi.h=zs.h),zs.s===0&&(zs.h=oi.h);let n=Lc(oi.h,zs.h,e),s=Lc(oi.s,zs.s,e),r=Lc(oi.l,zs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new ne;ne.NAMES=zd;var da=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ne(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pr=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new rt,ji=new rt,Vc=new rt,ts=new rt,dr=new rt,fr=new rt,Fu=new rt,Gc=new rt,Hc=new rt,Wc=new rt,Xc=new Ye,qc=new Ye,Yc=new Ye,fa=class i{constructor(t=new rt,e=new rt,n=new rt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),ji.subVectors(n,e),Vc.subVectors(t,e);let a=li.dot(li),o=li.dot(ji),l=li.dot(Vc),h=ji.dot(ji),d=ji.dot(Vc),g=a*h-o*o;if(g===0)return r.set(0,0,0),null;let f=1/g,x=(h*l-o*d)*f,p=(a*d-o*l)*f;return r.set(1-x-p,p,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(a,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Xc.setScalar(0),qc.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(t,e),qc.fromBufferAttribute(t,n),Yc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xc,r.x),a.addScaledVector(qc,r.y),a.addScaledVector(Yc,r.z),a}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),ji.subVectors(t,e),li.cross(ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),li.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;dr.subVectors(s,n),fr.subVectors(r,n),Gc.subVectors(t,n);let l=dr.dot(Gc),h=fr.dot(Gc);if(l<=0&&h<=0)return e.copy(n);Hc.subVectors(t,s);let d=dr.dot(Hc),g=fr.dot(Hc);if(d>=0&&g<=d)return e.copy(s);let f=l*g-d*h;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(n).addScaledVector(dr,a);Wc.subVectors(t,r);let x=dr.dot(Wc),p=fr.dot(Wc);if(p>=0&&x<=p)return e.copy(r);let v=x*h-l*p;if(v<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(n).addScaledVector(fr,o);let u=d*p-x*g;if(u<=0&&g-d>=0&&x-p>=0)return Fu.subVectors(r,s),o=(g-d)/(g-d+(x-p)),e.copy(s).addScaledVector(Fu,o);let _=1/(u+v+f);return a=v*_,o=f*_,e.copy(n).addScaledVector(dr,a).addScaledVector(fr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(na),xo.subVectors(this.max,na),pr.subVectors(t.a,na),mr.subVectors(t.b,na),gr.subVectors(t.c,na),!Zc(jf,pr,mr,gr,xo)))return!1;Ms.subVectors(mr,pr),Ss.subVectors(gr,mr),ks.subVectors(pr,gr);let e=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-ks.z,ks.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,ks.z,0,-ks.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-ks.y,ks.x,0];return Zc(e,pr,mr,gr,xo)?(vo.crossVectors(Ms,Ss),e=[vo.x,vo.y,vo.z],Zc(e,pr,mr,gr,xo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},es=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],ci=new rt,_o=new Ii,pr=new rt,mr=new rt,gr=new rt,Ms=new rt,Ss=new rt,ks=new rt,na=new rt,xo=new rt,vo=new rt,Vs=new rt,jf=[1,0,0,0,1,0,0,0,1];function Zc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vs.fromArray(i,r);let o=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=t.dot(Vs),h=e.dot(Vs),d=n.dot(Vs);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>o)return!1}return!0}var xn=new rt,yo=new le,tp=0,fn=class extends Ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nd,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=t!==void 0?Nh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yo.fromBufferAttribute(this,e),yo.applyMatrix3(t),this.setXY(e,yo.x,yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gf(t,this.array)}};var pa=class extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ma=class extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var an=class extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},ep=new Ii,ia=new rt,Jc=new rt,ss=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ep.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ia.subVectors(t,this.center);let e=ia.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ia,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ia.copy(t.center).add(Jc)),this.expandByPoint(ia.copy(t.center).sub(Jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},np=0,Qn=new Xe,$c=new kn,_r=new rt,Yn=new Ii,sa=new Ii,bi=new rt,Mo=new rt,So=new rt,yn=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=ka(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Of(t)?ma:pa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ye().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return $c.lookAt(t),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new an(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mo.addVectors(this.boundingBox.min,Yn.min),So.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Mo),this.boundingBox.expandByPoint(So)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];sa.setFromBufferAttribute(o),this.morphTargetsRelative?(Mo.addVectors(Yn.min,sa.min),So.addVectors(Yn.max,sa.max),Yn.expandByPoint(Mo),Yn.expandByPoint(So)):(Yn.expandByPoint(sa.min),Yn.expandByPoint(sa.max))}Yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,d=o.count;h<d;h++)bi.fromBufferAttribute(o,h),l&&(_r.fromBufferAttribute(t,h),bi.add(_r)),s=Math.max(s,n.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let W=0;W<n.count;W++)o[W]=new rt,l[W]=new rt;let d=new rt,g=new rt,f=new rt,x=new le,p=new le,v=new le,u=new rt,_=new rt;function N(W,U,Y){h[W]=h[U]=h[Y]=1,d.fromBufferAttribute(n,W),g.fromBufferAttribute(n,U),f.fromBufferAttribute(n,Y),x.fromBufferAttribute(r,W),p.fromBufferAttribute(r,U),v.fromBufferAttribute(r,Y),g.sub(d),f.sub(d),p.sub(x),v.sub(x);let q=1/(p.x*v.y-v.x*p.y);isFinite(q)&&(u.copy(g).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(q),_.copy(f).multiplyScalar(p.x).addScaledVector(g,-v.x).multiplyScalar(q),o[W].add(u),o[U].add(u),o[Y].add(u),l[W].add(_),l[U].add(_),l[Y].add(_))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let W=0,U=C.length;W<U;++W){let Y=C[W],q=Y.start,Z=Y.count;for(let K=q,H=Math.min(t.count,q+Z);K<H;K+=3)N(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let F=new rt,c=new rt,L=new rt,m=new rt;function A(W){L.fromBufferAttribute(s,W),m.copy(L);let U=o[W];F.copy(U),F.sub(L.multiplyScalar(L.dot(U))).normalize(),F.lengthSq()===0&&(Math.abs(m.x)<.9?F.set(1,0,0):F.set(0,1,0),F.crossVectors(m,F).normalize()),c.crossVectors(m,U);let q=c.dot(l[W])<0?-1:1;a.setXYZW(W,F.x,F.y,F.z,q)}for(let W=0,U=n.count;W<U;++W)h[W]&&A(W);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,x=n.count;f<x;f++)n.setXYZ(f,0,0,0);let s=new rt,r=new rt,a=new rt,o=new rt,l=new rt,h=new rt,d=new rt,g=new rt;if(t)for(let f=0,x=t.count;f<x;f+=3){let p=t.getX(f+0),v=t.getX(f+1),u=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,u),d.subVectors(a,r),g.subVectors(s,r),d.cross(g),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,u),o.add(d),l.add(d),h.add(d),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(u,h.x,h.y,h.z)}else for(let f=0,x=e.count;f<x;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),d.subVectors(a,r),g.subVectors(s,r),d.cross(g),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bi.fromBufferAttribute(t,e),bi.normalize(),t.setXYZ(e,bi.x,bi.y,bi.z)}toNonIndexed(){function t(o,l){let h=o.array,d=o.itemSize,g=o.normalized,f=new h.constructor(l.length*d),x=0,p=0;for(let v=0,u=l.length;v<u;v++){o.isInterleavedBufferAttribute?x=l[v]*o.data.stride+o.offset:x=l[v]*d;for(let _=0;_<d;_++)f[p++]=h[x++]}return new fn(f,d,g)}if(this.index===null)return ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let d=0,g=h.length;d<g;d++){let f=h[d],x=t(f,n);l.push(x)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],d=[];for(let g=0,f=h.length;g<f;g++){let x=h[g];d.push(x.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(e))}let r=t.morphAttributes;for(let h in r){let d=[],g=r[h];for(let f=0,x=g.length;f<x;f++)d.push(g[f].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,d=a.length;h<d;h++){let g=a[h];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Kc=new rt,ip=new rt,sp=new ye,hi=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Kc.subVectors(n,e).cross(ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sp.getNormalMatrix(t),s=this.coplanarPoint(Kc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rp=0,Li=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=ka(),this.name="",this.type="Material",this.blending=Fr,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=fh,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ge(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ge(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ns=new rt,Qc=new rt,bo=new rt,wo=new rt,ga=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qc.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),wo.copy(this.origin).sub(Qc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(bo),o=wo.dot(this.direction),l=-wo.dot(bo),h=wo.lengthSq(),d=Math.abs(1-a*a),g,f,x,p;if(d>0)if(g=a*l-o,f=a*o-l,p=r*d,g>=0)if(f>=-p)if(f<=p){let v=1/d;g*=v,f*=v,x=g*(g+a*f+2*o)+f*(a*g+f+2*l)+h}else f=r,g=Math.max(0,-(a*f+o)),x=-g*g+f*(f+2*l)+h;else f=-r,g=Math.max(0,-(a*f+o)),x=-g*g+f*(f+2*l)+h;else f<=-p?(g=Math.max(0,-(-a*r+o)),f=g>0?-r:Math.min(Math.max(-r,-l),r),x=-g*g+f*(f+2*l)+h):f<=p?(g=0,f=Math.min(Math.max(-r,-l),r),x=f*(f+2*l)+h):(g=Math.max(0,-(a*r+o)),f=g>0?r:Math.min(Math.max(-r,-l),r),x=-g*g+f*(f+2*l)+h);else f=a>0?-r:r,g=Math.max(0,-(a*f+o)),x=-g*g+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Qc).addScaledVector(bo,f),x}intersectSphere(t,e){if(t.radius<0)return null;ns.subVectors(t.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),d>=0?(r=(t.min.y-f.y)*d,a=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,a=(t.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(t.min.z-f.z)*g,l=(t.max.z-f.z)*g):(o=(t.max.z-f.z)*g,l=(t.min.z-f.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,d=o.z,g=t.x-a.x,f=t.y-a.y,x=t.z-a.z,p=e.x-a.x,v=e.y-a.y,u=e.z-a.z,_=n.x-a.x,N=n.y-a.y,C=n.z-a.z,F=Math.abs(l),c=Math.abs(h),L=Math.abs(d),m,A,W,U,Y,q,Z,K,H,ht,tt,gt;if(F>=c&&F>=L?(W=l,q=g,H=p,gt=_,l>=0?(m=h,A=d,U=f,Y=x,Z=v,K=u,ht=N,tt=C):(m=d,A=h,U=x,Y=f,Z=u,K=v,ht=C,tt=N)):c>=L?(W=h,q=f,H=v,gt=N,h>=0?(m=d,A=l,U=x,Y=g,Z=u,K=p,ht=C,tt=_):(m=l,A=d,U=g,Y=x,Z=p,K=u,ht=_,tt=C)):(W=d,q=x,H=u,gt=C,d>=0?(m=l,A=h,U=g,Y=f,Z=p,K=v,ht=_,tt=N):(m=h,A=l,U=f,Y=g,Z=v,K=p,ht=N,tt=_)),W===0)return null;let k=m/W,$=A/W,ct=1/W,lt=U-k*q,wt=Y-$*q,et=Z-k*H,_t=K-$*H,Lt=ht-k*gt,Jt=tt-$*gt,Ct=Lt*_t-Jt*et,jt=lt*Jt-wt*Lt,Oe=et*wt-_t*lt;if(s){if(Ct<0||jt<0||Oe<0)return null}else if((Ct<0||jt<0||Oe<0)&&(Ct>0||jt>0||Oe>0))return null;let y=Ct+jt+Oe;if(y===0)return null;let O=ct*(Ct*q+jt*H+Oe*gt);return(y>0?O<0:O>0)?null:this.at(O/y,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ou=new Xe,Gs=new ga,To=new ss,Bu=new rt,Ao=new rt,Eo=new rt,Co=new rt,zu=new rt,ku=new rt,Vu=new rt,Ro=new le,Po=new le,Io=new le,jc=new Ye,Lo=new Ye,Gu=new rt,Do=new rt,Ce=class extends kn{constructor(t=new yn,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Lo.setScalar(0);for(let h=0,d=a.length;h<d;h++){let g=l[h];g!==0&&(jc.fromBufferAttribute(a[h],e),o?Lo.addScaledVector(jc,g):Lo.addScaledVector(jc.sub(n),g))}n.add(Lo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),Gs.copy(t.ray).recast(t.near),!(To.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(To,Bu)===null||Gs.origin.distanceToSquared(Bu)>(t.far-t.near)**2))&&(Ou.copy(r).invert(),Gs.copy(t.ray).applyMatrix4(Ou),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,g=r.attributes.normal,f=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let u=f[p],_=a[u.materialIndex],N=Math.max(u.start,x.start),C=Math.min(o.count,Math.min(u.start+u.count,x.start+x.count));for(let F=N,c=C;F<c;F+=3){let L=o.getX(F),m=o.getX(F+1),A=o.getX(F+2);s=No(this,_,t,n,h,d,g,L,m,A),s&&(s.faceIndex=Math.floor(F/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let p=Math.max(0,x.start),v=Math.min(o.count,x.start+x.count);for(let u=p,_=v;u<_;u+=3){let N=o.getX(u),C=o.getX(u+1),F=o.getX(u+2);s=No(this,a,t,n,h,d,g,N,C,F),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let u=f[p],_=a[u.materialIndex],N=Math.max(u.start,x.start),C=Math.min(l.count,Math.min(u.start+u.count,x.start+x.count));for(let F=N,c=C;F<c;F+=3){let L=F,m=F+1,A=F+2;s=No(this,_,t,n,h,d,g,L,m,A),s&&(s.faceIndex=Math.floor(F/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let p=Math.max(0,x.start),v=Math.min(l.count,x.start+x.count);for(let u=p,_=v;u<_;u+=3){let N=u,C=u+1,F=u+2;s=No(this,a,t,n,h,d,g,N,C,F),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function ap(i,t,e,n,s,r,a,o){let l;if(t.side===Vn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ps,o),l===null)return null;Do.copy(o),Do.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Do);return h<e.near||h>e.far?null:{distance:h,point:Do.clone(),object:i}}function No(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,Ao),i.getVertexAttribute("position",l,Eo),i.getVertexAttribute("position",h,Co);let d=ap(i,t,e,n,Ao,Eo,Co,Gu);if(d){let g=new rt;fa.getBarycoord(Gu,Ao,Eo,Co,g),s&&(i.getVertexAttribute("uv",o,Ro),i.getVertexAttribute("uv",l,Po),i.getVertexAttribute("uv",h,Io),d.uv=new le().addScaledVector(Ro,g.x).addScaledVector(Po,g.y).addScaledVector(Io,g.z)),r&&(i.getVertexAttribute("uv1",o,Ro),i.getVertexAttribute("uv1",l,Po),i.getVertexAttribute("uv1",h,Io),d.uv1=new le().addScaledVector(Ro,g.x).addScaledVector(Po,g.y).addScaledVector(Io,g.z)),a&&(i.getVertexAttribute("normal",o,zu),i.getVertexAttribute("normal",l,ku),i.getVertexAttribute("normal",h,Vu),d.normal=new rt().addScaledVector(zu,g.x).addScaledVector(ku,g.y).addScaledVector(Vu,g.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new rt,materialIndex:0};fa.getNormal(Ao,Eo,Co,f.normal),d.face=f,d.barycoord=g}return d}var _a=class extends Cn{constructor(t=null,e=1,n=1,s,r,a,o,l,h=hn,d=hn,g,f){super(null,a,o,l,h,d,s,r,g,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xa=class extends fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xr=new Xe,Hu=new Xe,Uo=[],Wu=new Ii,op=new Xe,ra=new Ce,aa=new ss,ti=class extends Ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,op)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),Wu.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(Wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),aa.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(n),t.ray.intersectsSphere(aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),Hu.multiplyMatrices(n,xr),ra.matrixWorld=Hu,ra.raycast(t,Uo);for(let a=0,o=Uo.length;a<o;a++){let l=Uo[a];l.instanceId=r,l.object=this,e.push(l)}Uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _a(new Float32Array(s*this.count),s,this.count,Cl,Jn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hs=new ss,lp=new le(.5,.5),Fo=new rt,Ts=class{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,a=new hi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],d=r[4],g=r[5],f=r[6],x=r[7],p=r[8],v=r[9],u=r[10],_=r[11],N=r[12],C=r[13],F=r[14],c=r[15];if(s[0].setComponents(h-a,x-d,_-p,c-N).normalize(),s[1].setComponents(h+a,x+d,_+p,c+N).normalize(),s[2].setComponents(h+o,x+g,_+v,c+C).normalize(),s[3].setComponents(h-o,x-g,_-v,c-C).normalize(),n)s[4].setComponents(l,f,u,F).normalize(),s[5].setComponents(h-l,x-f,_-u,c-F).normalize();else if(s[4].setComponents(h-l,x-f,_-u,c-F).normalize(),e===jn)s[5].setComponents(h+l,x+f,_+u,c+F).normalize();else if(e===Tr)s[5].setComponents(l,f,u,F).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=lp.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fo.x=s.normal.x>0?t.max.x:t.min.x,Fo.y=s.normal.y>0?t.max.y:t.min.y,Fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xu=new Xe,rl=class i{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ts),n[s].setFromProjectionMatrix(Xu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var al=class extends Li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qu=new Xe,rh=new ga,Oo=new ss,Bo=new rt,Ir=class extends kn{constructor(t=new yn,e=new al){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,t.ray.intersectsSphere(Oo)===!1)return;qu.copy(s).invert(),rh.copy(t.ray).applyMatrix4(qu);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=n.index,g=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let p=f,v=x;p<v;p++){let u=h.getX(p);Bo.fromBufferAttribute(g,u),Yu(Bo,u,l,s,t,e,this)}}else{let f=Math.max(0,a.start),x=Math.min(g.count,a.start+a.count);for(let p=f,v=x;p<v;p++)Bo.fromBufferAttribute(g,p),Yu(Bo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yu(i,t,e,n,s,r,a){let o=rh.distanceSqToPoint(i);if(o<e){let l=new rt;rh.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var va=class extends Cn{constructor(t=[],e=ls,n,s,r,a,o,l,h,d){super(t,e,n,s,r,a,o,l,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ws=class extends Cn{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends Cn{constructor(t,e,n=ui,s,r,a,o=hn,l=hn,h,d=Ei,g=1){if(d!==Ei&&d!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:g};super(f,s,r,a,o,l,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ya=class extends rs{constructor(t,e=ui,n=ls,s,r,a=hn,o=hn,l,h=Ei){let d={width:t,height:t,depth:1},g=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,l,h),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ma=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Rn=class i extends yn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],d=[],g=[],f=0,x=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new an(h,3)),this.setAttribute("normal",new an(d,3)),this.setAttribute("uv",new an(g,2));function p(v,u,_,N,C,F,c,L,m,A,W){let U=F/m,Y=c/A,q=F/2,Z=c/2,K=L/2,H=m+1,ht=A+1,tt=0,gt=0,k=new rt;for(let $=0;$<ht;$++){let ct=$*Y-Z;for(let lt=0;lt<H;lt++){let wt=lt*U-q;k[v]=wt*N,k[u]=ct*C,k[_]=K,h.push(k.x,k.y,k.z),k[v]=0,k[u]=0,k[_]=L>0?1:-1,d.push(k.x,k.y,k.z),g.push(lt/m),g.push(1-$/A),tt+=1}}for(let $=0;$<A;$++)for(let ct=0;ct<m;ct++){let lt=f+ct+H*$,wt=f+ct+H*($+1),et=f+(ct+1)+H*($+1),_t=f+(ct+1)+H*$;l.push(lt,wt,_t),l.push(wt,et,_t),gt+=6}o.addGroup(x,gt,W),x+=gt,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Sa=class i extends yn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new rt,d=new le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let g=0,f=3;g<=e;g++,f+=3){let x=n+g/e*s;h.x=t*Math.cos(x),h.y=t*Math.sin(x),a.push(h.x,h.y,h.z),o.push(0,0,1),d.x=(a[f]/t+1)/2,d.y=(a[f+1]/t+1)/2,l.push(d.x,d.y)}for(let g=1;g<=e;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new an(a,3)),this.setAttribute("normal",new an(o,3)),this.setAttribute("uv",new an(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xs=class i extends yn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],g=[],f=[],x=[],p=0,v=[],u=n/2,_=0;N(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(d),this.setAttribute("position",new an(g,3)),this.setAttribute("normal",new an(f,3)),this.setAttribute("uv",new an(x,2));function N(){let F=new rt,c=new rt,L=0,m=(e-t)/n;for(let A=0;A<=r;A++){let W=[],U=A/r,Y=U*(e-t)+t;for(let q=0;q<=s;q++){let Z=q/s,K=Z*l+o,H=Math.sin(K),ht=Math.cos(K);c.x=Y*H,c.y=-U*n+u,c.z=Y*ht,g.push(c.x,c.y,c.z),F.set(H,m,ht).normalize(),f.push(F.x,F.y,F.z),x.push(Z,1-U),W.push(p++)}v.push(W)}for(let A=0;A<s;A++)for(let W=0;W<r;W++){let U=v[W][A],Y=v[W+1][A],q=v[W+1][A+1],Z=v[W][A+1];(t>0||W!==0)&&(d.push(U,Y,Z),L+=3),(e>0||W!==r-1)&&(d.push(Y,q,Z),L+=3)}h.addGroup(_,L,0),_+=L}function C(F){let c=p,L=new le,m=new rt,A=0,W=F===!0?t:e,U=F===!0?1:-1;for(let q=1;q<=s;q++)g.push(0,u*U,0),f.push(0,U,0),x.push(.5,.5),p++;let Y=p;for(let q=0;q<=s;q++){let K=q/s*l+o,H=Math.cos(K),ht=Math.sin(K);m.x=W*ht,m.y=u*U,m.z=W*H,g.push(m.x,m.y,m.z),f.push(0,U,0),L.x=H*.5+.5,L.y=ht*.5*U+.5,x.push(L.x,L.y),p++}for(let q=0;q<s;q++){let Z=c+q,K=Y+q;F===!0?d.push(K,K+1,Z):d.push(K+1,K,Z),A+=3}h.addGroup(_,A,F===!0?1:2),_+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Mn=class i extends yn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,d=l+1,g=t/o,f=e/l,x=[],p=[],v=[],u=[];for(let _=0;_<d;_++){let N=_*f-a;for(let C=0;C<h;C++){let F=C*g-r;p.push(F,-N,0),v.push(0,0,1),u.push(C/o),u.push(1-_/l)}}for(let _=0;_<l;_++)for(let N=0;N<o;N++){let C=N+h*_,F=N+h*(_+1),c=N+1+h*(_+1),L=N+1+h*_;x.push(C,F,L),x.push(F,c,L)}this.setIndex(x),this.setAttribute("position",new an(p,3)),this.setAttribute("normal",new an(v,3)),this.setAttribute("uv",new an(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ba=class i extends yn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],d=[],g=[],f=new rt,x=new rt,p=new rt;for(let v=0;v<=n;v++){let u=a+v/n*o;for(let _=0;_<=s;_++){let N=_/s*r;x.x=(t+e*Math.cos(u))*Math.cos(N),x.y=(t+e*Math.cos(u))*Math.sin(N),x.z=e*Math.sin(u),h.push(x.x,x.y,x.z),f.x=t*Math.cos(N),f.y=t*Math.sin(N),p.subVectors(x,f).normalize(),d.push(p.x,p.y,p.z),g.push(_/s),g.push(v/n)}}for(let v=1;v<=n;v++)for(let u=1;u<=s;u++){let _=(s+1)*v+u-1,N=(s+1)*(v-1)+u-1,C=(s+1)*(v-1)+u,F=(s+1)*v+u;l.push(_,N,F),l.push(N,C,F)}this.setIndex(l),this.setAttribute("position",new an(h,3)),this.setAttribute("normal",new an(d,3)),this.setAttribute("uv",new an(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Zu(s))s.isRenderTargetTexture?(ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Zu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Bn(i){let t={};for(let e=0;e<i.length;e++){let n=Js(i[e]);for(let s in n)t[s]=n[s]}return t}function Zu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var $s={clone:Js,merge:Bn},hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ol=class extends Ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},as=class extends Li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Di=class extends Li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ll=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hl=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ih:r=t,o=2*e-n;break;case sh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:a=t,l=2*n-e;break;case sh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,d=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,d=this._offsetPrev,g=this._offsetNext,f=this._weightPrev,x=this._weightNext,p=(n-e)/(s-e),v=p*p,u=v*p,_=-f*u+2*f*v-f*p,N=(1+f)*u+(-1.5-2*f)*v+(-.5+f)*p+1,C=(-1-x)*u+(1.5+x)*v+.5*p,F=x*u-x*v;for(let c=0;c!==o;++c)r[c]=_*a[d+c]+N*a[h+c]+C*a[l+c]+F*a[g+c];return r}},ul=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,d=(n-e)/(s-e),g=1-d;for(let f=0;f!==o;++f)r[f]=a[h+f]*g+a[l+f]*d;return r}},dl=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fl=class extends As{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,d=this.inTangents,g=this.outTangents;if(!d||!g){let p=(n-e)/(s-e),v=1-p;for(let u=0;u!==o;++u)r[u]=a[h+u]*v+a[l+u]*p;return r}let f=o*2,x=t-1;for(let p=0;p!==o;++p){let v=a[h+p],u=a[l+p],_=x*f+p*2,N=g[_],C=g[_+1],F=t*f+p*2,c=d[F],L=d[F+1],m=fp(n,e,N,c,s);r[p]=kd(m,v,C,L,u)}return r}};function kd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function dp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function fp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=kd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=dp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vr(e,this.TimeBufferType),this.values=vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vr(t.times,Array),values:vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),zo(t.settings)&&(n.settings={inTangents:vr(t.settings.inTangents,Array),outTangents:vr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case oa:e=this.InterpolantFactoryMethodDiscrete;break;case tl:e=this.InterpolantFactoryMethodLinear;break;case Ho:e=this.InterpolantFactoryMethodSmooth;break;case eh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ge("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Ho;case this.InterpolantFactoryMethodBezier:return eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;zo(this.settings)&&(Ju(this.settings.inTangents,t),Ju(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;zo(this.settings)&&($u(this.settings.inTangents,t),$u(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(me("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){me("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){me("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&zf(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){me("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],d=t[o+1];if(h!==d&&(o!==1||h!==t[0]))if(s)l=!0;else{let g=o*n,f=g-n,x=g+n;for(let p=0;p!==n;++p){let v=e[g+p];if(v!==e[f+p]||v!==e[x+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let g=o*n,f=a*n;for(let x=0;x!==n;++x)e[f+x]=e[g+x]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ju(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function $u(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=tl;var Es=class extends Zn{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=oa;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};pl.prototype.ValueTypeName="color";var ml=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="number";var gl=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let d=h+o;h!==d;h+=4)Ri.slerpFlat(r,0,a,h-o,a,h,l);return r}},wa=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends Zn{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=oa;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="vector";var Xo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ku(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ku(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ku(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var xl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,g){return h.push(d,g),this},this.removeHandler=function(d){let g=h.indexOf(d);return g!==-1&&h.splice(g,2),this},this.getHandler=function(d){for(let g=0,f=h.length;g<f;g+=2){let x=h[g],p=h[g+1];if(x.global&&(x.lastIndex=0),x.test(d))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vd=new xl,Lr=class{constructor(t){this.manager=t!==void 0?t:Vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=new WeakMap,vl=class extends Lr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Xo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let g=yr.get(a);g===void 0&&(g=[],yr.set(a,g)),g.push({onLoad:e,onError:s})}return a}let o=Ar("img");function l(){d(),e&&e(this);let g=yr.get(this)||[];for(let f=0;f<g.length;f++){let x=g[f];x.onLoad&&x.onLoad(this)}yr.delete(this),r.manager.itemEnd(t)}function h(g){d(),s&&s(g),Xo.remove(`image:${t}`);let f=yr.get(this)||[];for(let x=0;x<f.length;x++){let p=f[x];p.onError&&p.onError(g)}yr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ta=class extends Lr{constructor(t){super(t)}load(t,e,n,s){let r=new Cn,a=new vl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Aa=class extends kn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var th=new Xe,Qu=new rt,ju=new rt,yl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qu),ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ju),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(th,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===Tr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(th)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ko=new rt,Vo=new Ri,wi=new rt,Ea=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ko,Vo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Vo,wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ko,Vo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Vo,wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bs=new rt,td=new le,ed=new le,On=class extends Ea{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=el*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return el*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,td,ed),e.subVectors(ed,td)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ah=class extends yl{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}},Rs=class extends Aa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Dr=class extends Ea{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ca=class extends Aa{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Mr=-90,Sr=1,Nr=class extends kn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(Mr,Sr,t,e);s.layers=this.layers,this.add(s);let r=new On(Mr,Sr,t,e);r.layers=this.layers,this.add(r);let a=new On(Mr,Sr,t,e);a.layers=this.layers,this.add(a);let o=new On(Mr,Sr,t,e);o.layers=this.layers,this.add(o);let l=new On(Mr,Sr,t,e);l.layers=this.layers,this.add(l);let h=new On(Mr,Sr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,d]=this.children,g=t.getRenderTarget(),f=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(g,f,x),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ml=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ra=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=pp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function pp(){this._document.hidden===!1&&this.reset()}var Fh="\\[\\]\\.:\\/",mp=new RegExp("["+Fh+"]","g"),Oh="[^"+Fh+"]",gp="[^"+Fh.replace("\\.","")+"]",_p=/((?:WC+[\/:])*)/.source.replace("WC",Oh),xp=/(WCOD+)?/.source.replace("WCOD",gp),vp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),Mp=new RegExp("^"+_p+xp+vp+yp+"$"),Sp=["material","materials","bones","map"],Go=["__proto__","constructor","prototype"],oh=class{constructor(t,e,n){let s=n||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mp,"")}static parseTrackName(t){let e=Mp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Go.includes(n)||Go.includes(e.objectIndex)||Go.includes(s)||Go.includes(r)){me("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===h){h=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;me("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){me("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=oh;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gx=new Float32Array(1);var Hh=class Hh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Hh.prototype.isMatrix2=!0;var lh=Hh;function Bh(i,t,e,n){let s=bp(n);switch(e){case Eh:return i*t;case Cl:return i*t/s.components*s.byteLength;case Rl:return i*t/s.components*s.byteLength;case Ls:return i*t*2/s.components*s.byteLength;case Pl:return i*t*2/s.components*s.byteLength;case Ch:return i*t*3/s.components*s.byteLength;case di:return i*t*4/s.components*s.byteLength;case Il:return i*t*4/s.components*s.byteLength;case Da:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:case Ul:return Math.max(i,16)*Math.max(t,8)/4;case Ll:case Nl:return Math.max(i,8)*Math.max(t,8)/2;case Fl:case Ol:case zl:case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bl:case Oa:case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nc:case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ba:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bp(i){switch(i){case Gn:case bh:return{byteLength:1,components:1};case Or:case wh:case wn:return{byteLength:2,components:1};case Al:case El:return{byteLength:2,components:4};case ui:case Tl:case Jn:return{byteLength:4,components:1};case Th:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tp(i){let t=new WeakMap;function e(l,h){let d=l.array,g=l.usage,f=d.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,d,g),l.onUploadCallback();let p;if(d instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)p=i.HALF_FLOAT;else if(d instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)p=i.SHORT;else if(d instanceof Uint32Array)p=i.UNSIGNED_INT;else if(d instanceof Int32Array)p=i.INT;else if(d instanceof Int8Array)p=i.BYTE;else if(d instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:p,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,h,d){let g=h.array,f=h.updateRanges;if(i.bindBuffer(d,l),f.length===0)i.bufferSubData(d,0,g);else{f.sort(s);let x=0;for(let p=1;p<f.length;p++){let v=f[x],u=f[p];u.start<=v.start+v.count+1?v.count=Math.max(v.count,u.start+u.count-v.start):(++x,f[x]=u)}f.length=x+1;for(let p=0,v=f.length;p<v;p++){let u=f[p];i.bufferSubData(d,u.start*g.BYTES_PER_ELEMENT,g,u.start,u.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=t.get(l);(!g||g.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,h),d.version=l.version}}return{get:r,remove:a,update:o}}var Ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ep=`#ifdef USE_ALPHAHASH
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
#endif`,Cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Np=`#ifdef USE_BATCHING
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
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jp=`#define PI 3.141592653589793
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
} // validated`,$p=`vec3 transformedNormal = objectNormal;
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
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,em="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,_m=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,bm=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,wm=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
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
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,Jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ag=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Dg=`#define DISTANCE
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
}`,Ng=`#define DISTANCE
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Vg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,Hg=`#define MATCAP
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define NORMAL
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
}`,Yg=`#define PHONG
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
}`,Zg=`#define PHONG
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
}`,Jg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,Qg=`#define TOON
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
}`,jg=`uniform float size;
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,n0=`uniform vec3 color;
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
}`,i0=`uniform float rotation;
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
}`,s0=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:Ap,alphahash_pars_fragment:Ep,alphamap_fragment:Cp,alphamap_pars_fragment:Rp,alphatest_fragment:Pp,alphatest_pars_fragment:Ip,aomap_fragment:Lp,aomap_pars_fragment:Dp,batching_pars_vertex:Np,batching_vertex:Up,begin_vertex:Fp,beginnormal_vertex:Op,bsdfs:Bp,iridescence_fragment:zp,bumpmap_pars_fragment:kp,clipping_planes_fragment:Vp,clipping_planes_pars_fragment:Gp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Wp,color_fragment:Xp,color_pars_fragment:qp,color_pars_vertex:Yp,color_vertex:Zp,common:Jp,defaultnormal_vertex:$p,displacementmap_pars_vertex:Kp,displacementmap_vertex:Qp,emissivemap_fragment:jp,emissivemap_pars_fragment:tm,colorspace_fragment:em,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:am,envmap_physical_pars_fragment:_m,envmap_vertex:om,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:dm,lightmap_pars_fragment:fm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:xm,lights_toon_pars_fragment:vm,lights_phong_fragment:ym,lights_phong_pars_fragment:Mm,lights_physical_fragment:Sm,lights_physical_pars_fragment:bm,lights_fragment_begin:wm,lights_fragment_maps:Tm,lights_fragment_end:Am,lightprobes_pars_fragment:Em,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Im,map_fragment:Lm,map_pars_fragment:Dm,map_particle_fragment:Nm,map_particle_pars_fragment:Um,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Om,morphinstance_vertex:Bm,morphcolor_vertex:zm,morphnormal_vertex:km,morphtarget_pars_vertex:Vm,morphtarget_vertex:Gm,normal_fragment_begin:Hm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:qm,normal_vertex:Ym,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:Jm,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Km,iridescence_pars_fragment:Qm,opaque_fragment:jm,packing:tg,premultiplied_alpha_fragment:eg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:og,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:dg,skinning_vertex:fg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:_g,tonemapping_pars_fragment:xg,transmission_fragment:vg,transmission_pars_fragment:yg,uv_pars_fragment:Mg,uv_pars_vertex:Sg,uv_vertex:bg,worldpos_vertex:wg,background_vert:Tg,background_frag:Ag,backgroundCube_vert:Eg,backgroundCube_frag:Cg,cube_vert:Rg,cube_frag:Pg,depth_vert:Ig,depth_frag:Lg,distance_vert:Dg,distance_frag:Ng,equirect_vert:Ug,equirect_frag:Fg,linedashed_vert:Og,linedashed_frag:Bg,meshbasic_vert:zg,meshbasic_frag:kg,meshlambert_vert:Vg,meshlambert_frag:Gg,meshmatcap_vert:Hg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:qg,meshphong_vert:Yg,meshphong_frag:Zg,meshphysical_vert:Jg,meshphysical_frag:$g,meshtoon_vert:Kg,meshtoon_frag:Qg,points_vert:jg,points_frag:t0,shadow_vert:e0,shadow_frag:n0,sprite_vert:i0,sprite_frag:s0},Ha=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new va(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vn,blending:os});r.uniforms.tEquirect.value=e;let a=new Ce(s,r),o=e.minFilter;return e.minFilter===Ys&&(e.minFilter=vn),new Nr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},uc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Nr(1,10,null),this._boxMesh=new Ce(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ls||t.mapping===Is?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dc(i,t,e){return new Ha(i,{minFilter:Ys,generateMipmaps:t,type:wn,colorSpace:la,depthBuffer:e})}function kr(i,t,e){return new Ze({name:i,uniforms:t,vertexShader:Te.cube_vert,fragmentShader:e,side:Vn,blending:os,depthTest:!1,depthWrite:!1})}function Gd(i){return kr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hd(i){return kr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var r0=256,Wd=256,a0=512,qh=class{constructor(t){this._cubeMapGenerator=new uc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(lc(6/r),16),r0),o=Math.min(2*a,Wd),l=2/o,h=2/a,d=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=dc(a,!1,!1),n.texture.minFilter=vn);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=o0());let f=this._blurMaterial.uniforms;return f.envMap.value=g.texture,f.falloff.value=-.5/(d*d),f.level.value=Math.log2(g.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ls||t.mapping===Is?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(lc(s),Wd),a0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function o0(){return kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Yt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Bi={basic:{uniforms:Bn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Bn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Bn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Bn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Bn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Bn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Bn([Yt.points,Yt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Bn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Bn([Yt.common,Yt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Bn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Bn([Yt.sprite,Yt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distance:{uniforms:Bn([Yt.common,Yt.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distance_vert,fragmentShader:Te.distance_frag},shadow:{uniforms:Bn([Yt.lights,Yt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Bi.physical={uniforms:Bn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var cc={r:0,b:0,g:0},l0=new Xe,uf=new ye;uf.set(-1,0,0,0,1,0,0,0,1);function c0(i,t,e,n,s,r){let a=new ne(0),o=s===!0?0:1,l,h,d=null,g=0,f=null,x=new WeakMap,p=null;function v(c){let L=c.isScene===!0?c.background:null;if(L&&L.isTexture){let m=L.mapping;(m===ls||m===Is||m===Ia||m===La)&&c.backgroundBlurriness>0&&L.isPMREMTexture===!1?L=u(c):L=t.get(L)}return L}function u(c){let L=c.background,m=x.get(c);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},x.set(c,m));let A=c.backgroundBlurriness;if(m.texture!==L||m.version!==L.pmremVersion||m.blurriness!==A){let W=L.image;if(!(W&&(L.isCubeTexture===!0?W.length===6&&W.includes(void 0)===!1:W.height>0)))return null;p===null&&(p=new qh(i)),m.renderTarget=p.fromTexture(L,A,m.renderTarget),m.texture!==L&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),L.addEventListener("dispose",m.onTextureDispose),m.texture=L),m.version=L.pmremVersion,m.blurriness=A}return m.renderTarget.texture}function _(c){let L=!1,m=v(c);m===null?C(a,o):m&&m.isColor&&(C(m,1),L=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||L)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function N(c,L){let m=v(L);m&&m.isCubeTexture?(h===void 0&&(h=new Ce(new Rn(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Js(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,W,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(l0.makeRotationFromEuler(L.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(uf),h.material.toneMapped=Le.getTransfer(m.colorSpace)!==Ge,(d!==m||g!==m.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=m,g=m.version,f=i.toneMapping),h.layers.enableAll(),c.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ce(new Mn(2,2),new Ze({name:"BackgroundMaterial",uniforms:Js(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=Le.getTransfer(m.colorSpace)!==Ge,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(d!==m||g!==m.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=m,g=m.version,f=i.toneMapping),l.layers.enableAll(),c.unshift(l,l.geometry,l.material,0,0,null))}function C(c,L){c.getRGB(cc,Uh(i)),e.buffers.color.setClear(cc.r,cc.g,cc.b,L,r)}function F(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(c,L=1){a.set(c),o=L,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(c){o=c,C(a,o)},render:_,addToRenderList:N,dispose:F}}function h0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(Y,q,Z,K,H){let ht=!1,tt=g(Y,K,Z,q);r!==tt&&(r=tt,h(r.object)),ht=x(Y,K,Z,H),ht&&p(Y,K,Z,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(ht||a)&&(a=!1,F(Y,q,Z,K),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function h(Y){return i.bindVertexArray(Y)}function d(Y){return i.deleteVertexArray(Y)}function g(Y,q,Z,K){let H=K.wireframe===!0,ht=n[q.id];ht===void 0&&(ht={},n[q.id]=ht);let tt=Y.isInstancedMesh===!0?Y.id:0,gt=ht[tt];gt===void 0&&(gt={},ht[tt]=gt);let k=gt[Z.id];k===void 0&&(k={},gt[Z.id]=k);let $=k[H];return $===void 0&&($=f(l()),k[H]=$),$}function f(Y){let q=[],Z=[],K=[];for(let H=0;H<e;H++)q[H]=0,Z[H]=0,K[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:Z,attributeDivisors:K,object:Y,attributes:{},index:null}}function x(Y,q,Z,K){let H=r.attributes,ht=q.attributes,tt=0,gt=Z.getAttributes();for(let k in gt)if(gt[k].location>=0){let ct=H[k],lt=ht[k];if(lt===void 0&&(k==="instanceMatrix"&&Y.instanceMatrix&&(lt=Y.instanceMatrix),k==="instanceColor"&&Y.instanceColor&&(lt=Y.instanceColor)),ct===void 0||ct.attribute!==lt||lt&&ct.data!==lt.data)return!0;tt++}return r.attributesNum!==tt||r.index!==K}function p(Y,q,Z,K){let H={},ht=q.attributes,tt=0,gt=Z.getAttributes();for(let k in gt)if(gt[k].location>=0){let ct=ht[k];ct===void 0&&(k==="instanceMatrix"&&Y.instanceMatrix&&(ct=Y.instanceMatrix),k==="instanceColor"&&Y.instanceColor&&(ct=Y.instanceColor));let lt={};lt.attribute=ct,ct&&ct.data&&(lt.data=ct.data),H[k]=lt,tt++}r.attributes=H,r.attributesNum=tt,r.index=K}function v(){let Y=r.newAttributes;for(let q=0,Z=Y.length;q<Z;q++)Y[q]=0}function u(Y){_(Y,0)}function _(Y,q){let Z=r.newAttributes,K=r.enabledAttributes,H=r.attributeDivisors;Z[Y]=1,K[Y]===0&&(i.enableVertexAttribArray(Y),K[Y]=1),H[Y]!==q&&(i.vertexAttribDivisor(Y,q),H[Y]=q)}function N(){let Y=r.newAttributes,q=r.enabledAttributes;for(let Z=0,K=q.length;Z<K;Z++)q[Z]!==Y[Z]&&(i.disableVertexAttribArray(Z),q[Z]=0)}function C(Y,q,Z,K,H,ht,tt){tt===!0?i.vertexAttribIPointer(Y,q,Z,H,ht):i.vertexAttribPointer(Y,q,Z,K,H,ht)}function F(Y,q,Z,K){v();let H=K.attributes,ht=Z.getAttributes(),tt=q.defaultAttributeValues;for(let gt in ht){let k=ht[gt];if(k.location>=0){let $=H[gt];if($===void 0&&(gt==="instanceMatrix"&&Y.instanceMatrix&&($=Y.instanceMatrix),gt==="instanceColor"&&Y.instanceColor&&($=Y.instanceColor)),$!==void 0){let ct=$.normalized,lt=$.itemSize,wt=t.get($);if(wt===void 0)continue;let et=wt.buffer,_t=wt.type,Lt=wt.bytesPerElement,Jt=_t===i.INT||_t===i.UNSIGNED_INT||$.gpuType===Tl;if($.isInterleavedBufferAttribute){let Ct=$.data,jt=Ct.isInterleavedBuffer===!0?Ct.stride:Ct.itemSize,Oe=$.offset;if(Ct.isInstancedInterleavedBuffer||Ct.isInstancedBufferAttribute){for(let y=0;y<k.locationSize;y++)_(k.location+y,Ct.meshPerAttribute);Y.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let y=0;y<k.locationSize;y++)u(k.location+y);i.bindBuffer(i.ARRAY_BUFFER,et);for(let y=0;y<k.locationSize;y++)C(k.location+y,lt/k.locationSize,_t,ct,jt*Lt,(Oe+lt/k.locationSize*y)*Lt,Jt)}else{if($.isInstancedBufferAttribute){for(let Ct=0;Ct<k.locationSize;Ct++)_(k.location+Ct,$.meshPerAttribute);Y.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Ct=0;Ct<k.locationSize;Ct++)u(k.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Ct=0;Ct<k.locationSize;Ct++)C(k.location+Ct,lt/k.locationSize,_t,ct,lt*Lt,lt/k.locationSize*Ct*Lt,Jt)}}else if(tt!==void 0){let ct=tt[gt];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(k.location,ct);break;case 3:i.vertexAttrib3fv(k.location,ct);break;case 4:i.vertexAttrib4fv(k.location,ct);break;default:i.vertexAttrib1fv(k.location,ct)}}}}N()}function c(){W();for(let Y in n){let q=n[Y];for(let Z in q){let K=q[Z];for(let H in K){let ht=K[H];for(let tt in ht)d(ht[tt].object),delete ht[tt];delete K[H]}}delete n[Y]}}function L(Y){if(n[Y.id]===void 0)return;let q=n[Y.id];for(let Z in q){let K=q[Z];for(let H in K){let ht=K[H];for(let tt in ht)d(ht[tt].object),delete ht[tt];delete K[H]}}delete n[Y.id]}function m(Y){for(let q in n){let Z=n[q];for(let K in Z){let H=Z[K];if(H[Y.id]===void 0)continue;let ht=H[Y.id];for(let tt in ht)d(ht[tt].object),delete ht[tt];delete H[Y.id]}}}function A(Y){for(let q in n){let Z=n[q],K=Y.isInstancedMesh===!0?Y.id:0,H=Z[K];if(H!==void 0){for(let ht in H){let tt=H[ht];for(let gt in tt)d(tt[gt].object),delete tt[gt];delete H[ht]}delete Z[K],Object.keys(Z).length===0&&delete n[q]}}}function W(){U(),a=!0,r!==s&&(r=s,h(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:W,resetDefaultState:U,dispose:c,releaseStatesOfGeometry:L,releaseStatesOfObject:A,releaseStatesOfProgram:m,initAttributes:v,enableAttribute:u,disableUnusedAttributes:N}}function u0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let x=0;x<d;x++)f+=h[x];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==di&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let A=m===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Gn&&m!==Jn&&!A&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",d=l(h);d!==h&&(ge("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),N=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),F=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),c=i.getParameter(i.MAX_SAMPLES),L=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:u,maxAttributes:_,maxVertexUniforms:N,maxVaryings:C,maxFragmentUniforms:F,maxSamples:c,samples:L}}function f0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new hi,o=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,f){let x=g.length!==0||f||n!==0||s;return s=f,n=g.length,x},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,f){e=d(g,f,0)},this.setState=function(g,f,x){let p=g.clippingPlanes,v=g.clipIntersection,u=g.clipShadows,_=i.get(g);if(!s||p===null||p.length===0||r&&!u)r?d(null):h();else{let N=r?0:n,C=N*4,F=_.clippingState||null;l.value=F,F=d(p,f,C,x);for(let c=0;c!==C;++c)F[c]=e[c];_.clippingState=F,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=N}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(g,f,x,p){let v=g!==null?g.length:0,u=null;if(v!==0){if(u=l.value,p!==!0||u===null){let _=x+v*4,N=f.matrixWorldInverse;o.getNormalMatrix(N),(u===null||u.length<_)&&(u=new Float32Array(_));for(let C=0,F=x;C!==v;++C,F+=4)a.copy(g[C]).applyMatrix4(N,o),a.normal.toArray(u,F),u[F+3]=a.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,u}}var Xd=256,p0=3,m0=20,df=256,ff=16,g0=3,_0=new rt,x0=new ne,zr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=_0}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,f=l.autoClearColor,x=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(x0));let u=new Nr(n,s,d);return u.position.copy(o),u.update(l,t),l.autoClear=g,l.autoClearColor=f,l.autoClearDepth=x,l.autoClearStencil=p,t.background=v,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xd,lc(t))}_fromTexture(t,e){t.mapping===ls||t.mapping===Is?this._setSize(t.image.length===0?Xd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=dc(t,!1,!1),n=Math.log2(t)-p0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v0(),this._integrationMaterial=y0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ff);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-g0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(df*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=M0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function v0(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${df}u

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
	`)}function y0(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ff}},`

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
	`)}function M0(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m0}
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
	`)}function S0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,x=!1){return f==null?null:x?a(f):r(f)}function r(f){if(f&&f.isTexture){let x=f.mapping;if(x===Ia||x===La)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Ha(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",h),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let x=f.mapping,p=x===Ia||x===La,v=x===ls||x===Is;if(p||v){let u=e.get(f),_=u!==void 0?u.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return n===null&&(n=new zr(i)),u=p?n.fromEquirectangular(f,u):n.fromCubemap(f,u),u.texture.pmremVersion=f.pmremVersion,e.set(f,u),u.texture;if(u!==void 0)return u.texture;{let N=f.image;return p&&N&&N.height>0||v&&N&&l(N)?(n===null&&(n=new zr(i)),u=p?n.fromEquirectangular(f):n.fromCubemap(f),u.texture.pmremVersion=f.pmremVersion,e.set(f,u),f.addEventListener("dispose",d),u.texture):null}}}return f}function o(f,x){return x===Ia?f.mapping=ls:x===La&&(f.mapping=Is),f}function l(f){let x=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&x++;return x===p}function h(f){let x=f.target;x.removeEventListener("dispose",h);let p=t.get(x);p!==void 0&&(t.delete(x),p.dispose())}function d(f){let x=f.target;x.removeEventListener("dispose",d);let p=e.get(x);p!==void 0&&(e.delete(x),p.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function b0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ai("WebGLRenderer: "+n+" extension not supported."),s}}}function w0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let u in p.attributes)t.remove(p.attributes[u]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function d(p){let v=p.attributes;for(let u in v)t.update(v[u],i.ARRAY_BUFFER)}function g(p){let v=p.index,u=p.attributes.position,_=0;if(u===void 0)return;let N=v!==null?v.count:u.count-1,C=u.count>=65535?ma:pa,F=new C(Math.ceil(N/3)*6,1),c=F.array;if(v!==null){let m=v.array;_=v.version;for(let A=0,W=0;A<N;A+=3){let U=m[A+0],Y=m[A+1],q=m[A+2];c[W++]=U,c[W++]=Y,c[W++]=Y,c[W++]=q,c[W++]=q,c[W++]=U}}else{_=u.version;for(let m=0,A=0;m<N;m+=3){let W=m+0,U=m+1,Y=m+2;c[A++]=W,c[A++]=U,c[A++]=U,c[A++]=Y,c[A++]=Y,c[A++]=W}}F.version=_;let L=r.get(p);L&&t.remove(L),r.set(p,F)}function f(p){let v=r.get(p);if(v){let u=p.index;u!==null&&v.version<u.version&&g(p)}else g(p);return r.get(p)}function x(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:h,update:d,getWireframeAttribute:f,dispose:x}}function T0(i,t,e){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,f){i.drawElements(n,f,r,g*a),e.update(f,n,1)}function h(g,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,g*a,x),e.update(f,n,x))}function d(g,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,g,0,x);let v=0;for(let u=0;u<x;u++)v+=f[u];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=d}function A0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:me("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function E0(i,t,e){let n=new WeakMap,s=new Ye;function r(a,o,l){let h=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=d!==void 0?d.length:0,f=n.get(o);if(f===void 0||f.count!==g){let W=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",W)};f!==void 0&&f.texture.dispose();let x=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],N=o.morphAttributes.color||[],C=0;x===!0&&(C=1),p===!0&&(C=2),v===!0&&(C=3);let F=o.attributes.position.count*C,c=1;F>t.maxTextureSize&&(c=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);let L=new Float32Array(F*c*4*g),m=new ha(L,F,c,g);m.type=Jn,m.needsUpdate=!0;let A=C*4;for(let U=0;U<g;U++){let Y=u[U],q=_[U],Z=N[U],K=F*c*4*U;for(let H=0;H<Y.count;H++){let ht=H*A;x===!0&&(s.fromBufferAttribute(Y,H),L[K+ht+0]=s.x,L[K+ht+1]=s.y,L[K+ht+2]=s.z,L[K+ht+3]=0),p===!0&&(s.fromBufferAttribute(q,H),L[K+ht+4]=s.x,L[K+ht+5]=s.y,L[K+ht+6]=s.z,L[K+ht+7]=0),v===!0&&(s.fromBufferAttribute(Z,H),L[K+ht+8]=s.x,L[K+ht+9]=s.y,L[K+ht+10]=s.z,L[K+ht+11]=Z.itemSize===4?s.w:1)}}f={count:g,texture:m,size:new le(F,c)},n.set(o,f),o.addEventListener("dispose",W)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let v=0;v<h.length;v++)x+=h[v];let p=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function C0(i,t,e,n,s){let r=new WeakMap;function a(h){let d=s.render.frame,g=h.geometry,f=t.get(h,g);if(r.get(f)!==d&&(t.update(f),r.set(f,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==d&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let x=h.skeleton;r.get(x)!==d&&(x.update(),r.set(x,d))}return f}function o(){r=new WeakMap}function l(h){let d=h.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var R0={[ph]:"LINEAR_TONE_MAPPING",[mh]:"REINHARD_TONE_MAPPING",[gh]:"CINEON_TONE_MAPPING",[_h]:"ACES_FILMIC_TONE_MAPPING",[vh]:"AGX_TONE_MAPPING",[yh]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function P0(i,t,e,n,s,r){let a=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,d=new yn;d.setAttribute("position",new an([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new an([0,2,0,0,2,0],2));let g=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ce(d,g),x=new Dr(-1,1,1,-1,0,1),p=null,v=null,u=!1,_,N=null,C=[],F=!1,c=performance.now();this.setSize=function(L,m){a.setSize(L,m),o!==null&&o.setSize(L,m),l!==null&&l.setSize(L,m);for(let A=0;A<C.length;A++){let W=C[A];W.setSize&&W.setSize(L,m)}},this.setEffects=function(L){C=L,F=C.length>0&&C[0].isRenderPass===!0;let m=a.width,A=a.height;C.length>0&&o===null&&(o=new gn(m,A,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(m,A,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let W=s===!0&&C.some(U=>U.needsDepthTexture===!0);W!==(a.depthTexture!==null)&&(W===!0&&h===null&&(h=new rs(m,A),r===!0&&(h.format=Fi,h.type=Zs)),a.dispose(),a.depthTexture=W?h:null,a.resolveDepthBuffer=W,a.storeMultisampledDepthBuffer=W);for(let U=0;U<C.length;U++){let Y=C[U];Y.setSize&&Y.setSize(m,A),W&&Y.needsDepthTexture===!0&&Y.setDepthTexture&&Y.setDepthTexture(h)}},this.begin=function(L,m){if(u||L.toneMapping===Ui&&C.length===0)return!1;if(N=m,m!==null){let A=m.width,W=m.height;(a.width!==A||a.height!==W)&&this.setSize(A,W)}return F===!1&&L.setRenderTarget(a),_=L.toneMapping,L.toneMapping=Ui,!0},this.hasRenderPass=function(){return F},this.end=function(L){L.toneMapping=_,u=!0;let m=performance.now(),A=(m-c)/1e3;c=m;let W=a,U=o;for(let Y=0;Y<C.length;Y++){let q=C[Y];q.enabled!==!1&&(q.render(L,U,W,A),q.needsSwap!==!1&&(W=U,U=U===o?l:o))}if(p!==L.outputColorSpace||v!==L.toneMapping){p=L.outputColorSpace,v=L.toneMapping,g.defines={},Le.getTransfer(p)===Ge&&(g.defines.SRGB_TRANSFER="");let Y=R0[v];Y&&(g.defines[Y]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=W.texture,L.setRenderTarget(N),L.render(f,x),N=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),d.dispose(),g.dispose()}}var pf=new Cn,mf=new rs(1,1),gf=new ya(1),_f=new ha,xf=new sl,vf=new va,qd=[],Yd=[],Zd=new Float32Array(16),Jd=new Float32Array(9),$d=new Float32Array(4);function Vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qd[s];if(r===void 0&&(r=new Float32Array(s),qd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function An(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pc(i,t){let e=Yd[t];e===void 0&&(e=new Int32Array(t),Yd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function I0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2fv(this.addr,t),An(e,t)}}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Tn(e,t))return;i.uniform3fv(this.addr,t),An(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4fv(this.addr,t),An(e,t)}}function U0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;$d.set(n),i.uniformMatrix2fv(this.addr,!1,$d),An(e,n)}}function F0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;Jd.set(n),i.uniformMatrix3fv(this.addr,!1,Jd),An(e,n)}}function O0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;Zd.set(n),i.uniformMatrix4fv(this.addr,!1,Zd),An(e,n)}}function B0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2iv(this.addr,t),An(e,t)}}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3iv(this.addr,t),An(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4iv(this.addr,t),An(e,t)}}function G0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2uiv(this.addr,t),An(e,t)}}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3uiv(this.addr,t),An(e,t)}}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4uiv(this.addr,t),An(e,t)}}function mc(i){return i.version===0&&(i.compareFunction=Ih,i.needsUpdate=!0),i}function q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=mc(mf):r=pf,e.setTexture2D(t||r,s)}function Y0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xf,s)}function Z0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=mc(gf):r=vf,e.setTextureCube(t||r,s)}function J0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_f,s)}function $0(i){switch(i){case 5126:return I0;case 35664:return L0;case 35665:return D0;case 35666:return N0;case 35674:return U0;case 35675:return F0;case 35676:return O0;case 5124:case 35670:return B0;case 35667:case 35671:return z0;case 35668:case 35672:return k0;case 35669:case 35673:return V0;case 5125:return G0;case 36294:return H0;case 36295:return W0;case 36296:return X0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return J0}}function K0(i,t){i.uniform1fv(this.addr,t)}function Q0(i,t){let e=Vr(t,this.size,2);i.uniform2fv(this.addr,e)}function j0(i,t){let e=Vr(t,this.size,3);i.uniform3fv(this.addr,e)}function t_(i,t){let e=Vr(t,this.size,4);i.uniform4fv(this.addr,e)}function e_(i,t){let e=Vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function n_(i,t){let e=Vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function i_(i,t){let e=Vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function s_(i,t){i.uniform1iv(this.addr,t)}function r_(i,t){i.uniform2iv(this.addr,t)}function a_(i,t){i.uniform3iv(this.addr,t)}function o_(i,t){i.uniform4iv(this.addr,t)}function l_(i,t){i.uniform1uiv(this.addr,t)}function c_(i,t){i.uniform2uiv(this.addr,t)}function h_(i,t){i.uniform3uiv(this.addr,t)}function u_(i,t){i.uniform4uiv(this.addr,t)}function d_(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=mc(mf):a=pf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function f_(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xf,r[a])}function p_(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=mc(gf):a=vf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function m_(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_f,r[a])}function g_(i){switch(i){case 5126:return K0;case 35664:return Q0;case 35665:return j0;case 35666:return t_;case 35674:return e_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}var Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$0(e.type)}},Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g_(e.type)}},Jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function Kd(i,t){i.seq.push(t),i.map[t.id]=t}function __(i,t,e){let n=i.name,s=n.length;for(Wh.lastIndex=0;;){let r=Wh.exec(n),a=Wh.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Kd(e,h===void 0?new Yh(o,i,t):new Zh(o,i,t));break}else{let g=e.map[o];g===void 0&&(g=new Jh(o),Kd(e,g)),e=g}}}var Br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);__(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Qd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var x_=37297,v_=0;function y_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var jd=new ye;function M_(i){Le._getMatrix(jd,Le.workingColorSpace,i);let t=`mat3( ${jd.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(i)){case ca:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return ge("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+y_(i.getShaderSource(t),o)}else return r}function S_(i,t){let e=M_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var b_={[ph]:"Linear",[mh]:"Reinhard",[gh]:"Cineon",[_h]:"ACESFilmic",[vh]:"AgX",[yh]:"Neutral",[xh]:"Custom"};function w_(i,t){let e=b_[t];return e===void 0?(ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hc=new rt;function T_(){Le.getLuminanceCoefficients(hc);let i=hc.x.toFixed(4),t=hc.y.toFixed(4),e=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function E_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ga(i){return i!==""}function ef(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R_=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(i){return i.replace(R_,P_)}function P_(i,t){let e=Te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $h(e)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(i){return i.replace(I_,L_)}function L_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var D_={[Pa]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function N_(i){return D_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U_={[Is]:"ENVMAP_MODE_REFRACTION"};function F_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":U_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var O_={[bl]:"ENVMAP_BLENDING_MULTIPLY",[bd]:"ENVMAP_BLENDING_MIX",[wd]:"ENVMAP_BLENDING_ADD"};function B_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":O_[i.combine]||"ENVMAP_BLENDING_NONE"}function z_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=N_(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=F_(e),g=B_(e),f=A_(e),x=E_(r),p=s.createProgram(),v,u,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ga).join(`
`),v.length>0&&(v+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ga).join(`
`),u.length>0&&(u+=`
`)):(v=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),u=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Te.tonemapping_pars_fragment:"",e.toneMapping!==Ui?w_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,S_("linearToOutputTexel",e.outputColorSpace),T_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ga).join(`
`)),a=$h(a),a=ef(a,e),a=nf(a,e),o=$h(o),o=ef(o,e),o=nf(o,e),a=sf(a),o=sf(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,u=["#define varying in",e.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let N=_+v+a,C=_+u+o,F=Qd(s,s.VERTEX_SHADER,N),c=Qd(s,s.FRAGMENT_SHADER,C);s.attachShader(p,F),s.attachShader(p,c),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function L(U){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(p)||"",q=s.getShaderInfoLog(F)||"",Z=s.getShaderInfoLog(c)||"",K=Y.trim(),H=q.trim(),ht=Z.trim(),tt=!0,gt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,F,c);else{let k=tf(s,F,"vertex"),$=tf(s,c,"fragment");me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+K+`
`+k+`
`+$)}else K!==""?ge("WebGLProgram: Program Info Log:",K):(H===""||ht==="")&&(gt=!1);gt&&(U.diagnostics={runnable:tt,programLog:K,vertexShader:{log:H,prefix:v},fragmentShader:{log:ht,prefix:u}})}s.deleteShader(F),s.deleteShader(c),m=new Br(s,p),A=C_(s,p)}let m;this.getUniforms=function(){return m===void 0&&L(this),m};let A;this.getAttributes=function(){return A===void 0&&L(this),A};let W=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=s.getProgramParameter(p,x_)),W},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=v_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=F,this.fragmentShader=c,this}var k_=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qh(t),e.set(t,n)),n}},Qh=class{constructor(t){this.id=k_++,this.code=t,this.usedTimes=0}};function V_(i){return i===Ls||i===Oa||i===Ba}function G_(i,t,e,n,s,r){let a=new ua,o=new Kh,l=new Set,h=[],d=new Map,g=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,A,W,U,Y,q){let Z=U.fog,K=Y.geometry,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?U.environment:null,ht=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,tt=t.get(m.envMap||H,ht),gt=f[m.type],k=n.precision;m.precision!==null&&(k=n.getMaxPrecision(m.precision),k!==m.precision&&ge("WebGLProgram.getParameters:",m.precision,"not supported, using",k,"instead."));let $=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ct=$!==void 0?$.length:0,lt=0;K.morphAttributes.position!==void 0&&(lt=1),K.morphAttributes.normal!==void 0&&(lt=2),K.morphAttributes.color!==void 0&&(lt=3);let wt,et,_t,Lt;if(gt){let Vt=Bi[gt];wt=Vt.vertexShader,et=Vt.fragmentShader}else{wt=m.vertexShader,et=m.fragmentShader;let Vt=o.getVertexShaderStage(m),Me=o.getFragmentShaderStage(m);o.update(m,Vt,Me),_t=Vt.id,Lt=Me.id}let Jt=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),jt=Y.isInstancedMesh===!0,Oe=Y.isBatchedMesh===!0,y=!!m.map,O=!!m.matcap,w=!!tt,M=w&&tt.isPMREMTexture===!0,R=!!m.aoMap,T=!!m.lightMap,E=!!m.bumpMap&&m.wireframe===!1,P=!!m.normalMap,X=!!m.displacementMap,j=!!m.emissiveMap,G=!!m.metalnessMap,nt=!!m.roughnessMap,yt=m.anisotropy>0,z=m.clearcoat>0,Dt=m.diffuseRoughness>0,Wt=m.dispersion>0,pe=m.retroreflectivity>0,Rt=m.iridescence>0,Ie=m.sheen>0,ie=m.transmission>0,he=yt&&!!m.anisotropyMap,B=z&&!!m.clearcoatMap,b=z&&!!m.clearcoatNormalMap,at=z&&!!m.clearcoatRoughnessMap,bt=Dt&&!!m.diffuseRoughnessMap,mt=Rt&&!!m.iridescenceMap,Nt=Rt&&!!m.iridescenceThicknessMap,Ft=Ie&&!!m.sheenColorMap,pt=Ie&&!!m.sheenRoughnessMap,ft=!!m.specularMap,Bt=!!m.specularColorMap,Xt=!!m.specularIntensityMap,V=ie&&!!m.transmissionMap,dt=ie&&!!m.thicknessMap,Tt=!!m.gradientMap,It=!!m.alphaMap,zt=m.alphaTest>0,Gt=!!m.alphaHash,ue=!!m.extensions,St=Ui;m.toneMapped&&(Jt===null||Jt.isXRRenderTarget===!0)&&(St=i.toneMapping);let xe=M?tt.isCompressedCubeTexture?tt.image[0].mipmaps:tt.mipmaps:null,Kt={shaderID:gt,shaderType:m.type,shaderName:m.name,vertexShader:wt,fragmentShader:et,defines:m.defines,customVertexShaderID:_t,customFragmentShaderID:Lt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:k,batching:Oe,batchingColor:Oe&&Y._colorsTexture!==null,instancing:jt,instancingColor:jt&&Y.instanceColor!==null,instancingMorph:jt&&Y.morphTexture!==null,outputColorSpace:Jt===null?i.outputColorSpace:Jt.isXRRenderTarget===!0?Jt.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:y,matcap:O,envMap:w,envMapMode:w&&tt.mapping,envMapPMREM:M,envMapMaxLod:M?xe.length-1:null,envMapSize:M?xe[0].width:null,aoMap:R,lightMap:T,bumpMap:E,normalMap:P,displacementMap:X,emissiveMap:j,normalMapObjectSpace:P&&m.normalMapType===Ed,normalMapTangentSpace:P&&m.normalMapType===za,packedNormalMap:P&&m.normalMapType===za&&V_(m.normalMap.format),metalnessMap:G,roughnessMap:nt,anisotropy:yt,anisotropyMap:he,clearcoat:z,clearcoatMap:B,clearcoatNormalMap:b,clearcoatRoughnessMap:at,diffuseRoughness:Dt,diffuseRoughnessMap:bt,dispersion:Wt,retroreflection:pe,iridescence:Rt,iridescenceMap:mt,iridescenceThicknessMap:Nt,sheen:Ie,sheenColorMap:Ft,sheenRoughnessMap:pt,specularMap:ft,specularColorMap:Bt,specularIntensityMap:Xt,transmission:ie,transmissionMap:V,thicknessMap:dt,gradientMap:Tt,opaque:m.transparent===!1&&m.blending===Fr&&m.alphaToCoverage===!1,alphaMap:It,alphaTest:zt,alphaHash:Gt,combine:m.combine,mapUv:y&&x(m.map.channel),aoMapUv:R&&x(m.aoMap.channel),lightMapUv:T&&x(m.lightMap.channel),bumpMapUv:E&&x(m.bumpMap.channel),normalMapUv:P&&x(m.normalMap.channel),displacementMapUv:X&&x(m.displacementMap.channel),emissiveMapUv:j&&x(m.emissiveMap.channel),metalnessMapUv:G&&x(m.metalnessMap.channel),roughnessMapUv:nt&&x(m.roughnessMap.channel),anisotropyMapUv:he&&x(m.anisotropyMap.channel),clearcoatMapUv:B&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:b&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&x(m.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:pt&&x(m.sheenRoughnessMap.channel),specularMapUv:ft&&x(m.specularMap.channel),specularColorMapUv:Bt&&x(m.specularColorMap.channel),specularIntensityMapUv:Xt&&x(m.specularIntensityMap.channel),transmissionMapUv:V&&x(m.transmissionMap.channel),thicknessMapUv:dt&&x(m.thicknessMap.channel),alphaMapUv:It&&x(m.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(P||yt),vertexNormals:!!K.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!K.attributes.uv&&(y||It),fog:!!Z,useFog:m.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||K.attributes.normal===void 0&&P===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Ct,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:lt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:y&&m.map.isVideoTexture===!0&&Le.getTransfer(m.map.colorSpace)===Ge,decodeVideoTextureEmissive:j&&m.emissiveMap.isVideoTexture===!0&&Le.getTransfer(m.emissiveMap.colorSpace)===Ge,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===_n,flipSided:m.side===Vn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ue&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&m.extensions.multiDraw===!0||Oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function v(m){let A=[];if(m.shaderID?A.push(m.shaderID):(A.push(m.customVertexShaderID),A.push(m.customFragmentShaderID)),m.defines!==void 0)for(let W in m.defines)A.push(W),A.push(m.defines[W]);return m.isRawShaderMaterial===!1&&(u(A,m),_(A,m)),A.push(m.customProgramCacheKey),A.join()}function u(m,A){m.push(A.precision),m.push(A.outputColorSpace),m.push(A.envMapMode),m.push(A.envMapPMREM),m.push(A.envMapMaxLod),m.push(A.envMapSize),m.push(A.mapUv),m.push(A.alphaMapUv),m.push(A.lightMapUv),m.push(A.aoMapUv),m.push(A.bumpMapUv),m.push(A.normalMapUv),m.push(A.displacementMapUv),m.push(A.emissiveMapUv),m.push(A.metalnessMapUv),m.push(A.roughnessMapUv),m.push(A.anisotropyMapUv),m.push(A.clearcoatMapUv),m.push(A.clearcoatNormalMapUv),m.push(A.clearcoatRoughnessMapUv),m.push(A.diffuseRoughnessMapUv),m.push(A.iridescenceMapUv),m.push(A.iridescenceThicknessMapUv),m.push(A.sheenColorMapUv),m.push(A.sheenRoughnessMapUv),m.push(A.specularMapUv),m.push(A.specularColorMapUv),m.push(A.specularIntensityMapUv),m.push(A.transmissionMapUv),m.push(A.thicknessMapUv),m.push(A.combine),m.push(A.fogExp2),m.push(A.sizeAttenuation),m.push(A.morphTargetsCount),m.push(A.numSunLights),m.push(A.numDirLights),m.push(A.numPointLights),m.push(A.numSpotLights),m.push(A.numSpotLightMaps),m.push(A.numHemiLights),m.push(A.numRectAreaLights),m.push(A.numSunLightShadows),m.push(A.numDirLightShadows),m.push(A.numPointLightShadows),m.push(A.numSpotLightShadows),m.push(A.numSpotLightShadowsWithMaps),m.push(A.numLightProbeGrids),m.push(A.shadowMapType),m.push(A.toneMapping),m.push(A.numClippingPlanes),m.push(A.numClipIntersection),m.push(A.depthPacking)}function _(m,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function N(m){let A=f[m.type],W;if(A){let U=Bi[A];W=$s.clone(U.uniforms)}else W=m.uniforms;return W}function C(m,A){let W=d.get(A);return W!==void 0?++W.usedTimes:(W=new z_(i,A,m,s),h.push(W),d.set(A,W)),W}function F(m){if(--m.usedTimes===0){let A=h.indexOf(m);h[A]=h[h.length-1],h.pop(),d.delete(m.cacheKey),m.destroy()}}function c(m){o.remove(m)}function L(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:N,acquireProgram:C,releaseProgram:F,releaseShaderCache:c,programs:h,dispose:L}}function H_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function W_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function af(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function of(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let x=0;return f.isInstancedMesh&&(x+=2),f.isSkinnedMesh&&(x+=1),x}function o(f,x,p,v,u,_){let N=i[t];return N===void 0?(N={id:f.id,object:f,geometry:x,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:u,group:_},i[t]=N):(N.id=f.id,N.object=f,N.geometry=x,N.material=p,N.materialVariant=a(f),N.groupOrder=v,N.renderOrder=f.renderOrder,N.z=u,N.group=_),t++,N}function l(f,x,p,v,u,_,N){N.reversedDepth===!0&&(u=-u);let C=o(f,x,p,v,u,_);p.transmission>0?n.push(C):p.transparent===!0?s.push(C):e.push(C)}function h(f,x,p,v,u,_){let N=o(f,x,p,v,u,_);p.transmission>0?n.unshift(N):p.transparent===!0?s.unshift(N):e.unshift(N)}function d(f,x){e.length>1&&e.sort(f||W_),n.length>1&&n.sort(x||af),s.length>1&&s.sort(x||af)}function g(){for(let f=t,x=i.length;f<x;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:g,sort:d}}function X_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new of,i.set(n,[a])):s>=r.length?(a=new of,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function q_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new ne};break;case"SpotLight":e={position:new rt,direction:new rt,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return i[t.id]=e,e}}}function Y_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Z_=0;function J_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $_(i){let t=new q_,e=Y_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new rt,r=new Xe,a=new Xe;function o(h){let d=0,g=0,f=0,x=0,p=0,v=0,u=0,_=0,N=0,C=0,F=0,c=0,L=0,m=0,A=0,W=0;h.sort(J_);for(let Y=0,q=h.length;Y<q;Y++){let Z=h[Y],K=Z.color,H=Z.intensity,ht=Z.distance,tt=null;if(Z.shadow&&Z.shadow.map&&(Z.shadow.map.texture.format===Ls?tt=Z.shadow.map.texture:tt=Z.shadow.map.depthTexture||Z.shadow.map.texture),Z.isAmbientLight)d+=K.r*H,g+=K.g*H,f+=K.b*H;else if(Z.isSunLight){let gt=t.get(Z);if(gt.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){let k=Z.shadow,$=e.get(Z);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=tt;let ct=k.getViewportCount();for(let lt=0;lt<ct;lt++)n.sunShadowMatrix[v+lt]=k.getMatrix(lt),n.sunShadowCascade[v+lt]=k._cascadeData[lt];v+=ct,p++}n.sun[x]=gt,x++}else if(Z.isDirectionalLight){let gt=t.get(Z);if(gt.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){let k=Z.shadow,$=e.get(Z);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,n.directionalShadow[u]=$,n.directionalShadowMap[u]=tt,n.directionalShadowMatrix[u]=Z.shadow.matrix,c++}n.directional[u]=gt,u++}else if(Z.isSpotLight){let gt=t.get(Z);gt.position.setFromMatrixPosition(Z.matrixWorld),gt.color.copy(K).multiplyScalar(H),gt.distance=ht,gt.coneCos=Math.cos(Z.angle),gt.penumbraCos=Math.cos(Z.angle*(1-Z.penumbra)),gt.decay=Z.decay,n.spot[N]=gt;let k=Z.shadow;if(Z.map&&(n.spotLightMap[A]=Z.map,A++,k.updateMatrices(Z),Z.castShadow&&W++),n.spotLightMatrix[N]=k.matrix,Z.castShadow){let $=e.get(Z);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,n.spotShadow[N]=$,n.spotShadowMap[N]=tt,m++}N++}else if(Z.isRectAreaLight){let gt=t.get(Z);gt.color.copy(K).multiplyScalar(H),gt.halfWidth.set(Z.width*.5,0,0),gt.halfHeight.set(0,Z.height*.5,0),n.rectArea[C]=gt,C++}else if(Z.isPointLight){let gt=t.get(Z);if(gt.color.copy(Z.color).multiplyScalar(Z.intensity),gt.distance=Z.distance,gt.decay=Z.decay,Z.castShadow){let k=Z.shadow,$=e.get(Z);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,$.shadowCameraNear=k.camera.near,$.shadowCameraFar=k.camera.far,n.pointShadow[_]=$,n.pointShadowMap[_]=tt,n.pointShadowMatrix[_]=Z.shadow.matrix,L++}n.point[_]=gt,_++}else if(Z.isHemisphereLight){let gt=t.get(Z);gt.skyColor.copy(Z.color).multiplyScalar(H),gt.groundColor.copy(Z.groundColor).multiplyScalar(H),n.hemi[F]=gt,F++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=g,n.ambient[2]=f;let U=n.hash;(U.sunLength!==x||U.directionalLength!==u||U.pointLength!==_||U.spotLength!==N||U.rectAreaLength!==C||U.hemiLength!==F||U.numSunShadows!==p||U.numDirectionalShadows!==c||U.numPointShadows!==L||U.numSpotShadows!==m||U.numSpotMaps!==A)&&(n.sun.length=x,n.directional.length=u,n.spot.length=N,n.rectArea.length=C,n.point.length=_,n.hemi.length=F,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=c,n.directionalShadowMap.length=c,n.directionalShadowMatrix.length=c,n.pointShadow.length=L,n.pointShadowMap.length=L,n.pointShadowMatrix.length=L,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+A-W,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=W,U.sunLength=x,U.directionalLength=u,U.pointLength=_,U.spotLength=N,U.rectAreaLength=C,U.hemiLength=F,U.numSunShadows=p,U.numDirectionalShadows=c,U.numPointShadows=L,U.numSpotShadows=m,U.numSpotMaps=A,n.version=Z_++)}function l(h,d){let g=0,f=0,x=0,p=0,v=0,u=0,_=d.matrixWorldInverse;for(let N=0,C=h.length;N<C;N++){let F=h[N];if(F.isSunLight){let c=n.sun[g];c.direction.setFromMatrixPosition(F.matrixWorld),c.direction.transformDirection(_),g++}else if(F.isDirectionalLight){let c=n.directional[f];c.direction.setFromMatrixPosition(F.matrixWorld),s.setFromMatrixPosition(F.target.matrixWorld),c.direction.sub(s),c.direction.transformDirection(_),f++}else if(F.isSpotLight){let c=n.spot[p];c.position.setFromMatrixPosition(F.matrixWorld),c.position.applyMatrix4(_),c.direction.setFromMatrixPosition(F.matrixWorld),s.setFromMatrixPosition(F.target.matrixWorld),c.direction.sub(s),c.direction.transformDirection(_),p++}else if(F.isRectAreaLight){let c=n.rectArea[v];c.position.setFromMatrixPosition(F.matrixWorld),c.position.applyMatrix4(_),a.identity(),r.copy(F.matrixWorld),r.premultiply(_),a.extractRotation(r),c.halfWidth.set(F.width*.5,0,0),c.halfHeight.set(0,F.height*.5,0),c.halfWidth.applyMatrix4(a),c.halfHeight.applyMatrix4(a),v++}else if(F.isPointLight){let c=n.point[x];c.position.setFromMatrixPosition(F.matrixWorld),c.position.applyMatrix4(_),x++}else if(F.isHemisphereLight){let c=n.hemi[u];c.direction.setFromMatrixPosition(F.matrixWorld),c.direction.transformDirection(_),u++}}}return{setup:o,setupView:l,state:n}}function lf(i){let t=new $_(i),e=[],n=[],s=[];function r(g){d.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function o(g){n.push(g)}function l(){t.setup(e),s.sort((g,f)=>g.priority-f.priority||g.id-f.id)}function h(g){t.setupView(e,g)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function K_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new lf(i),t.set(s,[o])):r>=a.length?(o=new lf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Q_=`void main() {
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tx=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],ex=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],cf=new Xe,Va=new rt,Xh=new rt;function nx(i,t,e){let n=new Ts,s=new le,r=new le,a=new Ye,o=new ll,l=new cl,h={},d=e.maxTextureSize,g={[Ps]:Vn,[Vn]:Ps,[_n]:_n},f=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Q_,fragmentShader:j_}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let p=new yn;p.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ce(p,f),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pa;let _=this.type;this.render=function(L,m,A){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||L.length===0)return;this.type===sd&&(ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pa);let W=i.getRenderTarget(),U=i.getActiveCubeFace(),Y=i.getActiveMipmapLevel(),q=i.state;q.setBlending(os),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let Z=_!==this.type;Z&&m.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(H=>H.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,H=L.length;K<H;K++){let ht=L[K],tt=ht.shadow;if(tt===void 0){ge("WebGLShadowMap:",ht,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let gt=tt.getFrameExtents();s.multiply(gt),r.copy(tt.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/gt.x),s.x=r.x*gt.x,tt.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/gt.y),s.y=r.y*gt.y,tt.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=k,tt.map===null||Z===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===Ur){if(ht.isPointLight){ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new gn(s.x,s.y,{format:Ls,type:wn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),tt.map.texture.name=ht.name+".shadowMap",tt.map.depthTexture=new rs(s.x,s.y,Jn),tt.map.depthTexture.name=ht.name+".shadowMapDepth",tt.map.depthTexture.format=Ei,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=hn,tt.map.depthTexture.magFilter=hn}else ht.isPointLight?(tt.map=new Ha(s.x),tt.map.depthTexture=new ya(s.x,ui)):(tt.map=new gn(s.x,s.y),tt.map.depthTexture=new rs(s.x,s.y,ui)),tt.map.depthTexture.name=ht.name+".shadowMap",tt.map.depthTexture.format=Ei,this.type===Pa?(tt.map.depthTexture.compareFunction=k?Ph:Rh,tt.map.depthTexture.minFilter=vn,tt.map.depthTexture.magFilter=vn):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=hn,tt.map.depthTexture.magFilter=hn);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==s.x||tt.map.height!==s.y)&&tt.map.setSize(s.x,s.y);let $=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();ht.isPointLight!==!0&&tt.updateMatrices(ht,A);let ct=(tt.camera.layers.mask&4294967294)!==0?tt.camera.layers:A.layers;for(let lt=0;lt<$;lt++){let wt=tt.getCamera(lt);if(ht.isPointLight){let et=tt.camera,_t=tt.matrix,Lt=ht.distance||et.far;Lt!==et.far&&(et.far=Lt,et.updateProjectionMatrix()),Va.setFromMatrixPosition(ht.matrixWorld),et.position.copy(Va),Xh.copy(et.position),Xh.add(tx[lt]),et.up.copy(ex[lt]),et.lookAt(Xh),et.updateMatrixWorld(),_t.makeTranslation(-Va.x,-Va.y,-Va.z),cf.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(cf,et.coordinateSystem,et.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)i.setRenderTarget(tt.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(tt.map),i.clear());let et=tt.getViewport(lt);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),q.viewport(a)}n=tt.getFrustum(lt),F(m,A,wt,ht,ct,this.type)}tt.isPointLightShadow!==!0&&this.type===Ur&&N(tt,A),tt.needsUpdate=!1}_=this.type,u.needsUpdate=!1,i.setRenderTarget(W,U,Y)};function N(L,m){let A=t.update(v);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,x.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),L.mapPass===null?L.mapPass=new gn(s.x,s.y,{format:Ls,type:wn}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),f.uniforms.shadow_pass.value=L.map.depthTexture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(m,null,A,f,v,null),x.uniforms.shadow_pass.value=L.mapPass.texture,x.uniforms.resolution.value.set(L.map.width,L.map.height),x.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(m,null,A,x,v,null)}function C(L,m,A,W){let U=null,Y=A.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(Y!==void 0)U=Y;else if(U=A.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let q=U.uuid,Z=m.uuid,K=h[q];K===void 0&&(K={},h[q]=K);let H=K[Z];H===void 0&&(H=U.clone(),K[Z]=H,m.addEventListener("dispose",c)),U=H}if(U.visible=m.visible,U.wireframe=m.wireframe,W===Ur?U.side=m.shadowSide!==null?m.shadowSide:m.side:U.side=m.shadowSide!==null?m.shadowSide:g[m.side],U.alphaMap=m.alphaMap,U.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,U.map=m.map,U.clipShadows=m.clipShadows,U.clippingPlanes=m.clippingPlanes,U.clipIntersection=m.clipIntersection,U.displacementMap=m.displacementMap,U.displacementScale=m.displacementScale,U.displacementBias=m.displacementBias,U.wireframeLinewidth=m.wireframeLinewidth,U.linewidth=m.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let q=i.properties.get(U);q.light=A}return U}function F(L,m,A,W,U,Y){if(L.visible===!1)return;if(L.layers.test(U)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&Y===Ur)&&(!L.frustumCulled||L.intersectsFrustum(n))){L.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,L.matrixWorld);let K=t.update(L),H=L.material;if(Array.isArray(H)){let ht=K.groups;for(let tt=0,gt=ht.length;tt<gt;tt++){let k=ht[tt],$=H[k.materialIndex];if($&&$.visible){let ct=C(L,$,W,Y);L.onBeforeShadow(i,L,m,A,K,ct,k),i.renderBufferDirect(A,null,K,ct,L,k),L.onAfterShadow(i,L,m,A,K,ct,k)}}}else if(H.visible){let ht=C(L,H,W,Y);L.onBeforeShadow(i,L,m,A,K,ht,null),i.renderBufferDirect(A,null,K,ht,L,null),L.onAfterShadow(i,L,m,A,K,ht,null)}}let Z=L.children;for(let K=0,H=Z.length;K<H;K++)F(Z[K],m,A,W,U,Y)}function c(L){L.target.removeEventListener("dispose",c);for(let A in h){let W=h[A],U=L.target.uuid;U in W&&(W[U].dispose(),delete W[U])}}}function ix(i,t){function e(){let V=!1,dt=new Ye,Tt=null,It=new Ye(0,0,0,0);return{setMask:function(zt){Tt!==zt&&!V&&(i.colorMask(zt,zt,zt,zt),Tt=zt)},setLocked:function(zt){V=zt},setClear:function(zt,Gt,ue,St,xe){xe===!0&&(zt*=St,Gt*=St,ue*=St),dt.set(zt,Gt,ue,St),It.equals(dt)===!1&&(i.clearColor(zt,Gt,ue,St),It.copy(dt))},reset:function(){V=!1,Tt=null,It.set(-1,0,0,0)}}}function n(){let V=!1,dt=!1,Tt=null,It=null,zt=null;return{setReversed:function(Gt){if(dt!==Gt){let ue=t.get("EXT_clip_control");Gt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),dt=Gt;let St=zt;zt=null,this.setClear(St)}},getReversed:function(){return dt},setTest:function(Gt){Gt?Ct(i.DEPTH_TEST):jt(i.DEPTH_TEST)},setMask:function(Gt){Tt!==Gt&&!V&&(i.depthMask(Gt),Tt=Gt)},setFunc:function(Gt){if(dt&&(Gt=Bd[Gt]),It!==Gt){switch(Gt){case qo:i.depthFunc(i.NEVER);break;case Yo:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case Ko:i.depthFunc(i.GREATER);break;case Qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=Gt}},setLocked:function(Gt){V=Gt},setClear:function(Gt){zt!==Gt&&(zt=Gt,dt&&(Gt=1-Gt),i.clearDepth(Gt))},reset:function(){V=!1,Tt=null,It=null,zt=null,dt=!1}}}function s(){let V=!1,dt=null,Tt=null,It=null,zt=null,Gt=null,ue=null,St=null,xe=null;return{setTest:function(Kt){V||(Kt?Ct(i.STENCIL_TEST):jt(i.STENCIL_TEST))},setMask:function(Kt){dt!==Kt&&!V&&(i.stencilMask(Kt),dt=Kt)},setFunc:function(Kt,Vt,Me){(Tt!==Kt||It!==Vt||zt!==Me)&&(i.stencilFunc(Kt,Vt,Me),Tt=Kt,It=Vt,zt=Me)},setOp:function(Kt,Vt,Me){(Gt!==Kt||ue!==Vt||St!==Me)&&(i.stencilOp(Kt,Vt,Me),Gt=Kt,ue=Vt,St=Me)},setLocked:function(Kt){V=Kt},setClear:function(Kt){xe!==Kt&&(i.clearStencil(Kt),xe=Kt)},reset:function(){V=!1,dt=null,Tt=null,It=null,zt=null,Gt=null,ue=null,St=null,xe=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,d={},g={},f={},x=new WeakMap,p=[],v=null,u=!1,_=null,N=null,C=null,F=null,c=null,L=null,m=null,A=new ne(0,0,0),W=0,U=!1,Y=null,q=null,Z=null,K=null,H=null,ht=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,gt=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(k)[1]),tt=gt>=1):k.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),tt=gt>=2);let $=null,ct={},lt=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),et=new Ye().fromArray(lt),_t=new Ye().fromArray(wt);function Lt(V,dt,Tt,It){let zt=new Uint8Array(4),Gt=i.createTexture();i.bindTexture(V,Gt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ue=0;ue<Tt;ue++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(dt+ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Gt}let Jt={};Jt[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Jt[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Jt[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Jt[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ct(i.DEPTH_TEST),a.setFunc(wr),P(!1),X(ch),Ct(i.CULL_FACE),T(os);function Ct(V){d[V]!==!0&&(i.enable(V),d[V]=!0)}function jt(V){d[V]!==!1&&(i.disable(V),d[V]=!1)}function Oe(V,dt){return V===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===dt&&f[i.READ_FRAMEBUFFER]===dt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,dt),f[i.DRAW_FRAMEBUFFER]=dt,f[i.READ_FRAMEBUFFER]=dt,!0):f[V]===dt?!1:(i.bindFramebuffer(V,dt),f[V]=dt,!0)}function y(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),f[V]||null}function O(V,dt){let Tt=p,It=!1;if(V){Tt=x.get(dt),Tt===void 0&&(Tt=[],x.set(dt,Tt));let zt=V.textures;if(Tt.length!==zt.length||Tt[0]!==i.COLOR_ATTACHMENT0){for(let Gt=0,ue=zt.length;Gt<ue;Gt++)Tt[Gt]=i.COLOR_ATTACHMENT0+Gt;Tt.length=zt.length,It=!0}}else Tt[0]!==i.BACK&&(Tt[0]=i.BACK,It=!0);It&&i.drawBuffers(Tt)}function w(V){return v!==V?(i.useProgram(V),v=V,!0):!1}let M={[qs]:i.FUNC_ADD,[ad]:i.FUNC_SUBTRACT,[od]:i.FUNC_REVERSE_SUBTRACT};M[ld]=i.MIN,M[cd]=i.MAX;let R={[hd]:i.ZERO,[ud]:i.ONE,[dd]:i.SRC_COLOR,[dh]:i.SRC_ALPHA,[xd]:i.SRC_ALPHA_SATURATE,[gd]:i.DST_COLOR,[pd]:i.DST_ALPHA,[fd]:i.ONE_MINUS_SRC_COLOR,[fh]:i.ONE_MINUS_SRC_ALPHA,[_d]:i.ONE_MINUS_DST_COLOR,[md]:i.ONE_MINUS_DST_ALPHA,[vd]:i.CONSTANT_COLOR,[yd]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[Sd]:i.ONE_MINUS_CONSTANT_ALPHA};function T(V,dt,Tt,It,zt,Gt,ue,St,xe,Kt){if(V===os){u===!0&&(jt(i.BLEND),u=!1);return}if(u===!1&&(Ct(i.BLEND),u=!0),V!==rd){if(V!==_||Kt!==U){if((N!==qs||c!==qs)&&(i.blendEquation(i.FUNC_ADD),N=qs,c=qs),Kt)switch(V){case Fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFunc(i.ONE,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:me("WebGLState: Invalid blending: ",V);break}else switch(V){case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hh:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",V);break}C=null,F=null,L=null,m=null,A.set(0,0,0),W=0,_=V,U=Kt}return}zt=zt||dt,Gt=Gt||Tt,ue=ue||It,(dt!==N||zt!==c)&&(i.blendEquationSeparate(M[dt],M[zt]),N=dt,c=zt),(Tt!==C||It!==F||Gt!==L||ue!==m)&&(i.blendFuncSeparate(R[Tt],R[It],R[Gt],R[ue]),C=Tt,F=It,L=Gt,m=ue),(St.equals(A)===!1||xe!==W)&&(i.blendColor(St.r,St.g,St.b,xe),A.copy(St),W=xe),_=V,U=!1}function E(V,dt){V.side===_n?jt(i.CULL_FACE):Ct(i.CULL_FACE);let Tt=V.side===Vn;dt&&(Tt=!Tt),P(Tt),V.blending===Fr&&V.transparent===!1?T(os):T(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let It=V.stencilWrite;o.setTest(It),It&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),G(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Ct(i.SAMPLE_ALPHA_TO_COVERAGE):jt(i.SAMPLE_ALPHA_TO_COVERAGE)}function P(V){Y!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),Y=V)}function X(V){V!==nd?(Ct(i.CULL_FACE),V!==q&&(V===ch?i.cullFace(i.BACK):V===id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):jt(i.CULL_FACE),q=V}function j(V){V!==Z&&(tt&&i.lineWidth(V),Z=V)}function G(V,dt,Tt){V?(Ct(i.POLYGON_OFFSET_FILL),(K!==dt||H!==Tt)&&(K=dt,H=Tt,a.getReversed()&&(dt=-dt,Tt=-Tt),i.polygonOffset(dt,Tt))):jt(i.POLYGON_OFFSET_FILL)}function nt(V){V?Ct(i.SCISSOR_TEST):jt(i.SCISSOR_TEST)}function yt(V){V===void 0&&(V=i.TEXTURE0+ht-1),$!==V&&(i.activeTexture(V),$=V)}function z(V,dt,Tt){Tt===void 0&&($===null?Tt=i.TEXTURE0+ht-1:Tt=$);let It=ct[Tt];It===void 0&&(It={type:void 0,texture:void 0},ct[Tt]=It),(It.type!==V||It.texture!==dt)&&($!==Tt&&(i.activeTexture(Tt),$=Tt),i.bindTexture(V,dt||Jt[V]),It.type=V,It.texture=dt)}function Dt(){let V=ct[$];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Wt(){try{i.compressedTexImage2D(...arguments)}catch(V){me("WebGLState:",V)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(V){me("WebGLState:",V)}}function Rt(){try{i.texSubImage2D(...arguments)}catch(V){me("WebGLState:",V)}}function Ie(){try{i.texSubImage3D(...arguments)}catch(V){me("WebGLState:",V)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(V){me("WebGLState:",V)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(V){me("WebGLState:",V)}}function B(){try{i.texStorage2D(...arguments)}catch(V){me("WebGLState:",V)}}function b(){try{i.texStorage3D(...arguments)}catch(V){me("WebGLState:",V)}}function at(){try{i.texImage2D(...arguments)}catch(V){me("WebGLState:",V)}}function bt(){try{i.texImage3D(...arguments)}catch(V){me("WebGLState:",V)}}function mt(V){return g[V]!==void 0?g[V]:i.getParameter(V)}function Nt(V,dt){g[V]!==dt&&(i.pixelStorei(V,dt),g[V]=dt)}function Ft(V){et.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),et.copy(V))}function pt(V){_t.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),_t.copy(V))}function ft(V,dt){let Tt=h.get(dt);Tt===void 0&&(Tt=new WeakMap,h.set(dt,Tt));let It=Tt.get(V);It===void 0&&(It=i.getUniformBlockIndex(dt,V.name),i.uniformBlockBinding(dt,It,It),Tt.set(V,It))}function Bt(V,dt,Tt){let zt=h.get(dt).get(V);l[zt]!==Tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,zt,Tt),l[zt]=Tt)}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},g={},$=null,ct={},f={},l={},x=new WeakMap,p=[],v=null,u=!1,_=null,N=null,C=null,F=null,c=null,L=null,m=null,A=new ne(0,0,0),W=0,U=!1,Y=null,q=null,Z=null,K=null,H=null,et.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ct,disable:jt,bindFramebuffer:Oe,getBoundFramebuffer:y,drawBuffers:O,useProgram:w,setBlending:T,setMaterial:E,setFlipSided:P,setCullFace:X,setLineWidth:j,setPolygonOffset:G,setScissorTest:nt,activeTexture:yt,bindTexture:z,unbindTexture:Dt,compressedTexImage2D:Wt,compressedTexImage3D:pe,texImage2D:at,texImage3D:bt,pixelStorei:Nt,getParameter:mt,updateUBOMapping:ft,uniformBlockBinding:Bt,texStorage2D:B,texStorage3D:b,texSubImage2D:Rt,texSubImage3D:Ie,compressedTexSubImage2D:ie,compressedTexSubImage3D:he,scissor:Ft,viewport:pt,reset:Xt}}function sx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new le,d=new WeakMap,g=new Set,f,x=new WeakMap,p=new Set,v=new FinalizationRegistry(B=>p.delete(B)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(B,b){return u?new OffscreenCanvas(B,b):Ar("canvas")}function N(B,b,at){let bt=1,mt=he(B);if((mt.width>at||mt.height>at)&&(bt=at/Math.max(mt.width,mt.height)),bt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Nt=Math.floor(bt*mt.width),Ft=Math.floor(bt*mt.height);f===void 0&&(f=_(Nt,Ft));let pt=b?_(Nt,Ft):f;return pt.width=Nt,pt.height=Ft,pt.getContext("2d").drawImage(B,0,0,Nt,Ft),ge("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Nt+"x"+Ft+")."),pt}else return"data"in B&&ge("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),B;return B}function C(B){return B.type===Jn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function F(B){i.generateMipmap(B)}function c(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function L(B,b,at,bt,mt,Nt=!1){if(B!==null){if(i[B]!==void 0)return i[B];ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Ft;bt&&(Ft=t.get("EXT_texture_norm16"),Ft||ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=b;if(b===i.RED&&(at===i.FLOAT&&(pt=i.R32F),at===i.HALF_FLOAT&&(pt=i.R16F),at===i.UNSIGNED_BYTE&&(pt=i.R8),at===i.UNSIGNED_SHORT&&Ft&&(pt=Ft.R16_EXT),at===i.SHORT&&Ft&&(pt=Ft.R16_SNORM_EXT)),b===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(pt=i.R8UI),at===i.UNSIGNED_SHORT&&(pt=i.R16UI),at===i.UNSIGNED_INT&&(pt=i.R32UI),at===i.BYTE&&(pt=i.R8I),at===i.SHORT&&(pt=i.R16I),at===i.INT&&(pt=i.R32I)),b===i.RG&&(at===i.FLOAT&&(pt=i.RG32F),at===i.HALF_FLOAT&&(pt=i.RG16F),at===i.UNSIGNED_BYTE&&(pt=i.RG8),at===i.UNSIGNED_SHORT&&Ft&&(pt=Ft.RG16_EXT),at===i.SHORT&&Ft&&(pt=Ft.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(pt=i.RG8UI),at===i.UNSIGNED_SHORT&&(pt=i.RG16UI),at===i.UNSIGNED_INT&&(pt=i.RG32UI),at===i.BYTE&&(pt=i.RG8I),at===i.SHORT&&(pt=i.RG16I),at===i.INT&&(pt=i.RG32I)),b===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),at===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),at===i.UNSIGNED_INT&&(pt=i.RGB32UI),at===i.BYTE&&(pt=i.RGB8I),at===i.SHORT&&(pt=i.RGB16I),at===i.INT&&(pt=i.RGB32I)),b===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),at===i.UNSIGNED_INT&&(pt=i.RGBA32UI),at===i.BYTE&&(pt=i.RGBA8I),at===i.SHORT&&(pt=i.RGBA16I),at===i.INT&&(pt=i.RGBA32I)),b===i.RGB&&(at===i.UNSIGNED_SHORT&&Ft&&(pt=Ft.RGB16_EXT),at===i.SHORT&&Ft&&(pt=Ft.RGB16_SNORM_EXT),at===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(pt=i.R11F_G11F_B10F)),b===i.RGBA){let ft=Nt?ca:Le.getTransfer(mt);at===i.FLOAT&&(pt=i.RGBA32F),at===i.HALF_FLOAT&&(pt=i.RGBA16F),at===i.UNSIGNED_BYTE&&(pt=ft===Ge?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT&&Ft&&(pt=Ft.RGBA16_EXT),at===i.SHORT&&Ft&&(pt=Ft.RGBA16_SNORM_EXT),at===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function m(B,b){let at;return B?b===null||b===ui||b===Zs?at=i.DEPTH24_STENCIL8:b===Jn?at=i.DEPTH32F_STENCIL8:b===Or&&(at=i.DEPTH24_STENCIL8,ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ui||b===Zs?at=i.DEPTH_COMPONENT24:b===Jn?at=i.DEPTH_COMPONENT32F:b===Or&&(at=i.DEPTH_COMPONENT16),at}function A(B,b){return C(B)===!0||B.isFramebufferTexture&&B.minFilter!==hn&&B.minFilter!==vn?Math.log2(Math.max(b.width,b.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?b.mipmaps.length:1}function W(B){let b=new WeakRef(B);n.get(B).__ref=b,p.add(b),v.register(B,b,b)}function U(B){let b=n.get(B).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function Y(B){Z(B.target)}function q(B){K(B.target)}function Z(B){B.removeEventListener("dispose",Y),U(B),ht(B),B.isVideoTexture&&d.delete(B),B.isHTMLTexture&&g.delete(B)}function K(B){B.removeEventListener("dispose",q),U(B),gt(B)}function H(){for(let B of p){let b=B.deref();b!==void 0&&(b.isRenderTarget===!0?K(b):Z(b))}p.clear(),g.clear()}function ht(B){let b=n.get(B);if(b.__webglInit===void 0)return;let at=B.source,bt=x.get(at);if(bt){let mt=bt[b.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&tt(B),Object.keys(bt).length===0&&x.delete(at)}n.remove(B)}function tt(B){let b=n.get(B);i.deleteTexture(b.__webglTexture);let at=B.source,bt=x.get(at);delete bt[b.__cacheKey],a.memory.textures--}function gt(B){let b=n.get(B);b.__depthDisposeCallback&&b.__depthDisposeCallback();let at=B.depthTexture;if(at&&at.renderTarget===B&&Z(at),B.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(b.__webglFramebuffer[mt]))for(let Nt=0;Nt<b.__webglFramebuffer[mt].length;Nt++)i.deleteFramebuffer(b.__webglFramebuffer[mt][Nt]);else i.deleteFramebuffer(b.__webglFramebuffer[mt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[mt])}else{if(Array.isArray(b.__webglFramebuffer))for(let mt=0;mt<b.__webglFramebuffer.length;mt++)i.deleteFramebuffer(b.__webglFramebuffer[mt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let mt=0;mt<b.__webglColorRenderbuffer.length;mt++)b.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[mt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let bt=B.textures;for(let mt=0,Nt=bt.length;mt<Nt;mt++){let Ft=n.get(bt[mt]);Ft.__webglTexture&&(i.deleteTexture(Ft.__webglTexture),a.memory.textures--),n.remove(bt[mt])}n.remove(B)}let k=0;function $(){k=0}function ct(){return k}function lt(B){k=B}function wt(){let B=k;return B>=s.maxTextures&&ge("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,B}function et(B){let b=[];return b.push(B.wrapS),b.push(B.wrapT),b.push(B.wrapR||0),b.push(B.magFilter),b.push(B.minFilter),b.push(B.anisotropy),b.push(B.internalFormat),b.push(B.format),b.push(B.type),b.push(B.generateMipmaps),b.push(B.mipmapsAutoUpdate),b.push(B.premultiplyAlpha),b.push(B.flipY),b.push(B.unpackAlignment),b.push(B.colorSpace),b.join()}function _t(B,b){let at=n.get(B);if(B.isVideoTexture&&Ie(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&at.__version!==B.version){let bt=B.image;if(bt===null)ge("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)ge("WebGLRenderer: Texture marked for update but image is incomplete");else{T(at,B,b);return}}else B.isExternalTexture&&(at.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+b)}function Lt(B,b){let at=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&at.__version!==B.version){T(at,B,b);return}else B.isExternalTexture&&(at.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+b)}function Jt(B,b){let at=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&at.__version!==B.version){T(at,B,b);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+b)}function Ct(B,b){let at=n.get(B);if(B.version>0&&at.__version!==B.version){E(at,B,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+b)}let jt={[ws]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},Oe={[hn]:i.NEAREST,[wl]:i.NEAREST_MIPMAP_NEAREST,[Sh]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Td]:i.LINEAR_MIPMAP_NEAREST,[Ys]:i.LINEAR_MIPMAP_LINEAR},y={[Rd]:i.NEVER,[Ih]:i.ALWAYS,[Pd]:i.LESS,[Rh]:i.LEQUAL,[Id]:i.EQUAL,[Ph]:i.GEQUAL,[Ld]:i.GREATER,[Dd]:i.NOTEQUAL};function O(B,b){let at=b.magFilter,bt=b.minFilter;if(b.type===Jn&&b.format!==Ei&&b.format!==Fi&&t.has("OES_texture_float_linear")===!1&&((at!==hn||bt!==hn&&bt!==wl)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),at=hn,bt=bt!==hn&&bt!==vn&&b.mipmaps.length>0?wl:hn),i.texParameteri(B,i.TEXTURE_WRAP_S,jt[b.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,jt[b.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,jt[b.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,Oe[at]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,Oe[bt]),b.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,y[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===hn||b.minFilter!==Sh&&b.minFilter!==Ys||b.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let mt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function w(B,b){let at=!1;B.__webglInit===void 0&&(B.__webglInit=!0,b.addEventListener("dispose",Y),W(b));let bt=b.source,mt=x.get(bt);mt===void 0&&(mt={},x.set(bt,mt));let Nt=et(b);if(Nt!==B.__cacheKey){mt[Nt]===void 0&&(mt[Nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,at=!0),mt[Nt].usedTimes++;let Ft=mt[B.__cacheKey];Ft!==void 0&&(mt[B.__cacheKey].usedTimes--,Ft.usedTimes===0&&tt(b)),B.__cacheKey=Nt,B.__webglTexture=mt[Nt].texture}return at}function M(B,b,at){return Math.floor(Math.floor(B/at)/b)}function R(B,b,at,bt){let Nt=B.updateRanges;if(Nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,at,bt,b.data);else{Nt.sort((Xt,V)=>Xt.start-V.start);let Ft=0;for(let Xt=1;Xt<Nt.length;Xt++){let V=Nt[Ft],dt=Nt[Xt],Tt=V.start+V.count,It=M(dt.start,b.width,4),zt=M(V.start,b.width,4);dt.start<=Tt+1&&It===zt&&M(dt.start+dt.count-1,b.width,4)===It?V.count=Math.max(V.count,dt.start+dt.count-V.start):(++Ft,Nt[Ft]=dt)}Nt.length=Ft+1;let pt=e.getParameter(i.UNPACK_ROW_LENGTH),ft=e.getParameter(i.UNPACK_SKIP_PIXELS),Bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Xt=0,V=Nt.length;Xt<V;Xt++){let dt=Nt[Xt],Tt=Math.floor(dt.start/4),It=Math.ceil(dt.count/4),zt=Tt%b.width,Gt=Math.floor(Tt/b.width),ue=It,St=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,zt,Gt,ue,St,at,bt,b.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,pt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt)}}function T(B,b,at){let bt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(bt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(bt=i.TEXTURE_3D);let mt=w(B,b),Nt=b.source;e.bindTexture(bt,B.__webglTexture,i.TEXTURE0+at);let Ft=n.get(Nt);if(Nt.version!==Ft.__version||mt===!0){if(e.activeTexture(i.TEXTURE0+at),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let St=Le.getPrimaries(Le.workingColorSpace),xe=b.colorSpace===cs?null:Le.getPrimaries(b.colorSpace),Kt=b.colorSpace===cs||St===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ft=N(b.image,!1,s.maxTextureSize);ft=ie(b,ft);let Bt=r.convert(b.format,b.colorSpace),Xt=r.convert(b.type),V=L(b.internalFormat,Bt,Xt,b.normalized,b.colorSpace,b.isVideoTexture);O(bt,b);let dt,Tt=b.mipmaps,It=b.isVideoTexture!==!0,zt=Ft.__version===void 0||mt===!0,Gt=Nt.dataReady,ue=A(b,ft);if(b.isDepthTexture)V=m(b.format===Fi,b.type),zt&&(It?e.texStorage2D(i.TEXTURE_2D,1,V,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,V,ft.width,ft.height,0,Bt,Xt,null));else if(b.isDataTexture)if(Tt.length>0){It&&zt&&e.texStorage2D(i.TEXTURE_2D,ue,V,Tt[0].width,Tt[0].height);for(let St=0,xe=Tt.length;St<xe;St++)dt=Tt[St],It?Gt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,dt.width,dt.height,Bt,Xt,dt.data):e.texImage2D(i.TEXTURE_2D,St,V,dt.width,dt.height,0,Bt,Xt,dt.data);b.generateMipmaps=!1}else It?(zt&&e.texStorage2D(i.TEXTURE_2D,ue,V,ft.width,ft.height),Gt&&R(b,ft,Bt,Xt)):e.texImage2D(i.TEXTURE_2D,0,V,ft.width,ft.height,0,Bt,Xt,ft.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){It&&zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,V,Tt[0].width,Tt[0].height,ft.depth);for(let St=0,xe=Tt.length;St<xe;St++)if(dt=Tt[St],b.format!==di)if(Bt!==null)if(It){if(Gt)if(b.layerUpdates.size>0){let Kt=Bh(dt.width,dt.height,b.format,b.type);for(let Vt of b.layerUpdates){let Me=dt.data.subarray(Vt*Kt/dt.data.BYTES_PER_ELEMENT,(Vt+1)*Kt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,Vt,dt.width,dt.height,1,Bt,Me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,dt.width,dt.height,ft.depth,Bt,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,V,dt.width,dt.height,ft.depth,0,dt.data,0,0);else ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,dt.width,dt.height,ft.depth,Bt,Xt,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,V,dt.width,dt.height,ft.depth,0,Bt,Xt,dt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{It&&zt&&e.texStorage2D(i.TEXTURE_2D,ue,V,Tt[0].width,Tt[0].height);for(let St=0,xe=Tt.length;St<xe;St++)dt=Tt[St],b.format!==di?Bt!==null?It?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,dt.width,dt.height,Bt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,St,V,dt.width,dt.height,0,dt.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?Gt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,dt.width,dt.height,Bt,Xt,dt.data):e.texImage2D(i.TEXTURE_2D,St,V,dt.width,dt.height,0,Bt,Xt,dt.data)}else if(b.isDataArrayTexture)if(It){if(zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,V,ft.width,ft.height,ft.depth),Gt)if(b.layerUpdates.size>0){let St=Bh(ft.width,ft.height,b.format,b.type);for(let xe of b.layerUpdates){let Kt=ft.data.subarray(xe*St/ft.data.BYTES_PER_ELEMENT,(xe+1)*St/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,ft.width,ft.height,1,Bt,Xt,Kt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Bt,Xt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,V,ft.width,ft.height,ft.depth,0,Bt,Xt,ft.data);else if(b.isData3DTexture)It?(zt&&e.texStorage3D(i.TEXTURE_3D,ue,V,ft.width,ft.height,ft.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Bt,Xt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,V,ft.width,ft.height,ft.depth,0,Bt,Xt,ft.data);else if(b.isFramebufferTexture){if(zt)if(It)e.texStorage2D(i.TEXTURE_2D,ue,V,ft.width,ft.height);else{let St=ft.width,xe=ft.height;for(let Kt=0;Kt<ue;Kt++)e.texImage2D(i.TEXTURE_2D,Kt,V,St,xe,0,Bt,Xt,null),St>>=1,xe>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let St=i.canvas;if(St.getAttribute("content")!=="drawable"&&St.setAttribute("content","drawable"),ft.hasAttribute("drawable")||ft.setAttribute("drawable",""),ft.parentNode!==St){St.appendChild(ft),g.add(b),St.onpaint=Me=>{let $e=Me.changedElements;for(let zn of g)$e.includes(zn.image)&&(zn.needsUpdate=!0)},St.requestPaint();return}let xe;try{xe=St.getElementImageDefaultSize(ft)}catch(Me){if(Me.name!=="InvalidStateError")throw Me;St.requestPaint();return}let Kt=Math.ceil(xe.width),Vt=Math.ceil(xe.height);if(Kt===0||Vt===0)return;(zt||B.__width!==Kt||B.__height!==Vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Kt,Vt,0,i.RGBA,i.UNSIGNED_BYTE,null),B.__width=Kt,B.__height=Vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ft,{width:Kt,height:Vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Tt.length>0){if(It&&zt){let St=he(Tt[0]);e.texStorage2D(i.TEXTURE_2D,ue,V,St.width,St.height)}for(let St=0,xe=Tt.length;St<xe;St++)dt=Tt[St],It?Gt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Bt,Xt,dt):e.texImage2D(i.TEXTURE_2D,St,V,Bt,Xt,dt);b.generateMipmaps=!1}else if(It){if(zt){let St=he(ft);e.texStorage2D(i.TEXTURE_2D,ue,V,St.width,St.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Bt,Xt,ft)}else e.texImage2D(i.TEXTURE_2D,0,V,Bt,Xt,ft);C(b)&&b.mipmapsAutoUpdate===!0&&F(bt),Ft.__version=Nt.version,b.onUpdate&&b.onUpdate(b)}B.__version=b.version}function E(B,b,at){if(b.image.length!==6)return;let bt=w(B,b),mt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+at);let Nt=n.get(mt);if(mt.version!==Nt.__version||bt===!0){e.activeTexture(i.TEXTURE0+at);let Ft=Le.getPrimaries(Le.workingColorSpace),pt=b.colorSpace===cs?null:Le.getPrimaries(b.colorSpace),ft=b.colorSpace===cs||Ft===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Bt=b.isCompressedTexture||b.image[0].isCompressedTexture,Xt=b.image[0]&&b.image[0].isDataTexture,V=[];for(let Vt=0;Vt<6;Vt++)!Bt&&!Xt?V[Vt]=N(b.image[Vt],!0,s.maxCubemapSize):V[Vt]=Xt?b.image[Vt].image:b.image[Vt],V[Vt]=ie(b,V[Vt]);let dt=V[0],Tt=r.convert(b.format,b.colorSpace),It=r.convert(b.type),zt=L(b.internalFormat,Tt,It,b.normalized,b.colorSpace),Gt=b.isVideoTexture!==!0,ue=Nt.__version===void 0||bt===!0,St=mt.dataReady,xe=A(b,dt);O(i.TEXTURE_CUBE_MAP,b);let Kt;if(b.isDepthTexture){if(zt=m(b.format===Fi,b.type),ue)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,zt,dt.width,dt.height);else for(let Vt=0;Vt<6;Vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,zt,dt.width,dt.height,0,Tt,It,null)}else if(Bt){Gt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,zt,dt.width,dt.height);for(let Vt=0;Vt<6;Vt++){Kt=V[Vt].mipmaps;for(let Me=0;Me<Kt.length;Me++){let $e=Kt[Me];b.format!==di?Tt!==null?Gt?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Me,0,0,$e.width,$e.height,Tt,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Me,zt,$e.width,$e.height,0,$e.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Me,0,0,$e.width,$e.height,Tt,It,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Me,zt,$e.width,$e.height,0,Tt,It,$e.data)}}}else{if(Kt=b.mipmaps,Gt&&ue){Kt.length>0&&xe++;let Vt=he(V[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,zt,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(Xt){Gt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,V[Vt].width,V[Vt].height,Tt,It,V[Vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,zt,V[Vt].width,V[Vt].height,0,Tt,It,V[Vt].data);for(let Me=0;Me<Kt.length;Me++){let zn=Kt[Me].image[Vt].image;Gt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Me+1,0,0,zn.width,zn.height,Tt,It,zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Me+1,zt,zn.width,zn.height,0,Tt,It,zn.data)}}else{Gt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,Tt,It,V[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,zt,Tt,It,V[Vt]);for(let Me=0;Me<Kt.length;Me++){let $e=Kt[Me];Gt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Me+1,0,0,Tt,It,$e.image[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Me+1,zt,Tt,It,$e.image[Vt])}}}C(b)&&b.mipmapsAutoUpdate===!0&&F(i.TEXTURE_CUBE_MAP),Nt.__version=mt.version,b.onUpdate&&b.onUpdate(b)}B.__version=b.version}function P(B,b,at,bt,mt,Nt){let Ft=r.convert(at.format,at.colorSpace),pt=r.convert(at.type),ft=L(at.internalFormat,Ft,pt,at.normalized,at.colorSpace),Bt=n.get(b),Xt=n.get(at);if(Xt.__renderTarget=b,!Bt.__hasExternalTextures){let V=Math.max(1,b.width>>Nt),dt=Math.max(1,b.height>>Nt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,Nt,ft,V,dt,b.depth,0,Ft,pt,null):e.texImage2D(mt,Nt,ft,V,dt,0,Ft,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),Rt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,mt,Xt.__webglTexture,0,pe(b)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,bt,mt,Xt.__webglTexture,Nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function X(B,b,at){if(i.bindRenderbuffer(i.RENDERBUFFER,B),b.depthBuffer){let bt=b.depthTexture,mt=bt&&bt.isDepthTexture?bt.type:null,Nt=m(b.stencilBuffer,mt),Ft=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(b),Nt,b.width,b.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(b),Nt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,B)}else{let bt=b.textures;for(let mt=0;mt<bt.length;mt++){let Nt=bt[mt],Ft=r.convert(Nt.format,Nt.colorSpace),pt=r.convert(Nt.type),ft=L(Nt.internalFormat,Ft,pt,Nt.normalized,Nt.colorSpace);Rt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(b),ft,b.width,b.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(b),ft,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ft,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function j(B,b,at){let bt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=n.get(b.depthTexture);mt.__renderTarget=b;let Nt=bt?b.depthTexture.image[0]:b.depthTexture.image;(!mt.__webglTexture||Nt.width!==b.width||Nt.height!==b.height)&&(Nt.width=b.width,Nt.height=b.height,b.depthTexture.needsUpdate=!0),bt?Ct(b.depthTexture,0):_t(b.depthTexture,0);let Ft=mt.__webglTexture,pt=pe(b),ft=bt?i.TEXTURE_CUBE_MAP_POSITIVE_X+at:i.TEXTURE_2D,Bt=b.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ei)Rt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Bt,ft,Ft,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Bt,ft,Ft,0);else if(b.depthTexture.format===Fi)Rt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Bt,ft,Ft,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Bt,ft,Ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function G(B){let b=n.get(B),at=B.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==B.depthTexture){let bt=B.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),bt){let mt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,bt.removeEventListener("dispose",mt)};bt.addEventListener("dispose",mt),b.__depthDisposeCallback=mt}b.__boundDepthTexture=bt}if(B.depthTexture&&!b.__autoAllocateDepthBuffer)if(at)for(let bt=0;bt<6;bt++)j(b.__webglFramebuffer[bt],B,bt);else B.texture.mipmaps.length>0?j(b.__webglFramebuffer[0],B,0):j(b.__webglFramebuffer,B,0);else if(at){b.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[bt]),b.__webglDepthbuffer[bt]===void 0)b.__webglDepthbuffer[bt]=i.createRenderbuffer(),X(b.__webglDepthbuffer[bt],B,!1);else{let mt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=b.__webglDepthbuffer[bt];i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Nt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),X(b.__webglDepthbuffer,B,!1);else{let mt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(B,b,at){let bt=n.get(B);b!==void 0&&P(bt.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&G(B)}function yt(B){let b=B.texture,at=n.get(B),bt=n.get(b);B.addEventListener("dispose",q),W(B);let mt=B.textures,Nt=B.isWebGLCubeRenderTarget===!0,Ft=mt.length>1;if(Ft||(bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture()),bt.__version=b.version,a.memory.textures++),Nt){at.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(b.mipmaps.length>0){at.__webglFramebuffer[pt]=[];for(let ft=0;ft<b.mipmaps.length;ft++)at.__webglFramebuffer[pt][ft]=i.createFramebuffer()}else at.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){at.__webglFramebuffer=[];for(let pt=0;pt<b.mipmaps.length;pt++)at.__webglFramebuffer[pt]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let pt=0,ft=mt.length;pt<ft;pt++){let Bt=n.get(mt[pt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&Rt(B)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let pt=0;pt<mt.length;pt++){let ft=mt[pt];at.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[pt]);let Bt=r.convert(ft.format,ft.colorSpace),Xt=r.convert(ft.type),V=L(ft.internalFormat,Bt,Xt,ft.normalized,ft.colorSpace,B.isXRRenderTarget===!0),dt=pe(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,V,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,at.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),X(at.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(i.TEXTURE_CUBE_MAP,bt.__webglTexture),O(i.TEXTURE_CUBE_MAP,b);for(let pt=0;pt<6;pt++)if(b.mipmaps.length>0)for(let ft=0;ft<b.mipmaps.length;ft++)P(at.__webglFramebuffer[pt][ft],B,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ft);else P(at.__webglFramebuffer[pt],B,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);C(b)?F(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Ft){for(let pt=0,ft=mt.length;pt<ft;pt++){let Bt=mt[pt],Xt=n.get(Bt),V=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(V=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,Xt.__webglTexture),O(V,Bt),P(at.__webglFramebuffer,B,Bt,i.COLOR_ATTACHMENT0+pt,V,0),C(Bt)&&F(V)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(pt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,bt.__webglTexture),O(pt,b),b.mipmaps.length>0)for(let ft=0;ft<b.mipmaps.length;ft++)P(at.__webglFramebuffer[ft],B,b,i.COLOR_ATTACHMENT0,pt,ft);else P(at.__webglFramebuffer,B,b,i.COLOR_ATTACHMENT0,pt,0);C(b)?F(pt):b.mipmaps.length>0&&i.texParameteri(pt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&G(B)}function z(B){let b=B.textures;for(let at=0,bt=b.length;at<bt;at++){let mt=b[at];if(C(mt)&&mt.mipmapsAutoUpdate===!0){let Nt=c(B),Ft=n.get(mt).__webglTexture;e.bindTexture(Nt,Ft),F(Nt),e.unbindTexture()}}}let Dt=[];function Wt(B){if(B.samples>0){if(Rt(B)===!1){let b=B.textures,at=B.width,bt=B.height,mt=i.COLOR_BUFFER_BIT,Nt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(B),pt=b.length>1;if(pt)for(let Bt=0;Bt<b.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Bt=0;Bt<b.length;Bt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Bt]);let Xt=n.get(b[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,at,bt,0,0,at,bt,mt,i.NEAREST),l===!0&&(Dt.length=0,Dt.push(i.COLOR_ATTACHMENT0+Bt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Dt.push(Nt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Bt=0;Bt<b.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Bt]);let Xt=n.get(b[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let b=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function pe(B){return Math.min(s.maxSamples,B.samples)}function Rt(B){let b=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ie(B){let b=a.render.frame;d.get(B)!==b&&(d.set(B,b),B.update())}function ie(B,b){let at=B.colorSpace,bt=B.format,mt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||at!==la&&at!==cs&&(Le.getTransfer(at)===Ge?(bt!==di||mt!==Gn)&&ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",at)),b}function he(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(h.width=B.naturalWidth||B.width,h.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(h.width=B.displayWidth,h.height=B.displayHeight):(h.width=B.width,h.height=B.height),h}this.allocateTextureUnit=wt,this.resetTextureUnits=$,this.getTextureUnits=ct,this.setTextureUnits=lt,this.setTexture2D=_t,this.setTexture2DArray=Lt,this.setTexture3D=Jt,this.setTextureCube=Ct,this.rebindTextures=nt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=P,this.useMultisampledRTT=Rt,this.dispose=H}function rx(i,t){function e(n,s=cs){let r,a=Le.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return i.BYTE;if(n===wh)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===Tl)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===Eh)return i.ALPHA;if(n===Ch)return i.RGB;if(n===di)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===Rl)return i.RED_INTEGER;if(n===Ls)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===Da||n===Na||n===Ua||n===Fa)if(a===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Oa||n===Vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fl||n===Ol)return a===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zl)return r.COMPRESSED_R11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oa)return r.COMPRESSED_RG11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Gl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===Ql||n===jl||n===tc||n===ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nc||n===ic||n===sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===nc)return a===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rc||n===ac||n===Ba||n===oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ox=`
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

}`,jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ze({vertexShader:ax,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends Ci{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,d=null,g=null,f=null,x=null,p=null,v=typeof XRWebGLBinding<"u",u=new jh,_={},N=e.getContextAttributes(),C=null,F=null,c=[],L=[],m=new le,A=null,W=null,U=new On;U.viewport=new Ye;let Y=new On;Y.viewport=new Ye;let q=[U,Y],Z=new Ml,K=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let _t=c[et];return _t===void 0&&(_t=new Rr,c[et]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(et){let _t=c[et];return _t===void 0&&(_t=new Rr,c[et]=_t),_t.getGripSpace()},this.getHand=function(et){let _t=c[et];return _t===void 0&&(_t=new Rr,c[et]=_t),_t.getHandSpace()};function ht(et){let _t=L.indexOf(et.inputSource);if(_t===-1)return;let Lt=c[_t];Lt!==void 0&&(Lt.update(et.inputSource,et.frame,h||a),Lt.dispatchEvent({type:et.type,data:et.inputSource}))}function tt(){s.removeEventListener("select",ht),s.removeEventListener("selectstart",ht),s.removeEventListener("selectend",ht),s.removeEventListener("squeeze",ht),s.removeEventListener("squeezestart",ht),s.removeEventListener("squeezeend",ht),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",gt);for(let et=0;et<c.length;et++){let _t=L[et];_t!==null&&(L[et]=null,c[et].disconnect(_t))}K=null,H=null,u.reset();for(let et in _)delete _[et];if(t.setRenderTarget(C),x=null,f=null,g=null,s=null,F=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(m.width,m.height,!1),W!==null){let et=W.camera;et.fov=W.fov,et.zoom=W.zoom,et.updateProjectionMatrix(),W=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(et){h=et},this.getBaseLayer=function(){return f!==null?f:x},this.getBinding=function(){return g===null&&v&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",ht),s.addEventListener("selectstart",ht),s.addEventListener("selectend",ht),s.addEventListener("squeeze",ht),s.addEventListener("squeezestart",ht),s.addEventListener("squeezeend",ht),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",gt),N.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(m),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Jt=null,Ct=null;N.depth&&(Ct=N.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=N.stencil?Fi:Ei,Jt=N.stencil?Zs:ui);let jt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};g=this.getBinding(),f=g.createProjectionLayer(jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),F=new gn(f.textureWidth,f.textureHeight,{format:di,type:Gn,depthTexture:new rs(f.textureWidth,f.textureHeight,Jt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:N.stencil,colorSpace:t.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Lt={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),F=new gn(x.framebufferWidth,x.framebufferHeight,{format:di,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function gt(et){for(let _t=0;_t<et.removed.length;_t++){let Lt=et.removed[_t],Jt=L.indexOf(Lt);Jt>=0&&(L[Jt]=null,c[Jt].disconnect(Lt))}for(let _t=0;_t<et.added.length;_t++){let Lt=et.added[_t],Jt=L.indexOf(Lt);if(Jt===-1){for(let jt=0;jt<c.length;jt++)if(jt>=L.length){L.push(Lt),Jt=jt;break}else if(L[jt]===null){L[jt]=Lt,Jt=jt;break}if(Jt===-1)break}let Ct=c[Jt];Ct&&Ct.connect(Lt)}}function k(et,_t){_t===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(_t.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let _t=et.near,Lt=et.far;u.texture!==null&&(u.depthNear>0&&(_t=u.depthNear),u.depthFar>0&&(Lt=u.depthFar)),Z.near=Y.near=U.near=_t,Z.far=Y.far=U.far=Lt,(K!==Z.near||H!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),K=Z.near,H=Z.far),Z.layers.mask=et.layers.mask|6,U.layers.mask=Z.layers.mask&-5,Y.layers.mask=Z.layers.mask&-3;let Jt=et.parent,Ct=Z.cameras;k(Z,Jt);for(let jt=0;jt<Ct.length;jt++)k(Ct[jt],Jt);Z.projectionMatrix.copy(U.projectionMatrix),Z.projectionMatrixInverse.copy(U.projectionMatrixInverse),W===null&&et.isPerspectiveCamera&&(W={camera:et,fov:et.fov,zoom:et.zoom}),$(et,Z,Jt)};function $(et,_t,Lt){Lt===null?et.matrix.copy(_t.matrixWorld):(et.matrix.copy(Lt.matrixWorld),et.matrix.invert(),et.matrix.multiply(_t.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(_t.projectionMatrix),et.projectionMatrixInverse.copy(_t.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=el*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(f===null&&x===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=et)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(Z)},this.getCameraTexture=function(et){return _[et]};let ct=null;function lt(et,_t){if(d=_t.getViewerPose(h||a),p=_t,d!==null){let Lt=d.views;x!==null&&(t.setRenderTargetFramebuffer(F,x.framebuffer),t.setRenderTarget(F));let Jt=!1;Lt.length!==Z.cameras.length&&(Z.cameras.length=0,Jt=!0);for(let y=0;y<Lt.length;y++){let O=Lt[y],w=null;if(x!==null)w=x.getViewport(O);else{let R=g.getViewSubImage(f,O);w=R.viewport,y===0&&(t.setRenderTargetTextures(F,R.colorTexture,R.depthStencilTexture),t.setRenderTarget(F))}let M=q[y];M===void 0&&(M=new On,M.layers.enable(y),M.viewport=new Ye,q[y]=M),M.matrix.fromArray(O.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.projectionMatrix.fromArray(O.projectionMatrix),M.projectionMatrixInverse.copy(M.projectionMatrix).invert(),M.viewport.set(w.x,w.y,w.width,w.height),y===0&&(Z.matrix.copy(M.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Jt===!0&&Z.cameras.push(M)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){g=n.getBinding();let y=g.getDepthInformation(Lt[0]);y&&y.isValid&&y.texture&&u.init(y,s.renderState)}if(Ct&&Ct.includes("camera-access")&&v){t.state.unbindTexture(),g=n.getBinding();for(let y=0;y<Lt.length;y++){let O=Lt[y].camera;if(O){let w=_[O];w||(w=new Ma,_[O]=w);let M=g.getCameraImage(O);w.sourceTexture=M}}}}for(let Lt=0;Lt<c.length;Lt++){let Jt=L[Lt],Ct=c[Lt];Jt!==null&&Ct!==void 0&&Ct.update(Jt,_t,h||a)}ct&&ct(et,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),p=null}let wt=new hf;wt.setAnimationLoop(lt),this.setAnimationLoop=function(et){ct=et},this.dispose=function(){}}},lx=new Xe,yf=new ye;yf.set(-1,0,0,0,1,0,0,0,1);function cx(i,t){function e(u,_){u.matrixAutoUpdate===!0&&u.updateMatrix(),_.value.copy(u.matrix)}function n(u,_){_.color.getRGB(u.fogColor.value,Uh(i)),_.isFog?(u.fogNear.value=_.near,u.fogFar.value=_.far):_.isFogExp2&&(u.fogDensity.value=_.density)}function s(u,_,N,C,F){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(u,_):_.isMeshLambertMaterial?(r(u,_),_.envMap&&(u.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(u,_),g(u,_)):_.isMeshPhongMaterial?(r(u,_),d(u,_),_.envMap&&(u.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(u,_),f(u,_),_.isMeshPhysicalMaterial&&x(u,_,F)):_.isMeshMatcapMaterial?(r(u,_),p(u,_)):_.isMeshDepthMaterial?r(u,_):_.isMeshDistanceMaterial?(r(u,_),v(u,_)):_.isMeshNormalMaterial?r(u,_):_.isLineBasicMaterial?(a(u,_),_.isLineDashedMaterial&&o(u,_)):_.isPointsMaterial?l(u,_,N,C):_.isSpriteMaterial?h(u,_):_.isShadowMaterial?(u.color.value.copy(_.color),u.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(u,_){u.opacity.value=_.opacity,_.color&&u.diffuse.value.copy(_.color),_.emissive&&u.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(u.map.value=_.map,e(_.map,u.mapTransform)),_.alphaMap&&(u.alphaMap.value=_.alphaMap,e(_.alphaMap,u.alphaMapTransform)),_.bumpMap&&(u.bumpMap.value=_.bumpMap,e(_.bumpMap,u.bumpMapTransform),u.bumpScale.value=_.bumpScale,_.side===Vn&&(u.bumpScale.value*=-1)),_.normalMap&&(u.normalMap.value=_.normalMap,e(_.normalMap,u.normalMapTransform),u.normalScale.value.copy(_.normalScale),_.side===Vn&&u.normalScale.value.negate()),_.displacementMap&&(u.displacementMap.value=_.displacementMap,e(_.displacementMap,u.displacementMapTransform),u.displacementScale.value=_.displacementScale,u.displacementBias.value=_.displacementBias),_.emissiveMap&&(u.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,u.emissiveMapTransform)),_.specularMap&&(u.specularMap.value=_.specularMap,e(_.specularMap,u.specularMapTransform)),_.alphaTest>0&&(u.alphaTest.value=_.alphaTest);let N=t.get(_),C=N.envMap,F=N.envMapRotation;C&&(u.envMap.value=C,u.envMapRotation.value.setFromMatrix4(lx.makeRotationFromEuler(F)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(yf),u.reflectivity.value=_.reflectivity,u.ior.value=_.ior,u.refractionRatio.value=_.refractionRatio),_.lightMap&&(u.lightMap.value=_.lightMap,u.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,u.lightMapTransform)),_.aoMap&&(u.aoMap.value=_.aoMap,u.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,u.aoMapTransform))}function a(u,_){u.diffuse.value.copy(_.color),u.opacity.value=_.opacity,_.map&&(u.map.value=_.map,e(_.map,u.mapTransform))}function o(u,_){u.dashSize.value=_.dashSize,u.totalSize.value=_.dashSize+_.gapSize,u.scale.value=_.scale}function l(u,_,N,C){u.diffuse.value.copy(_.color),u.opacity.value=_.opacity,u.size.value=_.size*N,u.scale.value=C*.5,_.map&&(u.map.value=_.map,e(_.map,u.uvTransform)),_.alphaMap&&(u.alphaMap.value=_.alphaMap,e(_.alphaMap,u.alphaMapTransform)),_.alphaTest>0&&(u.alphaTest.value=_.alphaTest)}function h(u,_){u.diffuse.value.copy(_.color),u.opacity.value=_.opacity,u.rotation.value=_.rotation,_.map&&(u.map.value=_.map,e(_.map,u.mapTransform)),_.alphaMap&&(u.alphaMap.value=_.alphaMap,e(_.alphaMap,u.alphaMapTransform)),_.alphaTest>0&&(u.alphaTest.value=_.alphaTest)}function d(u,_){u.specular.value.copy(_.specular),u.shininess.value=Math.max(_.shininess,1e-4)}function g(u,_){_.gradientMap&&(u.gradientMap.value=_.gradientMap)}function f(u,_){u.metalness.value=_.metalness,_.metalnessMap&&(u.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,u.metalnessMapTransform)),u.roughness.value=_.roughness,_.roughnessMap&&(u.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,u.roughnessMapTransform)),_.envMap&&(u.envMapIntensity.value=_.envMapIntensity)}function x(u,_,N){u.ior.value=_.ior,_.diffuseRoughness>0&&(u.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),_.sheen>0&&(u.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),u.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(u.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,u.sheenColorMapTransform)),_.sheenRoughnessMap&&(u.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,u.sheenRoughnessMapTransform))),_.clearcoat>0&&(u.clearcoat.value=_.clearcoat,u.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(u.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,u.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(u.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Vn&&u.clearcoatNormalScale.value.negate())),_.dispersion>0&&(u.dispersion.value=_.dispersion),_.retroreflectivity>0&&(u.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(u.iridescence.value=_.iridescence,u.iridescenceIOR.value=_.iridescenceIOR,u.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(u.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,u.iridescenceMapTransform)),_.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),_.transmission>0&&(u.transmission.value=_.transmission,u.transmissionSamplerMap.value=N.texture,u.transmissionSamplerSize.value.set(N.width,N.height),_.transmissionMap&&(u.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,u.transmissionMapTransform)),u.thickness.value=_.thickness,_.thicknessMap&&(u.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=_.attenuationDistance,u.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(u.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(u.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=_.specularIntensity,u.specularColor.value.copy(_.specularColor),_.specularColorMap&&(u.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,u.specularColorMapTransform)),_.specularIntensityMap&&(u.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,u.specularIntensityMapTransform))}function p(u,_){_.matcap&&(u.matcap.value=_.matcap)}function v(u,_){let N=t.get(_).light;u.referencePosition.value.setFromMatrixPosition(N.matrixWorld),u.nearDistance.value=N.shadow.camera.near,u.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hx(i,t,e,n){let s={},r={};function a(N,C){let F=C.program;n.uniformBlockBinding(N,F,s[N.id])}function o(N,C){let F=s[N.id];F===void 0&&(p(N),F=l(N),s[N.id]=F,N.addEventListener("dispose",u));let c=C.program;n.updateUBOMapping(N,c);let L=t.render.frame;r[N.id]!==L&&(h(N),r[N.id]=L)}function l(N){let C=i.createBuffer(),F=N.__size,c=N.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,F,c),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function h(N){let C=s[N.id],F=N.uniforms,c=N.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let L=0,m=F.length;L<m;L++){let A=F[L];if(Array.isArray(A))for(let W=0,U=A.length;W<U;W++)d(A[W],L,W,c);else d(A,L,0,c)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(N,C,F,c){if(f(N,C,F,c)===!0){let L=N.__offset,m=N.value;if(Array.isArray(m)){let A=0;for(let W=0;W<m.length;W++){let U=m[W],Y=v(U,!0);g(U,N.__data,A),A+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else g(m,N.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,L,N.__data)}}function g(N,C,F){typeof N=="number"||typeof N=="boolean"?C[F]=N:N.isMatrix3?(C[F]=N.elements[0],C[F+1]=N.elements[1],C[F+2]=N.elements[2],C[F+3]=0,C[F+4]=N.elements[3],C[F+5]=N.elements[4],C[F+6]=N.elements[5],C[F+7]=0,C[F+8]=N.elements[6],C[F+9]=N.elements[7],C[F+10]=N.elements[8],C[F+11]=0):ArrayBuffer.isView(N)?C.set(N.subarray(0,C.length-F),F):N.toArray(C,F)}function f(N,C,F,c){let L=N.value,m=C+"_"+F;if(Array.isArray(L)){c[m]===void 0&&(c[m]=[]);let A=c[m],W=!1;for(let U=0;U<L.length;U++)x(L[U],A,U)===!0&&(W=!0);return W}return x(L,c,m)}function x(N,C,F){if(C[F]===void 0)return typeof N=="number"||typeof N=="boolean"?C[F]=N:ArrayBuffer.isView(N)?C[F]=N.slice():C[F]=N.clone(),!0;{let c=C[F];if(typeof N=="number"||typeof N=="boolean"){if(c!==N)return C[F]=N,!0}else{if(ArrayBuffer.isView(N))return!0;if(c.equals(N)===!1)return c.copy(N),!0}}return!1}function p(N){let C=N.uniforms,F=0,c=16;for(let m=0,A=C.length;m<A;m++){let W=Array.isArray(C[m])?C[m]:[C[m]];for(let U=0,Y=W.length;U<Y;U++){let q=W[U],Z=Array.isArray(q.value)?q.value:[q.value],K=Array.isArray(C[m])||Array.isArray(q.value),H=F;for(let tt=0,gt=Z.length;tt<gt;tt++){let k=Z[tt],$=v(k,K),ct=F%c,lt=ct%$.boundary,wt=ct+lt;F+=lt,wt!==0&&c-wt<$.storage&&(F+=c-wt),tt===0&&(H=F),F+=$.storage}let ht=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new ht((F-H)/Float32Array.BYTES_PER_ELEMENT),q.__offset=H}}let L=F%c;return L>0&&(F+=c-L),N.__size=F,N.__cache={},this}function v(N,C){let F={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(F.boundary=4,F.storage=4):N.isVector2?(F.boundary=8,F.storage=8):N.isVector3||N.isColor?(F.boundary=16,F.storage=12):N.isVector4?(F.boundary=16,F.storage=16):N.isMatrix3?(F.boundary=16,F.storage=48):N.isMatrix4?(F.boundary=16,F.storage=64):N.isTexture?ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(N)?(F.boundary=16,F.storage=N.byteLength):ge("WebGLRenderer: Unsupported uniform value type.",N),C===!0&&(F.boundary=16,F.storage=Math.ceil(F.storage/16)*16),F}function u(N){let C=N.target;C.removeEventListener("dispose",u),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function _(){for(let N in s)i.deleteBuffer(s[N]);s={},r={}}return{bind:a,update:o,dispose:_}}var ux=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function dx(){return Oi===null&&(Oi=new _a(ux,16,16,Ls,wn),Oi.name="DFG_LUT",Oi.minFilter=vn,Oi.magFilter=vn,Oi.wrapS=Ti,Oi.wrapT=Ti,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var fc=class{constructor(t={}){let{canvas:e=Ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:f=!1,outputBufferType:x=Gn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=x,u=new Set([Il,Pl,Rl]),_=new Set([Gn,ui,Or,Zs,Al,El]),N=new Uint32Array(4),C=new Int32Array(4),F={textures:[],min:[],max:[],resolution:[],intensity:[]},c=null,L=null,m=[],A=[],W=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,Y=!1,q=null,Z=null,K=null,H=null;this._outputColorSpace=bn;let ht=0,tt=0,gt=null,k=-1,$=null,ct=new Ye,lt=new Ye,wt=null,et=new ne(0),_t=0,Lt=e.width,Jt=e.height,Ct=1,jt=null,Oe=null,y=new Ye(0,0,Lt,Jt),O=new Ye(0,0,Lt,Jt),w=!1,M=new Ts,R=new rl,T=!1,E=!1,P=new Xe,X=new rt,j=new Ye,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function yt(){return gt===null?Ct:1}let z=n;function Dt(S,J){return e.getContext(S,J)}let Wt,pe,Rt,Ie,ie,he,B,b,at,bt,mt,Nt,Ft,pt,ft,Bt,Xt,V,dt,Tt,It,zt,Gt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),z===null){let J="webgl2";if(z=Dt(J,S),z===null)throw Dt(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(S){throw e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),me("WebGLRenderer: "+S.message),S}function ue(){Wt=new b0(z),Wt.init(),It=new rx(z,Wt),pe=new d0(z,Wt,t,It),Rt=new ix(z,Wt),pe.reversedDepthBuffer&&f&&Rt.buffers.depth.setReversed(!0),Z=z.createFramebuffer(),K=z.createFramebuffer(),H=z.createFramebuffer(),Ie=new A0(z),ie=new H_,he=new sx(z,Wt,Rt,ie,pe,It,Ie),B=new S0(U),b=new Tp(z),zt=new h0(z,b),at=new w0(z,b,Ie,zt),bt=new C0(z,at,b,zt,Ie),V=new E0(z,pe,he),ft=new f0(ie),mt=new G_(U,B,Wt,pe,zt,ft),Nt=new cx(U,ie),Ft=new X_,pt=new K_(Wt),Xt=new c0(U,B,Rt,bt,p,l),Bt=new nx(U,bt,pe),Gt=new hx(z,Ie,pe,Rt),dt=new u0(z,Wt,Ie),Tt=new T0(z,Wt,Ie),Ie.programs=mt.programs,U.capabilities=pe,U.extensions=Wt,U.properties=ie,U.renderLists=Ft,U.shadowMap=Bt,U.state=Rt,U.info=Ie}v!==Gn&&(W=new P0(v,e.width,e.height,o,s,r));let St=new tu(U,z);this.xr=St,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=Wt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Wt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Ct},this.setPixelRatio=function(S){S===void 0||S===Ct||(Ct=S,this.setSize(Lt,Jt,!1))},this.getSize=function(S){return S.set(Lt,Jt)},this.setSize=function(S,J,ut=!0){if(St.isPresenting){ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=S,Jt=J,e.width=Math.floor(S*Ct),e.height=Math.floor(J*Ct),ut===!0&&(e.style.width=S+"px",e.style.height=J+"px"),W!==null&&W.setSize(e.width,e.height),this.setViewport(0,0,S,J)},this.getDrawingBufferSize=function(S){return S.set(Lt*Ct,Jt*Ct).floor()},this.setDrawingBufferSize=function(S,J,ut){Lt=S,Jt=J,Ct=ut,e.width=Math.floor(S*ut),e.height=Math.floor(J*ut),W!==null&&W.setSize(e.width,e.height),this.setViewport(0,0,S,J)},this.setEffects=function(S){if(v===Gn){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let J=0;J<S.length;J++)if(S[J].isOutputPass===!0){ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ct)},this.getViewport=function(S){return S.copy(y)},this.setViewport=function(S,J,ut,it){S.isVector4?y.set(S.x,S.y,S.z,S.w):y.set(S,J,ut,it),Rt.viewport(ct.copy(y).multiplyScalar(yt()).round())},this.getScissor=function(S){return S.copy(O)},this.setScissor=function(S,J,ut,it){S.isVector4?O.set(S.x,S.y,S.z,S.w):O.set(S,J,ut,it),Rt.scissor(lt.copy(O).multiplyScalar(yt()).round())},this.getScissorTest=function(){return w},this.setScissorTest=function(S){Rt.setScissorTest(w=S)},this.setOpaqueSort=function(S){jt=S},this.setTransparentSort=function(S){Oe=S},this.getClearColor=function(S){return S.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(S=!0,J=!0,ut=!0){let it=0;if(S){let ot=!1;if(gt!==null){let Ot=gt.texture.format;ot=u.has(Ot)}if(ot){let Ot=gt.texture.type,Qt=_.has(Ot),kt=Xt.getClearColor(),qt=Xt.getClearAlpha(),ae=kt.r,fe=kt.g,be=kt.b;Qt?(N[0]=ae,N[1]=fe,N[2]=be,N[3]=qt,z.clearBufferuiv(z.COLOR,0,N)):(C[0]=ae,C[1]=fe,C[2]=be,C[3]=qt,z.clearBufferiv(z.COLOR,0,C))}else it|=z.COLOR_BUFFER_BIT}J&&(it|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(it|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&z.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),q=S},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),W!==null&&W.dispose(),Xt.dispose(),Ft.dispose(),pt.dispose(),he.dispose(),ie.dispose(),B.dispose(),bt.dispose(),at.dispose(),zt.dispose(),Gt.dispose(),mt.dispose(),St.dispose(),St.removeEventListener("sessionstart",us),St.removeEventListener("sessionend",qr),$n.stop()};function xe(S){S.preventDefault(),Dh("WebGLRenderer: Context Lost."),Y=!0}function Kt(){Dh("WebGLRenderer: Context Restored."),Y=!1;let S=Ie.autoReset,J=Bt.enabled,ut=Bt.autoUpdate,it=Bt.needsUpdate,ot=Bt.type;ue(),Ie.autoReset=S,Bt.enabled=J,Bt.autoUpdate=ut,Bt.needsUpdate=it,Bt.type=ot}function Vt(S){me("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Me(S){let J=S.target;J.removeEventListener("dispose",Me),$e(J)}function $e(S){zn(S),ie.remove(S)}function zn(S){let J=ie.get(S).programs;J!==void 0&&(J.forEach(function(ut){mt.releaseProgram(ut)}),(S.isShaderMaterial||S.isNodeMaterial)&&mt.releaseShaderCache(S))}this.renderBufferDirect=function(S,J,ut,it,ot,Ot){J===null&&(J=G);let Qt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,kt=Ja(S,J,ut,it,ot);Rt.setMaterial(it,Qt);let qt=ut.index,ae=1;if(it.wireframe===!0){if(qt=at.getWireframeAttribute(ut),qt===void 0)return;ae=2}let fe=ut.drawRange,be=ut.attributes.position,te=fe.start*ae,we=(fe.start+fe.count)*ae;Ot!==null&&(te=Math.max(te,Ot.start*ae),we=Math.min(we,(Ot.start+Ot.count)*ae)),qt!==null?(te=Math.max(te,0),we=Math.min(we,qt.count)):be!=null&&(te=Math.max(te,0),we=Math.min(we,be.count));let en=we-te;if(en<0||en===1/0)return;zt.setup(ot,it,kt,ut,qt);let ze,oe=dt;if(qt!==null&&(ze=b.get(qt),oe=Tt,oe.setIndex(ze)),ot.isMesh)it.wireframe===!0?(Rt.setLineWidth(it.wireframeLinewidth*yt()),oe.setMode(z.LINES)):oe.setMode(z.TRIANGLES);else if(ot.isLine){let nn=it.linewidth;nn===void 0&&(nn=1),Rt.setLineWidth(nn*yt()),ot.isLineSegments?oe.setMode(z.LINES):ot.isLineLoop?oe.setMode(z.LINE_LOOP):oe.setMode(z.LINE_STRIP)}else ot.isPoints?oe.setMode(z.POINTS):ot.isSprite&&oe.setMode(z.TRIANGLES);if(ot.isBatchedMesh)if(Wt.get("WEBGL_multi_draw"))oe.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let nn=ot._multiDrawStarts,Zt=ot._multiDrawCounts,mn=ot._multiDrawCount,Fe=qt?b.get(qt).bytesPerElement:1,Hn=ie.get(it).currentProgram.getUniforms();for(let Sn=0;Sn<mn;Sn++)Hn.setValue(z,"_gl_DrawID",Sn),oe.render(nn[Sn]/Fe,Zt[Sn])}else if(ot.isInstancedMesh)oe.renderInstances(te,en,ot.count);else if(ut.isInstancedBufferGeometry){let nn=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Zt=Math.min(ut.instanceCount,nn);oe.renderInstances(te,en,Zt)}else oe.render(te,en)};function Ks(S,J,ut,it){q!==null&&S.isNodeMaterial&&q.setObject(it,S),T===!0&&ft.setState(S,ut,!1),S.transparent===!0&&S.side===_n&&S.forceSinglePass===!1?(S.side=Vn,S.needsUpdate=!0,ps(S,J,it),S.side=Ps,S.needsUpdate=!0,ps(S,J,it),S.side=_n):ps(S,J,it)}this.compile=function(S,J,ut=null){ut===null&&(ut=S),q!==null&&q.renderStart(S,J,ut),L=pt.get(ut),L.init(J),A.push(L),ut.traverseVisible(function(ot){ot.isLight&&ot.layers.test(J.layers)&&(L.pushLight(ot),ot.castShadow&&L.pushShadow(ot))}),S!==ut&&S.traverseVisible(function(ot){ot.isLight&&ot.layers.test(J.layers)&&(L.pushLight(ot),ot.castShadow&&L.pushShadow(ot))}),L.setupLights(),q!==null&&q.updateLights(L.state.lightsArray),E=this.localClippingEnabled,T=ft.init(this.clippingPlanes,E),T===!0&&ft.setGlobalState(this.clippingPlanes,J),q!==null&&Bt.render(L.state.shadowsArray,ut,J);let it=new Set;return S.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Ot=ot.material;if(Ot)if(Array.isArray(Ot))for(let Qt=0;Qt<Ot.length;Qt++){let kt=Ot[Qt];Ks(kt,ut,J,ot),it.add(kt)}else Ks(Ot,ut,J,ot),it.add(Ot)}),L=A.pop(),q!==null&&q.renderEnd(),it},this.compileAsync=function(S,J,ut=null){let it=this.compile(S,J,ut);return new Promise(ot=>{function Ot(){if(it.forEach(function(Qt){let qt=ie.get(Qt).currentProgram;(qt===void 0||qt.isReady())&&it.delete(Qt)}),it.size===0){ot(S);return}setTimeout(Ot,10)}Wt.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Qs=null;function Xa(S){Qs&&Qs(S)}function us(){$n.stop()}function qr(){$n.start()}let $n=new hf;$n.setAnimationLoop(Xa),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(S){Qs=S,St.setAnimationLoop(S),S===null?$n.stop():$n.start()},St.addEventListener("sessionstart",us),St.addEventListener("sessionend",qr),this.render=function(S,J){if(J!==void 0&&J.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;q!==null&&q.renderStart(S,J);let ut=St.enabled===!0&&St.isPresenting===!0,it=W!==null&&(gt===null||ut)&&W.begin(U,gt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(J),J=St.getCamera()),S.isScene===!0&&S.onBeforeRender(U,S,J,gt),L=pt.get(S,A.length),L.init(J),L.state.textureUnits=he.getTextureUnits(),A.push(L),P.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?R.setFromArrayCamera(J):M.setFromProjectionMatrix(P,jn,J.reversedDepth),E=this.localClippingEnabled,T=ft.init(this.clippingPlanes,E),c=Ft.get(S,m.length),c.init(),m.push(c),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let Qt=U.xr.getDepthSensingMesh();Qt!==null&&Yr(Qt,J,-1/0,U.sortObjects)}Yr(S,J,0,U.sortObjects),c.finish(),q!==null&&q.updateLights(L.state.lightsArray),U.sortObjects===!0&&c.sort(jt,Oe),nt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,nt&&Xt.addToRenderList(c,S),this.info.autoReset===!0&&this.info.reset(),T===!0&&ft.beginShadows();let ot=L.state.shadowsArray;if(Bt.render(ot,S,J),T===!0&&ft.endShadows(),(it&&W.hasRenderPass())===!1){let Qt=c.opaque,kt=c.transmissive;if(L.setupLights(),J.isArrayCamera){let qt=J.cameras;if(kt.length>0)for(let ae=0,fe=qt.length;ae<fe;ae++){let be=qt[ae];Ya(Qt,kt,S,be)}nt&&Xt.render(S);for(let ae=0,fe=qt.length;ae<fe;ae++){let be=qt[ae];qa(c,S,be,be.viewport)}}else kt.length>0&&Ya(Qt,kt,S,J),nt&&Xt.render(S),qa(c,S,J)}gt!==null&&tt===0&&(he.updateMultisampleRenderTarget(gt),he.updateRenderTargetMipmap(gt)),it&&W.end(U),S.isScene===!0&&S.onAfterRender(U,S,J),zt.resetDefaultState(),k=-1,$=null,A.pop(),A.length>0?(L=A[A.length-1],he.setTextureUnits(L.state.textureUnits),T===!0&&ft.setGlobalState(U.clippingPlanes,L.state.camera)):L=null,m.pop(),m.length>0?c=m[m.length-1]:c=null,q!==null&&q.renderEnd()};function Yr(S,J,ut,it){if(S.visible===!1)return;if(S.layers.test(J.layers)){if(S.isGroup)ut=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(J);else if(S.isLight)L.pushLight(S),S.castShadow&&L.pushShadow(S);else if(S.isSprite){let Qt=J.isArrayCamera?R:M;if(!S.frustumCulled||S.intersectsFrustum(Qt)){it&&j.setFromMatrixPosition(S.matrixWorld).applyMatrix4(P);let kt=bt.update(S),qt=S.material;qt.visible&&c.push(S,kt,qt,ut,j.z,null,J)}}else if(S.isMesh||S.isLine||S.isPoints){let Qt=J.isArrayCamera?R:M;if(!S.frustumCulled||S.intersectsFrustum(Qt)){let kt=bt.update(S),qt=S.material;if(it&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),j.copy(S.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),j.copy(kt.boundingSphere.center)),j.applyMatrix4(S.matrixWorld).applyMatrix4(P)),Array.isArray(qt)){let ae=kt.groups;for(let fe=0,be=ae.length;fe<be;fe++){let te=ae[fe],we=qt[te.materialIndex];we&&we.visible&&c.push(S,kt,we,ut,j.z,te,J)}}else qt.visible&&c.push(S,kt,qt,ut,j.z,null,J)}}}let Ot=S.children;for(let Qt=0,kt=Ot.length;Qt<kt;Qt++)Yr(Ot[Qt],J,ut,it)}function qa(S,J,ut,it){let{opaque:ot,transmissive:Ot,transparent:Qt}=S;L.setupLightsView(ut),T===!0&&ft.setGlobalState(U.clippingPlanes,ut),it&&Rt.viewport(ct.copy(it)),ot.length>0&&ds(ot,J,ut),Ot.length>0&&ds(Ot,J,ut),Qt.length>0&&ds(Qt,J,ut),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Ya(S,J,ut,it){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[it.id]===void 0){let te=Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[it.id]=new gn(1,1,{generateMipmaps:!0,type:te?wn:Gn,minFilter:Ys,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let Ot=L.state.transmissionRenderTarget[it.id],Qt=it.viewport||ct;Ot.setSize(Qt.z*U.transmissionResolutionScale,Qt.w*U.transmissionResolutionScale);let kt=U.getRenderTarget(),qt=U.getActiveCubeFace(),ae=U.getActiveMipmapLevel();U.setRenderTarget(Ot),U.getClearColor(et),_t=U.getClearAlpha(),_t<1&&U.setClearColor(16777215,.5),U.clear(),nt&&Xt.render(ut);let fe=U.toneMapping;U.toneMapping=Ui;let be=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),L.setupLightsView(it),T===!0&&ft.setGlobalState(U.clippingPlanes,it),ds(S,ut,it),he.updateMultisampleRenderTarget(Ot),he.updateRenderTargetMipmap(Ot),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let we=0,en=J.length;we<en;we++){let ze=J[we],{object:oe,geometry:nn,material:Zt,group:mn}=ze;if(Zt.side===_n&&oe.layers.test(it.layers)){let Fe=Zt.side;Zt.side=Vn,Zt.needsUpdate=!0,fs(oe,ut,it,nn,Zt,mn),Zt.side=Fe,Zt.needsUpdate=!0,te=!0}}te===!0&&(he.updateMultisampleRenderTarget(Ot),he.updateRenderTargetMipmap(Ot))}U.setRenderTarget(kt,qt,ae),U.setClearColor(et,_t),be!==void 0&&(it.viewport=be),U.toneMapping=fe}function ds(S,J,ut){let it=J.isScene===!0?J.overrideMaterial:null;for(let ot=0,Ot=S.length;ot<Ot;ot++){let Qt=S[ot],{object:kt,geometry:qt,group:ae}=Qt,fe=Qt.material;fe.allowOverride===!0&&it!==null&&(fe=it),kt.layers.test(ut.layers)&&fs(kt,J,ut,qt,fe,ae)}}function fs(S,J,ut,it,ot,Ot){q!==null&&ot.isNodeMaterial&&q.setObject(S,ot),S.onBeforeRender(U,J,ut,it,ot,Ot),S.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),ot.onBeforeRender(U,J,ut,it,S,Ot),ot.transparent===!0&&ot.side===_n&&ot.forceSinglePass===!1?(ot.side=Vn,ot.needsUpdate=!0,U.renderBufferDirect(ut,J,it,ot,S,Ot),ot.side=Ps,ot.needsUpdate=!0,U.renderBufferDirect(ut,J,it,ot,S,Ot),ot.side=_n):U.renderBufferDirect(ut,J,it,ot,S,Ot),S.onAfterRender(U,J,ut,it,ot,Ot)}function Ns(S){let J=0;for(let ut of S)ut.texture!==null&&J++;return J}function ps(S,J,ut){J.isScene!==!0&&(J=G);let it=ie.get(S),ot=L.state.lights,Ot=L.state.shadowsArray,Qt=ot.state.version,kt=mt.getParameters(S,ot.state,Ot,J,ut,L.state.lightProbeGridArray),qt=mt.getProgramCacheKey(kt),ae=it.programs;it.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?J.environment:null,it.fog=J.fog;let fe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;it.envMap=B.get(S.envMap||it.environment,fe),it.envMapRotation=it.environment!==null&&S.envMap===null?J.environmentRotation:S.envMapRotation,ae===void 0&&(S.addEventListener("dispose",Me),ae=new Map,it.programs=ae,it.programVariants=new Map);let be=ae.get(qt);if(be!==void 0){if(it.currentProgram===be&&it.lightsStateVersion===Qt)return Pn(S,kt),be}else kt.uniforms=mt.getUniforms(S),q!==null&&S.isNodeMaterial&&q.build(S,ut,kt),S.onBeforeCompile(kt,U),be=mt.acquireProgram(kt,qt),ae.set(qt,be),it.uniforms=kt.uniforms;let te=it.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(te.clippingPlanes=ft.uniform),Pn(S,kt),it.needsLights=Us(S),it.lightsStateVersion=Qt,it.needsLights&&(te.ambientLightColor.value=ot.state.ambient,te.sunLights.value=ot.state.sun,te.sunLightShadows.value=ot.state.sunShadow,te.directionalLights.value=ot.state.directional,te.directionalLightShadows.value=ot.state.directionalShadow,te.spotLights.value=ot.state.spot,te.spotLightShadows.value=ot.state.spotShadow,te.rectAreaLights.value=ot.state.rectArea,te.ltc_1.value=ot.state.rectAreaLTC1,te.ltc_2.value=ot.state.rectAreaLTC2,te.pointLights.value=ot.state.point,te.pointLightShadows.value=ot.state.pointShadow,te.hemisphereLights.value=ot.state.hemi,te.sunShadowMatrix.value=ot.state.sunShadowMatrix,te.sunShadowCascade.value=ot.state.sunShadowCascade,te.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,te.spotLightMatrix.value=ot.state.spotLightMatrix,te.spotLightMap.value=ot.state.spotLightMap,te.pointShadowMatrix.value=ot.state.pointShadowMatrix),it.numLightProbeGrids=Ns(L.state.lightProbeGridArray),it.currentProgram=be,it.uniformsList=null,be}function Gi(S,J,ut,it,ot){let Ot=ie.get(S),Qt=Ot.currentProgram.id+","+it+","+ot,kt=Ot.programVariants.get(Qt);return kt===void 0?(kt=ps(S,J,ut),Ot.programVariants.set(Qt,kt)):(Ot.currentProgram=kt,Ot.uniformsList=null,Ot.outputColorSpace=it,Ot.toneMapping=ot),kt}function Za(S){if(S.uniformsList===null){let J=S.currentProgram.getUniforms();S.uniformsList=Br.seqWithValue(J.seq,S.uniforms)}return S.uniformsList}function Pn(S,J){let ut=ie.get(S);ut.outputColorSpace=J.outputColorSpace,ut.batching=J.batching,ut.batchingColor=J.batchingColor,ut.instancing=J.instancing,ut.instancingColor=J.instancingColor,ut.instancingMorph=J.instancingMorph,ut.skinning=J.skinning,ut.morphTargets=J.morphTargets,ut.morphNormals=J.morphNormals,ut.morphColors=J.morphColors,ut.morphTargetsCount=J.morphTargetsCount,ut.numClippingPlanes=J.numClippingPlanes,ut.numIntersection=J.numClipIntersection,ut.vertexAlphas=J.vertexAlphas,ut.vertexTangents=J.vertexTangents,ut.toneMapping=J.toneMapping}function Ja(S,J,ut,it,ot){J.isScene!==!0&&(J=G),he.resetTextureUnits();let Ot=J.fog,Qt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?J.environment:null,kt=gt===null?U.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Le.workingColorSpace,qt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,ae=B.get(it.envMap||Qt,qt),fe=it.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,be=!!ut.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),te=!!ut.morphAttributes.position,we=!!ut.morphAttributes.normal,en=!!ut.morphAttributes.color,ze=Ui;it.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(ze=U.toneMapping);let oe=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,nn=oe!==void 0?oe.length:0,Zt=ie.get(it),mn=L.state.lights;if(T===!0&&(E===!0||S!==$)){let He=S===$&&it.id===k;ft.setState(it,S,He)}let Fe=!1,Hn=!1;it.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==mn.state.version||ot.isBatchedMesh&&Zt.batching===!1||!ot.isBatchedMesh&&Zt.batching===!0||ot.isBatchedMesh&&Zt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Zt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Zt.instancing===!1||!ot.isInstancedMesh&&Zt.instancing===!0||ot.isSkinnedMesh&&Zt.skinning===!1||!ot.isSkinnedMesh&&Zt.skinning===!0||ot.isInstancedMesh&&Zt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Zt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Zt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Zt.instancingMorph===!1&&ot.morphTexture!==null||Zt.envMap!==ae||it.fog===!0&&Zt.fog!==Ot||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==ft.numPlanes||Zt.numIntersection!==ft.numIntersection)||Zt.vertexAlphas!==fe||Zt.vertexTangents!==be||Zt.morphTargets!==te||Zt.morphNormals!==we||Zt.morphColors!==en||Zt.morphTargetsCount!==nn||Zt.numLightProbeGrids!==Ns(L.state.lightProbeGridArray)?Fe=!0:(Zt.outputColorSpace!==kt||Zt.toneMapping!==ze)&&(Hn=!0):(Fe=!0,Zt.__version=it.version);let Sn=Zt.currentProgram;(Fe===!0||Hn===!0)&&(Sn=Hn===!0?Gi(it,J,ot,kt,ze):ps(it,J,ot),q&&it.isNodeMaterial&&q.onUpdateProgram(it,Sn,Zt));let js=!1,ei=!1,gi=!1,ve=Sn.getUniforms(),ln=Zt.uniforms;if(Rt.useProgram(Sn.program)&&(js=!0,ei=!0,gi=!0),it.id!==k&&(k=it.id,ei=!0),js||$!==S){Rt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ve.setValue(z,"projectionMatrix",S.projectionMatrix),ve.setValue(z,"viewMatrix",S.matrixWorldInverse);let sn=ve.map.cameraPosition;sn!==void 0&&sn.setValue(z,X.setFromMatrixPosition(S.matrixWorld)),pe.logarithmicDepthBuffer&&ve.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&ve.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),$!==S&&($=S,ei=!0,gi=!0)}if(Zt.needsLights&&(mn.state.sunShadowMap.length>0&&ve.setValue(z,"sunShadowMap",mn.state.sunShadowMap,he),mn.state.directionalShadowMap.length>0&&ve.setValue(z,"directionalShadowMap",mn.state.directionalShadowMap,he),mn.state.spotShadowMap.length>0&&ve.setValue(z,"spotShadowMap",mn.state.spotShadowMap,he),mn.state.pointShadowMap.length>0&&ve.setValue(z,"pointShadowMap",mn.state.pointShadowMap,he)),ot.isSkinnedMesh){ve.setOptional(z,ot,"bindMatrix"),ve.setOptional(z,ot,"bindMatrixInverse");let He=ot.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),ve.setValue(z,"boneTexture",He.boneTexture,he))}ot.isBatchedMesh&&(ve.setOptional(z,ot,"batchingTexture"),ve.setValue(z,"batchingTexture",ot._matricesTexture,he),ve.setOptional(z,ot,"batchingIdTexture"),ve.setValue(z,"batchingIdTexture",ot._indirectTexture,he),ve.setOptional(z,ot,"batchingColorTexture"),ot._colorsTexture!==null&&ve.setValue(z,"batchingColorTexture",ot._colorsTexture,he));let dn=ut.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&V.update(ot,ut,Sn),(ei||Zt.receiveShadow!==ot.receiveShadow)&&(Zt.receiveShadow=ot.receiveShadow,ve.setValue(z,"receiveShadow",ot.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&J.environment!==null&&(ln.envMapIntensity.value=J.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=dx()),ei){if(ve.setValue(z,"toneMappingExposure",U.toneMappingExposure),Zt.needsLights&&Zr(ln,gi),Ot&&it.fog===!0&&Nt.refreshFogUniforms(ln,Ot),Nt.refreshMaterialUniforms(ln,it,Ct,Jt,L.state.transmissionRenderTarget[S.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let He=F,sn=0;for(let Wn of L.state.lightProbeGridArray)Wn.texture!==null&&(He.textures[sn]=Wn.texture,He.min[sn]=Wn.boundingBox.min,He.max[sn]=Wn.boundingBox.max,He.resolution[sn]=Wn.resolution,He.intensity[sn]=Wn.intensity,sn++);for(let Wn in He)He[Wn].length=sn;ln.probesSH.value=He.textures,ln.probesMin.value=He.min,ln.probesMax.value=He.max,ln.probesResolution.value=He.resolution,ln.probesIntensity.value=He.intensity}Br.upload(z,Za(Zt),ln,he)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Br.upload(z,Za(Zt),ln,he),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&ve.setValue(z,"center",ot.center),ve.setValue(z,"modelViewMatrix",ot.modelViewMatrix),ve.setValue(z,"normalMatrix",ot.normalMatrix),ve.setValue(z,"modelMatrix",ot.matrixWorld),it.uniformsGroups!==void 0){let He=it.uniformsGroups;for(let sn=0,Wn=He.length;sn<Wn;sn++){let ni=He[sn];Gt.update(ni,Sn),Gt.bind(ni,Sn)}}return Sn}function Zr(S,J){S.ambientLightColor.needsUpdate=J,S.sunLights.needsUpdate=J,S.sunLightShadows.needsUpdate=J,S.directionalLights.needsUpdate=J,S.directionalLightShadows.needsUpdate=J,S.pointLights.needsUpdate=J,S.pointLightShadows.needsUpdate=J,S.spotLights.needsUpdate=J,S.spotLightShadows.needsUpdate=J,S.rectAreaLights.needsUpdate=J,S.hemisphereLights.needsUpdate=J}function Us(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return ht},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return gt},this.setRenderTargetTextures=function(S,J,ut){let it=ie.get(S);it.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),ie.get(S.texture).__webglTexture=J,ie.get(S.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:ut,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,J){let ut=ie.get(S);ut.__webglFramebuffer=J,ut.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(S,J=0,ut=0){gt=S,ht=J,tt=ut;let it=null,ot=!1,Ot=!1;if(S){let kt=ie.get(S);if(kt.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(z.FRAMEBUFFER,kt.__webglFramebuffer),ct.copy(S.viewport),lt.copy(S.scissor),wt=S.scissorTest,Rt.viewport(ct),Rt.scissor(lt),Rt.setScissorTest(wt),k=-1;return}else if(kt.__webglFramebuffer===void 0)he.setupRenderTarget(S);else if(kt.__hasExternalTextures)he.rebindTextures(S,ie.get(S.texture).__webglTexture,ie.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let fe=S.depthTexture;if(kt.__boundDepthTexture!==fe){if(fe!==null&&ie.has(fe)&&(S.width!==fe.image.width||S.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(S)}}let qt=S.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ot=!0);let ae=ie.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ae[J])?it=ae[J][ut]:it=ae[J],ot=!0):S.samples>0&&he.useMultisampledRTT(S)===!1?it=ie.get(S).__webglMultisampledFramebuffer:Array.isArray(ae)?it=ae[ut]:it=ae,ct.copy(S.viewport),lt.copy(S.scissor),wt=S.scissorTest}else ct.copy(y).multiplyScalar(Ct).round(),lt.copy(O).multiplyScalar(Ct).round(),wt=w;if(ut!==0&&(it=Z),Rt.bindFramebuffer(z.FRAMEBUFFER,it)&&Rt.drawBuffers(S,it),Rt.viewport(ct),Rt.scissor(lt),Rt.setScissorTest(wt),ot){let kt=ie.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+J,kt.__webglTexture,ut)}else if(Ot){let kt=J;for(let qt=0;qt<S.textures.length;qt++){let ae=ie.get(S.textures[qt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+qt,ae.__webglTexture,ut,kt)}}else if(S!==null&&ut!==0){let kt=ie.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,kt.__webglTexture,ut)}k=-1};function In(S){let J=ie.get(S);return(J.__readFormat!==S.format||J.__readType!==S.type)&&(J.__readFormat=S.format,J.__readType=S.type,J.__formatReadable=pe.textureFormatReadable(S.format),J.__typeReadable=pe.textureTypeReadable(S.type)),J}this.readRenderTargetPixels=function(S,J,ut,it,ot,Ot,Qt,kt=0){if(!(S&&S.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=ie.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Qt!==void 0&&(qt=qt[Qt]),Array.isArray(qt)&&(qt=qt[0]),qt){let ae=Rt.getBoundFramebuffer(z.READ_FRAMEBUFFER);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,qt);try{let fe=S.textures[kt],be=fe.format,te=fe.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+kt);let we=In(fe);if(we.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=S.width-it&&ut>=0&&ut<=S.height-ot&&z.readPixels(J,ut,it,ot,It.convert(be),It.convert(te),Ot)}finally{Rt.bindFramebuffer(z.READ_FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(S,J,ut,it,ot,Ot,Qt,kt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=ie.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Qt!==void 0&&(qt=qt[Qt]),Array.isArray(qt)&&(qt=qt[0]),qt)if(J>=0&&J<=S.width-it&&ut>=0&&ut<=S.height-ot){let ae=Rt.getBoundFramebuffer(z.READ_FRAMEBUFFER);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,qt);let fe=S.textures[kt],be=fe.format,te=fe.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+kt);let we=In(fe);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,en),z.bufferData(z.PIXEL_PACK_BUFFER,Ot.byteLength,z.STREAM_READ),z.readPixels(J,ut,it,ot,It.convert(be),It.convert(te),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Rt.bindFramebuffer(z.READ_FRAMEBUFFER,ae);let ze=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Od(z,ze,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,en),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ot),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(en),z.deleteSync(ze),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,J=null,ut=0){let it=Math.pow(2,-ut),ot=Math.floor(S.image.width*it),Ot=Math.floor(S.image.height*it),Qt=J!==null?J.x:0,kt=J!==null?J.y:0;he.setTexture2D(S,0),Rt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ut,0,0,Qt,kt,ot,Ot),Rt.unbindTexture()},this.copyTextureToTexture=function(S,J,ut=null,it=null,ot=0,Ot=0){let Qt,kt,qt,ae,fe,be,te,we,en,ze=S.isCompressedTexture?S.mipmaps[Ot]:S.image;if(ut!==null)Qt=ut.max.x-ut.min.x,kt=ut.max.y-ut.min.y,qt=ut.isBox3?ut.max.z-ut.min.z:1,ae=ut.min.x,fe=ut.min.y,be=ut.isBox3?ut.min.z:0;else{let ve=Math.pow(2,-ot);Qt=Math.floor(S.width*ve),kt=Math.floor(S.height*ve),S.isDataArrayTexture?qt=ze.depth:S.isData3DTexture?qt=Math.floor(ze.depth*ve):qt=1,ae=0,fe=0,be=0}it!==null?(te=it.x,we=it.y,en=it.z):(te=0,we=0,en=0);let oe=It.convert(J.format),nn=It.convert(J.type),Zt;J.isData3DTexture?(he.setTexture3D(J,0),Zt=z.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(he.setTexture2DArray(J,0),Zt=z.TEXTURE_2D_ARRAY):(he.setTexture2D(J,0),Zt=z.TEXTURE_2D),Rt.activeTexture(z.TEXTURE0),Rt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,J.flipY),Rt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Rt.pixelStorei(z.UNPACK_ALIGNMENT,J.unpackAlignment);let mn=Rt.getParameter(z.UNPACK_ROW_LENGTH),Fe=Rt.getParameter(z.UNPACK_IMAGE_HEIGHT),Hn=Rt.getParameter(z.UNPACK_SKIP_PIXELS),Sn=Rt.getParameter(z.UNPACK_SKIP_ROWS),js=Rt.getParameter(z.UNPACK_SKIP_IMAGES);Rt.pixelStorei(z.UNPACK_ROW_LENGTH,ze.width),Rt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ze.height),Rt.pixelStorei(z.UNPACK_SKIP_PIXELS,ae),Rt.pixelStorei(z.UNPACK_SKIP_ROWS,fe),Rt.pixelStorei(z.UNPACK_SKIP_IMAGES,be);let ei=S.isDataArrayTexture||S.isData3DTexture,gi=J.isDataArrayTexture||J.isData3DTexture;if(S.isDepthTexture){let ve=ie.get(S),ln=ie.get(J),dn=ie.get(ve.__renderTarget),He=ie.get(ln.__renderTarget);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,dn.__webglFramebuffer),Rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let sn=0;sn<qt;sn++)ei&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ie.get(S).__webglTexture,ot,be+sn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ie.get(J).__webglTexture,Ot,en+sn)),z.blitFramebuffer(ae,fe,ae+Qt,fe+kt,te,we,te+Qt,we+kt,z.DEPTH_BUFFER_BIT,z.NEAREST);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ot!==0||S.isRenderTargetTexture||ie.has(S)){let ve=ie.get(S),ln=ie.get(J);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,K),Rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let dn=0;dn<qt;dn++)ei?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ve.__webglTexture,ot,be+dn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ve.__webglTexture,ot),gi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ln.__webglTexture,Ot,en+dn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ln.__webglTexture,Ot),ot!==0?z.blitFramebuffer(ae,fe,ae+Qt,fe+kt,te,we,te+Qt,we+kt,z.COLOR_BUFFER_BIT,z.NEAREST):gi?z.copyTexSubImage3D(Zt,Ot,te,we,en+dn,ae,fe,Qt,kt):z.copyTexSubImage2D(Zt,Ot,te,we,ae,fe,Qt,kt);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else gi?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(Zt,Ot,te,we,en,Qt,kt,qt,oe,nn,ze.data):J.isCompressedArrayTexture?z.compressedTexSubImage3D(Zt,Ot,te,we,en,ze.width,ze.height,qt,oe,ze.data):z.texSubImage3D(Zt,Ot,te,we,en,Qt,kt,qt,oe,nn,ze):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ot,te,we,Qt,kt,oe,nn,ze.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ot,te,we,ze.width,ze.height,oe,ze.data):z.texSubImage2D(z.TEXTURE_2D,Ot,te,we,Qt,kt,oe,nn,ze);Rt.pixelStorei(z.UNPACK_ROW_LENGTH,mn),Rt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Fe),Rt.pixelStorei(z.UNPACK_SKIP_PIXELS,Hn),Rt.pixelStorei(z.UNPACK_SKIP_ROWS,Sn),Rt.pixelStorei(z.UNPACK_SKIP_IMAGES,js),Ot===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&z.generateMipmap(Zt),Rt.unbindTexture()},this.initRenderTarget=function(S){ie.get(S).__webglFramebuffer===void 0&&he.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?he.setTextureCube(S,0):S.isData3DTexture?he.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?he.setTexture2DArray(S,0):he.setTexture2D(S,0),Rt.unbindTexture()},this.resetState=function(){ht=0,tt=0,gt=null,Rt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var qe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ne=(i,t,e)=>i+(t-i)*e,eu=(i,t,e)=>{let n=qe((e-i)/(t-i));return n*n*(3-2*n)},Ut="#f7c95c",ce="#3ee6a0",se="#ff5a5f",Ue="#8fc7ff",fi="#b79bff",un="#fff4d8",pn=Math.PI*2,$t=(i,t)=>{let e=parseInt(i.slice(1),16);return`rgba(${e>>16},${e>>8&255},${e&255},${t})`};function gc(){let i=1,t=1,e=!1,n=62,s=[],r=0,a=1,o=1,l=1,h=[],d=1,g=y=>()=>(y=y*16807%2147483647)/2147483647;function f(){n=e?34:62;let y=g(4217),O=[],w=0;for(let M=0;M<160+n;M++){let R=M-160-n,T=Math.sin(R/7.2+2.3)*.62+Math.sin(R/3.1)*.3,E=.3+.75*Math.abs(Math.sin(R/14+.5)),P=w;w+=T*.6-w*.035+(y()-.5)*2.3*E,O.push({o:P,c:w,h:Math.max(P,w)+y()*.95*E,l:Math.min(P,w)-y()*.95*E,v:.25+y()*.75})}s=O}let x=()=>s.length-n,p=y=>s[x()+y],v=y=>18+o*(y+.5),u=y=>t*.095+(a-y)/(a-r)*t*.8,_=y=>{let O=2/(y+1),w=s[0].c;return s.map(M=>w+=(M.c-w)*O)},N=y=>{let O=1;return s.map((w,M)=>{let R=M?s[M-1].c:w.o,T=Math.max(w.h-w.l,Math.abs(w.h-R),Math.abs(w.l-R));return O+=(T-O)/y})},C={};function F(){let y=G=>_(G).slice(-n);C.e9=y(9),C.e21=y(21),C.e55=y(55);let O=N(10),w=[],M=1,R=s[0].l;s.forEach((G,nt)=>{let yt=(G.h+G.l)/2,z=yt+O[nt]*2.1,Dt=yt-O[nt]*2.1;M>0?(R=Math.max(R,Dt),G.c<R&&(M=-1,R=z)):(R=Math.min(R,z),G.c>R&&(M=1,R=Dt)),w.push([R,M])}),C.st=w.slice(-n);let T=s.map((G,nt)=>{let yt=s.slice(Math.max(0,nt-14),nt);return yt.length?[Math.max(...yt.map(z=>z.h)),Math.min(...yt.map(z=>z.l))]:[s[nt].h,s[nt].l]});C.don=T.slice(-n),C.bb=s.map((G,nt)=>{let yt=s.slice(Math.max(0,nt-15),nt+1).map(Wt=>Wt.c),z=yt.reduce((Wt,pe)=>Wt+pe,0)/yt.length,Dt=Math.sqrt(yt.reduce((Wt,pe)=>Wt+(pe-z)**2,0)/yt.length);return[z+2*Dt,z-2*Dt,Dt]}).slice(-n);let E=s[0].c,P=0;C.kal=s.map(G=>{E+=P;let nt=G.c-E;return E+=nt*.16,P+=nt*.026,[E,P]}).slice(-n);let X=s.slice(-n);r=Math.min(...X.map(G=>G.l)),a=Math.max(...X.map(G=>G.h));let j=(a-r)*.1;r-=j,a+=j,C.pv=[];for(let G=3;G<n-3;G++){let nt=X.slice(G-3,G+4);X[G].h===Math.max(...nt.map(yt=>yt.h))&&C.pv.push([G,1]),X[G].l===Math.min(...nt.map(yt=>yt.l))&&C.pv.push([G,-1])}}let c=null,L=[],m=y=>L[y]||"",A=(y,O=600)=>{c.font=`${O} ${e?Math.max(11,y*.84):y}px "Archivo Variable",Archivo,sans-serif`};function W(y,O=1){let w=(y.length-1)*O,M=Math.floor(w);if(c.beginPath(),y.forEach((R,T)=>{T<=M&&(T?c.lineTo(R[0],R[1]):c.moveTo(R[0],R[1]))}),M<y.length-1){let R=w-M,T=y[M],E=y[M+1];return c.lineTo(Ne(T[0],E[0],R),Ne(T[1],E[1],R)),[Ne(T[0],E[0],R),Ne(T[1],E[1],R)]}return y[y.length-1]}function U(y,O,w=2,M=1,R=!0){if(y.length<2)return;c.save(),c.lineJoin=c.lineCap="round";let T=W(y,M);c.globalCompositeOperation="lighter",[[w*7,.07],[w*3.4,.15]].forEach(([E,P])=>{c.lineWidth=E,c.strokeStyle=$t(O,P),c.stroke()}),c.globalCompositeOperation="source-over",c.lineWidth=w,c.strokeStyle=O,c.stroke(),R&&M<1&&Y(T[0],T[1],O,w*1.8),c.restore()}function Y(y,O,w,M=4,R=1){c.save(),c.globalCompositeOperation="lighter";let T=c.createRadialGradient(y,O,0,y,O,M*5);T.addColorStop(0,$t(w,.65*R)),T.addColorStop(1,$t(w,0)),c.fillStyle=T,c.fillRect(y-M*5,O-M*5,M*10,M*10),c.fillStyle=$t(un,R),c.beginPath(),c.arc(y,O,M*.7,0,pn),c.fill(),c.restore()}function q(y,O,w,M,R="left",T=1,E=14){c.save(),c.globalAlpha*=T,A(E);let P=c.measureText(w).width,X=8,j=(e?11:E)+11;O=qe(O,j/2+5,t-j/2-5);let G=qe(R==="left"?y:R==="right"?y-P-X*2:y-P/2-X,6,i-P-X*2-6);c.fillStyle="rgba(8,6,3,.86)",c.fillRect(G,O-j/2,P+X*2,j),c.fillStyle=M,c.fillRect(G,O-j/2,2,j),c.fillStyle=un,c.textBaseline="middle",c.fillText(w,G+X,O+1),c.restore()}function Z(y,O,w=1,M=""){let R=p(y),T=v(y),E=O?u(R.l)+14:u(R.h)-14,P=O?1:-1,X=O?ce:se,j=(e?9:13)*(1+(1-w)*1.4);c.save(),c.globalAlpha=w,c.fillStyle=X,c.beginPath(),c.moveTo(T,E),c.lineTo(T+j,E+j*1.5*P),c.lineTo(T-j,E+j*1.5*P),c.fill(),M&&q(T,E+(e?26:32)*P,M,X,"mid",1,13),c.restore()}let K=(y,O,w,M,R=1)=>{let T=Math.max(2,Math.floor(y.length*R));c.save(),c.beginPath(),y.slice(0,T).forEach((E,P)=>P?c.lineTo(...E):c.moveTo(...E)),O.slice(0,T).reverse().forEach(E=>c.lineTo(...E)),c.closePath(),c.fillStyle=$t(w,M),c.fill(),c.restore()},H=(y,O,w=.12)=>{let M=qe((y-O)/w);return M<=0?0:Math.min(1,1-Math.pow(1-M,3))},ht=()=>[v(n-1),u(p(n-1).c)],tt=y=>Math.round(y)+" %",gt=[(y,O)=>{let w=C.don.map((E,P)=>[v(P),u(E[0])]),M=C.don.map((E,P)=>[v(P),u(E[1])]);K(w,M,Ut,.07,y),U(w,Ut,2,y),U(M,Ut,2,y);let R=0,T=0;for(let E=2;E<n;E++){let P=p(E).c>C.don[E][0]?1:p(E).c<C.don[E][1]?-1:0;if(P&&P!==R){R=P;let X=H(y,E/n*.92);if(X){Z(E,P>0,X,T<9?m(P>0?0:1):"");let j=u(P>0?p(E).l-(a-r)*.07:p(E).h+(a-r)*.07),G=Math.min(v(E)+o*(e?7:11)*X,l);c.save(),c.setLineDash([5,5]),c.strokeStyle=$t(se,.8),c.lineWidth=1.5,c.beginPath(),c.moveTo(v(E),j),c.lineTo(G,j),c.stroke(),c.restore()}T++}}},(y,O)=>{let w=0;for(let T=1;T<=n;T++)if(T===n||C.st[T][1]!==C.st[w][1]){let E=C.st[w][1],P=E>0?ce:se,X=w/n,j=T/n,G=qe((y-X)/(j-X));if(G>0){let nt=[],yt=[];for(let z=w;z<T;z++)nt.push([v(z),u(C.st[z][0])]),yt.push([v(z),u(p(z).c)]);nt.length>1&&(K(nt,yt,P,.13,G),U(nt,P,3,G)),Y(nt[0][0],nt[0][1],P,5,G)}w=T}let M=C.st[n-1],R=H(y,.9);if(R){let T=l+(i-l)*.5,E=t*.45,P=(e?30:58)*R,X=M[1]>0?ce:se;c.save(),c.translate(T,E),c.beginPath(),c.moveTo(0,-P*1.15),c.lineTo(P,-P*.7),c.lineTo(P*.92,P*.25),c.quadraticCurveTo(P*.6,P,0,P*1.35),c.quadraticCurveTo(-P*.6,P,-P*.92,P*.25),c.lineTo(-P,-P*.7),c.closePath(),c.fillStyle=$t(X,.14+.05*Math.sin(O*3)),c.fill(),c.strokeStyle=X,c.lineWidth=2.5,c.stroke(),c.restore(),q(T,E+P*1.35+24,m(2),X,"mid",R)}},(y,O)=>{[[C.e9,20],[C.e21,60],[C.e55,120]].forEach(([w,M],R)=>{U(w.map((z,Dt)=>[v(Dt),u(z)]),[un,Ut,"#c98a2b"][R],1.6,qe(y*1.4-R*.15));let T=e?l+(i-l)*.46:l+(i-l)*.5,E=t*(.2+R*.25),P=e?32:Math.min(58,t*.1),X=H(y,.3+R*.16,.22),j=w[n-1]>=w[n-6],G=j?ce:se,nt=(j?1:-1)*[.62,.8,.47][R],yt=-Math.PI/2+(nt*1.3*X+Math.sin(O*2.1+R*2)*.05)+(1-X)*-.6;if(X){c.save(),c.globalAlpha=X,c.translate(T,E),c.lineWidth=2,c.strokeStyle=$t(Ut,.35),c.beginPath(),c.arc(0,0,P,0,pn),c.stroke(),c.strokeStyle=G,c.lineWidth=4,c.beginPath(),c.arc(0,0,P,-Math.PI/2,yt,!j),c.stroke();for(let z=0;z<24;z++)c.rotate(pn/24),c.fillStyle=$t(un,z%6===5?.9:.3),c.fillRect(-.7,-P+5,1.4,5);c.rotate(yt+Math.PI/2),c.fillStyle=un,c.beginPath(),c.moveTo(0,-P+13),c.lineTo(4,0),c.lineTo(-4,0),c.fill(),c.fillStyle=Ut,c.beginPath(),c.moveTo(0,P*.5),c.lineTo(4,0),c.lineTo(-4,0),c.fill(),c.restore(),q(T,E+P+15,M+(j?" \u25B2":" \u25BC"),G,"mid",X,13)}})},(y,O)=>{let w=C.bb.map((G,nt)=>[v(nt),u(G[0])]),M=C.bb.map((G,nt)=>[v(nt),u(G[1])]);K(w,M,fi,.08,y),U(w,fi,1.8,y),U(M,fi,1.8,y);let R=C.bb.map(G=>G[2]),T=6;for(let G=6;G<n-8;G++)R[G]<R[T]&&(T=G);let E=H(y,T/n,.14);if(E){let G=v(Math.max(0,T-5)),nt=v(T+1);c.fillStyle=$t(Ut,.15*E),c.fillRect(G,t*.08,nt-G,t*.8),q((G+nt)/2,t*.1,m(3),Ut,"mid",E)}let P=T+2,X=p(Math.min(n-1,T+6)).c>p(T).c,j=H(y,P/n+.12,.16);if(j){Z(P,X,j,m(X?0:1));let G=O*.55%1,nt=v(P),yt=u(p(P).c);c.save(),c.globalCompositeOperation="lighter";for(let z=0;z<34;z++){let Dt=z*2.4,Wt=G*(50+z*37%90)*(e?.7:1.2);Y(nt+Math.cos(Dt)*Wt,yt+Math.sin(Dt)*Wt,z%3?Ut:fi,2.6,(1-G)*j)}c.strokeStyle=$t(Ut,(1-G)*.7),c.lineWidth=2,c.beginPath(),c.arc(nt,yt,G*(e?80:150),0,pn),c.stroke(),c.restore()}},(y,O)=>{let w=C.pv.filter(X=>X[1]>0).sort((X,j)=>p(j[0]).h-p(X[0]).h),M=C.pv.filter(X=>X[1]<0).sort((X,j)=>p(X[0]).l-p(j[0]).l),R=(X,j,G)=>{let nt=H(y,.06+G*.13,.3);if(!nt)return;let yt=p(X),z=j?yt.l:Math.max(yt.o,yt.c),Dt=j?Math.min(yt.o,yt.c):yt.h,Wt=Math.max(Math.abs(u(z)-u(Dt)),e?15:22),pe=j?u(yt.l)-Wt:u(yt.h),Rt=v(X)-o/2,Ie=(i-8-Rt)*nt,ie=j?ce:se,he=c.createLinearGradient(Rt,0,Rt+Ie,0);he.addColorStop(0,$t(ie,.44)),he.addColorStop(1,$t(ie,.1)),c.fillStyle=he,c.fillRect(Rt,pe,Ie,Wt),c.strokeStyle=$t(ie,.95),c.lineWidth=1.4,c.strokeRect(Rt,pe,Ie,Wt);let B=(O*.22+G*.3)%1*Ie;c.fillStyle=$t(un,.22),c.fillRect(Rt+B,pe,Math.min(24,Ie-B),Wt),q(i-10,pe+Wt/2,m(j?0:1)+" "+[92,88,74,71][G%4],ie,"right",nt,13)};if(R(w[0][0],!1,0),R(M[0][0],!0,1),!e){let X=w.find(G=>Math.abs(u(p(G[0]).h)-u(p(w[0][0]).h))>46),j=M.find(G=>Math.abs(u(p(G[0]).l)-u(p(M[0][0]).l))>46&&[w[0],X].every(nt=>!nt||Math.abs(u(p(nt[0]).h)-u(p(G[0]).l))>52));X&&R(X[0],!1,2),j&&R(j[0],!0,3)}let T=0;for(let X=2;X<n&&T<4;X++){let j=p(X-2),G=p(X),nt=G.l>j.h+.12,yt=G.h<j.l-.12;if(nt||yt){T++;let z=H(y,.5+T*.06);c.fillStyle=$t(Ut,.3*z);let Dt=u(nt?G.l:j.l),Wt=u(nt?j.h:G.h);c.fillRect(v(X-1),Dt,o*7*z,Wt-Dt)}}let E=M[0][0],P=H(y,.8);P&&Z(Math.min(n-1,E+1),!0,P)},(y,O)=>{let[w,M]=ht(),R=i-12-w,T=e?46:90,E=26,P=H(y,.05,.8);c.save(),c.globalCompositeOperation="lighter";for(let G=0;G<T;G++){let nt=g(911+G*137);nt();let yt=0;c.beginPath(),c.moveTo(w,M);for(let z=1;z<=E*P;z++)yt+=(nt()-.5)*t*.062-t*.0012,c.lineTo(w+R*z/E,M+yt+Math.sin(O*1.3+G)*1.5*z/E);c.strokeStyle=$t(yt<0?ce:se,.28),c.lineWidth=1.1,c.stroke()}c.restore();let X=G=>Array.from({length:27},(nt,yt)=>[w+R*yt/26,M+G*t*.235*Math.sqrt(yt/26)]);U(X(-1),Ut,2,P),U(X(1),Ut,2,P);let j=H(y,.8);j&&(q(i-10,M-t*.29,"\u25B2 "+tt(58*j),ce,"right",j,20),q(i-10,M+t*.29,"\u25BC "+tt(42*j),se,"right",j,20)),Y(w,M,Ut,6+Math.sin(O*4))},(y,O)=>{let w=ht()[1],M=v(Math.floor(n*.62));[[.13,78],[.235,51],[.33,24]].forEach(([R,T],E)=>[-1,1].forEach((P,X)=>{let j=H(y,.08+E*.2+X*.06,.34);if(!j)return;let G=qe(w+P*R*t,24,t-24),nt=P<0?ce:se,yt=Ne(M,i-12,j);U([[M,G],[yt,G]],nt,1.8,1,!1);let z=(i-l)*(e?.62:.5),Dt=qe(T-(P>0?7:0)),Wt=T-(P>0?9:0);c.fillStyle="rgba(8,6,3,.85)",c.fillRect(i-z-12,G-13,z,26),c.fillStyle=$t(nt,.42),c.fillRect(i-z-12,G-13,z*Wt/100*j,26),A(15),c.fillStyle=un,c.textBaseline="middle",c.fillText(tt(Wt*j),i-z-3,G+1)})),Y(ht()[0],w,Ut,6+Math.sin(O*4))},(y,O)=>{let w=[[C.e9,un],[C.e21,Ut],[C.e55,"#d9812e"]];K(C.e9.map((P,X)=>[v(X),u(P)]),C.e21.map((P,X)=>[v(X),u(P)]),Ut,.12,y),w.forEach(([P,X],j)=>U(P.map((G,nt)=>[v(nt),u(G)]),X,2.4,qe(y*1.3-j*.12)));for(let P=1;P<n;P++)if(C.e9[P]>C.e21[P]!=C.e9[P-1]>C.e21[P-1]){let X=H(y,P/n*.9);X&&Y(v(P),u(C.e21[P]),C.e9[P]>C.e21[P]?ce:se,6,X)}let M=ht(),R=w.map(([P])=>u(P[n-1])),T=R.map((P,X)=>[P,X]).sort((P,X)=>P[0]-X[0]),E=-99;T.forEach(([P,X])=>{let j=H(y,.78+X*.05);if(!j)return;let G=Math.max(P,E+(e?25:30));E=G,c.strokeStyle=$t(w[X][1],.7),c.lineWidth=1.2,c.beginPath(),c.moveTo(M[0],P),c.lineTo(l+14,G),c.stroke(),q(l+14,G,`${[9,21,55][X]} \xB7 ${Math.round(Math.abs(p(n-1).c-w[X][0][n-1])*10)} pips`,w[X][1],"left",j)})},(y,O)=>{let w=Math.floor((n-1)*y);for(let T=1;T<=w;T++){let E=C.kal[T-1],P=C.kal[T],X=P[1]>0?ce:se,j=2+Math.min(4,Math.abs(P[1])*9);if(U([[v(T-1),u(E[0])],[v(T),u(P[0])]],X,j,1,!1),E[1]>0!=P[1]>0){let G=H(y,T/n);c.strokeStyle=$t(Ut,G),c.lineWidth=2,c.beginPath(),c.arc(v(T),u(P[0]),9+(1-G)*26+Math.sin(O*3+T)*1.5,0,pn),c.stroke()}}let M=C.kal[Math.max(0,w)];Y(v(w),u(M[0]),Ut,6);let R=H(y,.9);if(R){let T=l+(i-l)*.5,E=t*.5,P=e?36:66,X=qe(.5+M[1]*1.6,.06,.94);c.save(),c.globalAlpha=R,c.lineWidth=e?6:9,c.strokeStyle="rgba(255,255,255,.14)",c.beginPath(),c.arc(T,E,P,Math.PI*.8,Math.PI*2.2),c.stroke(),c.strokeStyle=M[1]>0?ce:se,c.beginPath(),c.arc(T,E,P,Math.PI*.8,Math.PI*(.8+1.4*X*R)),c.stroke(),c.restore(),q(T,E+P*.15,(M[1]>0?"+":"\u2212")+Math.abs(M[1]*10).toFixed(1),M[1]>0?ce:se,"mid",R,17)}},(y,O)=>{let w=R=>Math.sin(R/i*pn*(e?3:4.2)+.7),M=[];for(let R=14;R<=i-10;R+=6)M.push([R,t*.5+w(R)*t*.26]);U(M,Ue,2.6,y),U(M.map(([R,T])=>[R,t*.5+Math.sin(R/i*pn*(e?6:8.4)+1.9)*t*.09]),fi,1.4,y),M.forEach(([R],T)=>{if(T<2||T>M.length-2)return;let E=w(M[T-1][0]),P=w(R),X=w(M[T+1][0]);if(P>E&&P>=X||P<E&&P<=X){let j=H(y,R/i*.95),G=R>l;if(!j)return;c.fillStyle=$t(G?Ut:Ue,(G?.2:.07)*j),c.fillRect(R-(G?16:9),t*.06,G?32:18,t*.84),Y(R,M[T][1],G?Ut:Ue,5,j),G&&q(R,t*.08,m(4),Ut,"mid",j,13)}})},(y,O)=>{let w=i*.5,M=t*.5,R=Math.min(i,t)*.17,T=Math.min(i,t)*(e?.41:.43);c.save(),c.fillStyle="rgba(5,4,2,.62)",c.beginPath(),c.arc(w,M,T+26,0,pn),c.fill();for(let P=0;P<24;P++){let X=Math.sin(P*.9+1)*.5+Math.sin(P*.37)*.5,j=P/24*pn-Math.PI/2+.02,G=j+pn/24-.04,nt=H(y,P/24*.7,.22),yt=Math.abs(X)>.72,z=yt?Ut:X>0?ce:se,Dt=R+(T-R)*(.25+Math.abs(X)*.8)*nt;if(c.fillStyle=$t(z,yt?.85+.15*Math.sin(O*4):.5),c.beginPath(),c.arc(w,M,Dt,j,G),c.arc(w,M,R,G,j,!0),c.fill(),P%3===0){A(13),c.fillStyle=$t(un,.8*nt),c.textAlign="center",c.textBaseline="middle";let Wt=j+pn/48;c.fillText(P+"h",w+Math.cos(Wt)*(T+15),M+Math.sin(Wt)*(T+15))}}c.textAlign="left";let E=O*.12%1*pn-Math.PI/2;c.strokeStyle=un,c.lineWidth=2,c.beginPath(),c.moveTo(w,M),c.lineTo(w+Math.cos(E)*T,M+Math.sin(E)*T),c.stroke(),Y(w,M,Ut,6),c.restore()},(y,O)=>{let w=[0,.24,.5,.72,1],M=[],R=[];for(let G=0;G<4;G++){let nt=Math.round((n-1)*w[G]),yt=Math.round((n-1)*w[G+1]),z=(p(yt).c-p(nt).c)/(a-r);R.push(Math.abs(z)>.16?5:6),M.push(Math.abs(z)>.16?z>0?ce:se:Ue)}for(let G=0;G<4;G++){let nt=w[G],yt=w[G+1],z=qe((y-nt)/(yt-nt));if(!z)continue;let Dt=18+(l-22)*nt,Wt=Ne(Dt,18+(l-22)*yt,z),pe=c.createLinearGradient(0,0,0,t);pe.addColorStop(0,$t(M[G],.3)),pe.addColorStop(1,$t(M[G],.03)),c.fillStyle=pe,c.fillRect(Dt,t*.06,Wt-Dt-2,t*.84),c.fillStyle=M[G],c.fillRect(Dt,t*.06,Wt-Dt-2,3),z>.5&&(!e||G%2===0)&&q(Dt+6,t*.06+22,m(R[G]),M[G],"left",eu(.5,1,z))}let T=[4,5,3],E=l+26,P=i-l-56,X=(G,nt)=>[E+P*G/2,t*.5+(nt-(T[G]-1)/2)*t*(e?.11:.13)],j=H(y,.3,.4);c.save(),c.globalAlpha=j;for(let G=0;G<2;G++)for(let nt=0;nt<T[G];nt++)for(let yt=0;yt<T[G+1];yt++){let z=X(G,nt),Dt=X(G+1,yt),Wt=(O*.9+nt*.31+yt*.17+G*.5)%1;c.strokeStyle=$t(Ut,.22),c.lineWidth=1,c.beginPath(),c.moveTo(...z),c.lineTo(...Dt),c.stroke(),(nt+yt)%2&&(c.fillStyle=un,c.fillRect(Ne(z[0],Dt[0],Wt)-1,Ne(z[1],Dt[1],Wt)-1,2.4,2.4))}T.forEach((G,nt)=>{for(let yt=0;yt<G;yt++)Y(...X(nt,yt),nt===2?[ce,Ue,Ut][yt]:Ut,e?4:6,.6+.4*Math.sin(O*3+yt*2+nt))}),c.restore()},(y,O)=>{let w=Ne(0,.5+.36*Math.sin(O*.7+1),H(y,.05,.5)),M=l+(i-l)*.5,R=e?18:30,T=t*.14,E=t*.8,P=c.createLinearGradient(0,T,0,E);P.addColorStop(0,se),P.addColorStop(.5,Ut),P.addColorStop(1,Ue),c.save(),c.lineCap="round",c.lineWidth=R+8,c.strokeStyle="rgba(255,255,255,.12)",c.beginPath(),c.moveTo(M,T),c.lineTo(M,E),c.stroke(),c.strokeStyle=P,c.lineWidth=R-4,c.beginPath(),c.moveTo(M,E),c.lineTo(M,Ne(E,T,w)),c.stroke(),c.fillStyle=Ue,c.beginPath(),c.arc(M,E+R*.7,R*1.05,0,pn),c.fill(),c.restore(),q(M-R-8,Ne(E,T,w),String(Math.round(w*100)),w>.7?se:Ut,"right",1,22);let X=Math.floor(n*y);for(let j=0;j<X;j++){let G=qe(.5+(p(j).c-C.e21[j])/(a-r)*3),nt=G>.72?se:G<.28?Ue:Ut,yt=Math.abs(G-.5)*1.5;c.fillStyle=$t(nt,.18+yt*.6),c.fillRect(v(j)-o*.4,t*.9-yt*t*.13,o*.8,yt*t*.13+3),(G>.93||G<.07)&&Y(v(j),G>.5?u(p(j).h)-10:u(p(j).l)+10,nt,4.5)}},(y,O)=>{let w=e?13:20,M=Array(w).fill(0);for(let E=0;E<n;E++){let P=p(E);for(let X=0;X<w;X++){let j=a-(X+.5)/w*(a-r);j<P.h&&j>P.l&&(M[X]+=P.v)}}let R=Math.max(...M),T=t*.8/w;M.forEach((E,P)=>{let X=H(y,P/w*.6,.35),j=t*.095+P*T,G=i*(e?.55:.5)*E/R*X,nt=38+P*37%53,yt=nt>60?ce:nt<48?se:Ut,z=c.createLinearGradient(i,0,i-G,0);z.addColorStop(0,$t(yt,.75)),z.addColorStop(1,$t(yt,.08)),c.fillStyle=z,c.fillRect(i-8-G,j+1.5,G,T-3),P%2===0&&E/R>.25&&X>.8&&(A(13),c.fillStyle=un,c.textAlign="right",c.textBaseline="middle",c.fillText(tt(nt),i-15,j+T/2+1),c.textAlign="left")})},(y,O)=>{let w=i*.5,M=t*.5,R=Math.min(i,t)*.4,T=["M15","H1","H4","D1"],E=[1,1,-1,1];c.save(),c.fillStyle="rgba(5,4,2,.66)",c.beginPath(),c.arc(w,M,R+20,0,pn),c.fill(),T.forEach((X,j)=>{let G=R*(1-j*.21),nt=H(y,j*.15,.35),yt=E[j]>0?ce:se,z=O*(.25+j*.12)*(j%2?-1:1),Dt=pn*[.72,.6,.44,.82][j]*nt;c.lineWidth=1,c.strokeStyle="rgba(255,255,255,.12)",c.beginPath(),c.arc(w,M,G,0,pn),c.stroke(),c.lineCap="round",c.globalCompositeOperation="lighter",[[14,.13],[6,.95]].forEach(([Wt,pe])=>{c.lineWidth=Wt,c.strokeStyle=$t(yt,pe),c.beginPath(),c.arc(w,M,G,z,z+Dt),c.stroke()}),c.globalCompositeOperation="source-over",Y(w+Math.cos(z+Dt)*G,M+Math.sin(z+Dt)*G,yt,5,nt)});let P=O*1.4;if(c.createConicGradient){let X=c.createConicGradient(P,w,M);X.addColorStop(0,$t(Ut,0)),X.addColorStop(.86,$t(Ut,0)),X.addColorStop(1,$t(Ut,.4)),c.fillStyle=X,c.beginPath(),c.arc(w,M,R,0,pn),c.fill()}c.restore(),T.forEach((X,j)=>{let G=H(y,.3+j*.12,.2);q(w,M-R*(1-j*.21),X+(E[j]>0?"  \u25B2":"  \u25BC"),E[j]>0?ce:se,"mid",G)})},(y,O)=>{let w=e?20:30,M=e?12:13,R=t*.82/w,T=Math.floor((i-24)/M*y);for(let E=0;E<w;E++){let P=Math.sin(E*2.3)*.5+Math.sin(E*.77+1)*.5,X=a-(E+.5)/w*(a-r)*1.08;for(let j=0;j<T;j++){let G=qe(P*.8+Math.sin(j*.11+E)*.22+Math.sin(O*.8+j*.3+E*1.7)*.06);if(G<.28)continue;let nt=G>.8?un:G>.6?Ut:"#c2521b";c.fillStyle=$t(nt,G*.52),c.fillRect(12+j*M,t*.08+E*R,M-1,R-1)}}for(let E=2;E<n;E+=e?3:4){let P=p(E),X=H(y,E/n*.85),j=P.c>P.o,G=P.v*P.v*(e?17:30)*X*(1+.04*Math.sin(O*3+E));if(G<3)continue;let nt=c.createRadialGradient(v(E)-G*.3,u(P.c)-G*.3,0,v(E),u(P.c),G);nt.addColorStop(0,$t(j?ce:se,.9)),nt.addColorStop(1,$t(j?ce:se,.22)),c.fillStyle=nt,c.beginPath(),c.arc(v(E),u(P.c),G,0,pn),c.fill(),c.strokeStyle=$t(j?ce:se,.9),c.lineWidth=1,c.stroke()}},(y,O)=>{let w=Math.floor(n*.24),M=Math.floor(n*.12),R=n-w,T=u(p(R).c),E=[],P=[];for(let Dt=0;Dt<w;Dt++)E.push([v(M+Dt),u(p(M+Dt).c)]);let X=g(77);for(let Dt=0;Dt<w;Dt++)P.push([v(R+Dt),u(p(R+Dt).c)+(X()-.5)*t*.03]);let j=(Dt,Wt,pe)=>{c.fillStyle=$t(Wt,.12*pe),c.fillRect(v(Dt)-o/2,t*.07,o*w,t*.82),c.strokeStyle=$t(Wt,.8*pe),c.lineWidth=1.5,c.strokeRect(v(Dt)-o/2,t*.07,o*w,t*.82)},G=H(y,.02),nt=H(y,.3);if(j(M,Ue,G),U(E,Ue,2.6,qe(y*3)),nt){j(R,Ut,nt),U(P,Ue,2.6,qe((y-.3)*3.2));let Dt=v(M+w),Wt=H(y,.22,.3);c.save(),c.setLineDash([3,7]),c.lineDashOffset=-O*26,c.strokeStyle=$t(Ut,.9),c.lineWidth=2,c.beginPath(),c.moveTo(Dt,t*.13),c.bezierCurveTo(Ne(Dt,v(R),.3),t*.01,Ne(Dt,v(R),.7),t*.01,Ne(Dt,v(R),Wt),t*.13),c.stroke(),c.restore(),q((Dt+v(R))/2,t*.07,"91 %",Ut,"mid",nt,18)}let yt=[ht()],z=ht()[1];for(let Dt=1;Dt<18;Dt++)z-=Math.sin(Dt/3.3)*t*.022+(X()-.5)*t*.035,yt.push([Ne(ht()[0],i-14,Dt/17),qe(z,30,t-30)]);y>.62&&(K(yt.map(([Dt,Wt],pe)=>[Dt,Wt-pe*3]),yt.map(([Dt,Wt],pe)=>[Dt,Wt+pe*3]),Ut,.13,qe((y-.62)/.38)),U(yt,Ut,2.8,qe((y-.62)/.38)))}],k=(y,O,w,M=1,R=14,T=1.6,E)=>{M<=0||(c.save(),c.globalAlpha=M,E&&c.setLineDash([6,6]),c.strokeStyle=O,c.lineWidth=T,c.beginPath(),c.moveTo(R,y),c.lineTo(Ne(R,i-12,M),y),c.stroke(),c.restore(),w&&q(i-10,y,w,O,"right",M,12))},$=()=>s.slice(-n),ct=()=>{let y=0;for(let O=1;O<n;O++)p(O).h>p(y).h&&(y=O);return y},lt=()=>{let y=0;for(let O=1;O<n;O++)p(O).l<p(y).l&&(y=O);return y},wt=()=>{let y=.5,O=.5;return s.map((w,M)=>{let R=M?w.c-s[M-1].c:0;return y+=(Math.max(R,0)-y)/10,O+=(Math.max(-R,0)-O)/10,100*y/(y+O+1e-6)}).slice(-n)},et=(y=.26)=>{let O=t*(1-y);return c.fillStyle="rgba(7,5,2,.93)",c.fillRect(8,O,i-16,t*y-8),c.strokeStyle=$t(Ut,.4),c.lineWidth=1,c.strokeRect(8,O,i-16,t*y-8),[O+10,t-18]},_t=(y,O,w,M,R,T=.28)=>{c.fillStyle=$t(R,T),c.fillRect(y,O,w,M),c.strokeStyle=$t(R,.9),c.lineWidth=1.3,c.strokeRect(y,O,w,M)},Lt=()=>{let y=[],O=$(),w=[];for(let M=2;M<n-2;M++){let R=O.slice(M-2,M+3);O[M].h===Math.max(...R.map(T=>T.h))&&w.push([M,1]),O[M].l===Math.min(...R.map(T=>T.l))&&w.push([M,-1])}return w.forEach(([M,R])=>{let T=y[y.length-1];T&&T[1]===R?(R>0?p(M).h>p(T[0]).h:p(M).l<p(T[0]).l)&&(y[y.length-1]=[M,R]):y.push([M,R])}),y},Jt=(y,O)=>y.forEach(([w,M,R],T)=>k(u(w),M,R,H(O,T/y.length*.7,.3),14,1.6,T%2)),Ct=(y,O,w)=>{for(let M=0;M<y;M++)O(M,H(w,M/y*.75,.25))},jt={zones:(y,O)=>gt[4](y,O),ema:y=>[[C.e9,un],[C.e21,Ut],[C.e55,"#d9812e"]].forEach(([O,w],M)=>U(O.map((R,T)=>[v(T),u(R)]),w,2.6,qe(y*1.3-M*.12))),bb:y=>{let O=C.bb.map((M,R)=>[v(R),u(M[0])]),w=C.bb.map((M,R)=>[v(R),u(M[1])]);K(O,w,Ue,.1,y),U(O,Ue,2,y),U(w,Ue,2,y),U(C.bb.map((M,R)=>[v(R),u((M[0]+M[1])/2)]),Ut,1.3,y)},spt:(y,O)=>gt[1](Math.min(y,.89),O),trl:(y,O)=>gt[1](y,O),vp:(y,O)=>{gt[13](y,O),k(t*.47,Ut,"POC",H(y,.8))},lrc:y=>{let O=0,w=0,M=0,R=0;$().forEach((j,G)=>{O+=G,w+=j.c,M+=G*j.c,R+=G*G});let T=(n*M-O*w)/(n*R-O*O),E=(w-T*O)/n,P=(a-r)*.2,X=j=>[[v(0),u(E+j*P)],[v(n-1)+(i-l)*.7,u(E+T*n*1.15+j*P)]];K(X(1),X(-1),Ue,.1),U(X(1),Ue,2,y),U(X(-1),Ue,2,y),U(X(0),Ut,1.6,y)},ses:y=>[["Asia",.02,.3,fi],["Londres",.34,.3,Ue],["NY",.67,.3,Ut]].forEach(([O,w,M,R],T)=>{let E=H(y,T*.25,.4),P=Math.floor(n*w),X=Math.floor(n*(w+M));if(!E)return;let j=$().slice(P,X),G=u(Math.max(...j.map(yt=>yt.h))),nt=u(Math.min(...j.map(yt=>yt.l)));_t(v(P),G-6,(v(X)-v(P))*E,nt-G+12,R,.16),q(v(P)+4,G-20,O,R,"left",E,13)}),piv:y=>{let O=(a+r)/2,w=(a-r)*.155;Jt([[O,Ut,"P"],[O+w,se,"R1"],[O+w*2.1,se,"R2"],[O-w,ce,"S1"],[O-w*2.1,ce,"S2"]],y)},cam:y=>{let O=p(n-1).c,w=(a-r)*.12;Jt([[O+w,Ut,"H3"],[O+w*1.8,se,"H4"],[O-w,Ut,"L3"],[O-w*1.8,ce,"L4"]],y)},lvl:y=>Jt([[p(ct()).h,se,"PDH"],[p(lt()).l,ce,"PDL"],[Ne(r,a,.56),Ut,"00:00 NY"]],y),mag:y=>Jt([[Ne(r,a,.25),Ue,"3.950"],[Ne(r,a,.5),Ut,"4.000"],[Ne(r,a,.75),Ue,"4.050"]],y),nws:(y,O)=>[.18,.47,.8].forEach((w,M)=>{let R=H(y,w*.8),T=v(Math.floor(n*w));R&&(c.fillStyle=$t(se,.5*R),c.fillRect(T-1,t*.08,2,t*.8),Y(T,t*.1,se,6+Math.sin(O*4+M)*1.5,R),q(T,t*.1+24,["NFP","CPI","FED"][M],se,"mid",R,13))}),rsi:y=>{let[O,w]=et(.34),M=R=>Ne(w,O,R/100);k(M(70),$t(se,.7),"70",1),k(M(30),$t(ce,.7),"30",1),U(wt().map((R,T)=>[v(T),M(R)]),fi,2.6,y)},div:y=>{jt.rsi(y);let O=ct(),w=H(y,.6),M=qe(O+Math.floor(n*.2),0,n-1);U([[v(O-6<0?0:O-6),u(p(Math.max(0,O-6)).h)],[v(O),u(p(O).h)]],Ut,2.4,w),q(v(O),u(p(O).h)-18,"DIV",Ut,"mid",w)},macd:y=>{let[O,w]=et(.34),M=C.e9.map((E,P)=>E-C.e21[P]),R=Math.max(...M.map(Math.abs)),T=E=>(O+w)/2-E/R*(w-O)*.46;Ct(n,(E,P)=>{c.fillStyle=$t(M[E]>0?ce:se,.6);let X=T(M[E]*P);c.fillRect(v(E)-o*.34,Math.min(X,T(0)),o*.68,Math.abs(X-T(0))+1)},y),U(M.map((E,P)=>[v(P),T(E)]),Ut,2,y)},dxy:y=>{let[O,w]=et(.38);Ct(n,(M,R)=>{let T=p(M),E=P=>Ne(O+8,w-4,(P-r)/(a-r));c.fillStyle=$t(T.c<T.o?Ue:"#5b6474",R),c.fillRect(v(M)-o*.3,Math.min(E(T.o),E(T.c)),o*.6,Math.abs(E(T.o)-E(T.c))+1.5)},y),q(18,O+12,"DXY",Ue)},snp:(y,O)=>{let w=lt()+1,M=H(y,.2,.3),R=u(p(w).c),T=v(w),E=t*.1;M&&(c.save(),c.strokeStyle=Ut,c.lineWidth=2,[18,34].forEach(P=>{c.beginPath(),c.arc(T,R,P*(1+(1-M)*3)*(e?.75:1.2),O,O+5),c.stroke()}),c.beginPath(),c.moveTo(T-60*M,R),c.lineTo(T+60*M,R),c.moveTo(T,R-60*M),c.lineTo(T,R+60*M),c.stroke(),c.restore(),[[E,se,m(2)],[-E,ce,"TP1"],[-E*2.1,ce,"TP2"],[-E*3.2,ce,"TP3"]].forEach(([P,X,j],G)=>k(R+P,X,j,H(y,.45+G*.1),T)),q(T-40,R-52,"9/10",Ut,"right",M,20))},fpl:(y,O)=>{let w=0;for(let R=3;R<n;R++){let T=C.e9[R]>C.e21[R]?1:-1;if(w&&T!==w){let E=H(y,R/n*.85);E&&Z(R,T>0,E,m(T>0?0:1))}w=T}let M=C.e21.map((R,T)=>[v(T),u(R)]);U(M,Ut,2.6+Math.sin(O*5),y)},smt:y=>{jt.dxy(y);let O=ct();U([[v(Math.max(0,O-9)),u(p(Math.max(0,O-9)).h)],[v(O),u(p(O).h)]],se,2.6,H(y,.5,.4)),q(v(O),u(p(O).h)-18,"SMT",se,"mid",H(y,.8))},bos:y=>{let O=Lt();U(O.map(([w,M])=>[v(w),u(M>0?p(w).h:p(w).l)]),Ut,2,y),O.forEach(([w,M],R)=>{let T=O[R-2],E=H(y,R/O.length*.9);if(!T||!E)return;let P=M>0?p(w).h-p(T[0]).h:p(w).l-p(T[0]).l,X=M>0?P>0?"HH":"LH":P>0?"HL":"LL";if(q(v(w),u(M>0?p(w).h:p(w).l)+(M>0?-18:20),X,P>0?ce:se,"mid",E,12),X==="HH"||X==="LL"){let j=u(M>0?p(T[0]).h:p(T[0]).l);c.save(),c.setLineDash([5,5]),c.strokeStyle=X==="HH"?ce:se,c.lineWidth=1.6,c.beginPath(),c.moveTo(v(T[0]),j),c.lineTo(Ne(v(T[0]),v(w),E),j),c.stroke(),c.restore()}})},ob:y=>{let O=0;C.pv.forEach(([w,M],R)=>{if(O>3||R%2)return;O++;let T=H(y,O*.16,.35),E=p(w);T&&(_t(v(w)-o*.5,u(E.h),(i-14-v(w))*T,Math.max(14,u(E.l)-u(E.h)),M>0?se:ce,.2),q(v(w)+o,(u(E.h)+u(E.l))/2,"OB",M>0?se:ce,"left",T,12))})},htfz:y=>[["D1",.8,se],["H4",.62,se],["H4",.26,ce],["D1",.1,ce]].forEach(([O,w,M],R)=>{let T=H(y,R*.16,.4),E=t*(O==="D1"?.1:.065);T&&(_t(14,u(Ne(r,a,w))-E/2,(i-28)*T,E,M,.2),q(20,u(Ne(r,a,w)),O,M,"left",T,13))}),fvgm:y=>["M15","H1","H4","D1"].forEach((O,w)=>{let M=H(y,w*.18,.35),R=t*(.2+w*.19),T=[Ut,Ue,fi,ce][w],E=v(Math.floor(n*(.1+w*.16)));M&&(_t(E,R,(i-60-E)*M,t*.07,T,.16),c.fillStyle=$t(T,.4),c.fillRect(E,R,(i-60-E)*M*[.72,.48,.33,.2][w],t*.07),q(i-10,R+t*.035,O+" "+[72,48,33,20][w]+" %",T,"right",M,12))}),kz:y=>[["Asia",.04,.2,fi],["Londres",.33,.15,Ue],["NY",.62,.15,Ut]].forEach(([O,w,M,R],T)=>{let E=H(y,T*.25,.3),P=v(Math.floor(n*w)),X=n*M*o;E&&(c.fillStyle=$t(R,.2*E),c.fillRect(P,t*.06,X,t*.85),c.fillStyle=R,c.fillRect(P,t*.06,X*E,3),q(P+4,t*.06+20,O,R,"left",E,13))}),sbt:(y,O)=>{jt.kz(y,O),_t(v(Math.floor(n*.64)),t*.4,n*.1*o*H(y,.7),t*.08,ce,.4)},adr:y=>{let O=l+(i-l)*.45,w=t*.12,M=t*.86,R=.68*H(y,.2,.6);c.fillStyle="rgba(255,255,255,.1)",c.fillRect(O-13,w,26,M-w);let T=c.createLinearGradient(0,M,0,w);T.addColorStop(0,ce),T.addColorStop(1,se),c.fillStyle=T,c.fillRect(O-13,M-(M-w)*R,26,(M-w)*R),q(O,M-(M-w)*R-18,"ADR "+tt(R*100),Ut,"mid",1,15),k(w,$t(se,.8),"",H(y,.5)),k(M,$t(ce,.8),"",H(y,.5))},prs:y=>{let[O,w]=et(.3);Ct(n,(M,R)=>{let T=p(M),E=qe(.5+(T.c-T.o)/(T.h-T.l+.01)*.5),P=w-O;c.fillStyle=$t(se,.75*R),c.fillRect(v(M)-o*.36,O,o*.72,P*(1-E)),c.fillStyle=$t(ce,.75*R),c.fillRect(v(M)-o*.36,O+P*(1-E),o*.72,P*E)},y)},mtf:(y,O)=>["M5","M15","H1","H4","D1"].forEach((w,M)=>{let R=H(y,M*.14,.25),T=t*(.18+M*.15),E=M!==2,P=E?ce:se;R&&(c.fillStyle="rgba(8,6,3,.9)",c.fillRect(i-(e?108:176),T-18,e?98:164,36),c.fillStyle=$t(P,.3),c.fillRect(i-(e?108:176),T-18,(e?98:164)*R,36),A(16),c.fillStyle=un,c.textBaseline="middle",c.fillText(w+(E?"   \u25B2":"   \u25BC"),i-(e?98:160),T+1))}),sqz:(y,O)=>gt[3](y,O),vwap:y=>{let O=0,w=0,M=$().map(E=>(O+=E.c*E.v,w+=E.v,O/w)),R=(a-r)*.15,T=E=>M.map((P,X)=>[v(X),u(P+E*R*Math.sqrt((X+2)/n))]);K(T(1.6),T(-1.6),Ue,.08,y),[1,-1,1.6,-1.6].forEach(E=>U(T(E),Ue,1.2,y,!1)),U(T(0),Ut,3,y)},avw:y=>[[ct(),se],[lt(),ce]].forEach(([O,w])=>{let M=0,R=0,T=[];for(let E=O;E<n;E++)M+=p(E).c*p(E).v,R+=p(E).v,T.push([v(E),u(M/R)]);U(T,w,2.6,y),Y(T[0][0],T[0][1],w,6)}),ote:y=>{let O=p(ct()).h,w=p(lt()).l,M=u(Ne(w,O,.79)),R=u(Ne(w,O,.62)),T=H(y,.2,.5);_t(v(Math.min(ct(),lt())),M,(i-14-v(Math.min(ct(),lt())))*T,R-M,Ut,.26),q(i-10,(M+R)/2,"OTE 62-79 %",Ut,"right",T)},fib:(y,O)=>{let w=p(ct()).h,M=p(lt()).l;[[0,un],[.236,Ue],[.382,ce],[.5,Ut],[.618,Ut],[.786,se],[1,un]].forEach(([R,T],E,P)=>{let X=H(y,E*.09,.35),j=u(Ne(M,w,R));E&&(c.fillStyle=$t(T,.09*X),c.fillRect(14,j,i-26,u(Ne(M,w,P[E-1][0]))-j)),k(j,T,String(R),X)}),U([[v(ct()),u(w)],[v(lt()),u(M)]],un,1.6,H(y,0,.4))},ivc:(y,O)=>$().forEach((w,M)=>{if(Math.abs(w.c-w.o)<(a-r)*.085)return;let R=H(y,M/n*.8);R&&(_t(v(M)-o*.6,u(w.h)-4,o*1.2,u(w.l)-u(w.h)+8,Ut,.3*R),Y(v(M),u(w.h)-14,Ut,5,R))}),wyk:(y,O)=>{let w=lt(),M=H(y,.1,.4),R=u(p(w).l)-t*.05;_t(v(Math.max(0,w-10)),R-t*.16,o*20*M,t*.16,Ue,.14),Z(w,!0,H(y,.6),"Spring")},orb:y=>{let O=Math.floor(n*.35),w=t*.36,M=t*.52,R=H(y,.1,.4);_t(v(O),w,o*6*R,M-w,Ut,.3),k(w,ce,"ORB \u25B2",H(y,.4),v(O)),k(M,se,"ORB \u25BC",H(y,.5),v(O))},reg:y=>{for(let O=0;O<4;O++){let w=H(y,O*.2,.3),M=18+(l-22)*O/4,R=(l-22)/4,T=Math.abs(p(Math.min(n-1,Math.round(n*(O+1)/4))).c-p(Math.round(n*O/4)).c)/(a-r)>.16;c.fillStyle=$t(T?ce:Ut,.65*w),c.fillRect(M,t*.05,R*w-3,14),q(M+3,t*.05+34,m(T?5:6),T?ce:Ut,"left",e&&O%2?0:w,12)}},swp:(y,O)=>[[ct(),1],[lt(),-1]].forEach(([w,M],R)=>{let T=H(y,.2+R*.3,.3),E=u(M>0?p(w).h:p(w).l);T&&(c.save(),c.setLineDash([4,5]),c.strokeStyle=un,c.lineWidth=1.4,c.beginPath(),c.moveTo(v(Math.max(0,w-13)),E+M*7),c.lineTo(v(w)+16,E+M*7),c.stroke(),c.restore(),Y(v(w),E,M>0?se:ce,9+Math.sin(O*5)*2,T),q(v(w),E-M*24,"$$$",M>0?se:ce,"mid",T))}),cone:(y,O)=>{let[w,M]=ht(),R=E=>Array.from({length:20},(P,X)=>[Ne(w,i-12,X/19),M+E*t*.24*Math.sqrt(X/19)]);K(R(-1.45),R(1.45),Ue,.12,y),K(R(-1),R(1),Ut,.2,y),[1.45,-1.45].forEach(E=>U(R(E),Ue,1.8,y)),[1,-1].forEach(E=>U(R(E),Ut,2.4,y));let T=H(y,.8);q(i-10,M-t*.24,"70 %",Ut,"right",T),q(i-10,M-t*.37,"90 %",Ue,"right",T),Y(w,M,Ut,6+Math.sin(O*4))},ofl:(y,O)=>{let[w,M]=et(.24),R=0,T=$().map(X=>R+=(X.c-X.o)*X.v),E=Math.min(...T),P=Math.max(...T);Ct(n,(X,j)=>{let G=p(X),nt=G.v*G.v*(e?15:27)*j,yt=G.c>G.o?ce:se;nt>3&&(c.fillStyle=$t(yt,.32),c.strokeStyle=yt,c.lineWidth=1.2,c.beginPath(),c.arc(v(X),u((G.o+G.c)/2),nt*(1+.05*Math.sin(O*3+X)),0,pn),c.fill(),c.stroke())},y),U(T.map((X,j)=>[v(j),Ne(M,w,(X-E)/(P-E))]),Ut,2.4,y),q(18,w+12,"CVD",Ut)},tpo:y=>{let w=t*.8/15;for(let M=0;M<3;M++)for(let R=0;R<15;R++){let T=Math.round((e?5:8)*Math.exp(-(((R-7-M*1.4+1.6)/3.2)**2))),E=H(y,M*.25+R*.01,.3);for(let P=0;P<T*E;P++)c.fillStyle=$t([Ue,Ut,fi][M],.28+.5*(T/8)),c.fillRect(i*(.05+M*.32)+P*(e?11:19),t*.1+R*w,(e?11:19)-2,w-2)}k(t*.1+8.4*w,Ut,"POC",H(y,.8))},tln:y=>{let O=C.pv.filter(M=>M[1]>0),w=C.pv.filter(M=>M[1]<0);[[O,se,"h"],[w,ce,"l"]].forEach(([M,R,T])=>{if(M.length<2)return;let E=M[Math.floor(M.length/3)],P=M[M.length-1],X=u(p(E[0])[T]),j=u(p(P[0])[T]),G=i-14,nt=(j-X)/(v(P[0])-v(E[0]));U([[v(E[0]),X],[G,qe(X+nt*(G-v(E[0])),16,t-16)]],R,2.4,y),Y(v(E[0]),X,R,5),Y(v(P[0]),j,R,5,H(y,.6))})},pat:(y,O)=>{let w=ct(),M=[-14,-9,0,9,14].map(E=>qe(w+E,0,n-1)),R=u(p(M[0]).l),T=[[v(M[0]),R],[v(M[1])-o*2,u(p(M[1]).h)-6],[v(M[1])+o*2,R-t*.06],[v(w),u(p(w).h)-6],[v(M[3])-o*2,R-t*.05],[v(M[3]),u(p(M[3]).h)-6],[v(M[4]),R]];U(T,Ut,2.6,y),k(R-t*.03,un,"",H(y,.7),v(M[0]),1.6,1),q(v(w),u(p(w).h)-24,"H-C-H",Ut,"mid",H(y,.8))},gap:y=>[["NWOG",.3,.34,Ut],["NDOG",.62,.68,Ue]].forEach(([O,w,M,R],T)=>{let E=H(y,T*.3,.5),P=u(Ne(r,a,M)),X=u(Ne(r,a,w));_t(14,P,(i-28)*E,X-P,R,.28),k((P+X)/2,un,"",E,14,1,1),q(20,(P+X)/2,O,R,"left",E)}),po3:y=>[["A",Ue],["M",se],["D",ce]].forEach(([O,w],M)=>{let R=H(y,M*.25,.35),T=18+(l-22)*M/3,E=(l-22)/3;c.fillStyle=$t(w,.16*R),c.fillRect(T,t*.07,E*R,t*.84),A(e?44:60),c.fillStyle=$t(w,.85*R),c.textBaseline="middle",c.fillText(O,T+12,t*.8)}),ich:y=>{let O=(E,P)=>$().map((X,j)=>{let G=s.slice(Math.max(0,x()+j-E-P),x()+j-P+1);return(Math.max(...G.map(nt=>nt.h))+Math.min(...G.map(nt=>nt.l)))/2}),w=O(9,0),M=O(22,0),R=w.map((E,P)=>[v(P)+o*11,u((E+M[P])/2)]),T=O(40,0).map((E,P)=>[v(P)+o*11,u(E)]);for(let E=1;E<n*y;E++)K(R.slice(E-1,E+1),T.slice(E-1,E+1),R[E][1]<T[E][1]?ce:se,.3);U(R,ce,1.5,y),U(T,se,1.5,y),U(w.map((E,P)=>[v(P),u(E)]),Ue,2,y),U(M.map((E,P)=>[v(P),u(E)]),Ut,2,y)},lqm:(y,O)=>{C.pv.forEach(([w,M],R)=>{let T=H(y,w/n*.8),E=u(M>0?p(w).h:p(w).l),P=(i-14-v(w))*T;if(T){for(let X=0;X<4;X++){let j=c.createLinearGradient(v(w),0,v(w)+P,0);j.addColorStop(0,$t(X?"#c2521b":un,.75-X*.15)),j.addColorStop(1,$t(Ut,.06)),c.fillStyle=j,c.fillRect(v(w),E-M*(X*5+3),P,4)}Y(v(w),E,Ut,4,T*(.6+.4*Math.sin(O*3+R)))}})},cfl:(y,O)=>[.22,.5,.8].forEach((w,M)=>{let R=H(y,M*.22,.4),T=u(Ne(r,a,w)),E=[88,64,93][M],P=c.createLinearGradient(0,T-20,0,T+20);P.addColorStop(0,$t(Ut,0)),P.addColorStop(.5,$t(Ut,E/130*R)),P.addColorStop(1,$t(Ut,0)),c.fillStyle=P,c.fillRect(14,T-20,i-28,40),q(i-10,T,"\u2605 "+E,Ut,"right",R,15)}),ftp:(y,O)=>{let w=e?4:7,M=(i-40)/w,R=g(55),T=9;for(let E=0;E<w;E++)for(let P=0;P<T;P++){let X=H(y,E/w*.6+P*.02,.25),j=Math.round(R()*90+5),G=Math.round(R()*90+5),nt=20+E*M,yt=t*(.1+(P+Math.sin(E*1.3)*.9)*.083),z=t*.075;c.fillStyle="rgba(8,6,3,.8)",c.fillRect(nt,yt,M-8,z),c.fillStyle=$t(j>G?se:ce,.16+Math.abs(j-G)/130),c.fillRect(nt,yt,(M-8)*X,z),X>.6&&(A(13),c.fillStyle=un,c.textBaseline="middle",c.textAlign="center",c.fillText(j+" \xD7 "+G,nt+(M-8)/2,yt+z/2+1),c.textAlign="left")}},sea:y=>{let O=Array.from({length:60},(R,T)=>[Ne(16,i-12,T/59),t*(.55-.24*Math.sin(T/11+.6)-.08*Math.sin(T/4))]);U(O,fi,3,y);let[w,M]=et(.2);Ct(12,(R,T)=>{let E=Math.sin(R*1.7)*.5+.15,P=(w+M)/2;c.fillStyle=$t(E>0?ce:se,.7),c.fillRect(Ne(20,i-20,R/12),E>0?P-E*(M-w)*.7*T:P,(i-40)/12-6,Math.abs(E)*(M-w)*.7*T)},y)}};function Oe(y,O,w,M=1){y.clearRect(0,0,i,t),y.save(),y.strokeStyle="rgba(247,217,139,.07)",y.lineWidth=1;for(let P=0;P<=6;P++){let X=t*.095+t*.8*P/6;y.beginPath(),y.moveTo(0,X),y.lineTo(i,X),y.stroke()}for(let P=18;P<i;P+=o*(e?8:10))y.beginPath(),y.moveTo(P,0),y.lineTo(P,t),y.stroke();let R=s[s.length-1],T=R._c??(R._c=R.c);R.c=T+(Math.sin(O*1.7)*.32+Math.sin(O*4.1)*.14),R.h=Math.max(R.o,R.c)+.2,R.l=Math.min(R.o,R.c)-.2;for(let P=0;P<n;P++){let X=p(P),j=X.c>=X.o,G=eu(P/n*.7,P/n*.7+.3,M),nt=v(P),yt=u(Math.max(X.o,X.c)),z=Math.max(yt+1.5,u(Math.min(X.o,X.c))),Dt=Math.max(2,o*.64);if(!G)continue;y.globalAlpha=G*w,y.fillStyle=j?"#c9973a":"#6a7180",y.fillRect(nt-.7,u(X.h),1.4,u(X.l)-u(X.h));let Wt=y.createLinearGradient(nt-Dt/2,0,nt+Dt/2,0);j?(Wt.addColorStop(0,"#8a5d14"),Wt.addColorStop(.35,"#ffe3a0"),Wt.addColorStop(1,"#b67d22")):(Wt.addColorStop(0,"#23262d"),Wt.addColorStop(.35,"#7d8595"),Wt.addColorStop(1,"#30343d")),y.fillStyle=Wt,y.fillRect(nt-Dt/2,yt,Dt,z-yt)}let E=u(R.c);y.globalAlpha=w,y.setLineDash([2,5]),y.strokeStyle="rgba(247,217,139,.55)",y.beginPath(),y.moveTo(v(n-1),E),y.lineTo(i,E),y.stroke(),y.restore()}return{set(y,O,w){i=y,t=O,e=w,f(),l=i*(e?.72:.76),o=(l-22)/n,F()},textos(y){L=y},velas:Oe,pinta(y,O,w,M){c=y,y.save(),(typeof O=="number"?gt[O%gt.length]:jt[O])(qe(w),M),y.restore()},hay:y=>!!jt[y]}}var Mf=["M3 17V9h6V5h6v8h6M15 5l-2 2M15 5l2 2","M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4","M12 3a9 9 0 100 18 9 9 0 000-18M12 12l5-5M12 12l-4 2","M3 8c4 0 6 3 9 3s4-6 9-8M3 16c4 0 6-3 9-3s4 6 9 8","M3 5h18v5H3zM3 15h12v4H3zM18 13v7","M4 12c5 0 7-7 16-8M4 12h16M4 12c5 0 7 7 16 8","M4 5h16M4 9h10M4 15h10M4 19h16M18 12h.01","M3 17c5 0 6-9 11-9 3 0 5 2 7 2M3 12c5 0 7 4 11 4s5-2 7-3","M3 16c5 1 6-9 11-9 4 0 4 6 7 6M8 11.500h.01M14 7h.01","M2 12c2-8 4-8 6 0s4 8 6 0 4-8 6 0M20 4v16","M12 3a9 9 0 100 18 9 9 0 000-18M12 7v5l4 2","M5 6h.01M5 18h.01M12 12h.01M19 6h.01M19 18h.01M5 6l7 6 7-6M5 18l7-6 7 6","M10 4a2 2 0 014 0v9a4 4 0 11-4 0zM12 9v8","M3 5h12M3 9h18M3 13h7M3 17h15","M12 12L19 6M12 3a9 9 0 109 9M12 8a4 4 0 104 4","M4 4h5v5H4zM10 10h6v4h-6zM5 16h4v4H5zM18 17a2 2 0 100 4 2 2 0 000-4M17 5h3","M3 15l3-6 3 4 2-5M13 15l3-6 3 4 2-5M11 19h2"];function Sf(i,t,e,n){let s=i("#mega"),r=s&&s.querySelector(".lgd");if(!r)return;let a=[...r.querySelectorAll(".lg")],o=a.length,l=a.map(T=>T.querySelector("h3").textContent.trim()),h=document.createElement("div");h.className="ind",h.innerHTML=`<div class="ist"><div class="itl"><canvas class="c1"></canvas><canvas class="c2"></canvas><canvas class="c3"></canvas></div></div>
    <div class="irow"><div class="itx" aria-live="off"><div class="ihd"><h3 data-f data-noi18n></h3><p data-f data-noi18n></p></div></div><div class="ict"></div></div>
    <div class="ibar" role="tablist"></div>`,r.before(h),r.classList.add("oculto"),h.querySelector(".ict").append(i("#ihint"),i("#icta")),i("#ihint").hidden=i("#icta").hidden=!1,h.append(i("#iej")),i("#iej").hidden=!1;let d=h.querySelector(".ist"),g=h.querySelector(".itl"),f=h.querySelector(".ihd"),x=h.querySelector(".ibar"),p=[...h.querySelectorAll("canvas")],v=p.map(T=>T.getContext("2d")),u=()=>{let T=document.createElement("canvas");return[T,T.getContext("2d")]},[_,N]=u(),[C,F]=u(),[c,L]=u(),m=a.map((T,E)=>{let P=document.createElement("button");return P.type="button",P.setAttribute("role","tab"),P.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${Mf[E%Mf.length]}"/></svg><i></i>`,P.onclick=()=>{tt=!1,y(E)},x.appendChild(P),P});x.addEventListener("keydown",T=>{let E=T.key==="ArrowRight"?1:T.key==="ArrowLeft"?-1:0;E&&(T.preventDefault(),tt=!1,y((K+E+o)%o),m[K].focus({preventScroll:!0}))});let A=gc(),W=1,U=1,Y=!1,q=1;function Z(){let T=d.getBoundingClientRect(),E=Math.min(devicePixelRatio||1,2);W=d.clientWidth,U=d.clientHeight,Y=W<640,[...p,_,c].forEach(P=>{P.width=W*E,P.height=U*E}),[...v,N,L].forEach(P=>P.setTransform(E,0,0,E,0,0)),C.width=Math.ceil(W/7),C.height=Math.ceil(U/7),A.set(W,U,Y),q=Math.min(W,U)*(Y?.4:.36)}let K=-1,H=performance.now(),ht=1e12,tt=!n,gt=!1,k=!1,$=-1,ct=0,lt=0,wt=0,et=0,_t=4,Lt=-9,Jt=4,Ct=-9,jt=9.5;function Oe(){A.textos(i("#ilab").textContent.split("|"));let T=a[Math.max(0,K)];f.children[0].textContent=T.querySelector("h3").textContent.trim(),f.children[1].textContent=T.querySelector("p").textContent.trim(),m.forEach((E,P)=>{let X=a[P].querySelector("h3").textContent.trim();E.setAttribute("aria-label",X),E.title=X})}function y(T){K=T,H=performance.now(),m.forEach((P,X)=>{P.setAttribute("aria-selected",X===T),P.tabIndex=X===T?0:-1});let E=m[T];x.scrollTo({left:E.offsetLeft-x.clientWidth/2+E.offsetWidth/2,behavior:n?"auto":"smooth"}),f.querySelectorAll(".ov").forEach(P=>P.remove()),Oe(),e(f,!1),e(f,!0),n?O(9):R()}function O(T){let E=performance.now(),P=E/1e3,X=T??(E-H)/1e3,j=n?1:qe(X/2.3);A.velas(v[0],n?0:P,1,n?1:qe((E-ht)/1100)),N.clearRect(0,0,W,U),A.pinta(N,K,1-Math.pow(1-j,1.6),n?1:P);let G=v[1],nt=v[2],yt=n?0:eu(3.7,4.7,X);if(G.clearRect(0,0,W,U),nt.clearRect(0,0,W,U),(E-et>3500||$<0)&&($=W*(.5+.36*Math.sin(P*.62)),ct=U*(.5+.2*Math.sin(P*.97))),lt+=($-lt)*.13,wt+=(ct-wt)*.13,yt<1&&(G.globalAlpha=1-yt,G.drawImage(_,0,0,W,U),G.globalAlpha=1),yt>0){F.clearRect(0,0,C.width,C.height),F.drawImage(_,0,0,C.width,C.height),G.globalAlpha=.5*yt,G.imageSmoothingEnabled=!0,G.imageSmoothingQuality="high",G.drawImage(C,0,0,W,U),G.globalAlpha=1,L.globalCompositeOperation="source-over",L.clearRect(0,0,W,U);let z=L.createRadialGradient(lt,wt,q*.72,lt,wt,q);z.addColorStop(0,"#000"),z.addColorStop(1,"rgba(0,0,0,0)"),L.fillStyle=z,L.fillRect(0,0,W,U),L.globalCompositeOperation="source-in",L.drawImage(_,0,0,W,U),G.globalAlpha=yt,G.drawImage(c,0,0,W,U),G.globalAlpha=1,nt.save(),nt.globalAlpha=yt;let Dt=nt.createRadialGradient(lt,wt,q*.8,lt,wt,q*1.9);Dt.addColorStop(0,"rgba(4,3,2,0)"),Dt.addColorStop(1,"rgba(4,3,2,.42)"),nt.fillStyle=Dt,nt.fillRect(-40,-40,W+80,U+80),nt.translate(lt,wt),nt.strokeStyle="rgba(255,225,155,.85)",nt.lineWidth=1.5,nt.beginPath(),nt.arc(0,0,q,0,pn),nt.stroke(),nt.rotate(P*.25),nt.strokeStyle="#f7d98b",nt.lineWidth=3,[0,1,2].forEach(Wt=>{nt.beginPath(),nt.arc(0,0,q+7,Wt*pn/3,Wt*pn/3+.55),nt.stroke()}),nt.restore()}if(j<1){let z=W*j,Dt=nt.createLinearGradient(z-90,0,z,0);Dt.addColorStop(0,"rgba(255,220,140,0)"),Dt.addColorStop(1,"rgba(255,220,140,.20)"),nt.fillStyle=Dt,nt.fillRect(z-90,0,90,U),nt.fillStyle="rgba(255,240,205,.9)",nt.fillRect(z-1,0,1.6,U)}_t+=(Jt-_t)*.07,Lt+=(Ct-Lt)*.07,n||(g.style.transform=`rotateX(${_t.toFixed(2)}deg) rotateY(${Lt.toFixed(2)}deg)`),m[K].style.setProperty("--p",tt?qe(X/jt).toFixed(3):1),tt&&X>jt&&E-et>2500&&y((K+1)%o)}let w=0;function M(T){if(!k||document.hidden){gt=!1;return}requestAnimationFrame(M),!(Y&&T-w<30)&&(w=T,O())}function R(){!gt&&k&&!n&&(gt=!0,requestAnimationFrame(M))}d.addEventListener("pointermove",T=>{let E=d.getBoundingClientRect();$=T.clientX-E.left,ct=T.clientY-E.top,et=performance.now(),Ct=($/W-.5)*15,Jt=(ct/U-.5)*-9}),d.addEventListener("pointerdown",T=>{let E=d.getBoundingClientRect();$=T.clientX-E.left,ct=T.clientY-E.top,et=performance.now()}),d.addEventListener("pointerleave",()=>{Jt=4,Ct=W>640?-7:-4}),Z(),addEventListener("resize",()=>{let T=d.clientWidth;(Math.abs(T-W)>2||Math.abs(d.clientHeight-U)>60)&&(Z(),n&&O(9))}),lt=W/2,wt=U/2,Ct=Y?-4:-7,document.addEventListener("fr:lang",Oe),y(4),tt=!n,new IntersectionObserver(T=>{let E=T[0].isIntersecting;E&&!k&&(ht=Math.min(ht,performance.now()),H=performance.now()),k=E,R()},{threshold:.15}).observe(d),document.addEventListener("visibilitychange",R),window.__ind={go:(T,E)=>{tt=!1,ht=0,y(T),k=!1,gt=!1;for(let P=0;P<40;P++)O(E)},N:o}}var Gr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var pi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},fx=new Dr(-1,1,1,-1,0,1),nu=class extends yn{constructor(){super(),this.setAttribute("position",new an([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new an([0,2,0,0,2,0],2))}},px=new nu,Hr=class{constructor(t){this._mesh=new Ce(px,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,fx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Wr=class extends pi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=$s.clone(t.uniforms),this.material=new Ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Hr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Wa=class extends pi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},_c=class extends pi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var xc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new le);this._width=n.width,this._height=n.height,e=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wr(Gr),this.copyPass.material.blending=os,this.timer=new Ra}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Wa!==void 0&&(a instanceof Wa?n=!0:a instanceof _c&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var vc=class extends pi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ne}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var bf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ne(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Xr=class i extends pi{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new le(t.x,t.y):new le(256,256),this.clearColor=new ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,a,{type:wn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let g=new gn(r,a,{type:wn,depthBuffer:!1});g.texture.name="UnrealBloomPass.h"+d,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);let f=new gn(r,a,{type:wn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=bf;this.highPassUniforms=$s.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ze({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new rt(1,1,1),new rt(1,1,1),new rt(1,1,1),new rt(1,1,1),new rt(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$s.clone(Gr.uniforms),this.blendMaterial=new Ze({uniforms:this.copyUniforms,vertexShader:Gr.vertexShader,fragmentShader:Gr.fragmentShader,premultipliedAlpha:!0,blending:Ni,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ne,this._oldClearAlpha=1,this._basic=new on,this._fsQuad=new Hr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,h=o+l;s.push((a*o+(a+1)*l)/h),r.push(h)}return new Ze({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ze({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Xr.BlurDirectionX=new le(1,0);Xr.BlurDirectionY=new le(0,1);var Je=i=>document.querySelector(i),ki=i=>[...document.querySelectorAll(i)],Vi=Je("#viaje"),hs=Je("#v3d"),Ds=matchMedia("(prefers-reduced-motion: reduce)").matches,Dn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ve=(i,t,e)=>i+(t-i)*e,re=(i,t,e)=>{let n=Dn((e-i)/(t-i));return n*n*(3-2*n)};function zi(i,t){!i||i._on===t||(i._on=t,i.querySelectorAll("[data-f]").forEach((e,n)=>{if(e.querySelector(".ov")?.remove(),e.classList.remove("fk"),!t||Ds)return;let s=e.textContent,r=document.createElement("span");r.className="ov",r.setAttribute("aria-hidden","true"),r.setAttribute("data-noi18n","");let a=s.length>46;s.split(" ").forEach(o=>{let l=document.createElement("span");l.className="w",[...o].forEach(h=>{let d=document.createElement("i");d.textContent=h,d.style.animationDelay=(n*140+Math.random()*(a?520:620)).toFixed(0)+"ms",l.appendChild(d)}),r.appendChild(l),r.appendChild(document.createTextNode(" "))}),e.appendChild(r),e.classList.add("fk"),clearTimeout(e._t),e._t=setTimeout(()=>{r.remove(),e.classList.remove("fk")},1700+n*140)}))}if(!Ds&&"IntersectionObserver"in window){let i=new IntersectionObserver(t=>t.forEach(e=>{e.isIntersecting&&(zi(e.target.parentNode,!0),i.unobserve(e.target))}),{threshold:.4});ki("main section h2, .final h2").forEach(t=>{let e=document.createElement("div");e.style.display="contents",t.before(e),e.appendChild(t),t.setAttribute("data-f",""),i.observe(t)})}function wf(i){let t=()=>i.currentTime,e=(k,$)=>{let ct=i.createGain();return ct.gain.value=k,$&&ct.connect($),ct},n=(k,$,ct,lt)=>{let wt=i.createBiquadFilter();return wt.type=k,wt.frequency.value=$,wt.Q.value=ct,lt&&wt.connect(lt),wt},s=(k,$)=>{let ct=i.createStereoPanner();return ct.pan.value=k,ct.connect($),ct},r=i.createDynamicsCompressor();r.threshold.value=-12,r.knee.value=14,r.ratio.value=3,r.attack.value=.012,r.release.value=.35;let a=e(0,i.destination);r.connect(a);let o=i.sampleRate,l=Math.floor(o*5.2),h=i.createBuffer(2,l,o);for(let k=0;k<2;k++){let $=h.getChannelData(k),ct=0;for(let lt=0;lt<l;lt++){let wt=lt/o,et=.55*Math.exp(-wt*.9)+.035;ct+=(Math.random()*2-1-ct)*et,$[lt]=ct*Math.pow(1-lt/l,1.6)*Math.exp(-wt*.95)*Math.min(1,wt/.018)}}let d=i.createConvolver();d.buffer=h;let g=e(.85,r);d.connect(g);let f=(k,$)=>{let ct=e(1);return ct.connect(e(k,r)),ct.connect(e($,d)),ct},x=i.createBuffer(2,o*6,o);for(let k=0;k<2;k++){let $=x.getChannelData(k),ct=0,lt=0,wt=0;for(let _t=0;_t<$.length;_t++){let Lt=Math.random()*2-1;ct=.997*ct+Lt*.029,lt=.985*lt+Lt*.032,wt=.95*wt+Lt*.048,$[_t]=(ct+lt+wt+Lt*.05)*.9}let et=Math.floor(o*.5);for(let _t=0;_t<et;_t++){let Lt=_t/et;$[_t]=$[_t]*Lt+$[$.length-et+_t]*(1-Lt)}}let p=(k,$,ct)=>{let lt=i.createBufferSource();return lt.buffer=x,lt.loop=!0,lt.loopEnd=5.5,lt.connect(k),lt.start($||0,Math.random()*4),ct&&lt.stop($+ct),lt},v=f(.24,.5),u=n("lowpass",420,.5,v),_=n("lowpass",380,.7,u),N=[],C=[[36.71,73.42,110,146.83,164.81],[36.71,73.42,110,130.81,174.61],[29.14,58.27,116.54,146.83,174.61],[43.65,65.41,110,130.81,196],[32.7,65.41,98,146.83,164.81],[36.71,73.42,110,146.83,220]];C[0].forEach((k,$)=>[-1,0,1].forEach(ct=>{let lt=i.createOscillator();lt.type=$<1?"triangle":"sawtooth",lt.frequency.value=k,lt.detune.value=ct*(5+$*1.5)+(Math.random()-.5)*2;let wt=e([.12,.09,.075,.06,.05][$]);lt.connect(wt),wt.connect(s($<2?0:ct*(.12+$*.13),_));let et=i.createOscillator(),_t=e([.05,.035,.028,.02,.016][$],wt.gain);et.frequency.value=.045+$*.017+ct*.011,et.connect(_t),et.start(),lt.start(),N.push([lt,$])}));{let k=i.createOscillator(),$=e(150,_.frequency),ct=e(190,u.frequency);k.frequency.value=.057,k.connect($),k.connect(ct),k.start()}p(n("bandpass",700,.35,e(.028,f(.7,.5))));let F=e(0,f(.8,.35)),c=n("bandpass",260,.8,F);p(c);let L=(k,$,ct,lt,wt)=>{k.gain.setValueAtTime(1e-4,$),k.gain.exponentialRampToValueAtTime(ct,$+lt),k.gain.exponentialRampToValueAtTime(1e-4,$+lt+wt)};function m(k,$=1){let ct=f(.95,.6),lt=i.createOscillator(),wt=e(0,ct);lt.frequency.setValueAtTime(118,k),lt.frequency.exponentialRampToValueAtTime(41,k+.16),lt.frequency.exponentialRampToValueAtTime(30,k+2.4),L(wt,k,.85*$,.006,2.7),lt.connect(wt),lt.start(k),lt.stop(k+3);let et=e(0,ct),_t=n("lowpass",900,.4,et);_t.frequency.setValueAtTime(1500,k),_t.frequency.exponentialRampToValueAtTime(90,k+.7),L(et,k,.5*$,.004,1.1),p(_t,k,1.4)}function A(k,$=1,ct=1,lt=1.25){let wt=i.createStereoPanner();wt.connect(f(.7,.55)),wt.pan.setValueAtTime(-.75*$,k),wt.pan.linearRampToValueAtTime(.75*$,k+lt);let et=e(0,wt),_t=n("bandpass",240,1.1,et);_t.frequency.setValueAtTime(190,k),_t.frequency.exponentialRampToValueAtTime(1500,k+lt*.52),_t.frequency.exponentialRampToValueAtTime(170,k+lt),L(et,k,.95*ct,lt*.5,lt*.55),p(_t,k,lt*1.1)}function W(k,$,ct=1){let lt=e(0,f(.45,.8)),wt=n("bandpass",180,1.6,lt);wt.frequency.setValueAtTime(150,k),wt.frequency.exponentialRampToValueAtTime(2300,k+$),L(lt,k,.5*ct,$*.94,$*.1+.12),p(wt,k,$+.4)}function U(k,$=1){let ct=f(.35,.7),lt=e(0,ct),wt=n("highpass",2600,.4,lt);L(lt,k,.3*$,.006,1.5),p(wt,k,1.8);for(let et=0;et<26;et++){let _t=k+.02+Math.pow(Math.random(),1.7)*1.5,Lt=i.createOscillator(),Jt=e(0,s(Math.random()*1.8-.9,ct));Lt.frequency.value=2400+Math.random()*5200,L(Jt,_t,.018*$,.003,.05+Math.random()*.16),Lt.connect(Jt),Lt.start(_t),Lt.stop(_t+.4)}}function Y(k,$=1){let ct=f(.04,.55);[1174.7,1760,2349.3,2637,3520].forEach((lt,wt)=>{let et=i.createOscillator(),_t=e(0,s((wt-2)*.4,ct));et.frequency.value=lt*(1+(Math.random()-.5)*.003),L(_t,k+wt*.12,.05*$/(1+wt*.3),.9,2.6),et.connect(_t),et.start(k),et.stop(k+4.6)})}function q(k,$=1){let ct=f(.6,.75),lt=e(0,ct),wt=n("highpass",700,.3,lt);wt.frequency.setValueAtTime(1800,k),wt.frequency.exponentialRampToValueAtTime(120,k+.5),L(lt,k,.3*$,.004,.55),p(wt,k,.8),m(k+.03,.4*$)}let Z=0,K=null,H={},ht=[[.014,k=>{m(k,.9),U(k)}],[.045,k=>A(k,1,.9,1.7)],[.466,k=>W(k,2.6,.8)],[.529,k=>{m(k,.9),Y(k,.6)}],[.572,k=>A(k,-1,1,1.5)],[.651,k=>A(k,1,.6,1.6)],[.716,k=>Y(k,1)],[.738,k=>Y(k,.8)],[.8,k=>A(k,1,.9,1.8)],[.9,k=>W(k,1.9,.9)],[.917,k=>m(k,1)]];for(let k=0;k<7;k++)ht.push([.075+.365/7*(k+.69),$=>A($,k%2?-1:1,.62)]);let tt=-1,gt=-1;return{out:a,crack:q,boom:m,sala(k,$,ct,lt=t()){c.frequency.setTargetAtTime(230+k*780,lt,.18),F.gain.setTargetAtTime(k*.3,lt,.16),_.frequency.setTargetAtTime(340+k*420,lt,.5);let wt=[1,3,2,4][$];wt!==Z&&(Z=wt,N.forEach(([et,_t])=>et.frequency.setTargetAtTime(C[wt][_t],lt,.85))),$!==tt&&(tt>=0&&(m(lt+.01,.8),Y(lt+.1,.5)),tt=$),ct!==gt&&(gt>=0&&A(lt+.01,ct%2?-1:1,.5),gt=ct)},tick(k,$,ct=t()){c.frequency.setTargetAtTime(230+k*780,ct,.18),F.gain.setTargetAtTime(k*.5,ct,.16),_.frequency.setTargetAtTime(340+k*420,ct,.5);let lt=$<.075?0:$<.45?1:$<.575?2:$<.705?3:$<.81?4:5;lt!==Z&&(Z=lt,N.forEach(([wt,et])=>wt.frequency.setTargetAtTime(C[lt][et],ct,.85))),K!==null&&Math.abs($-K)<.2&&ht.forEach(([wt,et],_t)=>{K<wt!=$<wt&&ct-(H[_t]||-9)>1.6&&(H[_t]=ct,et(ct+.01))}),K=$}}}var mi=null;if(Vi&&hs&&!Ds)try{mi=new fc({canvas:hs,antialias:devicePixelRatio<2,powerPreference:"high-performance"})}catch{mi=null}Vi&&!mi&&Vi.classList.add("quieto");mi&&mx();function mx(){Vi.classList.add("vivo");let i=Math.min(innerWidth,innerHeight)<620,t=i||(navigator.hardwareConcurrency||8)<=4,e=1,n=1,s=!1,r=1,a=Math.min(devicePixelRatio||1,i?1.6:1.5),o=new Pr;o.background=new ne(262914),o.fog=new da(262914,6,46);let l=new On(50,1,.05,90),h=(I,D,Q)=>{let st=document.createElement("canvas");return st.width=I,st.height=D,Q(st.getContext("2d"),I,D),st},d=(I,D=!0)=>{let Q=new Ws(I);return D&&(Q.colorSpace=bn),Q},g=(()=>{let I=h(512,512,(Q,st,vt)=>{Q.fillStyle="#85868a",Q.fillRect(0,0,st,vt);for(let At=0;At<900;At++){let Pt=10+Math.random()*70,ee=Math.random()*.05;Q.fillStyle=Math.random()<.55?`rgba(12,13,16,${ee*1.6})`:`rgba(226,230,238,${ee*.8})`,Q.beginPath(),Q.ellipse(Math.random()*st,Math.random()*vt,Pt,Pt*(.3+Math.random()),Math.random()*3,0,7),Q.fill()}for(let At=0;At<90;At++){Q.fillStyle=`rgba(15,12,8,${Math.random()*.16})`;let Pt=Math.random()*st;Q.fillRect(Pt,Math.random()*vt*.4,1+Math.random()*3,60+Math.random()*380)}let Mt=Q.getImageData(0,0,st,vt),xt=Mt.data;for(let At=0;At<xt.length;At+=4){let Pt=(Math.random()-.5)*26;xt[At]+=Pt,xt[At+1]+=Pt,xt[At+2]+=Pt}Q.putImageData(Mt,0,0),Q.strokeStyle="rgba(8,6,4,.75)",Q.lineWidth=3,Q.strokeRect(0,0,st,vt),Q.fillStyle="rgba(8,6,4,.8)",[[60,60],[452,60],[60,452],[452,452]].forEach(([At,Pt])=>{Q.beginPath(),Q.arc(At,Pt,6,0,7),Q.fill()})}),D=d(I);return D.wrapS=D.wrapT=ws,D.anisotropy=4,D})(),f=d(h(256,256,I=>{let D=I.createRadialGradient(128,128,0,128,128,128);D.addColorStop(0,"rgba(255,255,255,1)"),D.addColorStop(.12,"rgba(255,240,205,.75)"),D.addColorStop(.35,"rgba(255,205,110,.22)"),D.addColorStop(1,"rgba(255,180,60,0)"),I.fillStyle=D,I.fillRect(0,0,256,256)})),x=d(h(256,512,(I,D,Q)=>{let st=I.createImageData(D,Q);for(let vt=0;vt<D;vt++){let Mt=Math.exp(-Math.pow((vt-D/2)/(D*.2),2)),xt=.55+.45*Math.random();for(let At=0;At<Q;At++){let Pt=(At*D+vt)*4,ee=Mt*xt*(.75+.25*Math.random());st.data[Pt]=255,st.data[Pt+1]=214,st.data[Pt+2]=140,st.data[Pt+3]=ee*255}}I.putImageData(st,0,0)}));x.wrapT=ws;let p=d(h(1024,1024,(I,D,Q)=>{I.fillStyle="rgba(9,7,5,.88)",I.fillRect(0,0,D,Q),I.globalCompositeOperation="destination-out";for(let st=0;st<46;st++){let vt=Math.random()*D,Mt=Math.random()*Q,xt=50+Math.random()*170;for(let[At,Pt]of[[0,0],[D,0],[-D,0],[0,Q],[0,-Q]]){I.save(),I.translate(vt+At,Mt+Pt),I.scale(1.5,.75);let ee=I.createRadialGradient(0,0,xt*.3,0,0,xt);ee.addColorStop(0,"rgba(0,0,0,.5)"),ee.addColorStop(.8,"rgba(0,0,0,.34)"),ee.addColorStop(1,"rgba(0,0,0,0)"),I.fillStyle=ee,I.beginPath(),I.arc(0,0,xt,0,7),I.fill(),I.restore()}}}));p.wrapS=p.wrapT=ws,p.repeat.set(1.4,16),p.anisotropy=8;{let I=new Pr,D=(st,vt,Mt,xt,At,Pt,ee,Se)=>{let Re=new Ce(new Rn(xt,At,Pt),new on({color:new ne(ee).multiplyScalar(Se)}));Re.position.set(st,vt,Mt),I.add(Re)};I.background=new ne(328707),D(0,6,0,9,.3,3,16769968,7),D(-7,1,2,.3,7,2,16763257,5),D(7,0,-1,.3,8,1,16777215,6),D(0,-1,8,6,1,.3,16767392,3),D(0,-6,0,12,.3,12,3811858,1),D(3,3,7,1,4,.3,16777215,8);let Q=new zr(mi);o.environment=Q.fromScene(I,.03).texture,Q.dispose()}let v=new as({color:14262330,metalness:1,roughness:.27}),u=new as({color:3814443,metalness:1,roughness:.42}),_=d(h(256,256,I=>{for(let D=0;D<70;D++){let Q=Math.random()*6.28,st=Math.random()*78,vt=128+Math.cos(Q)*st,Mt=128+Math.sin(Q)*st*.6,xt=18+Math.random()*34,At=I.createRadialGradient(vt,Mt,0,vt,Mt,xt);At.addColorStop(0,"rgba(255,255,255,.07)"),At.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=At,I.fillRect(0,0,256,256)}})),N=-2.7,C=3.5,F=6.4,c=11.5,L=-15,m=7,A=2.75,W=L-c*m,U=W-7,Y=U-10,q=46,Z=.78,K=Y-q*Z-14,H=K-19,ht=345,tt=.35,gt=new Ta,k=(I,D)=>gt.load(I,Q=>{Q.colorSpace=bn,Q.anisotropy=4,D&&D(Q)}),$=k("img/logo.png"),ct=t?10:13,lt=t?44:60,wt={map:{value:$},amt:{value:0},brk:{value:0},t:{value:0},sh:{value:-1},dim:{value:1}},et=new yn;{let I=A-.02,D=(At,Pt)=>{if(Pt=(Pt+lt)%lt,!At)return[0,0];let ee=At/ct,Se=At===ct,Re=We=>{let cn=Math.sin(At*91.7+Pt*47.3+We*13.1)*43758.5;return cn-Math.floor(cn)-.5},Be=Math.pow(ee,.8)*I+(Se?0:Re(1)*I/ct*.85),ke=(Pt+At%2*.5+(Se?0:Re(2)*.8))/lt*6.28318;return[Math.cos(ke)*Be,Math.sin(ke)*Be]},Q=[],st=[],vt=[],Mt=[],xt=(At,Pt,ee)=>{let Se=[(At[0]+Pt[0]+ee[0])/3,(At[1]+Pt[1]+ee[1])/3],Re=[Math.random(),Math.random(),Math.random()];[At,Pt,ee].forEach(Be=>{Q.push(Be[0],Be[1],0),st.push(Se[0],Se[1],0),vt.push(...Re),Mt.push(Be[0]/(A*2)+.5,Be[1]/(A*2)+.5)})};for(let At=0;At<ct;At++)for(let Pt=0;Pt<lt;Pt++){let ee=At%2,Se=D(At,Pt),Re=D(At,Pt+1),Be=D(At+1,Pt),ke=D(At+1,Pt+1);At?ee?(xt(Se,Be,ke),xt(Se,ke,Re)):(xt(Se,Be,Re),xt(Re,Be,ke)):xt(Se,Be,ke)}et.setAttribute("position",new fn(new Float32Array(Q),3)),et.setAttribute("c",new fn(new Float32Array(st),3)),et.setAttribute("q",new fn(new Float32Array(vt),3)),et.setAttribute("uv",new fn(new Float32Array(Mt),2))}let _t=new Ze({uniforms:wt,side:_n,transparent:!0,vertexShader:`attribute vec3 c,q;uniform float asm_,brk,t;varying vec2 u;varying float mv,ga;varying vec3 P;
      mat3 rot(vec3 a,float g){a=normalize(a);float s=sin(g),k=cos(g),o=1.-k;return mat3(o*a.x*a.x+k,o*a.x*a.y-a.z*s,o*a.z*a.x+a.y*s,o*a.x*a.y+a.z*s,o*a.y*a.y+k,o*a.y*a.z-a.x*s,o*a.z*a.x-a.y*s,o*a.y*a.z+a.x*s,o*a.z*a.z+k);}
      void main(){u=uv;float R=length(c.xy)/2.75;float d=q.x*.35+R*.22;float k=clamp((asm_-d)/.43,0.,1.);k=1.-pow(1.-k,3.);float o=1.-k;
        float b=clamp(brk*1.55-R*.42-q.y*.10,0.,1.3);float mvn=o+b;vec3 ax=q-.5;
        vec3 l=rot(ax,o*(9.+q.z*8.)+b*(3.+q.x*9.))*(position-c)*(1.+o*.5);
        float an=o*(1.6+q.y*2.2);vec2 cc=mat2(cos(an),-sin(an),sin(an),cos(an))*c.xy;vec3 g=vec3(cc*(1.+o*(1.2+q.x*3.2)),o*(q.z-.72)*22.);
        vec2 dir=normalize(c.xy+vec2(.001)+(q.xy-.5)*.7);g.xy+=dir*b*(2.6+q.z*5.)+vec2(0.,-b*b*1.1);g.z+=b*(q.x*8.-1.2);
        g.z+=sin(t*.8+R*3.)*.02*(1.-o);mv=clamp(mvn*3.,0.,1.);ga=smoothstep(.0,.12,asm_-d*.6)*(1.-smoothstep(.95,1.3,b));vec4 w=modelMatrix*vec4(l+g,1.);P=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`.replace(/asm_/g,"amt"),fragmentShader:`uniform sampler2D map;uniform float sh,t,dim;varying vec2 u;varying float mv,ga;varying vec3 P;
      void main(){vec4 x=texture2D(map,u);if(x.a<.4)discard;vec3 N=normalize(cross(dFdx(P),dFdy(P))),V=normalize(cameraPosition-P);if(dot(N,V)<0.)N=-N;vec3 R=reflect(-V,N);
        float s=pow(max(0.,dot(R,normalize(vec3(-.35,.75,.55)))),14.)*2.2+pow(max(0.,dot(R,normalize(vec3(.8,.1,.5)))),24.)*1.6;vec3 gold=vec3(.62,.36,.075)*(.35+.65*max(0.,N.y*.5+.5))+vec3(1.,.78,.38)*s;
        vec3 c=mix(x.rgb,gold+x.rgb*.25,mv*.85);float b=(u.x+u.y*.35)-sh;c+=vec3(1.,.86,.55)*exp(-b*b*160.)*(.25+x.r*1.3)*(1.-mv);gl_FragColor=vec4(c*dim,ga);
        #include <colorspace_fragment>
      }`}),Lt=new tn;Lt.position.set(0,tt,.03),o.add(Lt);let Jt=new Ce(et,_t);Jt.frustumCulled=!1,Lt.add(Jt);let Ct=null,jt=(I,D,Q,st=0,vt=16777215)=>new Ce(new Mn(D,Q),new on({map:I,color:vt,transparent:!0,opacity:st,blending:Ni,depthWrite:!1,fog:!1,side:_n})),Oe=jt(f,17,17);Oe.position.set(0,tt,-1),o.add(Oe);let y=jt(f,30,.55);y.material.depthTest=!1,y.position.set(0,tt,.2),o.add(y);let O=[-.62,.5].map(I=>{let D=jt(x,3.4,26);return D.position.set(0,tt,-1.1),D.rotation.z=I,o.add(D),D});y.renderOrder=5,[Oe,...O].forEach(I=>{I.renderOrder=1}),Jt.renderOrder=4;let w=t?5200:11e3,M={t:{value:0},form:{value:0},out:{value:0},px:{value:1},al:{value:1},ms:{value:new rt(99,99,0)}},R=new yn,T=new Float32Array(w*3),E=new Float32Array(w*3),P=new Float32Array(w*3);for(let I=0;I<w;I++){let D=Math.random()*6.283,Q=Math.acos(2*Math.random()-1),st=2.5+Math.random()*6;T[I*3]=Math.sin(Q)*Math.cos(D)*st*1.3,T[I*3+1]=Math.sin(Q)*Math.sin(D)*st*.8,T[I*3+2]=Math.cos(Q)*st*.6+2;let vt=Math.random()*6.283;E[I*3]=Math.cos(vt)*A,E[I*3+1]=Math.sin(vt)*A,P[I*3]=Math.random(),P[I*3+1]=Math.random(),P[I*3+2]=Math.random()}R.setAttribute("position",new fn(T,3)),R.setAttribute("b",new fn(E,3)),R.setAttribute("r",new fn(P,3));let X=new Ir(R,new Ze({uniforms:M,transparent:!0,depthWrite:!1,blending:Ni,vertexShader:`attribute vec3 b,r;uniform float t,form,out_;uniform float px;uniform vec3 ms;varying float v;
      #define OUT out_
      void main(){float k=smoothstep(r.x*.45,.55+r.x*.45,form);k=1.-pow(1.-k,3.);
      vec3 p=position;float a=(1.-k)*(2.4+r.y*1.5);p.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xy;
      p=mix(p,b,k);p+=vec3(sin(t*1.1+r.x*40.),cos(t*.9+r.y*40.),sin(t*.7+r.z*40.))*(.012+.09*(1.-k));
      vec2 dm=p.xy-ms.xy;float ql=length(dm);p.xy+=dm/(ql+.001)*exp(-ql*ql*1.6)*.9;p.z+=exp(-ql*ql*1.6)*1.1;
      float o=OUT*(.4+r.y);p+=vec3((r.x-.5)*9.*o,(r.y*.9+.1)*4.5*o+sin(t+r.z*30.)*.2*o,(r.z)*4.*o);
      v=(.35+.65*r.z)*(1.-.55*OUT)*(.6+.4*sin(t*2.5+r.x*60.));
      vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=px*(.7+r.z*1.5)*(9./-m.z);}`.replace(/out_/g,"outk"),fragmentShader:"uniform float al;varying float v;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.0,d);gl_FragColor=vec4(mix(vec3(1.,.72,.26),vec3(1.,.96,.84),a*a),a*v*al);}"}));M.outk=M.out,X.position.set(0,tt,.25),X.frustumCulled=!1,X.renderOrder=6,o.add(X);{let I=new Image;I.onload=()=>{let Q=h(220,220,Mt=>Mt.drawImage(I,0,0,220,220)),st=Q.getContext("2d").getImageData(0,0,220,220).data,vt=[];for(let Mt=0;Mt<220;Mt++)for(let xt=0;xt<220;xt++){let At=(Mt*220+xt)*4,Pt=st[At]*.5+st[At+1]*.4+st[At+2]*.1;st[At+3]>120&&Pt>78&&vt.push(xt,Mt)}if(vt.length){for(let Mt=0;Mt<w;Mt++){let xt=(Math.random()*vt.length/2|0)*2;E[Mt*3]=((vt[xt]+Math.random())/220-.5)*2*A,E[Mt*3+1]=-((vt[xt+1]+Math.random())/220-.5)*2*A,E[Mt*3+2]=0}R.attributes.b.needsUpdate=!0}},I.src="img/logo.png"}let j=new on({color:new ne(14261052).multiplyScalar(1.5)}),G=new tn,nt=new tn;Ct=Jt.clone(),Ct.material=new Ze({side:_n,transparent:!0,vertexShader:_t.vertexShader,fragmentShader:_t.fragmentShader}),Ct.material.uniforms={...wt,dim:{value:i?.3:.5}},Ct.position.set(0,tt,.03),nt.add(Ct),o.add(G),o.add(nt),nt.scale.y=-1,nt.position.y=N*2;let yt=I=>{G.add(I);let D=I.clone();return nt.add(D),D},z=(I,D)=>{let Q=g.clone();return Q.repeat.set(I,D),Q.needsUpdate=!0,Q},Dt=new Di({map:z(ht/5,1.3),side:_n,color:9146521}),Wt=new Di({map:z(3,ht/5),side:_n,color:6975094}),pe=new Di({map:g,color:10133416});[-1,1].forEach(I=>{let D=new Ce(new Mn(ht,C-N),Dt);D.rotation.y=-I*Math.PI/2,D.position.set(I*F,(C+N)/2,16-ht/2),yt(D)});{let I=new Ce(new Mn(F*2,ht),Wt);I.rotation.x=Math.PI/2,I.position.set(0,C,16-ht/2),yt(I)}{let I=Math.floor(ht/(c/2)),D=new kn,Q=C-N,st=new ti(new Rn(.75,Q,.85),pe,I*2),vt=new ti(new Rn(F*2,.5,.5),pe,I),Mt=new ti(new Rn(.03,Q,.03),j,I*2);for(let At=0;At<I;At++){let Pt=9.9-At*c/2;[-1,1].forEach((ee,Se)=>{D.rotation.set(0,0,0),D.position.set(ee*(F-.42),(C+N)/2,Pt),D.updateMatrix(),st.setMatrixAt(At*2+Se,D.matrix),D.position.set(ee*(F-.81),(C+N)/2,Pt+.44),D.updateMatrix(),Mt.setMatrixAt(At*2+Se,D.matrix)}),D.position.set(0,C-.25,Pt),D.updateMatrix(),vt.setMatrixAt(At,D.matrix)}[st,vt,Mt].forEach(At=>{At.frustumCulled=!1;let Pt=yt(At);Pt.frustumCulled=!1});let xt=new ti(new Rn(.09,.09,ht),new Di({color:3355962}),2);[-2.6,2.6].forEach((At,Pt)=>{D.position.set(At,C-.62,16-ht/2),D.updateMatrix(),xt.setMatrixAt(Pt,D.matrix)}),xt.frustumCulled=!1,G.add(xt)}{let I=new Ce(new Mn(F*2,ht),new on({map:p,transparent:!0,depthWrite:!1}));I.rotation.x=-Math.PI/2,I.position.set(0,N,16-ht/2),I.renderOrder=1,G.add(I)}let Rt=ki("#vcaps .cap"),Ie=[],ie='640 150px "Archivo Variable",Archivo,system-ui,sans-serif',he=I=>h(1536,256,(D,Q,st)=>{D.clearRect(0,0,Q,st),D.textAlign="center",D.textBaseline="middle";try{D.fontStretch="ultra-expanded"}catch{}D.font=ie;let vt=Math.min(1.35,(Q-40)/D.measureText(I).width);D.setTransform(vt,0,0,Math.min(1.5,Math.max(1,vt)),Q/2,st/2),D.fillStyle="#fff",D.fillText(I,0,8)}),B=new Cn(h(2,2,I=>{I.fillStyle="#120d06",I.fillRect(0,0,2,2)}));B.colorSpace=bn,B.needsUpdate=!0;for(let I=0;I<m;I++){let D=I%2?-1:1,Q=new tn,st=L-I*c;G.add(Q);let vt=new on({map:B,fog:!0}),Mt=new Ce(new Mn(1,1),vt),xt=new Ce(new Rn(1,1,.12),new Di({color:1511946,emissive:460034})),At=new Ce(new Rn(1,.06,.3),new Di({color:2895153}));xt.position.z=-.08;let Pt=jt(f,1,1,.2,16762726);Pt.position.z=-.3,Q.add(Mt,xt,At,Pt);let ee=Q.clone();nt.add(ee),ee.children[0].material=vt;let Se=new on({transparent:!0,depthWrite:!1,opacity:0,color:16771517}),Re=new Ce(new Mn(1,1),Se);Re.rotation.x=-Math.PI/2,Re.renderOrder=2,G.add(Re),Ie.push({s:D,z:st,g:Q,g2:ee,scr:Mt,fr:xt,foot:At,aura:Pt,mat:vt,flo:Re,tm:Se,i:I,got:""})}function b(){Ie.forEach(I=>{let D=s?2.95:5.5,Q=s?D*1124/660:D*.625,st=I.s*(s?1.75:3.05),vt=N+.28+Q/2;[I.g,I.g2].forEach(Mt=>{Mt.position.set(st,vt,I.z),Mt.rotation.y=-I.s*(s?.16:.2);let xt=Mt.children;xt[0].scale.set(D,Q,1),xt[1].scale.set(D+.1,Q+.1,1),xt[2].scale.set(D+.5,1,1),xt[2].position.set(0,-Q/2-.14,.1),xt[3].scale.set(D*2.1,Q*2.1,1)}),I.flo.scale.set(s?3.7:6,s?1:1.3,1),I.flo.position.set(st*(s?.55:.8),N+.012,I.z+(s?1.05:1.15))})}function at(I){Ie.forEach(D=>{if(Math.abs(D.i-I)>2.2)return;let Q="img/"+(s?"m-":"pc-")+Rt[D.i].dataset.img+".webp";D.got!==Q&&(D.got=Q,k(Q,st=>{D.got===Q&&(D.mat.map!==B&&D.mat.map.dispose(),mi.initTexture(st),D.mat.map=st,D.mat.needsUpdate=!0)}))})}function bt(){Ie.forEach(Q=>{let st=he((Rt[Q.i].dataset.w||Rt[Q.i].querySelector("h2").textContent).trim().toUpperCase()),vt=d(st);vt.anisotropy=8,vt.minFilter=vn,vt.generateMipmaps=!1,Q.tm.map&&Q.tm.map.dispose(),Q.tm.map=vt,Q.tm.needsUpdate=!0});let I=Je("#vlab").textContent.split("|"),D=(Q,st,vt)=>{let Mt=d(he(st.trim()));Mt.minFilter=vn,Mt.generateMipmaps=!1,Q.material.map&&Q.material.map.dispose(),Q.material.map=Mt,Q.material.needsUpdate=!0,Q.scale.set(vt,vt*.76,1)};ue.forEach((Q,st)=>D(Q,I[st]||"",1.5)),us.forEach((Q,st)=>D(Q,I[6+st]||"",1.7)),fs.forEach((Q,st)=>D(Q,I[9+st]||"",2)),gi()}let mt=new tn;mt.position.set(0,.45,H),G.add(mt);let Nt=new Ce(new Sa(1.75,80),new on({map:$,fog:!1,transparent:!0}));mt.add(Nt);let Ft=jt(f,13,13,.8);Ft.position.z=-.1,mt.add(Ft);let pt=jt(f,22,.4,.9);pt.position.z=.1,mt.add(pt);let ft=new tn;ft.position.copy(mt.position),nt.add(ft);{let I=Nt.clone(),D=Ft.clone();ft.add(I,D)}let Bt=[[2.6,0],[4.4,.3],[1.5,-.2]].map(([I,D],Q)=>{let st=x.clone();st.needsUpdate=!0,st.repeat.set(1,.25+Q*.1);let vt=jt(st,I,16);return vt.position.set(D,2,H-1-Q*.3),G.add(vt),vt}),Xt=new tn;Xt.position.set(0,.35,U),G.add(Xt);let V={t:{value:0},op:{value:0},k:{value:0},lock:{value:0},v:{value:[0,0,0,0,0,0]}},dt=new Ce(new Mn(5.6,5.6),new Ze({uniforms:V,transparent:!0,depthWrite:!1,blending:Ni,side:_n,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float t,op,k,lock;uniform float v[6];
    #define PI 3.14159265
    float ln(float d,float w){return smoothstep(w+fwidth(d),w,abs(d));}
    float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,e=b-a;return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.));}
    vec2 dir(int i){float a=PI/2.-float(i)*PI/3.;return vec2(cos(a),sin(a));}
    float hx(vec2 p){p=abs(p.yx);return max(dot(p,vec2(.8660254,.5)),p.y);}
    void main(){vec2 p=u*1.12;float r=length(p),a=atan(p.x,p.y);if(r>1.1)discard;vec3 g=vec3(1.,.70,.26),w=vec3(1.,.93,.78),c=vec3(0.);
      for(int i=1;i<5;i++)c+=g*ln(hx(p)-.155*float(i)*1.0,.0016)*.32;
      c+=g*ln(r-.80,.0022)*.9;c+=g*ln(r-.98,.0015)*.5;
      float tk=abs(fract(a/(2.*PI)*72.+.5)-.5);float big=step(.5,1.-step(.02,abs(fract(floor(a/(2.*PI)*72.+.5)/6.+.0001)-.0001)));
      c+=w*smoothstep(.09,.05,tk)*step(.83,r)*step(r,.865+big*.03)*(.35+big*.9);
      float sw=mod(a-t*1.15,2.*PI)/(2.*PI);c+=g*pow(sw,9.)*step(r,.80)*.38;c+=w*pow(sw,150.)*step(r,.80)*.8;
      float ar=fract((a+PI)/(2.*PI)-t*.05);c+=w*step(ar,.12)*ln(r-.92,.006)*.9;ar=fract(-(a+PI)/(2.*PI)-t*.03);c+=g*step(ar,.3)*ln(r-1.03,.004)*.9;
      float md=9.;float ins=1.;for(int i=0;i<6;i++){vec2 A=dir(i)*v[i]*.72,B=dir(i==5?0:i+1)*(i==5?v[0]:v[i+1])*.72;md=min(md,seg(p,A,B));vec2 e=B-A,q=p-A;ins=min(ins,step(0.,-(e.x*q.y-e.y*q.x)));
        vec2 D=dir(i);float sp=seg(p,vec2(0.),D*.72);c+=g*smoothstep(.0035,.0,sp)*.3;float on=smoothstep(.72,.8,v[i]);float sv=seg(p,vec2(0.),A);c+=mix(g*.45,w*.8,on)*smoothstep(.009,.002,sv)*(.35+on);
        float nd=length(p-A);c+=mix(g*.8,w*1.5,on)*smoothstep(.026,.014,nd);c+=g*on*.045/(nd*14.+.25);}
      c+=mix(g,w,lock*.5)*(smoothstep(.008,.002,md)*.95+ins*(.05+.10*lock)+.0032/(md+.02));
      c+=w*lock*(.022/(r+.05))*(.8+.2*sin(t*5.));float scn=.88+.12*sin(u.y*420.+t*7.);
      gl_FragColor=vec4(c*scn*op,1.);}`}));dt.renderOrder=4,Xt.add(dt);let Tt=[[3.42,.045],[3.7,.03]].map(([I,D],Q)=>{let st=new Ce(new ba(I,D,12,160),v);return Xt.add(st),st}),It=dt.clone(),zt=new tn;zt.position.copy(Xt.position),zt.add(It),nt.add(zt);let Gt=I=>Array.from({length:I},()=>{let D=new Ce(new Mn(1,.22),new on({transparent:!0,depthWrite:!1,opacity:0,fog:!1,side:_n}));return D.renderOrder=6,D}),ue=Gt(6);ue.forEach((I,D)=>{let Q=Math.PI/2-D*Math.PI/3;I.position.set(Math.cos(Q)*2.86,Math.sin(Q)*2.72,.05),Xt.add(I)});let St=new tn;G.add(St);let xe=new tn;nt.add(xe);let Kt=[];{let I=.3,D=11,Q=()=>(D=D*16807%2147483647)/2147483647;for(let st=0;st<q;st++){let vt=I;I+=(.5+.24*Math.sin(st/4.6)-I)*.32+(Q()-.47)*.42,I=Dn(I,.06,.94),Kt.push({o:vt,c:I,h:Math.min(1,Math.max(vt,I)+Q()*.13+.03),l:Math.max(0,Math.min(vt,I)-Q()*.13-.03),z:Y-st*Z})}}let Vt=I=>N+.8+I*3.5,Me=new ti(new Rn(.46,1,.46),new as({metalness:.95,roughness:.3,color:16777215}),q),$e=new ti(new Rn(.05,1,.05),new on({color:16777215}),q);{let I=new ne(15775045),D=new ne(3883080),Q=new ne(15775045).multiplyScalar(1),st=new ne(7173248);Kt.forEach((vt,Mt)=>{Me.setColorAt(Mt,vt.c>=vt.o?I:D),$e.setColorAt(Mt,vt.c>=vt.o?Q:st)})}[Me,$e].forEach(I=>{I.frustumCulled=!1,St.add(I);let D=new ti(I.geometry,I.material,q);D.instanceMatrix=I.instanceMatrix,D.instanceColor=I.instanceColor,D.frustumCulled=!1,xe.add(D)});let zn=Kt.findIndex((I,D)=>D>13&&I.c>.34&&I.c<.5),Ks=Vt(Kt[zn].c),Qs=(q-zn)*Z,Xa=[[Ks,16771512,1.15],[Ks-.75,16730698,1.5],[Ks+.95,3666074,1.05]].map(([I,D,Q])=>{let st=new Ce(new Rn(.025,.025,1),new on({color:new ne(D).multiplyScalar(Q),transparent:!0,fog:!1}));return st.position.y=I,St.add(st),st}),us=Gt(3);us.forEach((I,D)=>{I.position.y=Xa[D].position.y+.17,I.rotation.y=-.35,St.add(I)});let qr=()=>d(h(256,512,(I,D,Q)=>{I.lineCap="round";let st=(vt,Mt,xt,At)=>{I.beginPath(),I.moveTo(vt,Mt);for(let Pt=0;Pt<xt;Pt++)vt+=(Math.random()-.5)*46,Mt+=Q/15,I.lineTo(vt,Mt),Math.random()<.22&&At>2&&(I.stroke(),st(vt,Mt,3+Math.random()*4|0,1.4),I.lineWidth=At,I.beginPath(),I.moveTo(vt,Mt));I.lineWidth=At,I.stroke()};I.strokeStyle="#fff",I.shadowColor="#ffd070",I.shadowBlur=16,st(D/2,0,15,4)})),$n=[qr(),qr()].map((I,D)=>{let Q=jt(I,3.4,6.4);return Q.material.color.setRGB(1.7,1.4,.95),G.add(Q),Q}),Yr="varying vec3 P,O;varying mat3 M;void main(){O=position;vec4 w=modelMatrix*vec4(position,1.);P=w.xyz;M=mat3(modelMatrix);gl_Position=projectionMatrix*viewMatrix*w;}",qa=`varying vec3 P,O;varying mat3 M;uniform vec3 c,e;uniform float hi,t;
    float h3(vec3 p){return fract(sin(dot(p,vec3(12.7,78.2,37.7)))*43758.5);}
    vec3 env(vec3 d){float a=smoothstep(.72,.98,d.y)*1.5+smoothstep(.93,.985,dot(d,normalize(vec3(-.7,.35,.6))))*2.6+smoothstep(.95,.99,dot(d,normalize(vec3(.8,.1,.5))))*2.2+smoothstep(.0,.25,.25-abs(d.y+.15))*.16;return vec3(1.,.93,.82)*a;}
    float facet(vec3 q,vec3 o){float b=0.;q=normalize(q);o*=.8;for(int i=0;i<4;i++){float d=max(abs(o.x*.7+o.y*.5),abs(o.z));o+=q*(.34+.2*d);q=reflect(q,normalize(floor(o*2.3+.5)-o+vec3(.31,.17,.23)));vec3 k=floor(o*2.6+q*1.7);b+=pow(h3(k),3.2)*(1.-float(i)*.2);}return b*.5;}
    void main(){vec3 N=normalize(cross(dFdx(P),dFdy(P))),V=normalize(cameraPosition-P);if(dot(N,V)<0.)N=-N;float F=.05+.95*pow(1.-max(0.,dot(N,V)),4.);mat3 I=transpose(M);
      vec3 q=I*refract(-V,N,.56),o=O;float a=facet(q,o),b=facet(I*refract(-V,N,.60),o),d=facet(I*refract(-V,N,.52),o);
      vec3 col=c*(.10+.30*max(0.,dot(N,normalize(vec3(-.3,.8,.6)))));col+=mix(c,e,.6)*vec3(b,a,d)*(1.15+hi*.9);col+=vec3(1.)*pow(a,3.)*.55*(1.+hi);col+=env(reflect(-V,N))*(F*.8+.10);col+=e*F*.5;gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`,Ya=(()=>{let I=new Xs(.62,.92,.42,8,1).toNonIndexed(),D=new Xs(.92,.02,1.15,8,1).toNonIndexed();D.translate(0,-.785,0);let Q=[...I.attributes.position.array,...D.attributes.position.array],st=new yn;return st.setAttribute("position",new fn(new Float32Array(Q),3)),st.translate(0,.42,0),st.computeVertexNormals(),st})(),ds=[[15331064,12570879],[2055167,4160511],[1032042,3138959],[14685244,16727903]].map(([I,D],Q)=>{let st=new tn,vt=new Ce(Ya,new Ze({uniforms:{c:{value:new ne(I)},e:{value:new ne(D)},hi:{value:0},t:M.t},vertexShader:Yr,fragmentShader:qa})),Mt=jt(f,4.6,4.6,.3,D);Mt.position.z=-.7,st.add(vt,Mt),G.add(st);let xt=new tn,At=vt.clone();return xt.add(At),nt.add(xt),{g:st,m:vt,h:Mt,m2:xt,mm:At,i:Q}}),fs=Gt(4);fs.forEach((I,D)=>ds[D].g.add(I));let Ns=t?46:110,ps=new as({map:$,metalness:.75,roughness:.3,color:16777215}),Gi=new ti(new Xs(.17,.17,.035,30),[v,ps,ps],Ns),Za=Array.from({length:Ns},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);Gi.frustumCulled=!1,G.add(Gi);let Pn=new kn,Ja=Array.from({length:t?5:11},(I,D)=>{let Q=jt(_,11,5.5,.1,14272420);return Q.userData=[Math.random(),Math.random(),D],Q.renderOrder=3,o.add(Q),Q}),Zr=new Ca(10132900,.15);o.add(Zr);let Us=new Rs(16766612,0,26,1.6);Us.position.set(0,tt,3),o.add(Us);let In=new Rs(16773080,0,18,1.6),S=new Rs(16773080,0,18,1.6);o.add(In,S);let J=new Rs(16764797,60,30,1.5);J.position.set(0,.6,H+2.5),o.add(J);let ut=t?260:600,it=new yn,ot=new Float32Array(ut*3);for(let I=0;I<ut;I++)ot[I*3]=(Math.random()-.5)*11,ot[I*3+1]=N+Math.random()*6,ot[I*3+2]=Math.random()*24;it.setAttribute("position",new fn(ot,3));let Ot={t:M.t,z:{value:0},px:M.px,al:{value:0}},Qt=new Ir(it,new Ze({uniforms:Ot,transparent:!0,depthWrite:!1,blending:Ni,vertexShader:"uniform float t,z,px;varying float v;void main(){vec3 p=position;p.x+=sin(t*.3+p.z*3.)*.4;p.y+=sin(t*.4+p.x*2.)*.3;p.z=z+1.-mod(p.z+z+1000.,24.);vec4 m=viewMatrix*vec4(p,1.);v=smoothstep(24.,4.,-m.z)*smoothstep(.2,1.4,-m.z)*(.5+.5*sin(t*1.6+position.x*30.));gl_Position=projectionMatrix*m;gl_PointSize=px*clamp(7./-m.z,1.,5.);}",fragmentShader:"uniform float al;varying float v;void main(){float a=smoothstep(.5,0.,length(gl_PointCoord-.5));gl_FragColor=vec4(1.,.82,.45,a*v*al*.7);}"}));Qt.frustumCulled=!1,o.add(Qt);let kt=Je("#vhero"),qt=Je("#vwheel"),ae=Je("#vnames"),fe=Je("#vwcap"),be=Je("#vfall"),te=Je("#vticks"),we=Je("#vhint"),en=Je("#vskip"),ze=[],oe=.075,nn=.44,Zt=.815,mn=.9,Fe=.915,Hn=.976,Sn=ki("#viaje .cap2").map(I=>[I,+I.dataset.a,+I.dataset.b]),js=13;for(let I=0;I<js*3;I++)te.appendChild(document.createElement("i"));let ei=[...te.children];function gi(){let I=ki("#mega .lgd h3").map(D=>D.textContent.trim()).filter(Boolean);ae.innerHTML="",ze=I.map(D=>{let Q=document.createElement("div");return Q.textContent=D,ae.appendChild(Q),Q}),ze.forEach(D=>{D.style.fontSize="";let Q=D.offsetWidth,st=innerWidth*.86;Q>st&&(D.style.fontSize=(parseFloat(getComputedStyle(D).fontSize)*st/Q).toFixed(1)+"px")})}let ve=null,ln=2,dn={u:null};try{let I=new gn(4,4,{type:wn,samples:t?0:4});ve=new xc(mi,I),ve.addPass(new vc(o,l));let D=new Xr(new le(4,4),.34,.55,1);ve.addPass(D),ve.bloom=D;let Q=new Wr({uniforms:{tDiffuse:{value:null},t:{value:0},sp:{value:0},asp:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float t,sp,asp;varying vec2 u;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 d=u-vec2(.5,.52);float r=length(d*vec2(asp,1.));float ca=.0011+sp*.006;vec3 c=vec3(0.);float W=0.;
        for(int i=0;i<${t?4:8};i++){float f=(float(i)+h(u+t)*.8)/${t?4:8}.;vec2 o=d*f*sp*.16*r;c+=vec3(texture2D(tDiffuse,u-o-d*ca*r).r,texture2D(tDiffuse,u-o).g,texture2D(tDiffuse,u-o+d*ca*r).b);W+=1.;}
        c/=W;c=mix(c,c/(1.+max(vec3(0.),c-.75)*.62),1.);float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.07);c*=1.-.30*smoothstep(.45,1.05,r);
        c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(u*vec2(913.,517.)+fract(t)*7.)-.5)*.032;gl_FragColor=vec4(c,1.);}`});Q.material.toneMapped=!1,ve.addPass(Q),dn.u=Q.uniforms}catch{ve=null}let He=()=>{ve&&ln?ve.render():mi.render(o,l)};function sn(){if(e=hs.clientWidth||innerWidth,n=hs.clientHeight||innerHeight,s=e/n<.85,r=a,mi.setPixelRatio(r),mi.setSize(e,n,!1),l.aspect=e/n,l.fov=s?62:46,l.updateProjectionMatrix(),ve){ve.setPixelRatio(r),ve.setSize(e,n);let D=t?.4:.5;ve.bloom.setSize(e*r*D,n*r*D),dn.u.asp.value=Math.max(1,l.aspect)}iu=r*(s?2.1:2.3)*Math.max(.8,n/800),b(),Ie.forEach(D=>{D.got=D.got&&""}),$a=Vi.offsetTop,yc=Vi.offsetHeight-innerHeight,so=Kr.getBoundingClientRect().top+scrollY,ro=Kr.offsetHeight-innerHeight,s!==Wn&&(Wn=s,If(),Ac(),Df())}let Wn,ni=0,iu=2,$a=0,yc=1,Hi=0,Jr=0,su=performance.now(),Mc=su,_i=0,ms=0,Ka=0,Qa=0,tr=!0,ja=0,ru=0;matchMedia("(pointer:fine)").matches&&addEventListener("pointermove",I=>{Ka=I.clientX/innerWidth-.5,Qa=I.clientY/innerHeight-.5},{passive:!0});let Ke=new rt,Kn=new rt,Fs=new rt,$r=new rt,Sc=(I,D)=>{let Q=Ie[Dn(I,0,m-1)];return D.copy(Q.g.position),s?(D.x*=.72,D.y-=.55):D.x-=Q.s*1.15,D},to=I=>-Ie[Dn(I,0,m-1)].s*(s?.55:1.25);function au(I){if(!tr||Rc||document.hidden){Cc=!1;return}requestAnimationFrame(au);let D=Math.min(.05,(I-Mc)/1e3);Mc=I;let Q=(I-su)/1e3+(xu?9:0);if(++ru>40&&D>.034?++ja>22&&(a>.85||ln)&&(a>1.05?a=Math.max(1,a*.78):ln?ln=0:a*=.85,ja=0,ru=0,sn()):ja=Math.max(0,ja-.3),no===2){nr%50===0&&(so=Kr.getBoundingClientRect().top+scrollY,ro=Kr.offsetHeight-innerHeight),er=Dn((scrollY-so)/ro),Math.abs(er-Bs)>.12&&(Bs=er-Math.sign(er-Bs)*.03),Bs+=(er-Bs)*(1-Math.exp(-D*7)),_i+=(Ka-_i)*.06,ms+=(Qa-ms)*.06;let vt=Math.min(1,Math.abs(er-Bs)*40);ni+=(vt-ni)*.12,dn.u&&(dn.u.sp.value=ni),mu(Q,Bs,D),si&&Os.sala(ni,En[Math.max(0,Qr)].r,Qr);return}Jr=Dn((scrollY-$a)/yc),Hi+=(Jr-Hi)*(1-Math.exp(-D*7)),Math.abs(Jr-Hi)<1e-5&&(Hi=Jr),_i+=(Ka-_i)*.06,ms+=(Qa-ms)*.06;let st=Math.min(1,Math.abs(Jr-Hi)*26);ni+=(st-ni)*.12,dn.u&&(dn.u.sp.value=ni*re(.03,.07,Hi)),Tf(ni,Hi),ou(Q,Hi)}function ou(I,D){M.t.value=I,ri.visible=Xi.visible=!1;let Q=Dn((I-.25)/2.3),st=re(2.35,2.75,I),vt=re(2.75,4.2,I),Mt=re(oe*.26,oe*.72,D),xt=re(.008,oe,D);M.form.value=Q,M.out.value=re(2.55,6.5,I),M.al.value=(1-re(.008,.04,D))*Ve(1,.8,vt),wt.amt.value=Dn((I-.5)/2.05),wt.brk.value=re(oe*.16,oe*.8,D),wt.t.value=I;let At=(I-3.1)%6.5;wt.sh.value=I>3.1?At*.85-.3:-9,Lt.visible=D<oe,Ct&&(Ct.visible=D<oe),Lt.rotation.y=Math.sin(I*.45)*.16*(1-xt)*vt,Ct.rotation.y=Lt.rotation.y,X.visible=D<.05;{let Et=Math.tan(l.fov*.00873)*l.position.z;(Ka||Qa)&&M.ms.value.set(l.position.x+_i*2*Et*l.aspect,Kn.y-ms*2*Et-tt,0)}let Pt=st*Ve(1.25,.42,vt)*(1+Math.sin(I*1.3)*.06);Oe.material.opacity=.34*Pt*(1-Mt),Oe.scale.setScalar(Ve(.5,1,st)+(1-vt)*st*.4),y.material.opacity=st*Ve(1,.34,vt)*(1-Mt),y.scale.x=Ve(.2,1,st),O.forEach((Et,de)=>{Et.material.opacity=st*Ve(.42,.15,vt)*(1-Mt),Et.rotation.z=(de?.5:-.62)+Math.sin(I*.17+de)*.05}),Zr.intensity=Ve(.02,.15,st),o.environmentIntensity=D<oe?st*Ve(1.3,.62,vt):.85,M.px.value=iu*(1+(1-st)*1.1),Us.intensity=st*Ve(90,34,vt)*(1+Mt*.8)*(1-re(oe*.8,oe,D)),Us.position.z=Ve(3,1.6,Mt),Oe.visible=y.visible=D<oe,O.forEach(Et=>{Et.visible=D<oe}),G.visible=nt.visible=I>.1;let ee=Dn((D-oe)/(nn-oe))*m,Se=s?6.6:6.1,Re=s?14.2:10.4,Be=Math.min(m-1e-4,ee),ke=Math.floor(Be),We=Be-ke,cn=We<.42?We*.22:Ve(.0924,1,re(.42,1,We)),Xn=L-(ke+cn)*c+Se;if(D<oe){let Et=xt,de=s?0:-2.9*(1-re(0,.42,Et));Ke.set(de,tt*Et,Ve(Re,L+Se,Et*Et*(3-2*Et)*.5+Et*Et*.5)),s?Kn.set(0,Ve(-2.25,.1,Et),Ke.z-8):Kn.set(de,.05,Ke.z-8);let _e=re(.6,1,Et);Ke.x=to(0)*_e,Sc(0,Fs),Kn.lerp(Fs,_e)}else Ke.set(Ve(to(ke),to(Math.min(m-1,ke+1)),re(.55,1,We)),.05,Xn),Sc(ke,Fs),ke<m-1?Sc(ke+1,$r):$r.copy(Xt.position),Kn.copy(Fs).lerp($r,re(.4,.74,We));let Ln=re(mn,Fe+.012,D);if(D>nn){let Et=s?10.6:8.7,de=s?0:-1.75,_e=s?-1.15:-2.1,Qe=s?.55:2.3,rn=[[nn,to(m-1),.05,W+Se,Xt.position.x,Xt.position.y,U],[.468,de*.4,.15,U+Et,de,s?-.75:.25,U],[.548,de*.2,.2,U+Et-.7,de,s?-.6:.28,U],[.574,0,.35,U-1.5,Qe*.4,.3,Y-6],[.6,_e,.1,Y+3.2,Qe,.1,Y-7],[.7,_e,.25,Y-q*Z+6,Qe*.8,.35,Y-q*Z-5],[.734,0,.25,K+(s?9.6:9.2),0,s?-.55:-.05,K],[.79,0,.25,K+(s?8.4:7.6),0,s?-.45:0,K],[Zt+.012,0,.3,H+11,0,.45,H],[Hn,0,.35,H+7,0,.8,H],[1.01,0,.35,H+6.6,0,.8,H]],Ee=0;for(;Ee<rn.length-2&&D>rn[Ee+1][0];)Ee++;let Nn=rn[Ee],$i=rn[Ee+1],Ki=Dn((D-Nn[0])/($i[0]-Nn[0])),fo=Ki*Ki*(3-2*Ki),vs=po=>Ve(Nn[po],$i[po],fo);Ke.set(vs(1),vs(2),vs(3)),Kn.set(vs(4),vs(5),vs(6))}Ke.x+=_i*.5+Math.sin(I*.4)*.03,Ke.y+=-ms*.28+Math.sin(I*.55)*.025,l.position.copy(Ke),l.lookAt(Kn),l.rotation.z+=-_i*.012+(D>.59&&D<.71?Math.sin((D-.59)/.12*Math.PI)*-.035:0),at(D<oe?0:Be+(We>.3?.6:0));let vi=0,Ji=D<oe*.84?-1:D>nn-.004?m:We>.6?ke+1:ke;Ie.forEach(Et=>{let de=Et.i-Be,_e=re(1.7,.25,Math.abs(de))*re(oe*.4,oe*.9,D),Qe=D<nn+.03&&Math.abs(de)<3.2&&de>-1.05;Et.g.visible=Et.g2.visible=Et.flo.visible=Qe;let rn=Ve(Ve(.05,.42,re(oe*.3,oe,D)),1.25,_e);Et.mat.color.setRGB(rn,rn,rn),Et.aura.material.opacity=.05+.2*_e,Et.tm.opacity=_e*.92*re(-.75,-.45,de)});let yi=(Et,de)=>{let _e=Ie[Dn(de,0,m-1)];Et.position.set(_e.g.position.x*.8,.1,_e.z+1.5),Et.intensity=de<0||de>=m?0:42*re(1.6,.2,Math.abs(de-Be))*re(oe*.25,oe*.8,D)};yi(In,ke),yi(S,ke+1);let Ht=re(nn-.05,.465,D)*(1-re(.565,.582,D)),Ae=re(.462,.53,D),Pe=re(.525,.538,D);if(Xt.visible=zt.visible=D>nn-.16&&D<.6,Xt.visible){let Et=[.97,.9,.86,.94,.8,1];V.t.value=I,V.op.value=Ve(.28,1,Ht)*(1-re(.568,.585,D))*(1+Pe*.15),V.lock.value=Pe;for(let _e=0;_e<6;_e++)V.v.value[_e]=Ve(.22+.16*Math.sin(I*1.7+_e*2.1),Et[_e],re(_e*.11,_e*.11+.4,Ae));ue.forEach((_e,Qe)=>{_e.material.opacity=Ht*Ve(.45,1,re(Qe*.11+.2,Qe*.11+.4,Ae))});let de=1-Pe;Tt[0].rotation.set(Math.sin(I*.6)*1.1*de,I*.8*de,0),Tt[1].rotation.set(I*.5*de,Math.cos(I*.5)*1.2*de,0),In.position.set(0,.6,U+2.4),In.intensity=16*Ht*(1+Pe*.9)}let Mi=D>.5&&D<.745;if(St.visible=xe.visible=Mi,$n.forEach(Et=>{Et.visible=!1}),Mi){let Et=s?1:2.7;Kt.forEach((Ee,Nn)=>{let $i=l.position.z-Ee.z,Ki=re(17+Nn%3,7.5,$i),fo=Vt(Math.min(Ee.o,Ee.c)),vs=Vt(Math.max(Ee.o,Ee.c)),po=Math.sin(I*2.2+Nn*1.7)*.05*Ki,Su=Math.max(.06,(vs-fo)*Ki+po),Ff=Ve(N,fo,Ki);Pn.rotation.set(0,0,0),Pn.position.set(Et,Ff+Su/2,Ee.z),Pn.scale.set(1,Su,1),Pn.updateMatrix(),Me.setMatrixAt(Nn,Pn.matrix);let bu=Ve(N,Vt(Ee.l),Ki),wu=Ve(N+.05,Vt(Ee.h),Ki);Pn.position.set(Et,(bu+wu)/2,Ee.z),Pn.scale.set(1,Math.max(.01,wu-bu),1),Pn.updateMatrix(),$e.setMatrixAt(Nn,Pn.matrix)}),Me.instanceMatrix.needsUpdate=$e.instanceMatrix.needsUpdate=!0;let de=re(.645,.672,D)*(1-re(.703,.714,D)),_e=Kt[zn].z;Xa.forEach((Ee,Nn)=>{Ee.position.x=Et-.42,Ee.scale.z=Math.max(.01,Qs*de),Ee.position.z=_e-Qs*de/2,Ee.material.opacity=de,us[Nn].scale.set(s?1.15:1.7,s?.87:1.29,1),us[Nn].position.set(Et-(s?.35:.75),Ee.position.y+.2,Math.min(_e-.5,l.position.z-(s?5.2:5.4))),us[Nn].material.opacity=de});let Qe=I*.42%1,rn=D>.595&&D<.72;$n.forEach((Ee,Nn)=>{let $i=Qe-Nn*.5;rn&&$i>0&&$i<.09&&(Ee.visible=!0,Ee.material.opacity=$i<.02||$i>.045?1:.25,Ee.position.set(Nn?-3.4:.4,.5,l.position.z-11-Nn*4),S.position.set(Ee.position.x,1.5,Ee.position.z+1),S.intensity=70*Ee.material.opacity)}),In.position.set(-1.2,.9,l.position.z-5),In.intensity=Math.max(In.intensity*(D<.582?1:0),90*re(.575,.6,D))}let Si=D>.66&&D<.84;if(ds.forEach(Et=>{if(Et.g.visible=Et.m2.visible=Si,!Si)return;let de=re(.712+Et.i*.008,.738+Et.i*.008,D),_e=Math.max(0,1-Math.abs((D-.738)/.056*3-Et.i)*1.1),Qe=de*(s?.66:.8)*(1+_e*.14),rn=s?(Et.i%2?1:-1)*1.12:(Et.i-1.5)*2.45,Ee=(s?Et.i<2?1.55:-.55:.45)+Math.sin(I*1.1+Et.i)*.07;Et.g.position.set(rn,Ee,K),Et.m2.position.set(rn,Ee,K),Et.m.scale.setScalar(Math.max(.001,Qe)),Et.mm.scale.setScalar(Math.max(.001,Qe)),Et.m.rotation.y=Et.mm.rotation.y=I*.55+Et.i,Et.m.rotation.z=Et.mm.rotation.z=.12,Et.h.material.opacity=de*(.1+_e*.2),Et.m.material.uniforms.hi.value=_e,fs[Et.i].position.set(0,s?-1.02:-1.3,.2),fs[Et.i].material.opacity=de*(.6+_e*.4),fs[Et.i].scale.set(s?1.75:2.1,s?1.33:1.6,1)}),Si){In.position.set(-2.4,1.4,K+2.6),S.position.set(2.4,1.4,K+2.6);let Et=re(.705,.735,D);D>.72&&(In.intensity=26*Et,S.intensity=26*Et)}let _s=re(.61,.65,D)*(1-re(.73,.752,D));if(Gi.visible=_s>.01,Gi.visible){for(let Et=0;Et<Ns;Et++){let[de,_e,Qe,rn]=Za[Et],Ee=C-(I*(1+_e*1.2)+de*9)%1.35/1.35*(C-N);Pn.position.set((de-.5)*10,Ee,l.position.z-2.6-Qe*13),Pn.rotation.set(I*(1.5+rn*3)+de*6,_e*6,I*(1+de*2)),Pn.scale.setScalar(Et/Ns<_s?.75+rn*.7:1e-4),Pn.updateMatrix(),Gi.setMatrixAt(Et,Pn.matrix)}Gi.instanceMatrix.needsUpdate=!0}Ja.forEach(Et=>{let[de,_e,Qe]=Et.userData,rn=((de*30+Qe*2.7+l.position.z)%28+28)%28;Et.visible=D>oe*.7,Et.position.set((_e-.5)*9+Math.sin(I*.1+Qe)*1.4,N+1.1+de*1.6,l.position.z-28+rn),Et.material.opacity=.075*re(0,6,rn)*re(28,21,rn)*re(oe*.7,oe,D)}),Ot.z.value=l.position.z,Ot.al.value=re(oe*.7,oe,D);let rr=re(Zt,Zt+.02,D)*(1-re(mn-.012,mn+.004,D));Nt.material.opacity=Math.max(0,1-rr*.8-Ln*1.3),Ft.material.opacity=Ve(.62,.2,Math.max(rr,0))*(1-Ln*.35),pt.material.opacity=Ve(.8,.28,rr),mt.rotation.y=Math.sin(I*.5)*.12,mt.position.y=Ve(.45,N+.2,Ln),Bt.forEach((Et,de)=>{Et.material.opacity=Ln*[.42,.22,.5][de],Et.visible=Ln>.005,Et.material.map.offset.y=I*(.22+de*.13)}),ft.position.y=mt.position.y,ft.visible=Ln<.25,Nt.visible=Ln<.75,mt.visible=D>.7;let xs=re(44,22,l.position.z-H)*re(.785,.815,D);Ft.material.opacity*=xs*.55,pt.material.opacity*=xs,Nt.material.opacity*=xs,J.intensity=60*xs;let ar=re(Hn,1,D);hs.style.opacity=1-ar,dn.u&&(dn.u.t.value=I%10),He(),zi(kt,I>2.9&&D<.018),kt.classList.toggle("on",I>2.7&&D<.018),we.classList.toggle("on",I>4&&D<.012),Rt.forEach((Et,de)=>{let _e=de===Ji;Et._on!==_e&&(Et.classList.toggle("on",_e),Et.setAttribute("aria-hidden",!_e)),zi(Et,_e)}),Sn.forEach(([Et,de,_e])=>{let Qe=D>de&&D<_e;Et._on!==Qe&&(Et.classList.toggle("on",Qe),Et.setAttribute("aria-hidden",!Qe)),zi(Et,Qe)});let or=D>Zt&&D<mn;if(qt.classList.toggle("on",or),zi(fe,or),or&&ze.length){let Et=Dn((D-Zt-.006)/(mn-Zt-.022))*(ze.length-1),de=s?58:Math.min(104,n*.115);ze.forEach((_e,Qe)=>{let rn=Qe-Et,Ee=Math.abs(rn);if(Ee>3){_e.style.opacity=0;return}_e.style.opacity=(Ee<.5?1:Math.max(0,.62-(Ee-.5)*.34)).toFixed(3),_e.style.transform=`translate(-50%,-50%) translateY(${(rn*de).toFixed(1)}px) perspective(700px) rotateX(${(-rn*21).toFixed(1)}deg) scale(${(1-Math.min(.45,Ee*.16)).toFixed(3)})`,_e.classList.toggle("a",Ee<.5)})}let uo=D>Fe&&D<Hn+.012;be.classList.toggle("on",uo),zi(be,uo),en.classList.toggle("on",D>.02&&D<Hn);let ta=Math.round(D*(ei.length-1));ta!==_u&&(ei.forEach((Et,de)=>Et.classList.toggle("a",de===ta)),_u=ta),te.classList.toggle("on",I>3&&D<Hn)}let eo=Je("#vsnd"),ii=null,Os=null,si=!1,lu=!1,cu=(I,D)=>Os&&Os.out.gain.setTargetAtTime(I,ii.currentTime,D);function Tf(I,D){if(!si)return;Os.tick(I,D);let Q=$n.some(st=>st.visible);Q&&!lu&&I<.9&&Os.crack(ii.currentTime+.01,.55),lu=Q}eo&&eo.addEventListener("click",()=>{if(!ii)try{ii=new(window.AudioContext||window.webkitAudioContext),Os=wf(ii)}catch{ii=null;return}si=!si,ii.resume(),cu(si?.8:0,si?.9:.25),si&&Os.boom(ii.currentTime+.15,.5),eo.setAttribute("aria-pressed",si),eo.classList.toggle("on",si)}),document.addEventListener("visibilitychange",()=>{ii&&(document.hidden?ii.suspend():si&&ii.resume())});let Kr=Je("#tunel2"),Af=Je("#t2vs"),no=1,io=!0,bc=!1,so=0,ro=1,Bs=0,er=0,Qr=-1,wc=-1,nr=0,Wi=[13621478,16103485,6263551,16747050].map(I=>new ne(I)),Ef=j.color.clone(),ri=new tn,Xi=new tn;ri.visible=Xi.visible=!1,G.add(ri),nt.add(Xi);let hu=[["zones","ema","vp","rsi"],["snp","bos","cone","fpl"],["ofl","fib","ich","lqm"],[4,5,6,7,8,9,10,11,12,13,14,15,16,0,1,2,3]],uu=[["dxy","ses","piv","nws","bb","spt","lrc","macd","div"],["smt","ob","htfz","kz","adr","mag","prs","mtf","sqz","vwap","lvl","ote","ivc","trl","wyk","orb","reg","swp","fvgm"],["tpo","tln","pat","avw","gap","sbt","po3","cam","cfl","ftp","sea"],[]],En=[];hu.forEach((I,D)=>{En.push({g:D,r:D}),I.forEach((Q,st)=>En.push({k:Q,r:D,i:st}))}),En.push({fin:1,r:3});let ao=gc(),oo=gc(),lo=[],co=[],qi=1,Yi=1,jr,xi,gs,ir=[],Cf=()=>{let I=Je("#ilab").textContent.split("|");ao.textos(I),oo.textos(I)};{let I=D=>new as({color:D,metalness:1,roughness:.25});hu.forEach((D,Q)=>{let st=new tn,vt=I([12174031,14722618,5210096,2760728][Q]),Mt=new on({color:Wi[Q].clone().multiplyScalar(1.5)}),xt=(We,cn,Xn,Ln,vi,Ji,yi=vt)=>{let Ht=new Ce(new Rn(We,cn,Xn),yi);Ht.position.set(Ln,vi,Ji),st.add(Ht)},At=4.3,Pt=N,ee=3.15;[-1,1].forEach(We=>{xt(.75,ee-Pt,1.1,We*At,(Pt+ee)/2,0),xt(.05,ee-Pt-.2,.05,We*(At-.4),(Pt+ee)/2,.5,Mt),xt(.05,ee-Pt-.2,.05,We*(At-.4),(Pt+ee)/2,-.5,Mt),xt(.95,.4,1.3,We*At,Pt+.2,0)}),xt(At*2+.75,.7,1.1,0,ee,0),xt(At*2-.8,.05,.05,0,ee-.37,.5,Mt),xt(At*2-.8,.05,.05,0,ee-.37,-.5,Mt);let Se=st.clone();ri.add(st),Xi.add(Se);let Re=new Ce(new Mn(1,1),new on({transparent:!0,depthWrite:!1,fog:!1,color:Wi[Q].clone().multiplyScalar(1.15)})),Be=new Ce(new Mn(1,1),new on({transparent:!0,depthWrite:!1,color:Wi[Q]}));Re.renderOrder=7,Be.renderOrder=2,Be.rotation.x=-Math.PI/2,ri.add(Re,Be);let ke=Re.clone();Xi.add(ke),lo.push({g:st,g2:Se,nm:Re,nm2:ke,fl:Be,r:Q})})}let sr=new Ce(new Mn(1,1),new on({transparent:!0,depthWrite:!1,fog:!1,color:new ne(16767370).multiplyScalar(1.2)})),ho=jt(f,13,13,.5);sr.renderOrder=7,ri.add(ho,sr);let Rf="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Pf=`uniform sampler2D map;uniform float foc,lk,op,asp;uniform vec2 le;varying vec2 u;void main(){vec4 a=texture2D(map,u,(1.-foc)*3.2);if(lk>.5){vec4 b=texture2D(map,u,3.7);vec2 q=(u-le)*vec2(asp,1.);float d=length(q),r=.44;a=mix(b*vec4(1.,1.,1.,.62),a,smoothstep(r,r-.09,d));float w=fwidth(d)*1.2;float ring=smoothstep(w*1.6,0.,abs(d-r))*foc;a=mix(a,vec4(1.,.87,.58,1.),ring*.9);}gl_FragColor=vec4(a.rgb*(.55+.55*foc),a.a*op);
    #include <colorspace_fragment>
  }`;function If(){ir.forEach(Pt=>{ri.remove(Pt.g),Xi.remove(Pt.g2),Pt.tx.dispose()}),ir=[],xi&&xi.dispose(),qi=s?400:720,Yi=s?470:450;let I=t?1.25:1.5;jr=document.createElement("canvas"),jr.width=qi*I,jr.height=Yi*I,gs=jr.getContext("2d"),gs.scale(I,I),xi=new Ws(jr),xi.colorSpace=bn,xi.generateMipmaps=!1,xi.minFilter=vn,ao.set(qi,Yi,s);let D=s?2.75:4.7,Q=D*Yi/qi,st=new yn,vt=D/2+.1,Mt=Q/2+.1,xt=.32,At=[];[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([Pt,ee])=>{let Se=(Re,Be,ke,We)=>At.push(Re,Be,0,ke,Be,0,ke,We,0,Re,Be,0,ke,We,0,Re,We,0);Se(Pt*vt,ee*Mt,Pt*(vt-xt),ee*(Mt-.03)),Se(Pt*vt,ee*Mt,Pt*(vt-.03),ee*(Mt-xt))}),st.setAttribute("position",new fn(new Float32Array(At),3));for(let Pt=0;Pt<6;Pt++){let ee=document.createElement("canvas");ee.width=qi*I,ee.height=Yi*I;let Se=ee.getContext("2d");Se.scale(I,I);let Re=new Ws(ee);Re.colorSpace=bn,Re.anisotropy=4;let Be=new on({map:xi}),ke=new Ze({uniforms:{map:{value:Re},foc:{value:0},lk:{value:0},op:{value:1},asp:{value:qi/Yi},le:{value:new le(.5,.5)}},vertexShader:Rf,fragmentShader:Pf,transparent:!0,depthWrite:!1,side:_n}),We=new on({color:16777215,side:_n,transparent:!0}),cn=new tn,Xn=new Ce(new Mn(D,Q),Be),Ln=new Ce(new Mn(D,Q),ke),vi=new Ce(st,We),Ji=jt(f,D*1.9,Q*2,.12);Ln.position.z=.34,vi.position.z=.62,Ji.position.z=-.35,Xn.renderOrder=3,Ln.renderOrder=4,vi.renderOrder=5,cn.add(Ji,Xn,Ln,vi);let yi=new tn,Ht=Xn.clone(),Ae=Ln.clone();yi.add(Ht,Ae),ri.add(cn),Xi.add(yi),ir.push({g:cn,g2:yi,x:Se,tx:Re,bm:Be,im:ke,fm:We,Q:Ji,B:Ln,B2:Ae,j:-1,n:0})}}uu.forEach((I,D)=>I.forEach((Q,st)=>{let vt=new Ce(new Mn(1,1),new on({transparent:!0,opacity:0,side:_n}));vt.visible=!1,vt.renderOrder=3,ri.add(vt),co.push({m:vt,k:Q,r:D,i:st,ok:!1})}));function Lf(I){I.ok=!0;let D=420,Q=262,st=1.2,vt=document.createElement("canvas");vt.width=D*st,vt.height=(Q+46)*st;let Mt=vt.getContext("2d");Mt.scale(st,st),Mt.fillStyle="#0c0904",Mt.fillRect(0,0,D,Q+46),oo.set(D,Q,!0),oo.velas(Mt,2,.75),Mt.globalCompositeOperation="destination-over",Mt.fillStyle="#0c0904",Mt.fillRect(0,0,D,Q+46),Mt.globalCompositeOperation="source-over",oo.pinta(Mt,I.k,1,1.3);let xt="#"+Wi[I.r].getHexString();Mt.fillStyle="#080602",Mt.fillRect(0,Q,D,46),Mt.fillStyle=xt,Mt.fillRect(0,Q,D,2),Mt.fillStyle="#fff4d8",Mt.textBaseline="middle";let At=Tc[I.r][I.i]||"",Pt=23;do Mt.font=`600 ${Pt}px "Archivo Variable",Archivo,sans-serif`;while(Mt.measureText(At).width>D-28&&Pt-- >12);Mt.fillText(At,14,Q+25),Mt.strokeStyle=xt,Mt.globalAlpha=.55,Mt.lineWidth=2,Mt.strokeRect(1,1,D-2,Q+44);let ee=d(vt);ee.anisotropy=4,I.m.material.map&&I.m.material.map.dispose(),I.m.material.map=ee,I.m.material.needsUpdate=!0}let Tc=[[],[],[],[]],du=[];function Ac(){Cf(),Tc=ki("#i2s span").map(xt=>xt.textContent.split("|").map(At=>At.trim())),Tc[3]=[],co.forEach(xt=>{xt.ok=!1});let I=ki("#i2d > div").map(xt=>[xt.querySelector("b").textContent.trim(),xt.querySelector("p").textContent.trim()]),D=ki("#mega .lgd .lg").map(xt=>[xt.querySelector("h3").textContent.trim(),xt.querySelector("p").textContent.trim()]),Q=ki(".plans .pl").map(xt=>[xt.querySelector("h3").textContent.trim(),(xt.querySelector(".n small")?.textContent||"").trim(),xt.querySelector(".req").textContent.trim()]),st=["13","+23","+15","+17"];du=En.map(xt=>xt.fin?null:xt.g!==void 0?[Q[xt.g][0],(xt.g<3?st[xt.g].replace("+","")+" "+Q[xt.g][1]+". ":Je("#t2mega").textContent.trim()+" ")+Q[xt.g][2],""]:xt.r<3?[...I[xt.r*4+xt.i],Q[xt.r][0]]:[...D[xt.k],Q[3][0]]);let vt=(xt,At,Pt,ee)=>{let Se=d(he(At));Se.minFilter=vn,Se.generateMipmaps=!1,xt.material.map&&xt.material.map.dispose(),xt.material.map=Se,xt.material.needsUpdate=!0,xt.scale.set(Pt,Pt/6*ee,1)};lo.forEach(xt=>{vt(xt.nm,st[xt.r],s?9:12,1),xt.nm2.scale.copy(xt.nm.scale),vt(xt.fl,Q[xt.r][0].toUpperCase(),s?4.4:7.4,1.3)}),vt(sr,"68",s?9:12,1);let Mt=Je("#t2nav");Mt.innerHTML="",Q.forEach((xt,At)=>{let Pt=document.createElement("button");Pt.type="button",Pt.textContent=xt[0],Pt.style.setProperty("--c","#"+Wi[At].getHexString()),Pt.onclick=()=>{let ee=En.findIndex(Se=>Se.g===At);scrollTo({top:so+(ee+.12)/(En.length-1+.4)*ro,behavior:"smooth"})},Mt.appendChild(Pt)}),wc=-1,Qr=-1}function Df(){let I=s?8.2:6.7,D=-9;En.forEach((st,vt)=>{st.g!==void 0?(vt&&(D-=4.5),st.z=D,D-=9):st.fin?st.z=D-7:(st.z=D,st.s=st.i%2?-1:1,D-=I)}),lo.forEach(st=>{let vt=En.find(xt=>xt.g===st.r);st.z=vt.z,[st.g,st.g2].forEach(xt=>xt.position.set(0,0,vt.z));let Mt=s?.62:1;st.g.scale.x=st.g2.scale.x=s?.72:1,st.nm.position.set(0,.35,vt.z+.2),st.nm2.position.copy(st.nm.position),st.fl.position.set(0,N+.014,vt.z+2.4)});let Q=En[En.length-1];sr.position.set(0,.6,Q.z),ho.position.set(0,.6,Q.z-.4),co.forEach(st=>{let vt=En.filter(Re=>Re.r===st.r&&Re.k!==void 0),Mt=Math.ceil(uu[st.r].length/vt.length),xt=vt[Math.floor(st.i/Mt)],At=st.i%Mt,Pt=s?1.75:2.35;st.m.scale.set(Pt,Pt*308/420,1);let ee=At%3,Se=At<3;st.m.position.set(-xt.s*(s?2.75+ee*.1:4.5-(Se?0:.1)),Se&&Mt>3?1.75:Mt>3?-.35:.75+(ee-1)*.5,xt.z+(1.6-ee*2.55)+(Se?0:.7)),st.m.rotation.y=xt.s*(s?.55:.62),st.y=st.m.position.y})}let Nf=[Lt,Ct,Oe,y,...O,X,...Ie.flatMap(I=>[I.g,I.g2,I.flo]),Xt,zt,St,xe,...$n,...ds.flatMap(I=>[I.g,I.m2]),Gi,mt,ft,...Bt],Zi=Je("#t2cap"),fu=Je("#t2end"),pu=Je("#t2nav"),Uf=Je("#t2skip"),Ec=new ne;function mu(I,D,Q=.016){M.t.value=I,Nf.forEach(Ht=>{Ht.visible=!1}),ri.visible=Xi.visible=G.visible=nt.visible=!0,Us.intensity=J.intensity=0,Zr.intensity=.13,o.environmentIntensity=.8,nr++;let st=En.length-1,vt=Dn(D*(st+.4),0,st),Mt=Math.min(st-1,Math.floor(vt)),xt=Math.min(1,vt-Mt),At=xt<.4?xt*.2:Ve(.08,1,re(.4,1,xt)),Pt=En[Mt],ee=En[Mt+1],Se=s?6.5:5.35,Re=(Ht,Ae)=>Ht.g!==void 0?Ae.set(0,.2,Ht.z+(s?9.5:8.2)):Ht.fin?Ae.set(0,.3,Ht.z+(s?9:7.6)):Ae.set(-Ht.s*(s?.95:.85),.12,Ht.z+Se),Be=(Ht,Ae)=>Ht.k===void 0?Ae.set(0,Ht.fin?.15:.2,Ht.z):Ae.set(s?Ht.s*.62:Ht.s*1.35,s?-.42:.1,Ht.z);Re(Pt,Ke),Re(ee,Fs);let ke=Ve(Ke.x,Fs.x,re(.8,1,xt));Ke.lerp(Fs,At),Ke.x=ke,Be(Pt,Kn),Be(ee,$r),Kn.lerp($r,re(.36,.76,xt)),Kn.z>Ke.z-1.5&&(Kn.z=Ke.z-1.5),Ke.x+=_i*.45+Math.sin(I*.4)*.03,Ke.y+=-ms*.3+Math.sin(I*.55)*.025,l.position.copy(Ke),l.lookAt(Kn),l.rotation.z-=_i*.012;let We=xt>.6?Mt+1:Mt,cn=En[We],Xn=cn.r;if(Ec.copy(Wi[Xn]),j.color.lerp(Ec.clone().multiplyScalar(1.35),.06),nr%(t?5:2)===0||!xi._ok){xi._ok=1,ao.velas(gs,I,1),gs.globalCompositeOperation="destination-over";let Ht=gs.createLinearGradient(0,0,qi,Yi);Ht.addColorStop(0,"#171108"),Ht.addColorStop(1,"#070502"),gs.fillStyle=Ht,gs.fillRect(0,0,qi,Yi),gs.globalCompositeOperation="source-over",xi.needsUpdate=!0}ir.forEach(Ht=>{Ht.use=!1});for(let Ht=Math.max(0,Mt-1);Ht<=Math.min(st,Mt+4);Ht++){let Ae=En[Ht];if(Ae.k===void 0)continue;let Pe=ir[Ht%6],Mi=Ht-vt;if(Pe.use=!0,Pe.j!==Ht){Pe.j=Ht,Pe.n=0;let uo=Ae.s*(s?1:2.45),ta=s?.5:.35;[Pe.g,Pe.g2].forEach(Et=>{Et.position.set(uo,ta,Ae.z),Et.rotation.y=-Ae.s*(s?.2:.26)}),Pe.fm.color.copy(Wi[Ae.r]).multiplyScalar(1.25),Pe.Q.material.color.copy(Wi[Ae.r])}let Si=Math.abs(Mi),_s=re(1.35,.3,Si),rr=Ke.z-Ae.z>.5;if(Pe.g.visible=Pe.g2.visible=rr,!rr)continue;let xs=Ve(.3,1,_s);Pe.bm.color.setRGB(xs,xs,xs);let ar=Pe.im.uniforms;ar.foc.value=_s,ar.lk.value=Ae.r===3?1:0,ar.op.value=Ve(.6,1,_s),ar.le.value.set(.5+.3*Math.sin(I*.7+Ht)+_i*.3,.5+.2*Math.sin(I*1.05+Ht)-ms*.3),Pe.Q.material.opacity=.05+.14*_s,Pe.B.position.z=Pe.B2.position.z=.2+.26*_s,Pe.g.position.y=Pe.g2.position.y=(s?.5:.35)+Math.sin(I*.8+Ht)*.03;let or=Si<.75;(!Pe.n||or&&nr%(t?3:1)===0||!or&&nr%24===Ht%24)&&(Pe.n=1,Pe.x.clearRect(0,0,qi,Yi),ao.pinta(Pe.x,Ae.k,Dn(1-(Mi-.12)/.75),I),Pe.tx.needsUpdate=!0)}ir.forEach(Ht=>{Ht.use||(Ht.g.visible=Ht.g2.visible=!1)});let Ln=0;co.forEach((Ht,Ae)=>{let Pe=Ke.z-Ht.m.position.z,Mi=Pe>.4&&Pe<27;if(Ht.m.visible=Mi,!!Mi){if(!Ht.ok){if(Ln++>(nr<3?99:0)){Ht.m.visible=!!Ht.m.material.map;return}Lf(Ht)}Ht.m.material.opacity=re(27,17,Pe)*re(.4,1.6,Pe),Ht.m.position.y=Ht.y+Math.sin(I*.9+Ae*1.3)*.06}}),lo.forEach(Ht=>{let Ae=Ke.z-Ht.z,Pe=Ae>-2&&Ae<44;Ht.g.visible=Ht.g2.visible=Pe,Ht.fl.visible=Pe&&Ae>.5,Ht.nm.visible=Ht.nm2.visible=Pe&&Ae>.4,Ht.nm.material.opacity=re(26,12,Ae)*re(3.2,7,Ae),Ht.nm2.material.opacity=Ht.nm.material.opacity*.5,Ht.fl.material.opacity=re(30,14,Ae)*.9});let vi=re(st-.75,st-.1,vt),Ji=re(.985,1,D);sr.visible=ho.visible=vi>0,sr.material.opacity=vi,ho.material.opacity=vi*.5,hs.style.opacity=1-Ji*.85,cn.k!==void 0?In.position.set(-cn.s*.6,.6,cn.z+2.6):In.position.set(0,-.4,cn.z+4.5),In.color.set(16773340),In.intensity=30,S.position.set(Math.sin(I*.3)*1.5,.4,cn.g!==void 0?cn.z-5:Ke.z-10),S.color.copy(Ec),S.intensity=48,Ot.z.value=Ke.z,Ot.al.value=1,Ja.forEach(Ht=>{let[Ae,Pe,Mi]=Ht.userData,Si=((Ae*30+Mi*2.7+Ke.z)%28+28)%28;Ht.visible=!0,Ht.position.set((Pe-.5)*9,N+1.1+Ae*1.6,Ke.z-28+Si),Ht.material.opacity=.07*re(0,6,Si)*re(28,21,Si)}),dn.u&&(dn.u.t.value=I%10),He();let yi=!cn.fin&&D<.985;if(We!==Qr){Qr=We;let Ht=du[We];Ht&&(Zi.querySelectorAll(".ov").forEach(Ae=>Ae.remove()),Zi.querySelector(".sala").textContent=Ht[2],Zi.querySelector("h2").textContent=Ht[0],Zi.querySelector("p").textContent=Ht[1],Zi.classList.toggle("der",cn.s===-1),Zi.style.setProperty("--c","#"+Wi[Xn].getHexString()),zi(Zi,!1),zi(Zi,!0))}Zi.classList.toggle("on",yi),fu.classList.toggle("on",!!cn.fin&&D<.99),zi(fu,!!cn.fin),Xn!==wc&&(wc=Xn,[...pu.children].forEach((Ht,Ae)=>Ht.setAttribute("aria-current",Ae===Xn))),pu.classList.toggle("on",D<.985),Uf.classList.toggle("on",D<.96&&!cn.fin)}function gu(I){I!==no&&(no=I,I===2?Af.prepend(hs):(Je("#viaje .vs").prepend(hs),ri.visible=Xi.visible=!1,j.color.copy(Ef),In.color.set(16773080),S.color.set(16773080)))}document.addEventListener("fr:lang",Ac),document.fonts&&document.fonts.load(ie).then(Ac,()=>{});let _u=-1,Cc=!1,xu=!1,Rc=!1,Pc=()=>{Cc||Rc||(Cc=!0,Mc=performance.now(),requestAnimationFrame(au))};gi(),sn(),scrollY>$a+80&&(xu=!0,Hi=Dn((scrollY-$a)/yc));let vu=innerWidth,yu;addEventListener("resize",()=>{i&&innerWidth===vu||(vu=innerWidth,clearTimeout(yu),yu=setTimeout(sn,120))}),addEventListener("load",sn),document.fonts&&document.fonts.load?document.fonts.load(ie).then(bt,bt):bt(),document.addEventListener("fr:lang",()=>{bt(),[kt,fe,be,...Rt,...Sn.map(I=>I[0])].forEach(I=>{I.querySelectorAll(".ov").forEach(D=>D.remove()),I.querySelectorAll(".fk").forEach(D=>D.classList.remove("fk"))})});let Mu=new IntersectionObserver(I=>{I.forEach(D=>{D.target===Vi?io=D.isIntersecting:bc=D.isIntersecting}),tr=io||bc,gu(bc&&!io?2:io?1:no),cu(si&&tr?.8:0,.6),tr&&Pc()},{rootMargin:"30% 0px"});Mu.observe(Kr),Mu.observe(Vi),document.addEventListener("visibilitychange",()=>{!document.hidden&&tr&&Pc()}),hs.addEventListener("webglcontextlost",()=>{Vi.classList.remove("vivo"),Vi.classList.add("quieto"),tr=!1}),Pc(),window.__viaje={stop:()=>{Rc=!0},draw:ou,mkAudio:wf,draw2:(I,D)=>{gu(2),mu(I,D)},ST:En}}{let i=Je("#drawer");if(i){let t=[...i.querySelectorAll(".dri")],e=document.createElement("div");e.className="orb",e.innerHTML='<div class="orl" aria-hidden="true"></div><img src="img/logo.png" alt="">',t[0].before(e),t.forEach((n,s)=>{e.appendChild(n);let r=s/t.length*Math.PI*2-Math.PI/2;n.style.setProperty("--x",Math.cos(r).toFixed(4)),n.style.setProperty("--y",Math.sin(r).toFixed(4)),n.style.setProperty("--q",(r*57.3).toFixed(1)+"deg")}),document.body.classList.add("orbita")}}{let i=Je(".plans");if(i){let u=function(){p.forEach((C,F)=>{C.textContent=v(F,"h3")}),s.querySelector(".mn").textContent=v(d,"h3"),s.querySelector(".mr").textContent=v(d,".req"),s.querySelector(".mk").textContent="FR "+["0013","0036","0051","0068"][d]},_=function(C){if(C===d)return;let F=d<0;d=C,p.forEach((A,W)=>{A.setAttribute("aria-selected",W===C),A.tabIndex=W===C?0:-1}),t.forEach((A,W)=>{A.hidden=W!==C,A.classList.toggle("sale",W===C)});let c=()=>{s.dataset.p=n[C],u()};F||Ds?c():(x+=360,a.style.transform=`rotateY(${x}deg)`,setTimeout(c,260)),l.forEach((A,W)=>A.classList.toggle("on",W<e[C])),cancelAnimationFrame(f);let L=g,m=performance.now();(function A(W){let U=Ds?1:Dn((W-m)/900),Y=1-Math.pow(1-U,3);g=Math.round(Ve(L,e[C],Y)),h.textContent=g,U<1&&(f=requestAnimationFrame(A))})(m)},t=[...i.querySelectorAll(".pl")],e=[13,36,51,68],n=["ac","or","di","me"],s=document.createElement("div");s.className="px",s.innerHTML='<div class="pxs"><div class="pxg" aria-hidden="true"></div><div class="mc" aria-hidden="true"><div class="mci"><i class="mh"></i><img src="img/logo.png" alt=""><b class="mn" data-noi18n></b><span class="mr" data-noi18n></span><span class="mk" data-noi18n></span></div></div></div><div class="pxr"><div class="pxt" role="tablist"></div><div class="pxd"><div class="dn"><b data-noi18n>0</b><span>indicadores en tu gr\xE1fica</span></div><div class="dg" aria-hidden="true">'+"<i></i>".repeat(68)+"</div></div></div>",i.before(s),s.querySelector(".pxr").appendChild(i),i.classList.add("uno");let r=s.querySelector(".mc"),a=s.querySelector(".mci"),o=s.querySelector(".pxt"),l=[...s.querySelectorAll(".dg i")],h=s.querySelector(".dn b"),d=-1,g=0,f=0,x=0;l.forEach((C,F)=>{C.className=n[e.findIndex(c=>F<c)],C.style.transitionDelay=F%17*14+"ms"});let p=t.map((C,F)=>{let c=document.createElement("button");return c.type="button",c.setAttribute("role","tab"),c.setAttribute("data-noi18n",""),c.onclick=()=>_(F),o.appendChild(c),C.setAttribute("role","tabpanel"),C.style.transform="",c});o.addEventListener("keydown",C=>{let F=C.key==="ArrowRight"?1:C.key==="ArrowLeft"?-1:0;if(F){let c=(d+F+4)%4;_(c),p[c].focus()}});let v=(C,F)=>t[C].querySelector(F).textContent.trim(),N=(C,F)=>{r.style.setProperty("--rx",(F*-16).toFixed(2)+"deg"),r.style.setProperty("--ry",(C*24).toFixed(2)+"deg"),r.style.setProperty("--hx",(50+C*90).toFixed(1)+"%"),r.style.setProperty("--hy",(50+F*90).toFixed(1)+"%")};if(!Ds){let C=s.querySelector(".pxs");C.addEventListener("pointermove",F=>{let c=C.getBoundingClientRect();N((F.clientX-c.left)/c.width-.5,(F.clientY-c.top)/c.height-.5)}),C.addEventListener("pointerleave",()=>N(-.12,-.1)),N(-.12,-.1),addEventListener("scroll",()=>{if(matchMedia("(hover:none)").matches){let F=C.getBoundingClientRect();F.bottom>0&&F.top<innerHeight&&N(Dn((F.top+F.height/2)/innerHeight-.5,-.5,.5)*.9,.12)}},{passive:!0})}if(document.addEventListener("fr:lang",u),_(0),"IntersectionObserver"in window&&!Ds){let C=!1,F=new IntersectionObserver(c=>{c[0].isIntersecting&&!C&&(C=!0,F.disconnect(),setTimeout(()=>d===0&&_(3),700))},{threshold:.5});F.observe(s.querySelector(".pxs"))}else _(3)}}Date.now()>=new Date(2027,1,1).getTime()&&ki(".gratis").forEach(i=>i.remove());mi||(Je("#tunel2")?.remove(),Sf(Je,ki,zi,Ds));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
