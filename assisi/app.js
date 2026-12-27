var th=0,Sl=1,eh=2;var Mr=1,nh=2,Fs=3,Bi=0,un=1,Rn=2,Mi=0,Os=1,ki=2,wl=3,Tl=4,ih=5;var is=100,sh=101,rh=102,oh=103,ah=104,lh=200,ch=201,hh=202,uh=203,El=204,Al=205,fh=206,dh=207,ph=208,mh=209,gh=210,xh=211,_h=212,vh=213,yh=214,mo=0,go=1,xo=2,As=3,_o=4,vo=5,yo=6,Mo=7,Rl=0,Mh=1,bh=2,Cn=0,Cl=1,Pl=2,Il=3,Ll=4,Ul=5,Dl=6,Nl=7;var Fl=300,bi=301,zi=302,br=303,Sr=304,ji=1e3,ti=1001,bo=1002,De=1003,Wo=1004;var Ol=1005;var $e=1006,Sh=1007;var Gn=1008;var bn=1009,Bl=1010,kl=1011,Bs=1012,Xo=1013,Vn=1014,Pn=1015,He=1016,qo=1017,Yo=1018,ss=1020,zl=35902,Hl=35899,Gl=1021,Vl=1022,Wn=1023,ni=1026,ri=1027,Wl=1028,Zo=1029,Hi=1030,Jo=1031;var $o=1033,wr=33776,Tr=33777,Er=33778,Ar=33779,Ko=35840,Qo=35841,jo=35842,ta=35843,ea=36196,na=37492,ia=37496,sa=37488,ra=37489,Rr=37490,oa=37491,ks=37808,aa=37809,la=37810,ca=37811,ha=37812,ua=37813,fa=37814,da=37815,pa=37816,ma=37817,ga=37818,xa=37819,_a=37820,va=37821,ya=36492,Ma=36494,ba=36495,Sa=36283,wa=36284,Cr=36285,Ta=36286;var er=2300,So=2301,fo=2302,ml=2303,gl=2400,xl=2401,_l=2402;var wh=3200;var Xl=0,Th=1,Si="",rn="srgb",ts="srgb-linear",nr="linear",ge="srgb";var po=7680;var Eh=519,Ah=512,Rh=513,Ch=514,ql=515,Ph=516,Ih=517,Yl=518,Zl=519,Lh=35044;var Jl="300 es",An=2e3,ir=2001;function ku(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var zu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zu.Float16Array=Float16Array);function Hu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uh(){let i=sr("canvas");return i.style.display="block",i}var Ec={},Rs=null;function $l(...i){let t="THREE."+i.shift();Rs?Rs("log",t,...i):console.log(t,...i)}function Dh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=Dh(i);let t="THREE."+i.shift();if(Rs)Rs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=Dh(i);let t="THREE."+i.shift();if(Rs)Rs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ei(...i){let t=i.join(" ");t in Ec||(Ec[t]=!0,Kt(...i))}function Nh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Fh={[mo]:mo,[xo]:yo,[_o]:_o,[As]:vo,[go]:go,[yo]:xo,[Mo]:Mo,[vo]:As},ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qa=Math.PI/180,wo=180/Math.PI;function Pr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function Gu(i,t){return(i%t+t)%t}function Ya(i,t,e){return(1-e)*i+e*t}function Ea(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Wu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},si=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],m=n[s+3],f=r[o+0],g=r[o+1],x=r[o+2],S=r[o+3];if(m!==S||l!==f||c!==g||u!==x){let d=l*f+c*g+u*x+m*S;d<0&&(f=-f,g=-g,x=-x,S=-S,d=-d);let p=1-a;if(d<.9995){let w=Math.acos(d),C=Math.sin(w);p=Math.sin(p*w)/C,a=Math.sin(a*w)/C,l=l*p+f*a,c=c*p+g*a,u=u*p+x*a,m=m*p+S*a}else{l=l*p+f*a,c=c*p+g*a,u=u*p+x*a,m=m*p+S*a;let w=1/Math.sqrt(l*l+c*c+u*u+m*m);l*=w,c*=w,u*=w,m*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],m=r[o],f=r[o+1],g=r[o+2],x=r[o+3];return t[e]=a*x+u*m+l*g-c*f,t[e+1]=l*x+u*f+c*m-a*g,t[e+2]=c*x+u*g+a*f-l*m,t[e+3]=u*x-a*m-l*f-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),m=a(r/2),f=l(n/2),g=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*u*m+c*g*x,this._y=c*g*m-f*u*x,this._z=c*u*x+f*g*m,this._w=c*u*m-f*g*x;break;case"YXZ":this._x=f*u*m+c*g*x,this._y=c*g*m-f*u*x,this._z=c*u*x-f*g*m,this._w=c*u*m+f*g*x;break;case"ZXY":this._x=f*u*m-c*g*x,this._y=c*g*m+f*u*x,this._z=c*u*x+f*g*m,this._w=c*u*m-f*g*x;break;case"ZYX":this._x=f*u*m-c*g*x,this._y=c*g*m+f*u*x,this._z=c*u*x-f*g*m,this._w=c*u*m+f*g*x;break;case"YZX":this._x=f*u*m+c*g*x,this._y=c*g*m+f*u*x,this._z=c*u*x-f*g*m,this._w=c*u*m-f*g*x;break;case"XZY":this._x=f*u*m-c*g*x,this._y=c*g*m-f*u*x,this._z=c*u*x+f*g*m,this._w=c*u*m+f*g*x;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],m=e[10],f=n+a+m;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>m){let g=2*Math.sqrt(1+n-a-m);this._w=(u-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>m){let g=2*Math.sqrt(1+a-n-m);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+m-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ac.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ac.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+l*c+o*m-a*u,this.y=n+l*u+a*c-r*m,this.z=s+l*m+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Za.copy(this).projectOnVector(t),this.sub(Za)}reflect(t){return this.sub(Za.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Za=new V,Ac=new si,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],m=n[7],f=n[2],g=n[5],x=n[8],S=s[0],d=s[3],p=s[6],w=s[1],C=s[4],R=s[7],A=s[2],M=s[5],h=s[8];return r[0]=o*S+a*w+l*A,r[3]=o*d+a*C+l*M,r[6]=o*p+a*R+l*h,r[1]=c*S+u*w+m*A,r[4]=c*d+u*C+m*M,r[7]=c*p+u*R+m*h,r[2]=f*S+g*w+x*A,r[5]=f*d+g*C+x*M,r[8]=f*p+g*R+x*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],m=u*o-a*c,f=a*l-u*r,g=c*r-o*l,x=e*m+n*f+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=m*S,t[1]=(s*c-u*n)*S,t[2]=(a*n-s*o)*S,t[3]=f*S,t[4]=(u*e-s*l)*S,t[5]=(s*r-a*e)*S,t[6]=g*S,t[7]=(n*l-c*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ja.makeScale(t,e)),this}rotate(t){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ja.makeRotation(-t)),this}translate(t,e){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ja.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ja=new Qt,Rc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cc=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xu(){let i={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ts]:{primaries:t,whitePoint:n,transfer:nr,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var ue=Xu();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ds,To=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ds===void 0&&(ds=sr("canvas")),ds.width=t.width,ds.height=t.height;let s=ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qu=0,Cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Pr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($a(s[o].image)):r.push($a(s[o]))}else r=$a(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?To.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var Yu=0,Ka=new V,hn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ti,s=ti,r=$e,o=Gn,a=Wn,l=bn,c=i.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Pr(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ka).x}get height(){return this.source.getSize(Ka).y}get depth(){return this.source.getSize(Ka).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ji:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ji:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Fl;hn.DEFAULT_ANISOTROPY=1;var Ee=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],m=l[8],f=l[1],g=l[5],x=l[9],S=l[2],d=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(m-S)<.01&&Math.abs(x-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(m+S)<.1&&Math.abs(x+d)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,R=(g+1)/2,A=(p+1)/2,M=(u+f)/4,h=(m+S)/4,b=(x+d)/4;return C>R&&C>A?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=M/n,r=h/n):R>A?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=M/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=h/r,s=b/r),this.set(n,s,r,e),this}let w=Math.sqrt((d-x)*(d-x)+(m-S)*(m-S)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(d-x)/w,this.y=(m-S)/w,this.z=(f-u)/w,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eo=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Be=class extends Eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},rr=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var we=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,m,f,g,x,S,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,m,f,g,x,S,d)}set(t,e,n,s,r,o,a,l,c,u,m,f,g,x,S,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=m,p[14]=f,p[3]=g,p[7]=x,p[11]=S,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),o=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let f=o*u,g=o*m,x=a*u,S=a*m;e[0]=l*u,e[4]=-l*m,e[8]=c,e[1]=g+x*c,e[5]=f-S*c,e[9]=-a*l,e[2]=S-f*c,e[6]=x+g*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,g=l*m,x=c*u,S=c*m;e[0]=f+S*a,e[4]=x*a-g,e[8]=o*c,e[1]=o*m,e[5]=o*u,e[9]=-a,e[2]=g*a-x,e[6]=S+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,g=l*m,x=c*u,S=c*m;e[0]=f-S*a,e[4]=-o*m,e[8]=x+g*a,e[1]=g+x*a,e[5]=o*u,e[9]=S-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,g=o*m,x=a*u,S=a*m;e[0]=l*u,e[4]=x*c-g,e[8]=f*c+S,e[1]=l*m,e[5]=S*c+f,e[9]=g*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,g=o*c,x=a*l,S=a*c;e[0]=l*u,e[4]=S-f*m,e[8]=x*m+g,e[1]=m,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=g*m+x,e[10]=f-S*m}else if(t.order==="XZY"){let f=o*l,g=o*c,x=a*l,S=a*c;e[0]=l*u,e[4]=-m,e[8]=c*u,e[1]=f*m+S,e[5]=o*u,e[9]=g*m-x,e[2]=x*m-g,e[6]=a*u,e[10]=S*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zu,t,Ju)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Ei.crossVectors(n,vn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Ei.crossVectors(n,vn)),Ei.normalize(),kr.crossVectors(vn,Ei),s[0]=Ei.x,s[4]=kr.x,s[8]=vn.x,s[1]=Ei.y,s[5]=kr.y,s[9]=vn.y,s[2]=Ei.z,s[6]=kr.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],m=n[5],f=n[9],g=n[13],x=n[2],S=n[6],d=n[10],p=n[14],w=n[3],C=n[7],R=n[11],A=n[15],M=s[0],h=s[4],b=s[8],F=s[12],U=s[1],z=s[5],Y=s[9],O=s[13],W=s[2],Z=s[6],et=s[10],X=s[14],tt=s[3],K=s[7],st=s[11],Et=s[15];return r[0]=o*M+a*U+l*W+c*tt,r[4]=o*h+a*z+l*Z+c*K,r[8]=o*b+a*Y+l*et+c*st,r[12]=o*F+a*O+l*X+c*Et,r[1]=u*M+m*U+f*W+g*tt,r[5]=u*h+m*z+f*Z+g*K,r[9]=u*b+m*Y+f*et+g*st,r[13]=u*F+m*O+f*X+g*Et,r[2]=x*M+S*U+d*W+p*tt,r[6]=x*h+S*z+d*Z+p*K,r[10]=x*b+S*Y+d*et+p*st,r[14]=x*F+S*O+d*X+p*Et,r[3]=w*M+C*U+R*W+A*tt,r[7]=w*h+C*z+R*Z+A*K,r[11]=w*b+C*Y+R*et+A*st,r[15]=w*F+C*O+R*X+A*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],m=t[6],f=t[10],g=t[14],x=t[3],S=t[7],d=t[11],p=t[15],w=l*g-c*f,C=a*g-c*m,R=a*f-l*m,A=o*g-c*u,M=o*f-l*u,h=o*m-a*u;return e*(S*w-d*C+p*R)-n*(x*w-d*A+p*M)+s*(x*C-S*A+p*h)-r*(x*R-S*M+d*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],m=t[9],f=t[10],g=t[11],x=t[12],S=t[13],d=t[14],p=t[15],w=e*a-n*o,C=e*l-s*o,R=e*c-r*o,A=n*l-s*a,M=n*c-r*a,h=s*c-r*l,b=u*S-m*x,F=u*d-f*x,U=u*p-g*x,z=m*d-f*S,Y=m*p-g*S,O=f*p-g*d,W=w*O-C*Y+R*z+A*U-M*F+h*b;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/W;return t[0]=(a*O-l*Y+c*z)*Z,t[1]=(s*Y-n*O-r*z)*Z,t[2]=(S*h-d*M+p*A)*Z,t[3]=(f*M-m*h-g*A)*Z,t[4]=(l*U-o*O-c*F)*Z,t[5]=(e*O-s*U+r*F)*Z,t[6]=(d*R-x*h-p*C)*Z,t[7]=(u*h-f*R+g*C)*Z,t[8]=(o*Y-a*U+c*b)*Z,t[9]=(n*U-e*Y-r*b)*Z,t[10]=(x*M-S*R+p*w)*Z,t[11]=(m*R-u*M-g*w)*Z,t[12]=(a*F-o*z-l*b)*Z,t[13]=(e*z-n*F+s*b)*Z,t[14]=(S*C-x*A-d*w)*Z,t[15]=(u*A-m*C+f*w)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,m=a+a,f=r*c,g=r*u,x=r*m,S=o*u,d=o*m,p=a*m,w=l*c,C=l*u,R=l*m,A=n.x,M=n.y,h=n.z;return s[0]=(1-(S+p))*A,s[1]=(g+R)*A,s[2]=(x-C)*A,s[3]=0,s[4]=(g-R)*M,s[5]=(1-(f+p))*M,s[6]=(d+w)*M,s[7]=0,s[8]=(x+C)*h,s[9]=(d-w)*h,s[10]=(1-(f+S))*h,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ps.set(s[0],s[1],s[2]).length(),a=ps.set(s[4],s[5],s[6]).length(),l=ps.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Fn.copy(this);let c=1/o,u=1/a,m=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=m,Fn.elements[9]*=m,Fn.elements[10]*=m,e.setFromRotationMatrix(Fn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=An,l=!1){let c=this.elements,u=2*r/(e-t),m=2*r/(n-s),f=(e+t)/(e-t),g=(n+s)/(n-s),x,S;if(l)x=r/(o-r),S=o*r/(o-r);else if(a===An)x=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===ir)x=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=An,l=!1){let c=this.elements,u=2/(e-t),m=2/(n-s),f=-(e+t)/(e-t),g=-(n+s)/(n-s),x,S;if(l)x=1/(o-r),S=o/(o-r);else if(a===An)x=-2/(o-r),S=-(o+r)/(o-r);else if(a===ir)x=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ps=new V,Fn=new we,Zu=new V(0,0,0),Ju=new V(1,1,1),Ei=new V,kr=new V,vn=new V,Pc=new we,Ic=new si,Pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],m=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$u=0,Lc=new V,ms=new si,di=new we,zr=new V,Ks=new V,Ku=new V,Qu=new si,Uc=new V(1,0,0),Dc=new V(0,1,0),Nc=new V(0,0,1),Fc={type:"added"},ju={type:"removed"},gs={type:"childadded",child:null},Qa={type:"childremoved",child:null},ja=!0,tl=!0,Hn=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Pi,n=new si,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new Qt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=ja,this.matrixWorldAutoUpdate=tl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(Uc,t)}rotateY(t){return this.rotateOnAxis(Dc,t)}rotateZ(t){return this.rotateOnAxis(Nc,t)}translateOnAxis(t,e){return Lc.copy(t).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uc,t)}translateY(t){return this.translateOnAxis(Dc,t)}translateZ(t){return this.translateOnAxis(Nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zr.copy(t):zr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Ks,zr,this.up):di.lookAt(zr,Ks,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(di),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fc),gs.child=t,this.dispatchEvent(gs),gs.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ju),Qa.child=t,this.dispatchEvent(Qa),Qa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fc),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,Ku),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Qu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),m=o(t.shapes),f=o(t.skeletons),g=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ja}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ja=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tl=t}};Hn.DEFAULT_UP=new V(0,1,0);var _i=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},tf={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let d=e.getJointPose(S,n),p=this._getHandJoint(c,S);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let u=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=u.position.distanceTo(m.position),g=.02,x=.005;c.inputState.pinching&&f>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Zi={h:0,s:0,l:0};function el(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Gu(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=el(o,r,t+1/3),this.g=el(o,r,t),this.b=el(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Oh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ue.workingToColorSpace(sn.copy(this),t),Math.round(fe(sn.r*255,0,255))*65536+Math.round(fe(sn.g*255,0,255))*256+Math.round(fe(sn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=u<=.5?m/(o+a):m/(2-o-a),o){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=rn){ue.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(Zi),On.s===0&&(On.h=Zi.h),Zi.s===0&&(Zi.h=On.h);let n=Ya(On.h,Zi.h,e),s=Ya(On.s,Zi.s,e),r=Ya(On.l,Zi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new te;te.NAMES=Oh;var or=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new V,pi=new V,nl=new V,mi=new V,xs=new V,_s=new V,Oc=new V,il=new V,sl=new V,rl=new V,ol=new Ee,al=new Ee,ll=new Ee,ar=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),pi.subVectors(n,e),nl.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(pi),l=Bn.dot(nl),c=pi.dot(pi),u=pi.dot(nl),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let f=1/m,g=(c*l-a*u)*f,x=(o*u-a*l)*f;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ol.setScalar(0),al.setScalar(0),ll.setScalar(0),ol.fromBufferAttribute(t,e),al.fromBufferAttribute(t,n),ll.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ol,r.x),o.addScaledVector(al,r.y),o.addScaledVector(ll,r.z),o}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),pi.subVectors(t,e),Bn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Bn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;xs.subVectors(s,n),_s.subVectors(r,n),il.subVectors(t,n);let l=xs.dot(il),c=_s.dot(il);if(l<=0&&c<=0)return e.copy(n);sl.subVectors(t,s);let u=xs.dot(sl),m=_s.dot(sl);if(u>=0&&m<=u)return e.copy(s);let f=l*m-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(xs,o);rl.subVectors(t,r);let g=xs.dot(rl),x=_s.dot(rl);if(x>=0&&g<=x)return e.copy(r);let S=g*c-l*x;if(S<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(_s,a);let d=u*x-g*m;if(d<=0&&m-u>=0&&g-x>=0)return Oc.subVectors(r,s),a=(m-u)/(m-u+(g-x)),e.copy(s).addScaledVector(Oc,a);let p=1/(d+S+f);return o=S*p,a=f*p,e.copy(n).addScaledVector(xs,o).addScaledVector(_s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)),Hr.applyMatrix4(t.matrixWorld),this.union(Hr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qs),Gr.subVectors(this.max,Qs),vs.subVectors(t.a,Qs),ys.subVectors(t.b,Qs),Ms.subVectors(t.c,Qs),!cl(ef,vs,ys,Ms,Gr)))return!1;Ai.subVectors(ys,vs),Ri.subVectors(Ms,ys),Ji.subVectors(vs,Ms);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Ji.z,Ji.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Ji.z,0,-Ji.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Ji.y,Ji.x,0];return cl(e,vs,ys,Ms,Gr)?(Vr.crossVectors(Ai,Ri),e=[Vr.x,Vr.y,Vr.z],cl(e,vs,ys,Ms,Gr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new V,new V,new V,new V,new V,new V,new V,new V],kn=new V,Hr=new Ii,vs=new V,ys=new V,Ms=new V,Ai=new V,Ri=new V,Ji=new V,Qs=new V,Gr=new V,Vr=new V,$i=new V,ef=[1,0,0,0,1,0,0,0,1];function cl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$i.fromArray(i,r);let a=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),u=n.dot($i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ge=new V,Wr=new Wt,nf=0,xn=class extends ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lh,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?Kl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wu(t,this.array)}};var lr=class extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var cr=class extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ze=class extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}},sf=new Ii,js=new V,hl=new V,es=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(hl)),this.expandByPoint(js.copy(t.center).sub(hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rf=0,En=new we,ul=new Hn,bs=new V,yn=new Ii,tr=new Ii,Qn=new V,Xr=new V,qr=new V,Qe=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ku(t)?cr:lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xr.addVectors(this.boundingBox.min,yn.min),qr.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Xr),this.boundingBox.expandByPoint(qr)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xr.addVectors(yn.min,tr.min),qr.addVectors(yn.max,tr.max),yn.expandByPoint(Xr),yn.expandByPoint(qr)):(yn.expandByPoint(tr.min),yn.expandByPoint(tr.max))}yn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Qn.fromBufferAttribute(a,c),l&&(bs.fromBufferAttribute(t,c),Qn.add(bs)),s=Math.max(s,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new V,l[F]=new V;let u=new V,m=new V,f=new V,g=new Wt,x=new Wt,S=new Wt,d=new V,p=new V;function w(F,U,z){c[F]=c[U]=c[z]=1,u.fromBufferAttribute(n,F),m.fromBufferAttribute(n,U),f.fromBufferAttribute(n,z),g.fromBufferAttribute(r,F),x.fromBufferAttribute(r,U),S.fromBufferAttribute(r,z),m.sub(u),f.sub(u),x.sub(g),S.sub(g);let Y=1/(x.x*S.y-S.x*x.y);isFinite(Y)&&(d.copy(m).multiplyScalar(S.y).addScaledVector(f,-x.y).multiplyScalar(Y),p.copy(f).multiplyScalar(x.x).addScaledVector(m,-S.x).multiplyScalar(Y),a[F].add(d),a[U].add(d),a[z].add(d),l[F].add(p),l[U].add(p),l[z].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let F=0,U=C.length;F<U;++F){let z=C[F],Y=z.start,O=z.count;for(let W=Y,Z=Math.min(t.count,Y+O);W<Z;W+=3)w(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let R=new V,A=new V,M=new V,h=new V;function b(F){M.fromBufferAttribute(s,F),h.copy(M);let U=a[F];R.copy(U),R.sub(M.multiplyScalar(M.dot(U))).normalize(),R.lengthSq()===0&&(Math.abs(h.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(h,R).normalize()),A.crossVectors(h,U);let Y=A.dot(l[F])<0?-1:1;o.setXYZW(F,R.x,R.y,R.z,Y)}for(let F=0,U=n.count;F<U;++F)c[F]&&b(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,u=new V,m=new V;if(t)for(let f=0,g=t.count;f<g;f+=3){let x=t.getX(f+0),S=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,d),u.subVectors(o,r),m.subVectors(s,r),u.cross(m),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,d),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),m.subVectors(s,r),u.cross(m),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qn.fromBufferAttribute(t,e),Qn.normalize(),t.setXYZ(e,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,m=a.normalized,f=new c.constructor(l.length*u),g=0,x=0;for(let S=0,d=l.length;S<d;S++){a.isInterleavedBufferAttribute?g=l[S]*a.data.stride+a.offset:g=l[S]*u;for(let p=0;p<u;p++)f[x++]=c[g++]}return new xn(f,u,m)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,m=c.length;u<m;u++){let f=c[u],g=t(f,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let m=0,f=c.length;m<f;m++){let g=c[m];u.push(g.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],m=r[c];for(let f=0,g=m.length;f<g;f++)u.push(m[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var fl=new V,of=new V,af=new Qt,zn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=fl.subVectors(n,e).cross(of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(fl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||af.getNormalMatrix(t),s=this.coplanarPoint(fl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lf=0,Li=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=Os,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Al,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xi=new V,dl=new V,Yr=new V,Zr=new V,Ls=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){dl.copy(t).add(e).multiplyScalar(.5),Yr.copy(e).sub(t).normalize(),Zr.copy(this.origin).sub(dl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Yr),a=Zr.dot(this.direction),l=-Zr.dot(Yr),c=Zr.lengthSq(),u=Math.abs(1-o*o),m,f,g,x;if(u>0)if(m=o*l-a,f=o*a-l,x=r*u,m>=0)if(f>=-x)if(f<=x){let S=1/u;m*=S,f*=S,g=m*(m+o*f+2*a)+f*(o*m+f+2*l)+c}else f=r,m=Math.max(0,-(o*f+a)),g=-m*m+f*(f+2*l)+c;else f=-r,m=Math.max(0,-(o*f+a)),g=-m*m+f*(f+2*l)+c;else f<=-x?(m=Math.max(0,-(-o*r+a)),f=m>0?-r:Math.min(Math.max(-r,-l),r),g=-m*m+f*(f+2*l)+c):f<=x?(m=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(m=Math.max(0,-(o*r+a)),f=m>0?r:Math.min(Math.max(-r,-l),r),g=-m*m+f*(f+2*l)+c);else f=o>0?-r:r,m=Math.max(0,-(o*f+a)),g=-m*m+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(dl).addScaledVector(Yr,f),g}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-f.z)*m,l=(t.max.z-f.z)*m):(a=(t.max.z-f.z)*m,l=(t.min.z-f.z)*m),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,m=t.x-o.x,f=t.y-o.y,g=t.z-o.z,x=e.x-o.x,S=e.y-o.y,d=e.z-o.z,p=n.x-o.x,w=n.y-o.y,C=n.z-o.z,R=Math.abs(l),A=Math.abs(c),M=Math.abs(u),h,b,F,U,z,Y,O,W,Z,et,X,tt;if(R>=A&&R>=M?(F=l,Y=m,Z=x,tt=p,l>=0?(h=c,b=u,U=f,z=g,O=S,W=d,et=w,X=C):(h=u,b=c,U=g,z=f,O=d,W=S,et=C,X=w)):A>=M?(F=c,Y=f,Z=S,tt=w,c>=0?(h=u,b=l,U=g,z=m,O=d,W=x,et=C,X=p):(h=l,b=u,U=m,z=g,O=x,W=d,et=p,X=C)):(F=u,Y=g,Z=d,tt=C,u>=0?(h=l,b=c,U=m,z=f,O=x,W=S,et=p,X=w):(h=c,b=l,U=f,z=m,O=S,W=x,et=w,X=p)),F===0)return null;let K=h/F,st=b/F,Et=1/F,bt=U-K*Y,ee=z-st*Y,L=O-K*Z,rt=W-st*Z,wt=et-K*tt,Rt=X-st*tt,pt=wt*rt-Rt*L,zt=bt*Rt-ee*wt,se=L*ee-rt*bt;if(s){if(pt<0||zt<0||se<0)return null}else if((pt<0||zt<0||se<0)&&(pt>0||zt>0||se>0))return null;let Ot=pt+zt+se;if(Ot===0)return null;let Zt=Et*(pt*Y+zt*Z+se*tt);return(Ot>0?Zt<0:Zt>0)?null:this.at(Zt/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Us=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bc=new we,Ki=new Ls,Jr=new es,kc=new V,$r=new V,Kr=new V,Qr=new V,zc=new V,Hc=new V,Gc=new V,jr=new Wt,to=new Wt,eo=new Wt,pl=new Ee,no=new Ee,Vc=new V,io=new V,je=class extends Hn{constructor(t=new Qe,e=new Us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){no.setScalar(0);for(let c=0,u=o.length;c<u;c++){let m=l[c];m!==0&&(pl.fromBufferAttribute(o[c],e),a?no.addScaledVector(pl,m):no.addScaledVector(pl.sub(n),m))}n.add(no)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(Jr.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Jr,kc)===null||Ki.origin.distanceToSquared(kc)>(t.far-t.near)**2))&&(Bc.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(Bc),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,f=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,S=f.length;x<S;x++){let d=f[x],p=o[d.materialIndex],w=Math.max(d.start,g.start),C=Math.min(a.count,Math.min(d.start+d.count,g.start+g.count));for(let R=w,A=C;R<A;R+=3){let M=a.getX(R),h=a.getX(R+1),b=a.getX(R+2);s=so(this,p,t,n,c,u,m,M,h,b),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),S=Math.min(a.count,g.start+g.count);for(let d=x,p=S;d<p;d+=3){let w=a.getX(d),C=a.getX(d+1),R=a.getX(d+2);s=so(this,o,t,n,c,u,m,w,C,R),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,S=f.length;x<S;x++){let d=f[x],p=o[d.materialIndex],w=Math.max(d.start,g.start),C=Math.min(l.count,Math.min(d.start+d.count,g.start+g.count));for(let R=w,A=C;R<A;R+=3){let M=R,h=R+1,b=R+2;s=so(this,p,t,n,c,u,m,M,h,b),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),S=Math.min(l.count,g.start+g.count);for(let d=x,p=S;d<p;d+=3){let w=d,C=d+1,R=d+2;s=so(this,o,t,n,c,u,m,w,C,R),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function cf(i,t,e,n,s,r,o,a){let l;if(t.side===un?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Bi,a),l===null)return null;io.copy(a),io.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(io);return c<e.near||c>e.far?null:{distance:c,point:io.clone(),object:i}}function so(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,$r),i.getVertexAttribute("position",l,Kr),i.getVertexAttribute("position",c,Qr);let u=cf(i,t,e,n,$r,Kr,Qr,Vc);if(u){let m=new V;ar.getBarycoord(Vc,$r,Kr,Qr,m),s&&(i.getVertexAttribute("uv",a,jr),i.getVertexAttribute("uv",l,to),i.getVertexAttribute("uv",c,eo),u.uv=new Wt().addScaledVector(jr,m.x).addScaledVector(to,m.y).addScaledVector(eo,m.z)),r&&(i.getVertexAttribute("uv1",a,jr),i.getVertexAttribute("uv1",l,to),i.getVertexAttribute("uv1",c,eo),u.uv1=new Wt().addScaledVector(jr,m.x).addScaledVector(to,m.y).addScaledVector(eo,m.z)),o&&(i.getVertexAttribute("normal",a,zc),i.getVertexAttribute("normal",l,Hc),i.getVertexAttribute("normal",c,Gc),u.normal=new V().addScaledVector(zc,m.x).addScaledVector(Hc,m.y).addScaledVector(Gc,m.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};ar.getNormal($r,Kr,Qr,f.normal),u.face=f,u.barycoord=m}return u}var Ui=class extends hn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=De,u=De,m,f){super(null,o,a,l,c,u,s,r,m,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qi=new es,hf=new Wt(.5,.5),ro=new V,ns=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],m=r[5],f=r[6],g=r[7],x=r[8],S=r[9],d=r[10],p=r[11],w=r[12],C=r[13],R=r[14],A=r[15];if(s[0].setComponents(c-o,g-u,p-x,A-w).normalize(),s[1].setComponents(c+o,g+u,p+x,A+w).normalize(),s[2].setComponents(c+a,g+m,p+S,A+C).normalize(),s[3].setComponents(c-a,g-m,p-S,A-C).normalize(),n)s[4].setComponents(l,f,d,R).normalize(),s[5].setComponents(c-l,g-f,p-d,A-R).normalize();else if(s[4].setComponents(c-l,g-f,p-d,A-R).normalize(),e===An)s[5].setComponents(c+l,g+f,p+d,A+R).normalize();else if(e===ir)s[5].setComponents(l,f,d,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=hf.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ro.x=s.normal.x>0?t.max.x:t.min.x,ro.y=s.normal.y>0?t.max.y:t.min.y,ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wc=new we,Ro=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(Wc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Co=class extends Li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xc=new we,vl=new Ls,oo=new es,ao=new V,hr=class extends Hn{constructor(t=new Qe,e=new Co){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(s),oo.radius+=r,t.ray.intersectsSphere(oo)===!1)return;Xc.copy(s).invert(),vl.copy(t.ray).applyMatrix4(Xc);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,m=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let x=f,S=g;x<S;x++){let d=c.getX(x);ao.fromBufferAttribute(m,d),qc(ao,d,l,s,t,e,this)}}else{let f=Math.max(0,o.start),g=Math.min(m.count,o.start+o.count);for(let x=f,S=g;x<S;x++)ao.fromBufferAttribute(m,x),qc(ao,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qc(i,t,e,n,s,r,o){let a=vl.distanceSqToPoint(i);if(a<e){let l=new V;vl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ur=class extends hn{constructor(t=[],e,n,s,r,o,a,l,c,u,m,f){super(null,o,a,l,c,u,s,r,m,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}};var fr=class extends hn{constructor(t=[],e=bi,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var yi=class extends hn{constructor(t,e,n=Vn,s,r,o,a=De,l=De,c,u=ni,m=1){if(u!==ni&&u!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:m};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},dr=class extends yi{constructor(t,e=Vn,n=bi,s,r,o=De,a=De,l,c=ni){let u={width:t,height:t,depth:1},m=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pr=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ds=class i extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],m=[],f=0,g=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(m,2));function x(S,d,p,w,C,R,A,M,h,b,F){let U=R/h,z=A/b,Y=R/2,O=A/2,W=M/2,Z=h+1,et=b+1,X=0,tt=0,K=new V;for(let st=0;st<et;st++){let Et=st*z-O;for(let bt=0;bt<Z;bt++){let ee=bt*U-Y;K[S]=ee*w,K[d]=Et*C,K[p]=W,c.push(K.x,K.y,K.z),K[S]=0,K[d]=0,K[p]=M>0?1:-1,u.push(K.x,K.y,K.z),m.push(bt/h),m.push(1-st/b),X+=1}}for(let st=0;st<b;st++)for(let Et=0;Et<h;Et++){let bt=f+Et+Z*st,ee=f+Et+Z*(st+1),L=f+(Et+1)+Z*(st+1),rt=f+(Et+1)+Z*st;l.push(bt,ee,rt),l.push(ee,L,rt),tt+=6}a.addGroup(g,tt,F),g+=tt,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var mr=class i extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,m=t/a,f=e/l,g=[],x=[],S=[],d=[];for(let p=0;p<u;p++){let w=p*f-o;for(let C=0;C<c;C++){let R=C*m-r;x.push(R,-w,0),S.push(0,0,1),d.push(C/a),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let C=w+c*p,R=w+c*(p+1),A=w+1+c*(p+1),M=w+1+c*p;g.push(C,R,M),g.push(R,A,M)}this.setIndex(g),this.setAttribute("position",new ze(x,3)),this.setAttribute("normal",new ze(S,3)),this.setAttribute("uv",new ze(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},gr=class i extends Qe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],m=t,f=(e-t)/s,g=new V,x=new Wt;for(let S=0;S<=s;S++){for(let d=0;d<=n;d++){let p=r+d/n*o;g.x=m*Math.cos(p),g.y=m*Math.sin(p),l.push(g.x,g.y,g.z),c.push(0,0,1),x.x=(g.x/e+1)/2,x.y=(g.y/e+1)/2,u.push(x.x,x.y)}m+=f}for(let S=0;S<s;S++){let d=S*(n+1);for(let p=0;p<n;p++){let w=p+d,C=w,R=w+n+1,A=w+n+2,M=w+1;a.push(C,R,M),a.push(R,A,M)}}this.setIndex(a),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Yc(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Yc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Yc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function uf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ql(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var os={clone:rs,merge:an},ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ff,this.fragmentShader=df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=uf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new we().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Po=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Io=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lo=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ss(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uo=class extends Di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gl,endingEnd:gl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xl:r=t,a=2*e-n;break;case _l:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xl:o=t,l=2*n-e;break;case _l:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),S=x*x,d=S*x,p=-f*d+2*f*S-f*x,w=(1+f)*d+(-1.5-2*f)*S+(-.5+f)*x+1,C=(-1-g)*d+(1.5+g)*S+.5*x,R=g*d-g*S;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+w*o[c+A]+C*o[l+A]+R*o[m+A];return r}},Do=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),m=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*m+o[l+f]*u;return r}},No=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fo=class extends Di{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,m=this.outTangents;if(!u||!m){let x=(n-e)/(s-e),S=1-x;for(let d=0;d!==a;++d)r[d]=o[c+d]*S+o[l+d]*x;return r}let f=a*2,g=t-1;for(let x=0;x!==a;++x){let S=o[c+x],d=o[l+x],p=g*f+x*2,w=m[p],C=m[p+1],R=t*f+x*2,A=u[R],M=u[R+1],h=mf(n,e,w,A,s);r[x]=Bh(h,S,C,M,d)}return r}};function Bh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function pf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function mf(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Bh(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=pf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ss(e,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ss(t.times,Array),values:Ss(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),lo(t.settings)&&(n.settings={inTangents:Ss(t.settings.inTangents,Array),outTangents:Ss(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case er:e=this.InterpolantFactoryMethodDiscrete;break;case So:e=this.InterpolantFactoryMethodLinear;break;case fo:e=this.InterpolantFactoryMethodSmooth;break;case ml:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return fo;case this.InterpolantFactoryMethodBezier:return ml}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;lo(this.settings)&&(Zc(this.settings.inTangents,t),Zc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;lo(this.settings)&&(Jc(this.settings.inTangents,t),Jc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Yt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Hu(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let m=a*n,f=m-n,g=m+n;for(let x=0;x!==n;++x){let S=e[m+x];if(S!==e[f+x]||S!==e[g+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*n,f=o*n;for(let g=0;g!==n;++g)e[f+g]=e[m+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Jc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=So;var Ni=class extends Mn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=er;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Oo.prototype.ValueTypeName="color";var Bo=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="number";var ko=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)si.slerpFlat(r,0,o,c-a,o,c,l);return r}},xr=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Mn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=er;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="vector";var Ho=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,m){return c.push(u,m),this},this.removeHandler=function(u){let m=c.indexOf(u);return m!==-1&&c.splice(m,2),this},this.getHandler=function(u){for(let m=0,f=c.length;m<f;m+=2){let g=c[m],x=c[m+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kh=new Ho,Go=class{constructor(t){this.manager=t!==void 0?t:kh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Go.DEFAULT_MATERIAL_NAME="__DEFAULT";var co=new V,ho=new si,jn=new V,_r=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(co,ho,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(co,ho,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ci=new V,$c=new Wt,Kc=new Wt,on=class extends _r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,$c,Kc),e.subVectors(Kc,$c)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ns=class extends _r{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ws=-90,Ts=1,Oi=class extends Hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(ws,Ts,t,e);s.layers=this.layers,this.add(s);let r=new on(ws,Ts,t,e);r.layers=this.layers,this.add(r);let o=new on(ws,Ts,t,e);o.layers=this.layers,this.add(o);let a=new on(ws,Ts,t,e);a.layers=this.layers,this.add(a);let l=new on(ws,Ts,t,e);l.layers=this.layers,this.add(l);let c=new on(ws,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(m,f,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Vo=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},vr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=gf.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function gf(){this._document.hidden===!1&&this.reset()}var jl="\\[\\]\\.:\\/",xf=new RegExp("["+jl+"]","g"),tc="[^"+jl+"]",_f="[^"+jl.replace("\\.","")+"]",vf=/((?:WC+[\/:])*)/.source.replace("WC",tc),yf=/(WCOD+)?/.source.replace("WCOD",_f),Mf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc),bf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc),Sf=new RegExp("^"+vf+yf+Mf+bf+"$"),wf=["material","materials","bones","map"],uo=["__proto__","constructor","prototype"],yl=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xf,"")}static parseTrackName(t){let e=Sf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(uo.includes(n)||uo.includes(e.objectIndex)||uo.includes(s)||uo.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=yl;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v1=new Float32Array(1);var Qc=new we,yr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ls(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Yt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qc),this}intersectObject(t,e=!0,n=[]){return Ml(t,this,n,e),n.sort(jc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ml(t[s],this,n,e);return n.sort(jc),n}};function jc(i,t){return i.distance-t.distance}function Ml(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ml(r[o],t,e,!0)}}var bl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ec(i,t,e,n){let s=Tf(n);switch(e){case Gl:return i*t;case Wl:return i*t/s.components*s.byteLength;case Zo:return i*t/s.components*s.byteLength;case Hi:return i*t*2/s.components*s.byteLength;case Jo:return i*t*2/s.components*s.byteLength;case Vl:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case $o:return i*t*4/s.components*s.byteLength;case wr:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Er:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:case ta:return Math.max(i,16)*Math.max(t,8)/4;case Ko:case jo:return Math.max(i,8)*Math.max(t,8)/2;case ea:case na:case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:case Rr:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case la:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case va:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ya:case Ma:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sa:case wa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cr:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tf(i){switch(i){case bn:case Bl:return{byteLength:1,components:1};case Bs:case kl:case He:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case Vn:case Xo:case Pn:return{byteLength:4,components:1};case zl:case Hl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function au(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Af(i){let t=new WeakMap;function e(l,c){let u=l.array,m=l.usage,f=u.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,u,m),l.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let m=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,m);else{f.sort(s);let g=0;for(let x=1;x<f.length;x++){let S=f[g],d=f[x];d.start<=S.start+S.count+1?S.count=Math.max(S.count,d.start+d.count-S.start):(++g,f[g]=d)}f.length=g+1;for(let x=0,S=f.length;x<S;x++){let d=f[x];i.bufferSubData(u,d.start*m.BYTES_PER_ELEMENT,m,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cf=`#ifdef USE_ALPHAHASH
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
#endif`,Pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,If=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Df=`#ifdef USE_AOMAP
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
#endif`,Nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ff=`#ifdef USE_BATCHING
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
#endif`,Of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hf=`#ifdef USE_IRIDESCENCE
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
#endif`,Gf=`#ifdef USE_BUMPMAP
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kf=`#define PI 3.141592653589793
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
} // validated`,Qf=`vec3 transformedNormal = objectNormal;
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
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,td=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,id="gl_FragColor = linearToOutputTexel( gl_FragColor );",sd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rd=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,ld=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cd=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ud=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pd=`#ifdef USE_GRADIENTMAP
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
}`,md=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_d=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vd=`#ifdef USE_ANISOTROPY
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
#endif`,yd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wd=`PhysicalMaterial material;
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
#endif`,Td=`uniform sampler2D dfgLUT;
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
}`,Ed=`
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
#endif`,Ad=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Id=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ld=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ud=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Od=`#if defined( USE_POINTS_UV )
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
#endif`,Bd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vd=`#ifdef USE_MORPHTARGETS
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
#endif`,Wd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$d=`#ifdef USE_NORMALMAP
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
#endif`,Kd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fp=`float getShadowMask() {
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
}`,dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mp=`#ifdef USE_TRANSMISSION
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
#endif`,bp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rp=`uniform sampler2D t2D;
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform float backgroundBlurriness;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`#include <common>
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
}`,Dp=`#if DEPTH_PACKING == 3200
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
}`,Np=`#define DISTANCE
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
}`,Fp=`#define DISTANCE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`uniform float scale;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Vp=`#define LAMBERT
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
}`,Wp=`#define LAMBERT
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
}`,Xp=`#define MATCAP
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
}`,qp=`#define MATCAP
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
}`,Yp=`#define NORMAL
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
}`,Zp=`#define NORMAL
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
}`,Jp=`#define PHONG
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
}`,$p=`#define PHONG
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
}`,Kp=`#define STANDARD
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
}`,Qp=`#define STANDARD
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
}`,jp=`#define TOON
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
}`,t0=`#define TOON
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
}`,e0=`uniform float size;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 color;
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
}`,r0=`uniform float rotation;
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
}`,o0=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Rf,alphahash_pars_fragment:Cf,alphamap_fragment:Pf,alphamap_pars_fragment:If,alphatest_fragment:Lf,alphatest_pars_fragment:Uf,aomap_fragment:Df,aomap_pars_fragment:Nf,batching_pars_vertex:Ff,batching_vertex:Of,begin_vertex:Bf,beginnormal_vertex:kf,bsdfs:zf,iridescence_fragment:Hf,bumpmap_pars_fragment:Gf,clipping_planes_fragment:Vf,clipping_planes_pars_fragment:Wf,clipping_planes_pars_vertex:Xf,clipping_planes_vertex:qf,color_fragment:Yf,color_pars_fragment:Zf,color_pars_vertex:Jf,color_vertex:$f,common:Kf,defaultnormal_vertex:Qf,displacementmap_pars_vertex:jf,displacementmap_vertex:td,emissivemap_fragment:ed,emissivemap_pars_fragment:nd,colorspace_fragment:id,colorspace_pars_fragment:sd,envmap_fragment:rd,envmap_common_pars_fragment:od,envmap_pars_fragment:ad,envmap_pars_vertex:ld,envmap_physical_pars_fragment:vd,envmap_vertex:cd,fog_vertex:hd,fog_pars_vertex:ud,fog_fragment:fd,fog_pars_fragment:dd,gradientmap_pars_fragment:pd,lightmap_pars_fragment:md,lights_lambert_fragment:gd,lights_lambert_pars_fragment:xd,lights_pars_begin:_d,lights_toon_fragment:yd,lights_toon_pars_fragment:Md,lights_phong_fragment:bd,lights_phong_pars_fragment:Sd,lights_physical_fragment:wd,lights_physical_pars_fragment:Td,lights_fragment_begin:Ed,lights_fragment_maps:Ad,lights_fragment_end:Rd,lightprobes_pars_fragment:Cd,logdepthbuf_fragment:Pd,logdepthbuf_pars_fragment:Id,logdepthbuf_pars_vertex:Ld,logdepthbuf_vertex:Ud,map_fragment:Dd,map_pars_fragment:Nd,map_particle_fragment:Fd,map_particle_pars_fragment:Od,metalnessmap_fragment:Bd,metalnessmap_pars_fragment:kd,morphinstance_vertex:zd,morphcolor_vertex:Hd,morphnormal_vertex:Gd,morphtarget_pars_vertex:Vd,morphtarget_vertex:Wd,normal_fragment_begin:Xd,normal_fragment_maps:qd,normal_pars_fragment:Yd,normal_pars_vertex:Zd,normal_vertex:Jd,normalmap_pars_fragment:$d,clearcoat_normal_fragment_begin:Kd,clearcoat_normal_fragment_maps:Qd,clearcoat_pars_fragment:jd,iridescence_pars_fragment:tp,opaque_fragment:ep,packing:np,premultiplied_alpha_fragment:ip,project_vertex:sp,dithering_fragment:rp,dithering_pars_fragment:op,roughnessmap_fragment:ap,roughnessmap_pars_fragment:lp,shadowmap_pars_fragment:cp,shadowmap_pars_vertex:hp,shadowmap_vertex:up,shadowmask_pars_fragment:fp,skinbase_vertex:dp,skinning_pars_vertex:pp,skinning_vertex:mp,skinnormal_vertex:gp,specularmap_fragment:xp,specularmap_pars_fragment:_p,tonemapping_fragment:vp,tonemapping_pars_fragment:yp,transmission_fragment:Mp,transmission_pars_fragment:bp,uv_pars_fragment:Sp,uv_pars_vertex:wp,uv_vertex:Tp,worldpos_vertex:Ep,background_vert:Ap,background_frag:Rp,backgroundCube_vert:Cp,backgroundCube_frag:Pp,cube_vert:Ip,cube_frag:Lp,depth_vert:Up,depth_frag:Dp,distance_vert:Np,distance_frag:Fp,equirect_vert:Op,equirect_frag:Bp,linedashed_vert:kp,linedashed_frag:zp,meshbasic_vert:Hp,meshbasic_frag:Gp,meshlambert_vert:Vp,meshlambert_frag:Wp,meshmatcap_vert:Xp,meshmatcap_frag:qp,meshnormal_vert:Yp,meshnormal_frag:Zp,meshphong_vert:Jp,meshphong_frag:$p,meshphysical_vert:Kp,meshphysical_frag:Qp,meshtoon_vert:jp,meshtoon_frag:t0,points_vert:e0,points_frag:n0,shadow_vert:i0,shadow_frag:s0,sprite_vert:r0,sprite_frag:o0},as=class extends Be{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ds(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Mi});r.uniforms.tEquirect.value=e;let o=new je(s,r),a=e.minFilter;return e.minFilter===Gn&&(e.minFilter=$e),new Oi(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ca=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Oi(1,10,null),this._boxMesh=new je(new Ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===bi||t.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pa(i,t,e){return new as(i,{minFilter:Gn,generateMipmaps:t,type:He,colorSpace:ts,depthBuffer:e})}function Hs(i,t,e){return new Ne({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:un,blending:Mi,depthTest:!1,depthWrite:!1})}function zh(i){return Hs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hh(i){return Hs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var a0=256,Gh=256,l0=512,sc=class{constructor(t){this._cubeMapGenerator=new Ca(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ea(6/r),16),a0),a=Math.min(2*o,Gh),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Pa(o,!1,!1),n.texture.minFilter=$e);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=c0());let f=this._blurMaterial.uniforms;return f.envMap.value=m.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(m.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===bi||t.mapping===zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ea(s),Gh),l0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pa(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function c0(){return Hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ai={basic:{uniforms:an([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:an([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:an([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:an([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:an([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new te(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:an([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:an([Ct.points,Ct.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:an([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:an([Ct.common,Ct.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:an([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:an([Ct.sprite,Ct.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:an([Ct.common,Ct.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:an([Ct.lights,Ct.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ai.physical={uniforms:an([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Aa={r:0,b:0,g:0},h0=new we,lu=new Qt;lu.set(-1,0,0,0,1,0,0,0,1);function u0(i,t,e,n,s,r){let o=new te(0),a=s===!0?0:1,l,c,u=null,m=0,f=null,g=new WeakMap,x=null;function S(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let h=M.mapping;(h===bi||h===zi||h===br||h===Sr)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=d(A):M=t.get(M)}return M}function d(A){let M=A.background,h=g.get(A);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},g.set(A,h));let b=A.backgroundBlurriness;if(h.texture!==M||h.version!==M.pmremVersion||h.blurriness!==b){let F=M.image;if(!(F&&(M.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;x===null&&(x=new sc(i)),h.renderTarget=x.fromTexture(M,b,h.renderTarget),h.texture!==M&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),M.addEventListener("dispose",h.onTextureDispose),h.texture=M),h.version=M.pmremVersion,h.blurriness=b}return h.renderTarget.texture}function p(A){let M=!1,h=S(A);h===null?C(o,a):h&&h.isColor&&(C(h,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(A,M){let h=S(M);h&&h.isCubeTexture?(c===void 0&&(c=new je(new Ds(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:rs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,F,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(M.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lu),c.material.toneMapped=ue.getTransfer(h.colorSpace)!==ge,(u!==h||m!==h.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=h,m=h.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(l===void 0&&(l=new je(new mr(2,2),new Ne({name:"BackgroundMaterial",uniforms:rs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=h,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ue.getTransfer(h.colorSpace)!==ge,h.matrixAutoUpdate===!0&&h.updateMatrix(),l.material.uniforms.uvTransform.value.copy(h.matrix),(u!==h||m!==h.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=h,m=h.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function C(A,M){A.getRGB(Aa,Ql(i)),e.buffers.color.setClear(Aa.r,Aa.g,Aa.b,M,r)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),a=M,C(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,C(o,a)},render:p,addToRenderList:w,dispose:R}}function f0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(z,Y,O,W,Z){let et=!1,X=m(z,W,O,Y);r!==X&&(r=X,c(r.object)),et=g(z,W,O,Z),et&&x(z,W,O,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,R(z,Y,O,W),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function u(z){return i.deleteVertexArray(z)}function m(z,Y,O,W){let Z=W.wireframe===!0,et=n[Y.id];et===void 0&&(et={},n[Y.id]=et);let X=z.isInstancedMesh===!0?z.id:0,tt=et[X];tt===void 0&&(tt={},et[X]=tt);let K=tt[O.id];K===void 0&&(K={},tt[O.id]=K);let st=K[Z];return st===void 0&&(st=f(l()),K[Z]=st),st}function f(z){let Y=[],O=[],W=[];for(let Z=0;Z<e;Z++)Y[Z]=0,O[Z]=0,W[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:O,attributeDivisors:W,object:z,attributes:{},index:null}}function g(z,Y,O,W){let Z=r.attributes,et=Y.attributes,X=0,tt=O.getAttributes();for(let K in tt)if(tt[K].location>=0){let Et=Z[K],bt=et[K];if(bt===void 0&&(K==="instanceMatrix"&&z.instanceMatrix&&(bt=z.instanceMatrix),K==="instanceColor"&&z.instanceColor&&(bt=z.instanceColor)),Et===void 0||Et.attribute!==bt||bt&&Et.data!==bt.data)return!0;X++}return r.attributesNum!==X||r.index!==W}function x(z,Y,O,W){let Z={},et=Y.attributes,X=0,tt=O.getAttributes();for(let K in tt)if(tt[K].location>=0){let Et=et[K];Et===void 0&&(K==="instanceMatrix"&&z.instanceMatrix&&(Et=z.instanceMatrix),K==="instanceColor"&&z.instanceColor&&(Et=z.instanceColor));let bt={};bt.attribute=Et,Et&&Et.data&&(bt.data=Et.data),Z[K]=bt,X++}r.attributes=Z,r.attributesNum=X,r.index=W}function S(){let z=r.newAttributes;for(let Y=0,O=z.length;Y<O;Y++)z[Y]=0}function d(z){p(z,0)}function p(z,Y){let O=r.newAttributes,W=r.enabledAttributes,Z=r.attributeDivisors;O[z]=1,W[z]===0&&(i.enableVertexAttribArray(z),W[z]=1),Z[z]!==Y&&(i.vertexAttribDivisor(z,Y),Z[z]=Y)}function w(){let z=r.newAttributes,Y=r.enabledAttributes;for(let O=0,W=Y.length;O<W;O++)Y[O]!==z[O]&&(i.disableVertexAttribArray(O),Y[O]=0)}function C(z,Y,O,W,Z,et,X){X===!0?i.vertexAttribIPointer(z,Y,O,Z,et):i.vertexAttribPointer(z,Y,O,W,Z,et)}function R(z,Y,O,W){S();let Z=W.attributes,et=O.getAttributes(),X=Y.defaultAttributeValues;for(let tt in et){let K=et[tt];if(K.location>=0){let st=Z[tt];if(st===void 0&&(tt==="instanceMatrix"&&z.instanceMatrix&&(st=z.instanceMatrix),tt==="instanceColor"&&z.instanceColor&&(st=z.instanceColor)),st!==void 0){let Et=st.normalized,bt=st.itemSize,ee=t.get(st);if(ee===void 0)continue;let L=ee.buffer,rt=ee.type,wt=ee.bytesPerElement,Rt=rt===i.INT||rt===i.UNSIGNED_INT||st.gpuType===Xo;if(st.isInterleavedBufferAttribute){let pt=st.data,zt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,se=st.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Ot=0;Ot<K.locationSize;Ot++)p(K.location+Ot,pt.meshPerAttribute);z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ot=0;Ot<K.locationSize;Ot++)d(K.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,L);for(let Ot=0;Ot<K.locationSize;Ot++)C(K.location+Ot,bt/K.locationSize,rt,Et,zt*wt,(se+bt/K.locationSize*Ot)*wt,Rt)}else{if(st.isInstancedBufferAttribute){for(let pt=0;pt<K.locationSize;pt++)p(K.location+pt,st.meshPerAttribute);z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let pt=0;pt<K.locationSize;pt++)d(K.location+pt);i.bindBuffer(i.ARRAY_BUFFER,L);for(let pt=0;pt<K.locationSize;pt++)C(K.location+pt,bt/K.locationSize,rt,Et,bt*wt,bt/K.locationSize*pt*wt,Rt)}}else if(X!==void 0){let Et=X[tt];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv(K.location,Et);break;case 3:i.vertexAttrib3fv(K.location,Et);break;case 4:i.vertexAttrib4fv(K.location,Et);break;default:i.vertexAttrib1fv(K.location,Et)}}}}w()}function A(){F();for(let z in n){let Y=n[z];for(let O in Y){let W=Y[O];for(let Z in W){let et=W[Z];for(let X in et)u(et[X].object),delete et[X];delete W[Z]}}delete n[z]}}function M(z){if(n[z.id]===void 0)return;let Y=n[z.id];for(let O in Y){let W=Y[O];for(let Z in W){let et=W[Z];for(let X in et)u(et[X].object),delete et[X];delete W[Z]}}delete n[z.id]}function h(z){for(let Y in n){let O=n[Y];for(let W in O){let Z=O[W];if(Z[z.id]===void 0)continue;let et=Z[z.id];for(let X in et)u(et[X].object),delete et[X];delete Z[z.id]}}}function b(z){for(let Y in n){let O=n[Y],W=z.isInstancedMesh===!0?z.id:0,Z=O[W];if(Z!==void 0){for(let et in Z){let X=Z[et];for(let tt in X)u(X[tt].object),delete X[tt];delete Z[et]}delete O[W],Object.keys(O).length===0&&delete n[Y]}}}function F(){U(),o=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:U,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:h,initAttributes:S,enableAttribute:d,disableUnusedAttributes:w}}function d0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function p0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(h){return!(h!==Wn&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(h){let b=h===He&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==bn&&h!==Pn&&!b&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Kt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:w,maxVaryings:C,maxFragmentUniforms:R,maxSamples:A,samples:M}}function m0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new zn,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let g=m.length!==0||f||n!==0||s;return s=f,n=m.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){e=u(m,f,0)},this.setState=function(m,f,g){let x=m.clippingPlanes,S=m.clipIntersection,d=m.clipShadows,p=i.get(m);if(!s||x===null||x.length===0||r&&!d)r?u(null):c();else{let w=r?0:n,C=w*4,R=p.clippingState||null;l.value=R,R=u(x,f,C,g);for(let A=0;A!==C;++A)R[A]=e[A];p.clippingState=R,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(m,f,g,x){let S=m!==null?m.length:0,d=null;if(S!==0){if(d=l.value,x!==!0||d===null){let p=g+S*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(d===null||d.length<p)&&(d=new Float32Array(p));for(let C=0,R=g;C!==S;++C,R+=4)o.copy(m[C]).applyMatrix4(w,a),o.normal.toArray(d,R),d[R+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,d}}var Vh=256,g0=3,x0=20,cu=256,hu=16,_0=3,v0=new V,y0=new te,Ia=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ca(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=v0}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(y0));let d=new Oi(n,s,u);return d.position.copy(a),d.update(l,t),l.autoClear=m,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=x,t.background=S,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vh,Ea(t))}_fromTexture(t,e){t.mapping===bi||t.mapping===zi?this._setSize(t.image.length===0?Vh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Pa(t,!1,!1),n=Math.log2(t)-g0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pa(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=M0(),this._integrationMaterial=b0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hu);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-_0)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(cu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=S0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function M0(){return Hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cu}u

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
	`)}function b0(){return Hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hu}},`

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
	`)}function S0(){return Hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x0}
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
	`)}function w0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?o(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===br||g===Sr)if(t.has(f)){let x=t.get(f).texture;return a(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let S=new as(x.height);return S.fromEquirectangularTexture(i,f),t.set(f,S),f.addEventListener("dispose",c),a(S.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,x=g===br||g===Sr,S=g===bi||g===zi;if(x||S){let d=e.get(f),p=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Ia(i)),d=x?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let w=f.image;return x&&w&&w.height>0||S&&w&&l(w)?(n===null&&(n=new Ia(i)),d=x?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",u),d.texture):null}}}return f}function a(f,g){return g===br?f.mapping=bi:g===Sr&&(f.mapping=zi),f}function l(f){let g=0,x=6;for(let S=0;S<x;S++)f[S]!==void 0&&g++;return g===x}function c(f){let g=f.target;g.removeEventListener("dispose",c);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function u(f){let g=f.target;g.removeEventListener("dispose",u);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function T0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function E0(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let d in x.attributes)t.remove(x.attributes[d]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let S=r.get(x);S&&(t.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function u(x){let S=x.attributes;for(let d in S)t.update(S[d],i.ARRAY_BUFFER)}function m(x){let S=x.index,d=x.attributes.position,p=0;if(d===void 0)return;let w=S!==null?S.count:d.count-1,C=d.count>=65535?cr:lr,R=new C(Math.ceil(w/3)*6,1),A=R.array;if(S!==null){let h=S.array;p=S.version;for(let b=0,F=0;b<w;b+=3){let U=h[b+0],z=h[b+1],Y=h[b+2];A[F++]=U,A[F++]=z,A[F++]=z,A[F++]=Y,A[F++]=Y,A[F++]=U}}else{p=d.version;for(let h=0,b=0;h<w;h+=3){let F=h+0,U=h+1,z=h+2;A[b++]=F,A[b++]=U,A[b++]=U,A[b++]=z,A[b++]=z,A[b++]=F}}R.version=p;let M=r.get(x);M&&t.remove(M),r.set(x,R)}function f(x){let S=r.get(x);if(S){let d=x.index;d!==null&&S.version<d.version&&m(x)}else m(x);return r.get(x)}function g(){for(let x in s){let S=s[x].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:f,dispose:g}}function A0(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,f){i.drawElements(n,f,r,m*o),e.update(f,n,1)}function c(m,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,m*o,g),e.update(f,n,g))}function u(m,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,g);let S=0;for(let d=0;d<g;d++)S+=f[d];e.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function R0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function C0(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==m){let F=function(){h.dispose(),n.delete(a),a.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],C=0;g===!0&&(C=1),x===!0&&(C=2),S===!0&&(C=3);let R=a.attributes.position.count*C,A=1;R>t.maxTextureSize&&(A=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let M=new Float32Array(R*A*4*m),h=new rr(M,R,A,m);h.type=Pn,h.needsUpdate=!0;let b=C*4;for(let U=0;U<m;U++){let z=d[U],Y=p[U],O=w[U],W=R*A*4*U;for(let Z=0;Z<z.count;Z++){let et=Z*b;g===!0&&(s.fromBufferAttribute(z,Z),M[W+et+0]=s.x,M[W+et+1]=s.y,M[W+et+2]=s.z,M[W+et+3]=0),x===!0&&(s.fromBufferAttribute(Y,Z),M[W+et+4]=s.x,M[W+et+5]=s.y,M[W+et+6]=s.z,M[W+et+7]=0),S===!0&&(s.fromBufferAttribute(O,Z),M[W+et+8]=s.x,M[W+et+9]=s.y,M[W+et+10]=s.z,M[W+et+11]=O.itemSize===4?s.w:1)}}f={count:m,texture:h,size:new Wt(R,A)},n.set(a,f),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let S=0;S<c.length;S++)g+=c[S];let x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function P0(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,m=c.geometry,f=t.get(c,m);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var I0={[Cl]:"LINEAR_TONE_MAPPING",[Pl]:"REINHARD_TONE_MAPPING",[Il]:"CINEON_TONE_MAPPING",[Ll]:"ACES_FILMIC_TONE_MAPPING",[Dl]:"AGX_TONE_MAPPING",[Nl]:"NEUTRAL_TONE_MAPPING",[Ul]:"CUSTOM_TONE_MAPPING"};function L0(i,t,e,n,s,r){let o=new Be(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Qe;u.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ze([0,2,0,0,2,0],2));let m=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new je(u,m),g=new Ns(-1,1,1,-1,0,1),x=null,S=null,d=!1,p,w=null,C=[],R=!1,A=performance.now();this.setSize=function(M,h){o.setSize(M,h),a!==null&&a.setSize(M,h),l!==null&&l.setSize(M,h);for(let b=0;b<C.length;b++){let F=C[b];F.setSize&&F.setSize(M,h)}},this.setEffects=function(M){C=M,R=C.length>0&&C[0].isRenderPass===!0;let h=o.width,b=o.height;C.length>0&&a===null&&(a=new Be(h,b,{type:He,depthBuffer:!1,stencilBuffer:!1}),l=new Be(h,b,{type:He,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&C.some(U=>U.needsDepthTexture===!0);F!==(o.depthTexture!==null)&&(F===!0&&c===null&&(c=new yi(h,b),r===!0&&(c.format=ri,c.type=ss)),o.dispose(),o.depthTexture=F?c:null,o.resolveDepthBuffer=F,o.storeMultisampledDepthBuffer=F);for(let U=0;U<C.length;U++){let z=C[U];z.setSize&&z.setSize(h,b),F&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(M,h){if(d||M.toneMapping===Cn&&C.length===0)return!1;if(w=h,h!==null){let b=h.width,F=h.height;(o.width!==b||o.height!==F)&&this.setSize(b,F)}return R===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=Cn,!0},this.hasRenderPass=function(){return R},this.end=function(M){M.toneMapping=p,d=!0;let h=performance.now(),b=(h-A)/1e3;A=h;let F=o,U=a;for(let z=0;z<C.length;z++){let Y=C[z];Y.enabled!==!1&&(Y.render(M,U,F,b),Y.needsSwap!==!1&&(F=U,U=U===a?l:a))}if(x!==M.outputColorSpace||S!==M.toneMapping){x=M.outputColorSpace,S=M.toneMapping,m.defines={},ue.getTransfer(x)===ge&&(m.defines.SRGB_TRANSFER="");let z=I0[S];z&&(m.defines[z]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=F.texture,M.setRenderTarget(w),M.render(f,g),w=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),m.dispose()}}var uu=new hn,fu=new yi(1,1),du=new dr(1),pu=new rr,mu=new Ao,gu=new fr,Wh=[],Xh=[],qh=new Float32Array(16),Yh=new Float32Array(9),Zh=new Float32Array(4);function Gs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wh[s];if(r===void 0&&(r=new Float32Array(s),Wh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ua(i,t){let e=Xh[t];e===void 0&&(e=new Int32Array(t),Xh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function U0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function O0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Zh.set(n),i.uniformMatrix2fv(this.addr,!1,Zh),qe(e,n)}}function B0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Yh.set(n),i.uniformMatrix3fv(this.addr,!1,Yh),qe(e,n)}}function k0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;qh.set(n),i.uniformMatrix4fv(this.addr,!1,qh),qe(e,n)}}function z0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function W0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function Da(i){return i.version===0&&(i.compareFunction=Zl,i.needsUpdate=!0),i}function Z0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Da(fu):r=uu,e.setTexture2D(t||r,s)}function J0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mu,s)}function $0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Da(du):r=gu,e.setTextureCube(t||r,s)}function K0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pu,s)}function Q0(i){switch(i){case 5126:return U0;case 35664:return D0;case 35665:return N0;case 35666:return F0;case 35674:return O0;case 35675:return B0;case 35676:return k0;case 5124:case 35670:return z0;case 35667:case 35671:return H0;case 35668:case 35672:return G0;case 35669:case 35673:return V0;case 5125:return W0;case 36294:return X0;case 36295:return q0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return K0}}function j0(i,t){i.uniform1fv(this.addr,t)}function tm(i,t){let e=Gs(t,this.size,2);i.uniform2fv(this.addr,e)}function em(i,t){let e=Gs(t,this.size,3);i.uniform3fv(this.addr,e)}function nm(i,t){let e=Gs(t,this.size,4);i.uniform4fv(this.addr,e)}function im(i,t){let e=Gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sm(i,t){let e=Gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rm(i,t){let e=Gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function om(i,t){i.uniform1iv(this.addr,t)}function am(i,t){i.uniform2iv(this.addr,t)}function lm(i,t){i.uniform3iv(this.addr,t)}function cm(i,t){i.uniform4iv(this.addr,t)}function hm(i,t){i.uniform1uiv(this.addr,t)}function um(i,t){i.uniform2uiv(this.addr,t)}function fm(i,t){i.uniform3uiv(this.addr,t)}function dm(i,t){i.uniform4uiv(this.addr,t)}function pm(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Da(fu):o=uu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function mm(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mu,r[o])}function gm(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Da(du):o=gu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function xm(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pu,r[o])}function _m(i){switch(i){case 5126:return j0;case 35664:return tm;case 35665:return em;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return rm;case 5124:case 35670:return om;case 35667:case 35671:return am;case 35668:case 35672:return lm;case 35669:case 35673:return cm;case 5125:return hm;case 36294:return um;case 36295:return fm;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return xm}}var rc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Q0(e.type)}},oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_m(e.type)}},ac=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nc=/(\w+)(\])?(\[|\.)?/g;function Jh(i,t){i.seq.push(t),i.map[t.id]=t}function vm(i,t,e){let n=i.name,s=n.length;for(nc.lastIndex=0;;){let r=nc.exec(n),o=nc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jh(e,c===void 0?new rc(a,i,t):new oc(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new ac(a),Jh(e,m)),e=m}}}var zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);vm(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $h(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ym=37297,Mm=0;function bm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Kh=new Qt;function Sm(i){ue._getMatrix(Kh,ue.workingColorSpace,i);let t=`mat3( ${Kh.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case nr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+bm(i.getShaderSource(t),a)}else return r}function wm(i,t){let e=Sm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tm={[Cl]:"Linear",[Pl]:"Reinhard",[Il]:"Cineon",[Ll]:"ACESFilmic",[Dl]:"AgX",[Nl]:"Neutral",[Ul]:"Custom"};function Em(i,t){let e=Tm[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ra=new V;function Am(){ue.getLuminanceCoefficients(Ra);let i=Ra.x.toFixed(4),t=Ra.y.toFixed(4),e=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function Cm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Lr(i){return i!==""}function jh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Im=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(i){return i.replace(Im,Lm)}function Lm(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return lc(e)}var Um=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(i){return i.replace(Um,Dm)}function Dm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Nm={[Mr]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function Fm(i){return Nm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Om={[zi]:"ENVMAP_MODE_REFRACTION"};function Bm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Om[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var km={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[Mh]:"ENVMAP_BLENDING_MIX",[bh]:"ENVMAP_BLENDING_ADD"};function zm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":km[i.combine]||"ENVMAP_BLENDING_NONE"}function Hm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Fm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Bm(e),m=zm(e),f=Rm(e),g=Cm(r),x=s.createProgram(),S,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lr).join(`
`),S.length>0&&(S+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lr).join(`
`),d.length>0&&(d+=`
`)):(S=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),d=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cn?"#define TONE_MAPPING":"",e.toneMapping!==Cn?oe.tonemapping_pars_fragment:"",e.toneMapping!==Cn?Em("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,wm("linearToOutputTexel",e.outputColorSpace),Am(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lr).join(`
`)),o=lc(o),o=jh(o,e),o=tu(o,e),a=lc(a),a=jh(a,e),a=tu(a,e),o=eu(o),a=eu(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,d=["#define varying in",e.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let w=p+S+o,C=p+d+a,R=$h(s,s.VERTEX_SHADER,w),A=$h(s,s.FRAGMENT_SHADER,C);s.attachShader(x,R),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(U){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",Y=s.getShaderInfoLog(R)||"",O=s.getShaderInfoLog(A)||"",W=z.trim(),Z=Y.trim(),et=O.trim(),X=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,A);else{let K=Qh(s,R,"vertex"),st=Qh(s,A,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+W+`
`+K+`
`+st)}else W!==""?Kt("WebGLProgram: Program Info Log:",W):(Z===""||et==="")&&(tt=!1);tt&&(U.diagnostics={runnable:X,programLog:W,vertexShader:{log:Z,prefix:S},fragmentShader:{log:et,prefix:d}})}s.deleteShader(R),s.deleteShader(A),h=new zs(s,x),b=Pm(s,x)}let h;this.getUniforms=function(){return h===void 0&&M(this),h};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(x,ym)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=A,this}var Gm=0,cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hc(t),e.set(t,n)),n}},hc=class{constructor(t){this.id=Gm++,this.code=t,this.usedTimes=0}};function Vm(i){return i===Hi||i===Rr||i===Cr}function Wm(i,t,e,n,s,r){let o=new Ps,a=new cc,l=new Set,c=[],u=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(h){return l.add(h),h===0?"uv":`uv${h}`}function x(h,b,F,U,z,Y){let O=U.fog,W=z.geometry,Z=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?U.environment:null,et=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,X=t.get(h.envMap||Z,et),tt=f[h.type],K=n.precision;h.precision!==null&&(K=n.getMaxPrecision(h.precision),K!==h.precision&&Kt("WebGLProgram.getParameters:",h.precision,"not supported, using",K,"instead."));let st=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Et=st!==void 0?st.length:0,bt=0;W.morphAttributes.position!==void 0&&(bt=1),W.morphAttributes.normal!==void 0&&(bt=2),W.morphAttributes.color!==void 0&&(bt=3);let ee,L,rt,wt;if(tt){let Tt=ai[tt];ee=Tt.vertexShader,L=Tt.fragmentShader}else{ee=h.vertexShader,L=h.fragmentShader;let Tt=a.getVertexShaderStage(h),jt=a.getFragmentShaderStage(h);a.update(h,Tt,jt),rt=Tt.id,wt=jt.id}let Rt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),zt=z.isInstancedMesh===!0,se=z.isBatchedMesh===!0,Ot=!!h.map,Zt=!!h.matcap,me=!!X,ie=me&&X.isPMREMTexture===!0,Re=!!h.aoMap,_e=!!h.lightMap,Me=!!h.bumpMap&&h.wireframe===!1,le=!!h.normalMap,Ye=!!h.displacementMap,Ce=!!h.emissiveMap,ln=!!h.metalnessMap,tn=!!h.roughnessMap,en=h.anisotropy>0,N=h.clearcoat>0,fn=h.diffuseRoughness>0,pe=h.dispersion>0,be=h.retroreflectivity>0,vt=h.iridescence>0,Pe=h.sheen>0,Gt=h.transmission>0,Jt=en&&!!h.anisotropyMap,T=N&&!!h.clearcoatMap,v=N&&!!h.clearcoatNormalMap,E=N&&!!h.clearcoatRoughnessMap,lt=fn&&!!h.diffuseRoughnessMap,nt=vt&&!!h.iridescenceMap,mt=vt&&!!h.iridescenceThicknessMap,_t=Pe&&!!h.sheenColorMap,Q=Pe&&!!h.sheenRoughnessMap,j=!!h.specularMap,dt=!!h.specularColorMap,It=!!h.specularIntensityMap,P=Gt&&!!h.transmissionMap,$=Gt&&!!h.thicknessMap,at=!!h.gradientMap,ft=!!h.alphaMap,Mt=h.alphaTest>0,St=!!h.alphaHash,Lt=!!h.extensions,ot=Cn;h.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Ht=ie?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Bt={shaderID:tt,shaderType:h.type,shaderName:h.name,vertexShader:ee,fragmentShader:L,defines:h.defines,customVertexShaderID:rt,customFragmentShaderID:wt,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:K,batching:se,batchingColor:se&&z._colorsTexture!==null,instancing:zt,instancingColor:zt&&z.instanceColor!==null,instancingMorph:zt&&z.morphTexture!==null,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:Ot,matcap:Zt,envMap:me,envMapMode:me&&X.mapping,envMapPMREM:ie,envMapMaxLod:ie?Ht.length-1:null,envMapSize:ie?Ht[0].width:null,aoMap:Re,lightMap:_e,bumpMap:Me,normalMap:le,displacementMap:Ye,emissiveMap:Ce,normalMapObjectSpace:le&&h.normalMapType===Th,normalMapTangentSpace:le&&h.normalMapType===Xl,packedNormalMap:le&&h.normalMapType===Xl&&Vm(h.normalMap.format),metalnessMap:ln,roughnessMap:tn,anisotropy:en,anisotropyMap:Jt,clearcoat:N,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:E,diffuseRoughness:fn,diffuseRoughnessMap:lt,dispersion:pe,retroreflection:be,iridescence:vt,iridescenceMap:nt,iridescenceThicknessMap:mt,sheen:Pe,sheenColorMap:_t,sheenRoughnessMap:Q,specularMap:j,specularColorMap:dt,specularIntensityMap:It,transmission:Gt,transmissionMap:P,thicknessMap:$,gradientMap:at,opaque:h.transparent===!1&&h.blending===Os&&h.alphaToCoverage===!1,alphaMap:ft,alphaTest:Mt,alphaHash:St,combine:h.combine,mapUv:Ot&&g(h.map.channel),aoMapUv:Re&&g(h.aoMap.channel),lightMapUv:_e&&g(h.lightMap.channel),bumpMapUv:Me&&g(h.bumpMap.channel),normalMapUv:le&&g(h.normalMap.channel),displacementMapUv:Ye&&g(h.displacementMap.channel),emissiveMapUv:Ce&&g(h.emissiveMap.channel),metalnessMapUv:ln&&g(h.metalnessMap.channel),roughnessMapUv:tn&&g(h.roughnessMap.channel),anisotropyMapUv:Jt&&g(h.anisotropyMap.channel),clearcoatMapUv:T&&g(h.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:E&&g(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&g(h.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&g(h.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&g(h.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&g(h.sheenColorMap.channel),sheenRoughnessMapUv:Q&&g(h.sheenRoughnessMap.channel),specularMapUv:j&&g(h.specularMap.channel),specularColorMapUv:dt&&g(h.specularColorMap.channel),specularIntensityMapUv:It&&g(h.specularIntensityMap.channel),transmissionMapUv:P&&g(h.transmissionMap.channel),thicknessMapUv:$&&g(h.thicknessMap.channel),alphaMapUv:ft&&g(h.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(le||en),vertexNormals:!!W.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(Ot||ft),fog:!!O,useFog:h.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||W.attributes.normal===void 0&&le===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:pt,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:bt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ot&&h.map.isVideoTexture===!0&&ue.getTransfer(h.map.colorSpace)===ge,decodeVideoTextureEmissive:Ce&&h.emissiveMap.isVideoTexture===!0&&ue.getTransfer(h.emissiveMap.colorSpace)===ge,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Rn,flipSided:h.side===un,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:Lt&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&h.extensions.multiDraw===!0||se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function S(h){let b=[];if(h.shaderID?b.push(h.shaderID):(b.push(h.customVertexShaderID),b.push(h.customFragmentShaderID)),h.defines!==void 0)for(let F in h.defines)b.push(F),b.push(h.defines[F]);return h.isRawShaderMaterial===!1&&(d(b,h),p(b,h)),b.push(h.customProgramCacheKey),b.join()}function d(h,b){h.push(b.precision),h.push(b.outputColorSpace),h.push(b.envMapMode),h.push(b.envMapPMREM),h.push(b.envMapMaxLod),h.push(b.envMapSize),h.push(b.mapUv),h.push(b.alphaMapUv),h.push(b.lightMapUv),h.push(b.aoMapUv),h.push(b.bumpMapUv),h.push(b.normalMapUv),h.push(b.displacementMapUv),h.push(b.emissiveMapUv),h.push(b.metalnessMapUv),h.push(b.roughnessMapUv),h.push(b.anisotropyMapUv),h.push(b.clearcoatMapUv),h.push(b.clearcoatNormalMapUv),h.push(b.clearcoatRoughnessMapUv),h.push(b.diffuseRoughnessMapUv),h.push(b.iridescenceMapUv),h.push(b.iridescenceThicknessMapUv),h.push(b.sheenColorMapUv),h.push(b.sheenRoughnessMapUv),h.push(b.specularMapUv),h.push(b.specularColorMapUv),h.push(b.specularIntensityMapUv),h.push(b.transmissionMapUv),h.push(b.thicknessMapUv),h.push(b.combine),h.push(b.fogExp2),h.push(b.sizeAttenuation),h.push(b.morphTargetsCount),h.push(b.numSunLights),h.push(b.numDirLights),h.push(b.numPointLights),h.push(b.numSpotLights),h.push(b.numSpotLightMaps),h.push(b.numHemiLights),h.push(b.numRectAreaLights),h.push(b.numSunLightShadows),h.push(b.numDirLightShadows),h.push(b.numPointLightShadows),h.push(b.numSpotLightShadows),h.push(b.numSpotLightShadowsWithMaps),h.push(b.numLightProbeGrids),h.push(b.shadowMapType),h.push(b.toneMapping),h.push(b.numClippingPlanes),h.push(b.numClipIntersection),h.push(b.depthPacking)}function p(h,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),h.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),h.push(o.mask)}function w(h){let b=f[h.type],F;if(b){let U=ai[b];F=os.clone(U.uniforms)}else F=h.uniforms;return F}function C(h,b){let F=u.get(b);return F!==void 0?++F.usedTimes:(F=new Hm(i,b,h,s),c.push(F),u.set(b,F)),F}function R(h){if(--h.usedTimes===0){let b=c.indexOf(h);c[b]=c[c.length-1],c.pop(),u.delete(h.cacheKey),h.destroy()}}function A(h){a.remove(h)}function M(){a.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:w,acquireProgram:C,releaseProgram:R,releaseShaderCache:A,programs:c,dispose:M}}function Xm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function iu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function su(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function a(f,g,x,S,d,p){let w=i[t];return w===void 0?(w={id:f.id,object:f,geometry:g,material:x,materialVariant:o(f),groupOrder:S,renderOrder:f.renderOrder,z:d,group:p},i[t]=w):(w.id=f.id,w.object=f,w.geometry=g,w.material=x,w.materialVariant=o(f),w.groupOrder=S,w.renderOrder=f.renderOrder,w.z=d,w.group=p),t++,w}function l(f,g,x,S,d,p,w){w.reversedDepth===!0&&(d=-d);let C=a(f,g,x,S,d,p);x.transmission>0?n.push(C):x.transparent===!0?s.push(C):e.push(C)}function c(f,g,x,S,d,p){let w=a(f,g,x,S,d,p);x.transmission>0?n.unshift(w):x.transparent===!0?s.unshift(w):e.unshift(w)}function u(f,g){e.length>1&&e.sort(f||qm),n.length>1&&n.sort(g||iu),s.length>1&&s.sort(g||iu)}function m(){for(let f=t,g=i.length;f<g;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:u}}function Ym(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new su,i.set(n,[o])):s>=r.length?(o=new su,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new te};break;case"SpotLight":e={position:new V,direction:new V,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Jm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $m=0;function Km(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qm(i){let t=new Zm,e=Jm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new we,o=new we;function a(c){let u=0,m=0,f=0,g=0,x=0,S=0,d=0,p=0,w=0,C=0,R=0,A=0,M=0,h=0,b=0,F=0;c.sort(Km);for(let z=0,Y=c.length;z<Y;z++){let O=c[z],W=O.color,Z=O.intensity,et=O.distance,X=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Hi?X=O.shadow.map.texture:X=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=W.r*Z,m+=W.g*Z,f+=W.b*Z;else if(O.isSunLight){let tt=t.get(O);if(tt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let K=O.shadow,st=e.get(O);st.shadowIntensity=K.intensity,st.shadowBias=K.bias,st.shadowNormalBias=K.normalBias,st.shadowRadius=K.radius,st.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[x]=st,n.sunShadowMap[x]=X;let Et=K.getViewportCount();for(let bt=0;bt<Et;bt++)n.sunShadowMatrix[S+bt]=K.getMatrix(bt),n.sunShadowCascade[S+bt]=K._cascadeData[bt];S+=Et,x++}n.sun[g]=tt,g++}else if(O.isDirectionalLight){let tt=t.get(O);if(tt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let K=O.shadow,st=e.get(O);st.shadowIntensity=K.intensity,st.shadowBias=K.bias,st.shadowNormalBias=K.normalBias,st.shadowRadius=K.radius,st.shadowMapSize=K.mapSize,n.directionalShadow[d]=st,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=O.shadow.matrix,A++}n.directional[d]=tt,d++}else if(O.isSpotLight){let tt=t.get(O);tt.position.setFromMatrixPosition(O.matrixWorld),tt.color.copy(W).multiplyScalar(Z),tt.distance=et,tt.coneCos=Math.cos(O.angle),tt.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),tt.decay=O.decay,n.spot[w]=tt;let K=O.shadow;if(O.map&&(n.spotLightMap[b]=O.map,b++,K.updateMatrices(O),O.castShadow&&F++),n.spotLightMatrix[w]=K.matrix,O.castShadow){let st=e.get(O);st.shadowIntensity=K.intensity,st.shadowBias=K.bias,st.shadowNormalBias=K.normalBias,st.shadowRadius=K.radius,st.shadowMapSize=K.mapSize,n.spotShadow[w]=st,n.spotShadowMap[w]=X,h++}w++}else if(O.isRectAreaLight){let tt=t.get(O);tt.color.copy(W).multiplyScalar(Z),tt.halfWidth.set(O.width*.5,0,0),tt.halfHeight.set(0,O.height*.5,0),n.rectArea[C]=tt,C++}else if(O.isPointLight){let tt=t.get(O);if(tt.color.copy(O.color).multiplyScalar(O.intensity),tt.distance=O.distance,tt.decay=O.decay,O.castShadow){let K=O.shadow,st=e.get(O);st.shadowIntensity=K.intensity,st.shadowBias=K.bias,st.shadowNormalBias=K.normalBias,st.shadowRadius=K.radius,st.shadowMapSize=K.mapSize,st.shadowCameraNear=K.camera.near,st.shadowCameraFar=K.camera.far,n.pointShadow[p]=st,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=O.shadow.matrix,M++}n.point[p]=tt,p++}else if(O.isHemisphereLight){let tt=t.get(O);tt.skyColor.copy(O.color).multiplyScalar(Z),tt.groundColor.copy(O.groundColor).multiplyScalar(Z),n.hemi[R]=tt,R++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=f;let U=n.hash;(U.sunLength!==g||U.directionalLength!==d||U.pointLength!==p||U.spotLength!==w||U.rectAreaLength!==C||U.hemiLength!==R||U.numSunShadows!==x||U.numDirectionalShadows!==A||U.numPointShadows!==M||U.numSpotShadows!==h||U.numSpotMaps!==b)&&(n.sun.length=g,n.directional.length=d,n.spot.length=w,n.rectArea.length=C,n.point.length=p,n.hemi.length=R,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+b-F,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=F,U.sunLength=g,U.directionalLength=d,U.pointLength=p,U.spotLength=w,U.rectAreaLength=C,U.hemiLength=R,U.numSunShadows=x,U.numDirectionalShadows=A,U.numPointShadows=M,U.numSpotShadows=h,U.numSpotMaps=b,n.version=$m++)}function l(c,u){let m=0,f=0,g=0,x=0,S=0,d=0,p=u.matrixWorldInverse;for(let w=0,C=c.length;w<C;w++){let R=c[w];if(R.isSunLight){let A=n.sun[m];A.direction.setFromMatrixPosition(R.matrixWorld),A.direction.transformDirection(p),m++}else if(R.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),f++}else if(R.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),x++}else if(R.isRectAreaLight){let A=n.rectArea[S];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(p),o.identity(),r.copy(R.matrixWorld),r.premultiply(p),o.extractRotation(r),A.halfWidth.set(R.width*.5,0,0),A.halfHeight.set(0,R.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),S++}else if(R.isPointLight){let A=n.point[g];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(p),g++}else if(R.isHemisphereLight){let A=n.hemi[d];A.direction.setFromMatrixPosition(R.matrixWorld),A.direction.transformDirection(p),d++}}}return{setup:a,setupView:l,state:n}}function ru(i){let t=new Qm(i),e=[],n=[],s=[];function r(m){u.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function l(){t.setup(e),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function c(m){t.setupView(e,m)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function jm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ru(i),t.set(s,[a])):r>=o.length?(a=new ru(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e1=`uniform sampler2D shadow_pass;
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
}`,n1=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],i1=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],ou=new we,Ir=new V,ic=new V;function s1(i,t,e){let n=new ns,s=new Wt,r=new Wt,o=new Ee,a=new Io,l=new Lo,c={},u=e.maxTextureSize,m={[Bi]:un,[un]:Bi,[Rn]:Rn},f=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:t1,fragmentShader:e1}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let x=new Qe;x.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new je(x,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let p=this.type;this.render=function(M,h,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;this.type===nh&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let F=i.getRenderTarget(),U=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Mi),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let O=p!==this.type;O&&h.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(Z=>Z.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,Z=M.length;W<Z;W++){let et=M[W],X=et.shadow;if(X===void 0){Kt("WebGLShadowMap:",et,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let tt=X.getFrameExtents();s.multiply(tt),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/tt.x),s.x=r.x*tt.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/tt.y),s.y=r.y*tt.y,X.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=K,X.map===null||O===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Fs){if(et.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Be(s.x,s.y,{format:Hi,type:He,minFilter:$e,magFilter:$e,generateMipmaps:!1}),X.map.texture.name=et.name+".shadowMap",X.map.depthTexture=new yi(s.x,s.y,Pn),X.map.depthTexture.name=et.name+".shadowMapDepth",X.map.depthTexture.format=ni,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=De,X.map.depthTexture.magFilter=De}else et.isPointLight?(X.map=new as(s.x),X.map.depthTexture=new dr(s.x,Vn)):(X.map=new Be(s.x,s.y),X.map.depthTexture=new yi(s.x,s.y,Vn)),X.map.depthTexture.name=et.name+".shadowMap",X.map.depthTexture.format=ni,this.type===Mr?(X.map.depthTexture.compareFunction=K?Yl:ql,X.map.depthTexture.minFilter=$e,X.map.depthTexture.magFilter=$e):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=De,X.map.depthTexture.magFilter=De);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let st=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();et.isPointLight!==!0&&X.updateMatrices(et,b);let Et=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let bt=0;bt<st;bt++){let ee=X.getCamera(bt);if(et.isPointLight){let L=X.camera,rt=X.matrix,wt=et.distance||L.far;wt!==L.far&&(L.far=wt,L.updateProjectionMatrix()),Ir.setFromMatrixPosition(et.matrixWorld),L.position.copy(Ir),ic.copy(L.position),ic.add(n1[bt]),L.up.copy(i1[bt]),L.lookAt(ic),L.updateMatrixWorld(),rt.makeTranslation(-Ir.x,-Ir.y,-Ir.z),ou.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),X._frustum.setFromProjectionMatrix(ou,L.coordinateSystem,L.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(X.map),i.clear());let L=X.getViewport(bt);o.set(r.x*L.x,r.y*L.y,r.x*L.z,r.y*L.w),Y.viewport(o)}n=X.getFrustum(bt),R(h,b,ee,et,Et,this.type)}X.isPointLightShadow!==!0&&this.type===Fs&&w(X,b),X.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(F,U,z)};function w(M,h){let b=t.update(S);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,g.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),M.mapPass===null?M.mapPass=new Be(s.x,s.y,{format:Hi,type:He}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(h,null,b,f,S,null),g.uniforms.shadow_pass.value=M.mapPass.texture,g.uniforms.resolution.value.set(M.map.width,M.map.height),g.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(h,null,b,g,S,null)}function C(M,h,b,F){let U=null,z=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(z!==void 0)U=z;else if(U=b.isPointLight===!0?l:a,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let Y=U.uuid,O=h.uuid,W=c[Y];W===void 0&&(W={},c[Y]=W);let Z=W[O];Z===void 0&&(Z=U.clone(),W[O]=Z,h.addEventListener("dispose",A)),U=Z}if(U.visible=h.visible,U.wireframe=h.wireframe,F===Fs?U.side=h.shadowSide!==null?h.shadowSide:h.side:U.side=h.shadowSide!==null?h.shadowSide:m[h.side],U.alphaMap=h.alphaMap,U.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,U.map=h.map,U.clipShadows=h.clipShadows,U.clippingPlanes=h.clippingPlanes,U.clipIntersection=h.clipIntersection,U.displacementMap=h.displacementMap,U.displacementScale=h.displacementScale,U.displacementBias=h.displacementBias,U.wireframeLinewidth=h.wireframeLinewidth,U.linewidth=h.linewidth,b.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let Y=i.properties.get(U);Y.light=b}return U}function R(M,h,b,F,U,z){if(M.visible===!1)return;if(M.layers.test(U)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&z===Fs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let W=t.update(M),Z=M.material;if(Array.isArray(Z)){let et=W.groups;for(let X=0,tt=et.length;X<tt;X++){let K=et[X],st=Z[K.materialIndex];if(st&&st.visible){let Et=C(M,st,F,z);M.onBeforeShadow(i,M,h,b,W,Et,K),i.renderBufferDirect(b,null,W,Et,M,K),M.onAfterShadow(i,M,h,b,W,Et,K)}}}else if(Z.visible){let et=C(M,Z,F,z);M.onBeforeShadow(i,M,h,b,W,et,null),i.renderBufferDirect(b,null,W,et,M,null),M.onAfterShadow(i,M,h,b,W,et,null)}}let O=M.children;for(let W=0,Z=O.length;W<Z;W++)R(O[W],h,b,F,U,z)}function A(M){M.target.removeEventListener("dispose",A);for(let b in c){let F=c[b],U=M.target.uuid;U in F&&(F[U].dispose(),delete F[U])}}}function r1(i,t){function e(){let P=!1,$=new Ee,at=null,ft=new Ee(0,0,0,0);return{setMask:function(Mt){at!==Mt&&!P&&(i.colorMask(Mt,Mt,Mt,Mt),at=Mt)},setLocked:function(Mt){P=Mt},setClear:function(Mt,St,Lt,ot,Ht){Ht===!0&&(Mt*=ot,St*=ot,Lt*=ot),$.set(Mt,St,Lt,ot),ft.equals($)===!1&&(i.clearColor(Mt,St,Lt,ot),ft.copy($))},reset:function(){P=!1,at=null,ft.set(-1,0,0,0)}}}function n(){let P=!1,$=!1,at=null,ft=null,Mt=null;return{setReversed:function(St){if($!==St){let Lt=t.get("EXT_clip_control");St?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),$=St;let ot=Mt;Mt=null,this.setClear(ot)}},getReversed:function(){return $},setTest:function(St){St?pt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(St){at!==St&&!P&&(i.depthMask(St),at=St)},setFunc:function(St){if($&&(St=Fh[St]),ft!==St){switch(St){case mo:i.depthFunc(i.NEVER);break;case go:i.depthFunc(i.ALWAYS);break;case xo:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case _o:i.depthFunc(i.EQUAL);break;case vo:i.depthFunc(i.GEQUAL);break;case yo:i.depthFunc(i.GREATER);break;case Mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=St}},setLocked:function(St){P=St},setClear:function(St){Mt!==St&&(Mt=St,$&&(St=1-St),i.clearDepth(St))},reset:function(){P=!1,at=null,ft=null,Mt=null,$=!1}}}function s(){let P=!1,$=null,at=null,ft=null,Mt=null,St=null,Lt=null,ot=null,Ht=null;return{setTest:function(Bt){P||(Bt?pt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Bt){$!==Bt&&!P&&(i.stencilMask(Bt),$=Bt)},setFunc:function(Bt,Tt,jt){(at!==Bt||ft!==Tt||Mt!==jt)&&(i.stencilFunc(Bt,Tt,jt),at=Bt,ft=Tt,Mt=jt)},setOp:function(Bt,Tt,jt){(St!==Bt||Lt!==Tt||ot!==jt)&&(i.stencilOp(Bt,Tt,jt),St=Bt,Lt=Tt,ot=jt)},setLocked:function(Bt){P=Bt},setClear:function(Bt){Ht!==Bt&&(i.clearStencil(Bt),Ht=Bt)},reset:function(){P=!1,$=null,at=null,ft=null,Mt=null,St=null,Lt=null,ot=null,Ht=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},m={},f={},g=new WeakMap,x=[],S=null,d=!1,p=null,w=null,C=null,R=null,A=null,M=null,h=null,b=new te(0,0,0),F=0,U=!1,z=null,Y=null,O=null,W=null,Z=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,tt=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(K)[1]),X=tt>=1):K.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),X=tt>=2);let st=null,Et={},bt=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),L=new Ee().fromArray(bt),rt=new Ee().fromArray(ee);function wt(P,$,at,ft){let Mt=new Uint8Array(4),St=i.createTexture();i.bindTexture(P,St),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<at;Lt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D($+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return St}let Rt={};Rt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(As),le(!1),Ye(Sl),pt(i.CULL_FACE),_e(Mi);function pt(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function zt(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function se(P,$){return P===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===$&&f[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),f[i.DRAW_FRAMEBUFFER]=$,f[i.READ_FRAMEBUFFER]=$,!0):f[P]===$?!1:(i.bindFramebuffer(P,$),f[P]=$,!0)}function Ot(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),f[P]||null}function Zt(P,$){let at=x,ft=!1;if(P){at=g.get($),at===void 0&&(at=[],g.set($,at));let Mt=P.textures;if(at.length!==Mt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Lt=Mt.length;St<Lt;St++)at[St]=i.COLOR_ATTACHMENT0+St;at.length=Mt.length,ft=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ft=!0);ft&&i.drawBuffers(at)}function me(P){return S!==P?(i.useProgram(P),S=P,!0):!1}let ie={[is]:i.FUNC_ADD,[sh]:i.FUNC_SUBTRACT,[rh]:i.FUNC_REVERSE_SUBTRACT};ie[oh]=i.MIN,ie[ah]=i.MAX;let Re={[lh]:i.ZERO,[ch]:i.ONE,[hh]:i.SRC_COLOR,[El]:i.SRC_ALPHA,[gh]:i.SRC_ALPHA_SATURATE,[ph]:i.DST_COLOR,[fh]:i.DST_ALPHA,[uh]:i.ONE_MINUS_SRC_COLOR,[Al]:i.ONE_MINUS_SRC_ALPHA,[mh]:i.ONE_MINUS_DST_COLOR,[dh]:i.ONE_MINUS_DST_ALPHA,[xh]:i.CONSTANT_COLOR,[_h]:i.ONE_MINUS_CONSTANT_COLOR,[vh]:i.CONSTANT_ALPHA,[yh]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(P,$,at,ft,Mt,St,Lt,ot,Ht,Bt){if(P===Mi){d===!0&&(zt(i.BLEND),d=!1);return}if(d===!1&&(pt(i.BLEND),d=!0),P!==ih){if(P!==p||Bt!==U){if((w!==is||A!==is)&&(i.blendEquation(i.FUNC_ADD),w=is,A=is),Bt)switch(P){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.ONE,i.ONE);break;case wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",P);break}else switch(P){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wl:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",P);break}C=null,R=null,M=null,h=null,b.set(0,0,0),F=0,p=P,U=Bt}return}Mt=Mt||$,St=St||at,Lt=Lt||ft,($!==w||Mt!==A)&&(i.blendEquationSeparate(ie[$],ie[Mt]),w=$,A=Mt),(at!==C||ft!==R||St!==M||Lt!==h)&&(i.blendFuncSeparate(Re[at],Re[ft],Re[St],Re[Lt]),C=at,R=ft,M=St,h=Lt),(ot.equals(b)===!1||Ht!==F)&&(i.blendColor(ot.r,ot.g,ot.b,Ht),b.copy(ot),F=Ht),p=P,U=!1}function Me(P,$){P.side===Rn?zt(i.CULL_FACE):pt(i.CULL_FACE);let at=P.side===un;$&&(at=!at),le(at),P.blending===Os&&P.transparent===!1?_e(Mi):_e(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let ft=P.stencilWrite;a.setTest(ft),ft&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ln(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(P){z!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),z=P)}function Ye(P){P!==th?(pt(i.CULL_FACE),P!==Y&&(P===Sl?i.cullFace(i.BACK):P===eh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),Y=P}function Ce(P){P!==O&&(X&&i.lineWidth(P),O=P)}function ln(P,$,at){P?(pt(i.POLYGON_OFFSET_FILL),(W!==$||Z!==at)&&(W=$,Z=at,o.getReversed()&&($=-$,at=-at),i.polygonOffset($,at))):zt(i.POLYGON_OFFSET_FILL)}function tn(P){P?pt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function en(P){P===void 0&&(P=i.TEXTURE0+et-1),st!==P&&(i.activeTexture(P),st=P)}function N(P,$,at){at===void 0&&(st===null?at=i.TEXTURE0+et-1:at=st);let ft=Et[at];ft===void 0&&(ft={type:void 0,texture:void 0},Et[at]=ft),(ft.type!==P||ft.texture!==$)&&(st!==at&&(i.activeTexture(at),st=at),i.bindTexture(P,$||Rt[P]),ft.type=P,ft.texture=$)}function fn(){let P=Et[st];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(P){Yt("WebGLState:",P)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(P){Yt("WebGLState:",P)}}function vt(){try{i.texSubImage2D(...arguments)}catch(P){Yt("WebGLState:",P)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(P){Yt("WebGLState:",P)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Yt("WebGLState:",P)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Yt("WebGLState:",P)}}function T(){try{i.texStorage2D(...arguments)}catch(P){Yt("WebGLState:",P)}}function v(){try{i.texStorage3D(...arguments)}catch(P){Yt("WebGLState:",P)}}function E(){try{i.texImage2D(...arguments)}catch(P){Yt("WebGLState:",P)}}function lt(){try{i.texImage3D(...arguments)}catch(P){Yt("WebGLState:",P)}}function nt(P){return m[P]!==void 0?m[P]:i.getParameter(P)}function mt(P,$){m[P]!==$&&(i.pixelStorei(P,$),m[P]=$)}function _t(P){L.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),L.copy(P))}function Q(P){rt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),rt.copy(P))}function j(P,$){let at=c.get($);at===void 0&&(at=new WeakMap,c.set($,at));let ft=at.get(P);ft===void 0&&(ft=i.getUniformBlockIndex($,P.name),i.uniformBlockBinding($,ft,ft),at.set(P,ft))}function dt(P,$,at){let Mt=c.get($).get(P);l[Mt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,at),l[Mt]=at)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},st=null,Et={},f={},l={},g=new WeakMap,x=[],S=null,d=!1,p=null,w=null,C=null,R=null,A=null,M=null,h=null,b=new te(0,0,0),F=0,U=!1,z=null,Y=null,O=null,W=null,Z=null,L.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:zt,bindFramebuffer:se,getBoundFramebuffer:Ot,drawBuffers:Zt,useProgram:me,setBlending:_e,setMaterial:Me,setFlipSided:le,setCullFace:Ye,setLineWidth:Ce,setPolygonOffset:ln,setScissorTest:tn,activeTexture:en,bindTexture:N,unbindTexture:fn,compressedTexImage2D:pe,compressedTexImage3D:be,texImage2D:E,texImage3D:lt,pixelStorei:mt,getParameter:nt,updateUBOMapping:j,uniformBlockBinding:dt,texStorage2D:T,texStorage3D:v,texSubImage2D:vt,texSubImage3D:Pe,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Jt,scissor:_t,viewport:Q,reset:It}}function o1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,u=new WeakMap,m=new Set,f,g=new WeakMap,x=new Set,S=new FinalizationRegistry(T=>x.delete(T)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,v){return d?new OffscreenCanvas(T,v):sr("canvas")}function w(T,v,E){let lt=1,nt=Jt(T);if((nt.width>E||nt.height>E)&&(lt=E/Math.max(nt.width,nt.height)),lt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let mt=Math.floor(lt*nt.width),_t=Math.floor(lt*nt.height);f===void 0&&(f=p(mt,_t));let Q=v?p(mt,_t):f;return Q.width=mt,Q.height=_t,Q.getContext("2d").drawImage(T,0,0,mt,_t),Kt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+mt+"x"+_t+")."),Q}else return"data"in T&&Kt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),T;return T}function C(T){return T.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function R(T){i.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,v,E,lt,nt,mt=!1){if(T!==null){if(i[T]!==void 0)return i[T];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let _t;lt&&(_t=t.get("EXT_texture_norm16"),_t||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=v;if(v===i.RED&&(E===i.FLOAT&&(Q=i.R32F),E===i.HALF_FLOAT&&(Q=i.R16F),E===i.UNSIGNED_BYTE&&(Q=i.R8),E===i.UNSIGNED_SHORT&&_t&&(Q=_t.R16_EXT),E===i.SHORT&&_t&&(Q=_t.R16_SNORM_EXT)),v===i.RED_INTEGER&&(E===i.UNSIGNED_BYTE&&(Q=i.R8UI),E===i.UNSIGNED_SHORT&&(Q=i.R16UI),E===i.UNSIGNED_INT&&(Q=i.R32UI),E===i.BYTE&&(Q=i.R8I),E===i.SHORT&&(Q=i.R16I),E===i.INT&&(Q=i.R32I)),v===i.RG&&(E===i.FLOAT&&(Q=i.RG32F),E===i.HALF_FLOAT&&(Q=i.RG16F),E===i.UNSIGNED_BYTE&&(Q=i.RG8),E===i.UNSIGNED_SHORT&&_t&&(Q=_t.RG16_EXT),E===i.SHORT&&_t&&(Q=_t.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(E===i.UNSIGNED_BYTE&&(Q=i.RG8UI),E===i.UNSIGNED_SHORT&&(Q=i.RG16UI),E===i.UNSIGNED_INT&&(Q=i.RG32UI),E===i.BYTE&&(Q=i.RG8I),E===i.SHORT&&(Q=i.RG16I),E===i.INT&&(Q=i.RG32I)),v===i.RGB_INTEGER&&(E===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),E===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),E===i.UNSIGNED_INT&&(Q=i.RGB32UI),E===i.BYTE&&(Q=i.RGB8I),E===i.SHORT&&(Q=i.RGB16I),E===i.INT&&(Q=i.RGB32I)),v===i.RGBA_INTEGER&&(E===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),E===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),E===i.UNSIGNED_INT&&(Q=i.RGBA32UI),E===i.BYTE&&(Q=i.RGBA8I),E===i.SHORT&&(Q=i.RGBA16I),E===i.INT&&(Q=i.RGBA32I)),v===i.RGB&&(E===i.UNSIGNED_SHORT&&_t&&(Q=_t.RGB16_EXT),E===i.SHORT&&_t&&(Q=_t.RGB16_SNORM_EXT),E===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),E===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),v===i.RGBA){let j=mt?nr:ue.getTransfer(nt);E===i.FLOAT&&(Q=i.RGBA32F),E===i.HALF_FLOAT&&(Q=i.RGBA16F),E===i.UNSIGNED_BYTE&&(Q=j===ge?i.SRGB8_ALPHA8:i.RGBA8),E===i.UNSIGNED_SHORT&&_t&&(Q=_t.RGBA16_EXT),E===i.SHORT&&_t&&(Q=_t.RGBA16_SNORM_EXT),E===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),E===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function h(T,v){let E;return T?v===null||v===Vn||v===ss?E=i.DEPTH24_STENCIL8:v===Pn?E=i.DEPTH32F_STENCIL8:v===Bs&&(E=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Vn||v===ss?E=i.DEPTH_COMPONENT24:v===Pn?E=i.DEPTH_COMPONENT32F:v===Bs&&(E=i.DEPTH_COMPONENT16),E}function b(T,v){return C(T)===!0||T.isFramebufferTexture&&T.minFilter!==De&&T.minFilter!==$e?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function F(T){let v=new WeakRef(T);n.get(T).__ref=v,x.add(v),S.register(T,v,v)}function U(T){let v=n.get(T).__ref;v!==void 0&&(x.delete(v),S.unregister(v))}function z(T){O(T.target)}function Y(T){W(T.target)}function O(T){T.removeEventListener("dispose",z),U(T),et(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&m.delete(T)}function W(T){T.removeEventListener("dispose",Y),U(T),tt(T)}function Z(){for(let T of x){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?W(v):O(v))}x.clear(),m.clear()}function et(T){let v=n.get(T);if(v.__webglInit===void 0)return;let E=T.source,lt=g.get(E);if(lt){let nt=lt[v.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&X(T),Object.keys(lt).length===0&&g.delete(E)}n.remove(T)}function X(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let E=T.source,lt=g.get(E);delete lt[v.__cacheKey],o.memory.textures--}function tt(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let E=T.depthTexture;if(E&&E.renderTarget===T&&O(E),T.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(v.__webglFramebuffer[nt]))for(let mt=0;mt<v.__webglFramebuffer[nt].length;mt++)i.deleteFramebuffer(v.__webglFramebuffer[nt][mt]);else i.deleteFramebuffer(v.__webglFramebuffer[nt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[nt])}else{if(Array.isArray(v.__webglFramebuffer))for(let nt=0;nt<v.__webglFramebuffer.length;nt++)i.deleteFramebuffer(v.__webglFramebuffer[nt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let nt=0;nt<v.__webglColorRenderbuffer.length;nt++)v.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[nt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let lt=T.textures;for(let nt=0,mt=lt.length;nt<mt;nt++){let _t=n.get(lt[nt]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),o.memory.textures--),n.remove(lt[nt])}n.remove(T)}let K=0;function st(){K=0}function Et(){return K}function bt(T){K=T}function ee(){let T=K;return T>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,T}function L(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function rt(T,v){let E=n.get(T);if(T.isVideoTexture&&Pe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&E.__version!==T.version){let lt=T.image;if(lt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(E,T,v);return}}else T.isExternalTexture&&(E.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,E.__webglTexture,i.TEXTURE0+v)}function wt(T,v){let E=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&E.__version!==T.version){_e(E,T,v);return}else T.isExternalTexture&&(E.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,E.__webglTexture,i.TEXTURE0+v)}function Rt(T,v){let E=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&E.__version!==T.version){_e(E,T,v);return}e.bindTexture(i.TEXTURE_3D,E.__webglTexture,i.TEXTURE0+v)}function pt(T,v){let E=n.get(T);if(T.version>0&&E.__version!==T.version){Me(E,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+v)}let zt={[ji]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[bo]:i.MIRRORED_REPEAT},se={[De]:i.NEAREST,[Wo]:i.NEAREST_MIPMAP_NEAREST,[Ol]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[Sh]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},Ot={[Ah]:i.NEVER,[Zl]:i.ALWAYS,[Rh]:i.LESS,[ql]:i.LEQUAL,[Ch]:i.EQUAL,[Yl]:i.GEQUAL,[Ph]:i.GREATER,[Ih]:i.NOTEQUAL};function Zt(T,v){let E=v.magFilter,lt=v.minFilter;if(v.type===Pn&&v.format!==ni&&v.format!==ri&&t.has("OES_texture_float_linear")===!1&&((E!==De||lt!==De&&lt!==Wo)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),E=De,lt=lt!==De&&lt!==$e&&v.mipmaps.length>0?Wo:De),i.texParameteri(T,i.TEXTURE_WRAP_S,zt[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,zt[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,zt[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,se[E]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,se[lt]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ot[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===De||v.minFilter!==Ol&&v.minFilter!==Gn||v.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function me(T,v){let E=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",z),F(v));let lt=v.source,nt=g.get(lt);nt===void 0&&(nt={},g.set(lt,nt));let mt=L(v);if(mt!==T.__cacheKey){nt[mt]===void 0&&(nt[mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,E=!0),nt[mt].usedTimes++;let _t=nt[T.__cacheKey];_t!==void 0&&(nt[T.__cacheKey].usedTimes--,_t.usedTimes===0&&X(v)),T.__cacheKey=mt,T.__webglTexture=nt[mt].texture}return E}function ie(T,v,E){return Math.floor(Math.floor(T/E)/v)}function Re(T,v,E,lt){let mt=T.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,E,lt,v.data);else{mt.sort((It,P)=>It.start-P.start);let _t=0;for(let It=1;It<mt.length;It++){let P=mt[_t],$=mt[It],at=P.start+P.count,ft=ie($.start,v.width,4),Mt=ie(P.start,v.width,4);$.start<=at+1&&ft===Mt&&ie($.start+$.count-1,v.width,4)===ft?P.count=Math.max(P.count,$.start+$.count-P.start):(++_t,mt[_t]=$)}mt.length=_t+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let It=0,P=mt.length;It<P;It++){let $=mt[It],at=Math.floor($.start/4),ft=Math.ceil($.count/4),Mt=at%v.width,St=Math.floor(at/v.width),Lt=ft,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,Mt,St,Lt,ot,E,lt,v.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function _e(T,v,E){let lt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(lt=i.TEXTURE_3D);let nt=me(T,v),mt=v.source;e.bindTexture(lt,T.__webglTexture,i.TEXTURE0+E);let _t=n.get(mt);if(mt.version!==_t.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+E),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ot=ue.getPrimaries(ue.workingColorSpace),Ht=v.colorSpace===Si?null:ue.getPrimaries(v.colorSpace),Bt=v.colorSpace===Si||ot===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let j=w(v.image,!1,s.maxTextureSize);j=Gt(v,j);let dt=r.convert(v.format,v.colorSpace),It=r.convert(v.type),P=M(v.internalFormat,dt,It,v.normalized,v.colorSpace,v.isVideoTexture);Zt(lt,v);let $,at=v.mipmaps,ft=v.isVideoTexture!==!0,Mt=_t.__version===void 0||nt===!0,St=mt.dataReady,Lt=b(v,j);if(v.isDepthTexture)P=h(v.format===ri,v.type),Mt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,P,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,P,j.width,j.height,0,dt,It,null));else if(v.isDataTexture)if(at.length>0){ft&&Mt&&e.texStorage2D(i.TEXTURE_2D,Lt,P,at[0].width,at[0].height);for(let ot=0,Ht=at.length;ot<Ht;ot++)$=at[ot],ft?St&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,$.width,$.height,dt,It,$.data):e.texImage2D(i.TEXTURE_2D,ot,P,$.width,$.height,0,dt,It,$.data);v.generateMipmaps=!1}else ft?(Mt&&e.texStorage2D(i.TEXTURE_2D,Lt,P,j.width,j.height),St&&Re(v,j,dt,It)):e.texImage2D(i.TEXTURE_2D,0,P,j.width,j.height,0,dt,It,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ft&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,P,at[0].width,at[0].height,j.depth);for(let ot=0,Ht=at.length;ot<Ht;ot++)if($=at[ot],v.format!==Wn)if(dt!==null)if(ft){if(St)if(v.layerUpdates.size>0){let Bt=ec($.width,$.height,v.format,v.type);for(let Tt of v.layerUpdates){let jt=$.data.subarray(Tt*Bt/$.data.BYTES_PER_ELEMENT,(Tt+1)*Bt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Tt,$.width,$.height,1,dt,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,$.width,$.height,j.depth,dt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,P,$.width,$.height,j.depth,0,$.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,$.width,$.height,j.depth,dt,It,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,P,$.width,$.height,j.depth,0,dt,It,$.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ft&&Mt&&e.texStorage2D(i.TEXTURE_2D,Lt,P,at[0].width,at[0].height);for(let ot=0,Ht=at.length;ot<Ht;ot++)$=at[ot],v.format!==Wn?dt!==null?ft?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,$.width,$.height,dt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,P,$.width,$.height,0,$.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?St&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,$.width,$.height,dt,It,$.data):e.texImage2D(i.TEXTURE_2D,ot,P,$.width,$.height,0,dt,It,$.data)}else if(v.isDataArrayTexture)if(ft){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,P,j.width,j.height,j.depth),St)if(v.layerUpdates.size>0){let ot=ec(j.width,j.height,v.format,v.type);for(let Ht of v.layerUpdates){let Bt=j.data.subarray(Ht*ot/j.data.BYTES_PER_ELEMENT,(Ht+1)*ot/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,j.width,j.height,1,dt,It,Bt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,dt,It,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,j.width,j.height,j.depth,0,dt,It,j.data);else if(v.isData3DTexture)ft?(Mt&&e.texStorage3D(i.TEXTURE_3D,Lt,P,j.width,j.height,j.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,dt,It,j.data)):e.texImage3D(i.TEXTURE_3D,0,P,j.width,j.height,j.depth,0,dt,It,j.data);else if(v.isFramebufferTexture){if(Mt)if(ft)e.texStorage2D(i.TEXTURE_2D,Lt,P,j.width,j.height);else{let ot=j.width,Ht=j.height;for(let Bt=0;Bt<Lt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,P,ot,Ht,0,dt,It,null),ot>>=1,Ht>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ot){ot.appendChild(j),m.add(v),ot.onpaint=jt=>{let Ie=jt.changedElements;for(let dn of m)Ie.includes(dn.image)&&(dn.needsUpdate=!0)},ot.requestPaint();return}let Ht;try{Ht=ot.getElementImageDefaultSize(j)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;ot.requestPaint();return}let Bt=Math.ceil(Ht.width),Tt=Math.ceil(Ht.height);if(Bt===0||Tt===0)return;(Mt||T.__width!==Bt||T.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Bt,T.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Bt,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(ft&&Mt){let ot=Jt(at[0]);e.texStorage2D(i.TEXTURE_2D,Lt,P,ot.width,ot.height)}for(let ot=0,Ht=at.length;ot<Ht;ot++)$=at[ot],ft?St&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,dt,It,$):e.texImage2D(i.TEXTURE_2D,ot,P,dt,It,$);v.generateMipmaps=!1}else if(ft){if(Mt){let ot=Jt(j);e.texStorage2D(i.TEXTURE_2D,Lt,P,ot.width,ot.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,It,j)}else e.texImage2D(i.TEXTURE_2D,0,P,dt,It,j);C(v)&&v.mipmapsAutoUpdate===!0&&R(lt),_t.__version=mt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Me(T,v,E){if(v.image.length!==6)return;let lt=me(T,v),nt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+E);let mt=n.get(nt);if(nt.version!==mt.__version||lt===!0){e.activeTexture(i.TEXTURE0+E);let _t=ue.getPrimaries(ue.workingColorSpace),Q=v.colorSpace===Si?null:ue.getPrimaries(v.colorSpace),j=v.colorSpace===Si||_t===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let dt=v.isCompressedTexture||v.image[0].isCompressedTexture,It=v.image[0]&&v.image[0].isDataTexture,P=[];for(let Tt=0;Tt<6;Tt++)!dt&&!It?P[Tt]=w(v.image[Tt],!0,s.maxCubemapSize):P[Tt]=It?v.image[Tt].image:v.image[Tt],P[Tt]=Gt(v,P[Tt]);let $=P[0],at=r.convert(v.format,v.colorSpace),ft=r.convert(v.type),Mt=M(v.internalFormat,at,ft,v.normalized,v.colorSpace),St=v.isVideoTexture!==!0,Lt=mt.__version===void 0||lt===!0,ot=nt.dataReady,Ht=b(v,$);Zt(i.TEXTURE_CUBE_MAP,v);let Bt;if(v.isDepthTexture){if(Mt=h(v.format===ri,v.type),Lt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,$.width,$.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,$.width,$.height,0,at,ft,null)}else if(dt){St&&Lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,Mt,$.width,$.height);for(let Tt=0;Tt<6;Tt++){Bt=P[Tt].mipmaps;for(let jt=0;jt<Bt.length;jt++){let Ie=Bt[jt];v.format!==Wn?at!==null?St?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt,0,0,Ie.width,Ie.height,at,Ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt,Mt,Ie.width,Ie.height,0,Ie.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt,0,0,Ie.width,Ie.height,at,ft,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt,Mt,Ie.width,Ie.height,0,at,ft,Ie.data)}}}else{if(Bt=v.mipmaps,St&&Lt){Bt.length>0&&Ht++;let Tt=Jt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,Mt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(It){St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,P[Tt].width,P[Tt].height,at,ft,P[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,P[Tt].width,P[Tt].height,0,at,ft,P[Tt].data);for(let jt=0;jt<Bt.length;jt++){let dn=Bt[jt].image[Tt].image;St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt+1,0,0,dn.width,dn.height,at,ft,dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt+1,Mt,dn.width,dn.height,0,at,ft,dn.data)}}else{St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,at,ft,P[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,at,ft,P[Tt]);for(let jt=0;jt<Bt.length;jt++){let Ie=Bt[jt];St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt+1,0,0,at,ft,Ie.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt+1,Mt,at,ft,Ie.image[Tt])}}}C(v)&&v.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),mt.__version=nt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function le(T,v,E,lt,nt,mt){let _t=r.convert(E.format,E.colorSpace),Q=r.convert(E.type),j=M(E.internalFormat,_t,Q,E.normalized,E.colorSpace),dt=n.get(v),It=n.get(E);if(It.__renderTarget=v,!dt.__hasExternalTextures){let P=Math.max(1,v.width>>mt),$=Math.max(1,v.height>>mt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,mt,j,P,$,v.depth,0,_t,Q,null):e.texImage2D(nt,mt,j,P,$,0,_t,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),vt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,nt,It.__webglTexture,0,be(v)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,nt,It.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(T,v,E){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let lt=v.depthTexture,nt=lt&&lt.isDepthTexture?lt.type:null,mt=h(v.stencilBuffer,nt),_t=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(v),mt,v.width,v.height):E?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(v),mt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,mt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,T)}else{let lt=v.textures;for(let nt=0;nt<lt.length;nt++){let mt=lt[nt],_t=r.convert(mt.format,mt.colorSpace),Q=r.convert(mt.type),j=M(mt.internalFormat,_t,Q,mt.normalized,mt.colorSpace);vt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(v),j,v.width,v.height):E?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(v),j,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,j,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(T,v,E){let lt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(v.depthTexture);nt.__renderTarget=v;let mt=lt?v.depthTexture.image[0]:v.depthTexture.image;(!nt.__webglTexture||mt.width!==v.width||mt.height!==v.height)&&(mt.width=v.width,mt.height=v.height,v.depthTexture.needsUpdate=!0),lt?pt(v.depthTexture,0):rt(v.depthTexture,0);let _t=nt.__webglTexture,Q=be(v),j=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+E:i.TEXTURE_2D,dt=v.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ni)vt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,j,_t,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,dt,j,_t,0);else if(v.depthTexture.format===ri)vt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,j,_t,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,dt,j,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ln(T){let v=n.get(T),E=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let lt=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),lt){let nt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,lt.removeEventListener("dispose",nt)};lt.addEventListener("dispose",nt),v.__depthDisposeCallback=nt}v.__boundDepthTexture=lt}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(E)for(let lt=0;lt<6;lt++)Ce(v.__webglFramebuffer[lt],T,lt);else T.texture.mipmaps.length>0?Ce(v.__webglFramebuffer[0],T,0):Ce(v.__webglFramebuffer,T,0);else if(E){v.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[lt]),v.__webglDepthbuffer[lt]===void 0)v.__webglDepthbuffer[lt]=i.createRenderbuffer(),Ye(v.__webglDepthbuffer[lt],T,!1);else{let nt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=v.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,mt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ye(v.__webglDepthbuffer,T,!1);else{let nt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(T,v,E){let lt=n.get(T);v!==void 0&&le(lt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),E!==void 0&&ln(T)}function en(T){let v=T.texture,E=n.get(T),lt=n.get(v);T.addEventListener("dispose",Y),F(T);let nt=T.textures,mt=T.isWebGLCubeRenderTarget===!0,_t=nt.length>1;if(_t||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=v.version,o.memory.textures++),mt){E.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0){E.__webglFramebuffer[Q]=[];for(let j=0;j<v.mipmaps.length;j++)E.__webglFramebuffer[Q][j]=i.createFramebuffer()}else E.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(v.mipmaps.length>0){E.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)E.__webglFramebuffer[Q]=i.createFramebuffer()}else E.__webglFramebuffer=i.createFramebuffer();if(_t)for(let Q=0,j=nt.length;Q<j;Q++){let dt=n.get(nt[Q]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&vt(T)===!1){E.__webglMultisampledFramebuffer=i.createFramebuffer(),E.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,E.__webglMultisampledFramebuffer);for(let Q=0;Q<nt.length;Q++){let j=nt[Q];E.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,E.__webglColorRenderbuffer[Q]);let dt=r.convert(j.format,j.colorSpace),It=r.convert(j.type),P=M(j.internalFormat,dt,It,j.normalized,j.colorSpace,T.isXRRenderTarget===!0),$=be(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,P,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,E.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(E.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(E.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)le(E.__webglFramebuffer[Q][j],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else le(E.__webglFramebuffer[Q],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);C(v)?R(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let Q=0,j=nt.length;Q<j;Q++){let dt=nt[Q],It=n.get(dt),P=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(P=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,It.__webglTexture),Zt(P,dt),le(E.__webglFramebuffer,T,dt,i.COLOR_ATTACHMENT0+Q,P,0),C(dt)&&R(P)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Q=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,lt.__webglTexture),Zt(Q,v),v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)le(E.__webglFramebuffer[j],T,v,i.COLOR_ATTACHMENT0,Q,j);else le(E.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,Q,0);C(v)?R(Q):v.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&ln(T)}function N(T){let v=T.textures;for(let E=0,lt=v.length;E<lt;E++){let nt=v[E];if(C(nt)&&nt.mipmapsAutoUpdate===!0){let mt=A(T),_t=n.get(nt).__webglTexture;e.bindTexture(mt,_t),R(mt),e.unbindTexture()}}}let fn=[];function pe(T){if(T.samples>0){if(vt(T)===!1){let v=T.textures,E=T.width,lt=T.height,nt=i.COLOR_BUFFER_BIT,mt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(T),Q=v.length>1;if(Q)for(let dt=0;dt<v.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let dt=0;dt<v.length;dt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);let It=n.get(v[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,E,lt,0,0,E,lt,nt,i.NEAREST),l===!0&&(fn.length=0,fn.push(i.COLOR_ATTACHMENT0+dt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&fn.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let dt=0;dt<v.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);let It=n.get(v[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function be(T){return Math.min(s.maxSamples,T.samples)}function vt(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Pe(T){let v=o.render.frame;u.get(T)!==v&&(u.set(T,v),T.update())}function Gt(T,v){let E=T.colorSpace,lt=T.format,nt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||E!==ts&&E!==Si&&(ue.getTransfer(E)===ge?(lt!==Wn||nt!==bn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",E)),v}function Jt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=st,this.getTextureUnits=Et,this.setTextureUnits=bt,this.setTexture2D=rt,this.setTexture2DArray=wt,this.setTexture3D=Rt,this.setTextureCube=pt,this.rebindTextures=tn,this.setupRenderTarget=en,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=ln,this.setupFrameBufferTexture=le,this.useMultisampledRTT=vt,this.dispose=Z}function a1(i,t){function e(n,s=Si){let r,o=ue.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bl)return i.BYTE;if(n===kl)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===He)return i.HALF_FLOAT;if(n===Gl)return i.ALPHA;if(n===Vl)return i.RGB;if(n===Wn)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===Wl)return i.RED;if(n===Zo)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===Jo)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===wr||n===Tr||n===Er||n===Ar)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ko||n===Qo||n===jo||n===ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ea||n===na||n===ia||n===sa||n===ra||n===Rr||n===oa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ea||n===na)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ia)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sa)return r.COMPRESSED_R11_EAC;if(n===ra)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rr)return r.COMPRESSED_RG11_EAC;if(n===oa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ks||n===aa||n===la||n===ca||n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===xa||n===_a||n===va)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ks)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===aa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===la)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ca)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ha)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ua)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===da)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ma)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ga)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_a)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===va)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ya||n===Ma||n===ba)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ya)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ba)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sa||n===wa||n===Cr||n===Ta)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ta)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c1=`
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

}`,uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:l1,fragmentShader:c1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new je(new mr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fc=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,m=null,f=null,g=null,x=null,S=typeof XRWebGLBinding<"u",d=new uc,p={},w=e.getContextAttributes(),C=null,R=null,A=[],M=[],h=new Wt,b=null,F=null,U=new on;U.viewport=new Ee;let z=new on;z.viewport=new Ee;let Y=[U,z],O=new Vo,W=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let rt=A[L];return rt===void 0&&(rt=new Is,A[L]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(L){let rt=A[L];return rt===void 0&&(rt=new Is,A[L]=rt),rt.getGripSpace()},this.getHand=function(L){let rt=A[L];return rt===void 0&&(rt=new Is,A[L]=rt),rt.getHandSpace()};function et(L){let rt=M.indexOf(L.inputSource);if(rt===-1)return;let wt=A[rt];wt!==void 0&&(wt.update(L.inputSource,L.frame,c||o),wt.dispatchEvent({type:L.type,data:L.inputSource}))}function X(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",tt);for(let L=0;L<A.length;L++){let rt=M[L];rt!==null&&(M[L]=null,A[L].disconnect(rt))}W=null,Z=null,d.reset();for(let L in p)delete p[L];if(t.setRenderTarget(C),g=null,f=null,m=null,s=null,R=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(h.width,h.height,!1),F!==null){let L=F.camera;L.fov=F.fov,L.zoom=F.zoom,L.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return m===null&&S&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",X),s.addEventListener("inputsourceschange",tt),w.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(h),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Rt=null,pt=null;w.depth&&(pt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=w.stencil?ri:ni,Rt=w.stencil?ss:Vn);let zt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),R=new Be(f.textureWidth,f.textureHeight,{format:Wn,type:bn,depthTexture:new yi(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),R=new Be(g.framebufferWidth,g.framebufferHeight,{format:Wn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function tt(L){for(let rt=0;rt<L.removed.length;rt++){let wt=L.removed[rt],Rt=M.indexOf(wt);Rt>=0&&(M[Rt]=null,A[Rt].disconnect(wt))}for(let rt=0;rt<L.added.length;rt++){let wt=L.added[rt],Rt=M.indexOf(wt);if(Rt===-1){for(let zt=0;zt<A.length;zt++)if(zt>=M.length){M.push(wt),Rt=zt;break}else if(M[zt]===null){M[zt]=wt,Rt=zt;break}if(Rt===-1)break}let pt=A[Rt];pt&&pt.connect(wt)}}function K(L,rt){rt===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(rt.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let rt=L.near,wt=L.far;d.texture!==null&&(d.depthNear>0&&(rt=d.depthNear),d.depthFar>0&&(wt=d.depthFar)),O.near=z.near=U.near=rt,O.far=z.far=U.far=wt,(W!==O.near||Z!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),W=O.near,Z=O.far),O.layers.mask=L.layers.mask|6,U.layers.mask=O.layers.mask&-5,z.layers.mask=O.layers.mask&-3;let Rt=L.parent,pt=O.cameras;K(O,Rt);for(let zt=0;zt<pt.length;zt++)K(pt[zt],Rt);O.projectionMatrix.copy(U.projectionMatrix),O.projectionMatrixInverse.copy(U.projectionMatrixInverse),F===null&&L.isPerspectiveCamera&&(F={camera:L,fov:L.fov,zoom:L.zoom}),st(L,O,Rt)};function st(L,rt,wt){wt===null?L.matrix.copy(rt.matrixWorld):(L.matrix.copy(wt.matrixWorld),L.matrix.invert(),L.matrix.multiply(rt.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(rt.projectionMatrix),L.projectionMatrixInverse.copy(rt.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=wo*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(L){l=L,f!==null&&(f.fixedFoveation=L),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=L)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(O)},this.getCameraTexture=function(L){return p[L]};let Et=null;function bt(L,rt){if(u=rt.getViewerPose(c||o),x=rt,u!==null){let wt=u.views;g!==null&&(t.setRenderTargetFramebuffer(R,g.framebuffer),t.setRenderTarget(R));let Rt=!1;wt.length!==O.cameras.length&&(O.cameras.length=0,Rt=!0);for(let Ot=0;Ot<wt.length;Ot++){let Zt=wt[Ot],me=null;if(g!==null)me=g.getViewport(Zt);else{let Re=m.getViewSubImage(f,Zt);me=Re.viewport,Ot===0&&(t.setRenderTargetTextures(R,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(R))}let ie=Y[Ot];ie===void 0&&(ie=new on,ie.layers.enable(Ot),ie.viewport=new Ee,Y[Ot]=ie),ie.matrix.fromArray(Zt.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Zt.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(me.x,me.y,me.width,me.height),Ot===0&&(O.matrix.copy(ie.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Rt===!0&&O.cameras.push(ie)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){m=n.getBinding();let Ot=m.getDepthInformation(wt[0]);Ot&&Ot.isValid&&Ot.texture&&d.init(Ot,s.renderState)}if(pt&&pt.includes("camera-access")&&S){t.state.unbindTexture(),m=n.getBinding();for(let Ot=0;Ot<wt.length;Ot++){let Zt=wt[Ot].camera;if(Zt){let me=p[Zt];me||(me=new pr,p[Zt]=me);let ie=m.getCameraImage(Zt);me.sourceTexture=ie}}}}for(let wt=0;wt<A.length;wt++){let Rt=M[wt],pt=A[wt];Rt!==null&&pt!==void 0&&pt.update(Rt,rt,c||o)}Et&&Et(L,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),x=null}let ee=new au;ee.setAnimationLoop(bt),this.setAnimationLoop=function(L){Et=L},this.dispose=function(){}}},h1=new we,xu=new Qt;xu.set(-1,0,0,0,1,0,0,0,1);function u1(i,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,Ql(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,w,C,R){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),m(d,p)):p.isMeshPhongMaterial?(r(d,p),u(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),f(d,p),p.isMeshPhysicalMaterial&&g(d,p,R)):p.isMeshMatcapMaterial?(r(d,p),x(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),S(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(o(d,p),p.isLineDashedMaterial&&a(d,p)):p.isPointsMaterial?l(d,p,w,C):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===un&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===un&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let w=t.get(p),C=w.envMap,R=w.envMapRotation;C&&(d.envMap.value=C,d.envMapRotation.value.setFromMatrix4(h1.makeRotationFromEuler(R)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(xu),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function a(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,w,C){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*w,d.scale.value=C*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function u(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function m(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function g(d,p,w){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=w.texture,d.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,p){p.matcap&&(d.matcap.value=p.matcap)}function S(d,p){let w=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(w.matrixWorld),d.nearDistance.value=w.shadow.camera.near,d.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f1(i,t,e,n){let s={},r={};function o(w,C){let R=C.program;n.uniformBlockBinding(w,R,s[w.id])}function a(w,C){let R=s[w.id];R===void 0&&(x(w),R=l(w),s[w.id]=R,w.addEventListener("dispose",d));let A=C.program;n.updateUBOMapping(w,A);let M=t.render.frame;r[w.id]!==M&&(c(w),r[w.id]=M)}function l(w){let C=i.createBuffer(),R=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(w){let C=s[w.id],R=w.uniforms,A=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let M=0,h=R.length;M<h;M++){let b=R[M];if(Array.isArray(b))for(let F=0,U=b.length;F<U;F++)u(b[F],M,F,A);else u(b,M,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,C,R,A){if(f(w,C,R,A)===!0){let M=w.__offset,h=w.value;if(Array.isArray(h)){let b=0;for(let F=0;F<h.length;F++){let U=h[F],z=S(U,!0);m(U,w.__data,b),b+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else m(h,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,w.__data)}}function m(w,C,R){typeof w=="number"||typeof w=="boolean"?C[R]=w:w.isMatrix3?(C[R]=w.elements[0],C[R+1]=w.elements[1],C[R+2]=w.elements[2],C[R+3]=0,C[R+4]=w.elements[3],C[R+5]=w.elements[4],C[R+6]=w.elements[5],C[R+7]=0,C[R+8]=w.elements[6],C[R+9]=w.elements[7],C[R+10]=w.elements[8],C[R+11]=0):ArrayBuffer.isView(w)?C.set(w.subarray(0,C.length-R),R):w.toArray(C,R)}function f(w,C,R,A){let M=w.value,h=C+"_"+R;if(Array.isArray(M)){A[h]===void 0&&(A[h]=[]);let b=A[h],F=!1;for(let U=0;U<M.length;U++)g(M[U],b,U)===!0&&(F=!0);return F}return g(M,A,h)}function g(w,C,R){if(C[R]===void 0)return typeof w=="number"||typeof w=="boolean"?C[R]=w:ArrayBuffer.isView(w)?C[R]=w.slice():C[R]=w.clone(),!0;{let A=C[R];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return C[R]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(A.equals(w)===!1)return A.copy(w),!0}}return!1}function x(w){let C=w.uniforms,R=0,A=16;for(let h=0,b=C.length;h<b;h++){let F=Array.isArray(C[h])?C[h]:[C[h]];for(let U=0,z=F.length;U<z;U++){let Y=F[U],O=Array.isArray(Y.value)?Y.value:[Y.value],W=Array.isArray(C[h])||Array.isArray(Y.value),Z=R;for(let X=0,tt=O.length;X<tt;X++){let K=O[X],st=S(K,W),Et=R%A,bt=Et%st.boundary,ee=Et+bt;R+=bt,ee!==0&&A-ee<st.storage&&(R+=A-ee),X===0&&(Z=R),R+=st.storage}let et=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new et((R-Z)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=Z}}let M=R%A;return M>0&&(R+=A-M),w.__size=R,w.__cache={},this}function S(w,C){let R={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(R.boundary=4,R.storage=4):w.isVector2?(R.boundary=8,R.storage=8):w.isVector3||w.isColor?(R.boundary=16,R.storage=12):w.isVector4?(R.boundary=16,R.storage=16):w.isMatrix3?(R.boundary=16,R.storage=48):w.isMatrix4?(R.boundary=16,R.storage=64):w.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(R.boundary=16,R.storage=w.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",w),C===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function d(w){let C=w.target;C.removeEventListener("dispose",d),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:p}}var d1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function p1(){return oi===null&&(oi=new Ui(d1,16,16,Hi,He),oi.name="DFG_LUT",oi.minFilter=$e,oi.magFilter=$e,oi.wrapS=ti,oi.wrapT=ti,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var La=class{constructor(t={}){let{canvas:e=Uh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:g=bn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let S=g,d=new Set([$o,Jo,Zo]),p=new Set([bn,Vn,Bs,ss,qo,Yo]),w=new Uint32Array(4),C=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,h=[],b=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,z=!1,Y=null,O=null,W=null,Z=null;this._outputColorSpace=rn;let et=0,X=0,tt=null,K=-1,st=null,Et=new Ee,bt=new Ee,ee=null,L=new te(0),rt=0,wt=e.width,Rt=e.height,pt=1,zt=null,se=null,Ot=new Ee(0,0,wt,Rt),Zt=new Ee(0,0,wt,Rt),me=!1,ie=new ns,Re=new Ro,_e=!1,Me=!1,le=new we,Ye=new V,Ce=new Ee,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tn=!1;function en(){return tt===null?pt:1}let N=n;function fn(y,D){return e.getContext(y,D)}let pe,be,vt,Pe,Gt,Jt,T,v,E,lt,nt,mt,_t,Q,j,dt,It,P,$,at,ft,Mt,St;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),N===null){let D="webgl2";if(N=fn(D,y),N===null)throw fn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Lt()}catch(y){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Yt("WebGLRenderer: "+y.message),y}function Lt(){pe=new T0(N),pe.init(),ft=new a1(N,pe),be=new p0(N,pe,t,ft),vt=new r1(N,pe),be.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),O=N.createFramebuffer(),W=N.createFramebuffer(),Z=N.createFramebuffer(),Pe=new R0(N),Gt=new Xm,Jt=new o1(N,pe,vt,Gt,be,ft,Pe),T=new w0(U),v=new Af(N),Mt=new f0(N,v),E=new E0(N,v,Pe,Mt),lt=new P0(N,E,v,Mt,Pe),P=new C0(N,be,Jt),j=new m0(Gt),nt=new Wm(U,T,pe,be,Mt,j),mt=new u1(U,Gt),_t=new Ym,Q=new jm(pe),It=new u0(U,T,vt,lt,x,l),dt=new s1(U,lt,be),St=new f1(N,Pe,be,vt),$=new d0(N,pe,Pe),at=new A0(N,pe,Pe),Pe.programs=nt.programs,U.capabilities=be,U.extensions=pe,U.properties=Gt,U.renderLists=_t,U.shadowMap=dt,U.state=vt,U.info=Pe}S!==bn&&(F=new L0(S,e.width,e.height,a,s,r));let ot=new fc(U,N);this.xr=ot,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=pe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=pe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(y){y===void 0||y===pt||(pt=y,this.setSize(wt,Rt,!1))},this.getSize=function(y){return y.set(wt,Rt)},this.setSize=function(y,D,q=!0){if(ot.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=y,Rt=D,e.width=Math.floor(y*pt),e.height=Math.floor(D*pt),q===!0&&(e.style.width=y+"px",e.style.height=D+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(wt*pt,Rt*pt).floor()},this.setDrawingBufferSize=function(y,D,q){wt=y,Rt=D,pt=q,e.width=Math.floor(y*q),e.height=Math.floor(D*q),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(S===bn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(Et)},this.getViewport=function(y){return y.copy(Ot)},this.setViewport=function(y,D,q,H){y.isVector4?Ot.set(y.x,y.y,y.z,y.w):Ot.set(y,D,q,H),vt.viewport(Et.copy(Ot).multiplyScalar(en()).round())},this.getScissor=function(y){return y.copy(Zt)},this.setScissor=function(y,D,q,H){y.isVector4?Zt.set(y.x,y.y,y.z,y.w):Zt.set(y,D,q,H),vt.scissor(bt.copy(Zt).multiplyScalar(en()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(y){vt.setScissorTest(me=y)},this.setOpaqueSort=function(y){zt=y},this.setTransparentSort=function(y){se=y},this.getClearColor=function(y){return y.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,q=!0){let H=0;if(y){let G=!1;if(tt!==null){let yt=tt.texture.format;G=d.has(yt)}if(G){let yt=tt.texture.type,Ft=p.has(yt),xt=It.getClearColor(),At=It.getClearAlpha(),Vt=xt.r,Xt=xt.g,ae=xt.b;Ft?(w[0]=Vt,w[1]=Xt,w[2]=ae,w[3]=At,N.clearBufferuiv(N.COLOR,0,w)):(C[0]=Vt,C[1]=Xt,C[2]=ae,C[3]=At,N.clearBufferiv(N.COLOR,0,C))}else H|=N.COLOR_BUFFER_BIT}D&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),Y=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),F!==null&&F.dispose(),It.dispose(),_t.dispose(),Q.dispose(),Jt.dispose(),Gt.dispose(),T.dispose(),lt.dispose(),E.dispose(),Mt.dispose(),St.dispose(),nt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Ys),ot.removeEventListener("sessionend",_n),Ze.stop()};function Ht(y){y.preventDefault(),$l("WebGLRenderer: Context Lost."),z=!0}function Bt(){$l("WebGLRenderer: Context Restored."),z=!1;let y=Pe.autoReset,D=dt.enabled,q=dt.autoUpdate,H=dt.needsUpdate,G=dt.type;Lt(),Pe.autoReset=y,dt.enabled=D,dt.autoUpdate=q,dt.needsUpdate=H,dt.type=G}function Tt(y){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function jt(y){let D=y.target;D.removeEventListener("dispose",jt),Ie(D)}function Ie(y){dn(y),Gt.remove(y)}function dn(y){let D=Gt.get(y).programs;D!==void 0&&(D.forEach(function(q){nt.releaseProgram(q)}),(y.isShaderMaterial||y.isNodeMaterial)&&nt.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,q,H,G,yt){D===null&&(D=ln);let Ft=G.isMesh&&G.matrixWorld.determinantAffine()<0,xt=cn(y,D,q,H,G);vt.setMaterial(H,Ft);let At=q.index,Vt=1;if(H.wireframe===!0){if(At=E.getWireframeAttribute(q),At===void 0)return;Vt=2}let Xt=q.drawRange,ae=q.attributes.position,Ut=Xt.start*Vt,ne=(Xt.start+Xt.count)*Vt;yt!==null&&(Ut=Math.max(Ut,yt.start*Vt),ne=Math.min(ne,(yt.start+yt.count)*Vt)),At!==null?(Ut=Math.max(Ut,0),ne=Math.min(ne,At.count)):ae!=null&&(Ut=Math.max(Ut,0),ne=Math.min(ne,ae.count));let Se=ne-Ut;if(Se<0||Se===1/0)return;Mt.setup(G,H,xt,q,At);let xe,kt=$;if(At!==null&&(xe=v.get(At),kt=at,kt.setIndex(xe)),G.isMesh)H.wireframe===!0?(vt.setLineWidth(H.wireframeLinewidth*en()),kt.setMode(N.LINES)):kt.setMode(N.TRIANGLES);else if(G.isLine){let Ae=H.linewidth;Ae===void 0&&(Ae=1),vt.setLineWidth(Ae*en()),G.isLineSegments?kt.setMode(N.LINES):G.isLineLoop?kt.setMode(N.LINE_LOOP):kt.setMode(N.LINE_STRIP)}else G.isPoints?kt.setMode(N.POINTS):G.isSprite&&kt.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))kt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ae=G._multiDrawStarts,Dt=G._multiDrawCounts,Oe=G._multiDrawCount,de=At?v.get(At).bytesPerElement:1,Dn=Gt.get(H).currentProgram.getUniforms();for(let Ve=0;Ve<Oe;Ve++)Dn.setValue(N,"_gl_DrawID",Ve),kt.render(Ae[Ve]/de,Dt[Ve])}else if(G.isInstancedMesh)kt.renderInstances(Ut,Se,G.count);else if(q.isInstancedBufferGeometry){let Ae=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Dt=Math.min(q.instanceCount,Ae);kt.renderInstances(Ut,Se,Dt)}else kt.render(Ut,Se)};function pn(y,D,q,H){Y!==null&&y.isNodeMaterial&&Y.setObject(H,y),_e===!0&&j.setState(y,q,!1),y.transparent===!0&&y.side===Rn&&y.forceSinglePass===!1?(y.side=un,y.needsUpdate=!0,wn(y,D,H),y.side=Bi,y.needsUpdate=!0,wn(y,D,H),y.side=Rn):wn(y,D,H)}this.compile=function(y,D,q=null){q===null&&(q=y),Y!==null&&Y.renderStart(y,D,q),M=Q.get(q),M.init(D),b.push(M),q.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),y!==q&&y.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),M.setupLights(),Y!==null&&Y.updateLights(M.state.lightsArray),Me=this.localClippingEnabled,_e=j.init(this.clippingPlanes,Me),_e===!0&&j.setGlobalState(this.clippingPlanes,D),Y!==null&&dt.render(M.state.shadowsArray,q,D);let H=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let yt=G.material;if(yt)if(Array.isArray(yt))for(let Ft=0;Ft<yt.length;Ft++){let xt=yt[Ft];pn(xt,q,D,G),H.add(xt)}else pn(yt,q,D,G),H.add(yt)}),M=b.pop(),Y!==null&&Y.renderEnd(),H},this.compileAsync=function(y,D,q=null){let H=this.compile(y,D,q);return new Promise(G=>{function yt(){if(H.forEach(function(Ft){let At=Gt.get(Ft).currentProgram;(At===void 0||At.isReady())&&H.delete(Ft)}),H.size===0){G(y);return}setTimeout(yt,10)}pe.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Xi=null;function Sn(y){Xi&&Xi(y)}function Ys(){Ze.stop()}function _n(){Ze.start()}let Ze=new au;Ze.setAnimationLoop(Sn),typeof self<"u"&&Ze.setContext(self),this.setAnimationLoop=function(y){Xi=y,ot.setAnimationLoop(y),y===null?Ze.stop():Ze.start()},ot.addEventListener("sessionstart",Ys),ot.addEventListener("sessionend",_n),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;Y!==null&&Y.renderStart(y,D);let q=ot.enabled===!0&&ot.isPresenting===!0,H=F!==null&&(tt===null||q)&&F.begin(U,tt);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(D),D=ot.getCamera()),y.isScene===!0&&y.onBeforeRender(U,y,D,tt),M=Q.get(y,b.length),M.init(D),M.state.textureUnits=Jt.getTextureUnits(),b.push(M),le.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Re.setFromArrayCamera(D):ie.setFromProjectionMatrix(le,An,D.reversedDepth),Me=this.localClippingEnabled,_e=j.init(this.clippingPlanes,Me),A=_t.get(y,h.length),A.init(),h.push(A),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Ft=U.xr.getDepthSensingMesh();Ft!==null&&Zs(Ft,D,-1/0,U.sortObjects)}Zs(y,D,0,U.sortObjects),A.finish(),Y!==null&&Y.updateLights(M.state.lightsArray),U.sortObjects===!0&&A.sort(zt,se),tn=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,tn&&It.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),_e===!0&&j.beginShadows();let G=M.state.shadowsArray;if(dt.render(G,y,D),_e===!0&&j.endShadows(),(H&&F.hasRenderPass())===!1){let Ft=A.opaque,xt=A.transmissive;if(M.setupLights(),D.isArrayCamera){let At=D.cameras;if(xt.length>0)for(let Vt=0,Xt=At.length;Vt<Xt;Vt++){let ae=At[Vt];ci(Ft,xt,y,ae)}tn&&It.render(y);for(let Vt=0,Xt=At.length;Vt<Xt;Vt++){let ae=At[Vt];ls(A,y,ae,ae.viewport)}}else xt.length>0&&ci(Ft,xt,y,D),tn&&It.render(y),ls(A,y,D)}tt!==null&&X===0&&(Jt.updateMultisampleRenderTarget(tt),Jt.updateRenderTargetMipmap(tt)),H&&F.end(U),y.isScene===!0&&y.onAfterRender(U,y,D),Mt.resetDefaultState(),K=-1,st=null,b.pop(),b.length>0?(M=b[b.length-1],Jt.setTextureUnits(M.state.textureUnits),_e===!0&&j.setGlobalState(U.clippingPlanes,M.state.camera)):M=null,h.pop(),h.length>0?A=h[h.length-1]:A=null,Y!==null&&Y.renderEnd()};function Zs(y,D,q,H){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)q=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)M.pushLight(y),y.castShadow&&M.pushShadow(y);else if(y.isSprite){let Ft=D.isArrayCamera?Re:ie;if(!y.frustumCulled||y.intersectsFrustum(Ft)){H&&Ce.setFromMatrixPosition(y.matrixWorld).applyMatrix4(le);let xt=lt.update(y),At=y.material;At.visible&&A.push(y,xt,At,q,Ce.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let Ft=D.isArrayCamera?Re:ie;if(!y.frustumCulled||y.intersectsFrustum(Ft)){let xt=lt.update(y),At=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ce.copy(y.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ce.copy(xt.boundingSphere.center)),Ce.applyMatrix4(y.matrixWorld).applyMatrix4(le)),Array.isArray(At)){let Vt=xt.groups;for(let Xt=0,ae=Vt.length;Xt<ae;Xt++){let Ut=Vt[Xt],ne=At[Ut.materialIndex];ne&&ne.visible&&A.push(y,xt,ne,q,Ce.z,Ut,D)}}else At.visible&&A.push(y,xt,At,q,Ce.z,null,D)}}}let yt=y.children;for(let Ft=0,xt=yt.length;Ft<xt;Ft++)Zs(yt[Ft],D,q,H)}function ls(y,D,q,H){let{opaque:G,transmissive:yt,transparent:Ft}=y;M.setupLightsView(q),_e===!0&&j.setGlobalState(U.clippingPlanes,q),H&&vt.viewport(Et.copy(H)),G.length>0&&Ln(G,D,q),yt.length>0&&Ln(yt,D,q),Ft.length>0&&Ln(Ft,D,q),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function ci(y,D,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let Ut=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new Be(1,1,{generateMipmaps:!0,type:Ut?He:bn,minFilter:Gn,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let yt=M.state.transmissionRenderTarget[H.id],Ft=H.viewport||Et;yt.setSize(Ft.z*U.transmissionResolutionScale,Ft.w*U.transmissionResolutionScale);let xt=U.getRenderTarget(),At=U.getActiveCubeFace(),Vt=U.getActiveMipmapLevel();U.setRenderTarget(yt),U.getClearColor(L),rt=U.getClearAlpha(),rt<1&&U.setClearColor(16777215,.5),U.clear(),tn&&It.render(q);let Xt=U.toneMapping;U.toneMapping=Cn;let ae=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),_e===!0&&j.setGlobalState(U.clippingPlanes,H),Ln(y,q,H),Jt.updateMultisampleRenderTarget(yt),Jt.updateRenderTargetMipmap(yt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ne=0,Se=D.length;ne<Se;ne++){let xe=D[ne],{object:kt,geometry:Ae,material:Dt,group:Oe}=xe;if(Dt.side===Rn&&kt.layers.test(H.layers)){let de=Dt.side;Dt.side=un,Dt.needsUpdate=!0,hi(kt,q,H,Ae,Dt,Oe),Dt.side=de,Dt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Jt.updateMultisampleRenderTarget(yt),Jt.updateRenderTargetMipmap(yt))}U.setRenderTarget(xt,At,Vt),U.setClearColor(L,rt),ae!==void 0&&(H.viewport=ae),U.toneMapping=Xt}function Ln(y,D,q){let H=D.isScene===!0?D.overrideMaterial:null;for(let G=0,yt=y.length;G<yt;G++){let Ft=y[G],{object:xt,geometry:At,group:Vt}=Ft,Xt=Ft.material;Xt.allowOverride===!0&&H!==null&&(Xt=H),xt.layers.test(q.layers)&&hi(xt,D,q,At,Xt,Vt)}}function hi(y,D,q,H,G,yt){Y!==null&&G.isNodeMaterial&&Y.setObject(y,G),y.onBeforeRender(U,D,q,H,G,yt),y.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(U,D,q,H,y,yt),G.transparent===!0&&G.side===Rn&&G.forceSinglePass===!1?(G.side=un,G.needsUpdate=!0,U.renderBufferDirect(q,D,H,G,y,yt),G.side=Bi,G.needsUpdate=!0,U.renderBufferDirect(q,D,H,G,y,yt),G.side=Rn):U.renderBufferDirect(q,D,H,G,y,yt),y.onAfterRender(U,D,q,H,G,yt)}function cs(y){let D=0;for(let q of y)q.texture!==null&&D++;return D}function wn(y,D,q){D.isScene!==!0&&(D=ln);let H=Gt.get(y),G=M.state.lights,yt=M.state.shadowsArray,Ft=G.state.version,xt=nt.getParameters(y,G.state,yt,D,q,M.state.lightProbeGridArray),At=nt.getProgramCacheKey(xt),Vt=H.programs;H.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let Xt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;H.envMap=T.get(y.envMap||H.environment,Xt),H.envMapRotation=H.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Vt===void 0&&(y.addEventListener("dispose",jt),Vt=new Map,H.programs=Vt,H.programVariants=new Map);let ae=Vt.get(At);if(ae!==void 0){if(H.currentProgram===ae&&H.lightsStateVersion===Ft)return re(y,xt),ae}else xt.uniforms=nt.getUniforms(y),Y!==null&&y.isNodeMaterial&&Y.build(y,q,xt),y.onBeforeCompile(xt,U),ae=nt.acquireProgram(xt,At),Vt.set(At,ae),H.uniforms=xt.uniforms;let Ut=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ut.clippingPlanes=j.uniform),re(y,xt),H.needsLights=hs(y),H.lightsStateVersion=Ft,H.needsLights&&(Ut.ambientLightColor.value=G.state.ambient,Ut.sunLights.value=G.state.sun,Ut.sunLightShadows.value=G.state.sunShadow,Ut.directionalLights.value=G.state.directional,Ut.directionalLightShadows.value=G.state.directionalShadow,Ut.spotLights.value=G.state.spot,Ut.spotLightShadows.value=G.state.spotShadow,Ut.rectAreaLights.value=G.state.rectArea,Ut.ltc_1.value=G.state.rectAreaLTC1,Ut.ltc_2.value=G.state.rectAreaLTC2,Ut.pointLights.value=G.state.point,Ut.pointLightShadows.value=G.state.pointShadow,Ut.hemisphereLights.value=G.state.hemi,Ut.sunShadowMatrix.value=G.state.sunShadowMatrix,Ut.sunShadowCascade.value=G.state.sunShadowCascade,Ut.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ut.spotLightMatrix.value=G.state.spotLightMatrix,Ut.spotLightMap.value=G.state.spotLightMap,Ut.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=cs(M.state.lightProbeGridArray),H.currentProgram=ae,H.uniformsList=null,ae}function Ga(y,D,q,H,G){let yt=Gt.get(y),Ft=yt.currentProgram.id+","+H+","+G,xt=yt.programVariants.get(Ft);return xt===void 0?(xt=wn(y,D,q),yt.programVariants.set(Ft,xt)):(yt.currentProgram=xt,yt.uniformsList=null,yt.outputColorSpace=H,yt.toneMapping=G),xt}function Dr(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=zs.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function re(y,D){let q=Gt.get(y);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function cn(y,D,q,H,G){D.isScene!==!0&&(D=ln),Jt.resetTextureUnits();let yt=D.fog,Ft=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,xt=tt===null?U.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ue.workingColorSpace,At=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Vt=T.get(H.envMap||Ft,At),Xt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ae=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ut=!!q.morphAttributes.position,ne=!!q.morphAttributes.normal,Se=!!q.morphAttributes.color,xe=Cn;H.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(xe=U.toneMapping);let kt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ae=kt!==void 0?kt.length:0,Dt=Gt.get(H),Oe=M.state.lights;if(_e===!0&&(Me===!0||y!==st)){let qt=y===st&&H.id===K;j.setState(H,y,qt)}let de=!1,Dn=!1;H.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Oe.state.version||G.isBatchedMesh&&Dt.batching===!1||!G.isBatchedMesh&&Dt.batching===!0||G.isBatchedMesh&&Dt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Dt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Dt.instancing===!1||!G.isInstancedMesh&&Dt.instancing===!0||G.isSkinnedMesh&&Dt.skinning===!1||!G.isSkinnedMesh&&Dt.skinning===!0||G.isInstancedMesh&&Dt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Dt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Dt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Dt.instancingMorph===!1&&G.morphTexture!==null||Dt.envMap!==Vt||H.fog===!0&&Dt.fog!==yt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==j.numPlanes||Dt.numIntersection!==j.numIntersection)||Dt.vertexAlphas!==Xt||Dt.vertexTangents!==ae||Dt.morphTargets!==Ut||Dt.morphNormals!==ne||Dt.morphColors!==Se||Dt.morphTargetsCount!==Ae||Dt.numLightProbeGrids!==cs(M.state.lightProbeGridArray)?de=!0:(Dt.outputColorSpace!==xt||Dt.toneMapping!==xe)&&(Dn=!0):(de=!0,Dt.__version=H.version);let Ve=Dt.currentProgram;(de===!0||Dn===!0)&&(Ve=Dn===!0?Ga(H,D,G,xt,xe):wn(H,D,G),Y&&H.isNodeMaterial&&Y.onUpdateProgram(H,Ve,Dt));let qn=!1,Yn=!1,mn=!1,ce=Ve.getUniforms(),ke=Dt.uniforms;if(vt.useProgram(Ve.program)&&(qn=!0,Yn=!0,mn=!0),H.id!==K&&(K=H.id,Yn=!0),qn||st!==y){vt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ce.setValue(N,"projectionMatrix",y.projectionMatrix),ce.setValue(N,"viewMatrix",y.matrixWorldInverse);let Le=ce.map.cameraPosition;Le!==void 0&&Le.setValue(N,Ye.setFromMatrixPosition(y.matrixWorld)),be.logarithmicDepthBuffer&&ce.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ce.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),st!==y&&(st=y,Yn=!0,mn=!0)}if(Dt.needsLights&&(Oe.state.sunShadowMap.length>0&&ce.setValue(N,"sunShadowMap",Oe.state.sunShadowMap,Jt),Oe.state.directionalShadowMap.length>0&&ce.setValue(N,"directionalShadowMap",Oe.state.directionalShadowMap,Jt),Oe.state.spotShadowMap.length>0&&ce.setValue(N,"spotShadowMap",Oe.state.spotShadowMap,Jt),Oe.state.pointShadowMap.length>0&&ce.setValue(N,"pointShadowMap",Oe.state.pointShadowMap,Jt)),G.isSkinnedMesh){ce.setOptional(N,G,"bindMatrix"),ce.setOptional(N,G,"bindMatrixInverse");let qt=G.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),ce.setValue(N,"boneTexture",qt.boneTexture,Jt))}G.isBatchedMesh&&(ce.setOptional(N,G,"batchingTexture"),ce.setValue(N,"batchingTexture",G._matricesTexture,Jt),ce.setOptional(N,G,"batchingIdTexture"),ce.setValue(N,"batchingIdTexture",G._indirectTexture,Jt),ce.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&ce.setValue(N,"batchingColorTexture",G._colorsTexture,Jt));let Je=q.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&P.update(G,q,Ve),(Yn||Dt.receiveShadow!==G.receiveShadow)&&(Dt.receiveShadow=G.receiveShadow,ce.setValue(N,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(ke.envMapIntensity.value=D.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=p1()),Yn){if(ce.setValue(N,"toneMappingExposure",U.toneMappingExposure),Dt.needsLights&&Un(ke,mn),yt&&H.fog===!0&&mt.refreshFogUniforms(ke,yt),mt.refreshMaterialUniforms(ke,H,pt,Rt,M.state.transmissionRenderTarget[y.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let qt=R,Le=0;for(let gn of M.state.lightProbeGridArray)gn.texture!==null&&(qt.textures[Le]=gn.texture,qt.min[Le]=gn.boundingBox.min,qt.max[Le]=gn.boundingBox.max,qt.resolution[Le]=gn.resolution,qt.intensity[Le]=gn.intensity,Le++);for(let gn in qt)qt[gn].length=Le;ke.probesSH.value=qt.textures,ke.probesMin.value=qt.min,ke.probesMax.value=qt.max,ke.probesResolution.value=qt.resolution,ke.probesIntensity.value=qt.intensity}zs.upload(N,Dr(Dt),ke,Jt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(zs.upload(N,Dr(Dt),ke,Jt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ce.setValue(N,"center",G.center),ce.setValue(N,"modelViewMatrix",G.modelViewMatrix),ce.setValue(N,"normalMatrix",G.normalMatrix),ce.setValue(N,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let qt=H.uniformsGroups;for(let Le=0,gn=qt.length;Le<gn;Le++){let us=qt[Le];St.update(us,Ve),St.bind(us,Ve)}}return Ve}function Un(y,D){y.ambientLightColor.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function hs(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(y,D,q){let H=Gt.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Gt.get(y.texture).__webglTexture=D,Gt.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let q=Gt.get(y);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,q=0){tt=y,et=D,X=q;let H=null,G=!1,yt=!1;if(y){let xt=Gt.get(y);if(xt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(N.FRAMEBUFFER,xt.__webglFramebuffer),Et.copy(y.viewport),bt.copy(y.scissor),ee=y.scissorTest,vt.viewport(Et),vt.scissor(bt),vt.setScissorTest(ee),K=-1;return}else if(xt.__webglFramebuffer===void 0)Jt.setupRenderTarget(y);else if(xt.__hasExternalTextures)Jt.rebindTextures(y,Gt.get(y.texture).__webglTexture,Gt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Xt=y.depthTexture;if(xt.__boundDepthTexture!==Xt){if(Xt!==null&&Gt.has(Xt)&&(y.width!==Xt.image.width||y.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(y)}}let At=y.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(yt=!0);let Vt=Gt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Vt[D])?H=Vt[D][q]:H=Vt[D],G=!0):y.samples>0&&Jt.useMultisampledRTT(y)===!1?H=Gt.get(y).__webglMultisampledFramebuffer:Array.isArray(Vt)?H=Vt[q]:H=Vt,Et.copy(y.viewport),bt.copy(y.scissor),ee=y.scissorTest}else Et.copy(Ot).multiplyScalar(pt).round(),bt.copy(Zt).multiplyScalar(pt).round(),ee=me;if(q!==0&&(H=O),vt.bindFramebuffer(N.FRAMEBUFFER,H)&&vt.drawBuffers(y,H),vt.viewport(Et),vt.scissor(bt),vt.setScissorTest(ee),G){let xt=Gt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,xt.__webglTexture,q)}else if(yt){let xt=D;for(let At=0;At<y.textures.length;At++){let Vt=Gt.get(y.textures[At]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+At,Vt.__webglTexture,q,xt)}}else if(y!==null&&q!==0){let xt=Gt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xt.__webglTexture,q)}K=-1};function Tn(y){let D=Gt.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=be.textureFormatReadable(y.format),D.__typeReadable=be.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,q,H,G,yt,Ft,xt=0){if(!(y&&y.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Gt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ft!==void 0&&(At=At[Ft]),Array.isArray(At)&&(At=At[0]),At){let Vt=vt.getBoundFramebuffer(N.READ_FRAMEBUFFER);vt.bindFramebuffer(N.READ_FRAMEBUFFER,At);try{let Xt=y.textures[xt],ae=Xt.format,Ut=Xt.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+xt);let ne=Tn(Xt);if(ne.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-H&&q>=0&&q<=y.height-G&&N.readPixels(D,q,H,G,ft.convert(ae),ft.convert(Ut),yt)}finally{vt.bindFramebuffer(N.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(y,D,q,H,G,yt,Ft,xt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Gt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ft!==void 0&&(At=At[Ft]),Array.isArray(At)&&(At=At[0]),At)if(D>=0&&D<=y.width-H&&q>=0&&q<=y.height-G){let Vt=vt.getBoundFramebuffer(N.READ_FRAMEBUFFER);vt.bindFramebuffer(N.READ_FRAMEBUFFER,At);let Xt=y.textures[xt],ae=Xt.format,Ut=Xt.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+xt);let ne=Tn(Xt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Se),N.bufferData(N.PIXEL_PACK_BUFFER,yt.byteLength,N.STREAM_READ),N.readPixels(D,q,H,G,ft.convert(ae),ft.convert(Ut),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(N.READ_FRAMEBUFFER,Vt);let xe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Nh(N,xe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Se),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,yt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Se),N.deleteSync(xe),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,q=0){let H=Math.pow(2,-q),G=Math.floor(y.image.width*H),yt=Math.floor(y.image.height*H),Ft=D!==null?D.x:0,xt=D!==null?D.y:0;Jt.setTexture2D(y,0),vt.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,Ft,xt,G,yt),vt.unbindTexture()},this.copyTextureToTexture=function(y,D,q=null,H=null,G=0,yt=0){let Ft,xt,At,Vt,Xt,ae,Ut,ne,Se,xe=y.isCompressedTexture?y.mipmaps[yt]:y.image;if(q!==null)Ft=q.max.x-q.min.x,xt=q.max.y-q.min.y,At=q.isBox3?q.max.z-q.min.z:1,Vt=q.min.x,Xt=q.min.y,ae=q.isBox3?q.min.z:0;else{let ce=Math.pow(2,-G);Ft=Math.floor(y.width*ce),xt=Math.floor(y.height*ce),y.isDataArrayTexture?At=xe.depth:y.isData3DTexture?At=Math.floor(xe.depth*ce):At=1,Vt=0,Xt=0,ae=0}H!==null?(Ut=H.x,ne=H.y,Se=H.z):(Ut=0,ne=0,Se=0);let kt=ft.convert(D.format),Ae=ft.convert(D.type),Dt;D.isData3DTexture?(Jt.setTexture3D(D,0),Dt=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Jt.setTexture2DArray(D,0),Dt=N.TEXTURE_2D_ARRAY):(Jt.setTexture2D(D,0),Dt=N.TEXTURE_2D),vt.activeTexture(N.TEXTURE0),vt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),vt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),vt.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let Oe=vt.getParameter(N.UNPACK_ROW_LENGTH),de=vt.getParameter(N.UNPACK_IMAGE_HEIGHT),Dn=vt.getParameter(N.UNPACK_SKIP_PIXELS),Ve=vt.getParameter(N.UNPACK_SKIP_ROWS),qn=vt.getParameter(N.UNPACK_SKIP_IMAGES);vt.pixelStorei(N.UNPACK_ROW_LENGTH,xe.width),vt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xe.height),vt.pixelStorei(N.UNPACK_SKIP_PIXELS,Vt),vt.pixelStorei(N.UNPACK_SKIP_ROWS,Xt),vt.pixelStorei(N.UNPACK_SKIP_IMAGES,ae);let Yn=y.isDataArrayTexture||y.isData3DTexture,mn=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let ce=Gt.get(y),ke=Gt.get(D),Je=Gt.get(ce.__renderTarget),qt=Gt.get(ke.__renderTarget);vt.bindFramebuffer(N.READ_FRAMEBUFFER,Je.__webglFramebuffer),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Le=0;Le<At;Le++)Yn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.get(y).__webglTexture,G,ae+Le),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.get(D).__webglTexture,yt,Se+Le)),N.blitFramebuffer(Vt,Xt,Vt+Ft,Xt+xt,Ut,ne,Ut+Ft,ne+xt,N.DEPTH_BUFFER_BIT,N.NEAREST);vt.bindFramebuffer(N.READ_FRAMEBUFFER,null),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||Gt.has(y)){let ce=Gt.get(y),ke=Gt.get(D);vt.bindFramebuffer(N.READ_FRAMEBUFFER,W),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Z);for(let Je=0;Je<At;Je++)Yn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ce.__webglTexture,G,ae+Je):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ce.__webglTexture,G),mn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.__webglTexture,yt,Se+Je):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ke.__webglTexture,yt),G!==0?N.blitFramebuffer(Vt,Xt,Vt+Ft,Xt+xt,Ut,ne,Ut+Ft,ne+xt,N.COLOR_BUFFER_BIT,N.NEAREST):mn?N.copyTexSubImage3D(Dt,yt,Ut,ne,Se+Je,Vt,Xt,Ft,xt):N.copyTexSubImage2D(Dt,yt,Ut,ne,Vt,Xt,Ft,xt);vt.bindFramebuffer(N.READ_FRAMEBUFFER,null),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else mn?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(Dt,yt,Ut,ne,Se,Ft,xt,At,kt,Ae,xe.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(Dt,yt,Ut,ne,Se,xe.width,xe.height,At,kt,xe.data):N.texSubImage3D(Dt,yt,Ut,ne,Se,Ft,xt,At,kt,Ae,xe):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,yt,Ut,ne,Ft,xt,kt,Ae,xe.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,yt,Ut,ne,xe.width,xe.height,kt,xe.data):N.texSubImage2D(N.TEXTURE_2D,yt,Ut,ne,Ft,xt,kt,Ae,xe);vt.pixelStorei(N.UNPACK_ROW_LENGTH,Oe),vt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,de),vt.pixelStorei(N.UNPACK_SKIP_PIXELS,Dn),vt.pixelStorei(N.UNPACK_SKIP_ROWS,Ve),vt.pixelStorei(N.UNPACK_SKIP_IMAGES,qn),yt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&N.generateMipmap(Dt),vt.unbindTexture()},this.initRenderTarget=function(y){Gt.get(y).__webglFramebuffer===void 0&&Jt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Jt.setTextureCube(y,0):y.isData3DTexture?Jt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Jt.setTexture2DArray(y,0):Jt.setTexture2D(y,0),vt.unbindTexture()},this.resetState=function(){et=0,X=0,tt=null,vt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Vs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},g1=new Ns(-1,1,1,-1,0,1),dc=class extends Qe{constructor(){super(),this.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ze([0,2,0,0,2,0],2))}},x1=new dc,Ws=class{constructor(t){this._mesh=new je(x1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,g1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Xs=class extends Xn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ne?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=os.clone(t.uniforms),this.material=new Ne({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ws(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ur=class extends Xn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Na=class extends Xn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Fa=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Wt);this._width=n.width,this._height=n.height,e=new Be(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:He}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xs(Vs),this.copyPass.material.blending=Mi,this.timer=new vr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ur!==void 0&&(o instanceof Ur?n=!0:o instanceof Na&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Oa=class extends Xn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new te}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var _u={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var qs=class i extends Xn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Wt(t.x,t.y):new Wt(256,256),this.clearColor=new te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Be(r,o,{type:He,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let m=new Be(r,o,{type:He,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+u,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let f=new Be(r,o,{type:He,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=_u;this.highPassUniforms=os.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ne({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Wt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=os.clone(Vs.uniforms),this.blendMaterial=new Ne({uniforms:this.copyUniforms,vertexShader:Vs.vertexShader,fragmentShader:Vs.fragmentShader,premultipliedAlpha:!0,blending:ki,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new te,this._oldClearAlpha=1,this._basic=new Us,this._fsQuad=new Ws(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Wt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Ne({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Wt(.5,.5)},direction:{value:new Wt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ne({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};qs.BlurDirectionX=new Wt(1,0);qs.BlurDirectionY=new Wt(0,1);var vu={gridRW:{s:.5,b:.2},atrW:{s:.5},atrB:{s:[.36,1],b:.2},roseG:{s:1,e:1.25,b:0},doorN:{s:1,r:.5,b:.4},woodB:{s:.9,r:.5,b:.3},lunW:{s:1,b:.4},friN:{s:[.42,1],b:.2},bndO:{s:1,b:.2},blueN:{s:1,b:.3},soffE:{s:1},lidO:{s:1,b:.4},lidL:{s:1,b:.4},lidR:{s:1,b:.4},lidA:{s:1,b:.4},lidM:{s:1,b:.4},jcStone:{s:1,b:.4},jcPlate:{s:1,r:.95,b:.02},plL:{s:1,r:.95,b:.02},plR:{s:1,r:.95,b:.02},plA:{s:1,r:.95,b:.02},plM:{s:1,r:.95,b:.02},copp:{s:1,r:.35,b:.2},urnF:{s:1,r:.35,b:.3},frS:{s:1,b:.3},nmA:{s:1,b:.3},nmB:{s:1,b:.3},nmC:{s:1,b:.3},nmD:{s:1,b:.3},borM:{s:1,b:.2},borR:{s:1,b:.2},pewW:{s:.9,r:.45,b:.25},floorO:{s:.42,r:.26,f:.4,b:.2},dadoNi:{s:.9,b:.2},dadoJo:{s:.98,b:.35},habit:{s:1.4,b:.6},parch:{s:1,b:.2},lampA:{s:1,e:.55},vase:{s:1,r:.25,b:.2},rustR:{s:.46,b:2.6},vaultC:{s:.46,b:2.1},corR:{s:.8,r:.6,b:.5},cove:{s:1,e:3.2},rockB:{s:1,b:2},salm:{s:.55,r:.26,f:.36,b:.15},carp:{s:1,b:.8},clothG:{s:1,b:.4},floorT:{s:.4,r:.3,f:.34,b:.4},drapeU:{s:1,b:.5},podU:{s:1},entU:{s:1,b:.5},colT:{s:1},ribS:{s:[.6,1]},soffU:{s:1},bandV:{s:[.55,1]},sawU:{s:[1.1,1]},ringU:{s:[1.1,1]},friezeU:{s:[.3,1]},lostU:{s:.3,b:.6},floorN:{s:.5,r:.24,f:.3,b:.2},floorP:{s:1,r:.24,f:.26,b:.2},twist:{s:[.8,.8],b:.8},redU:{s:.6},vest:{s:1,r:.12,b:.1},rope:{s:2},ribF1:{s:[.42,1]},ribF2:{s:[.42,1]},ribF3:{s:[.42,1]},archF:{s:[.45,1]},stoneN:{s:.36,b:.8},plasterN:{s:.4,b:.7},cantP:{s:[.6,.62],r:.45,b:.4},starD:{s:.45,r:.42,b:.4},bandM:{s:[1.6,2],r:.6},bandB:{s:.7},floorK:{s:.4,r:.28,f:.4,b:.25},dadoK:{s:[.42,.57],r:.4,b:.4},scal:{s:[.9,1]},checkB:{s:[.8,1.66]},checkS:{s:.6,r:.42,b:.4},porph:{s:1.2,r:.5,b:.3},frameM:{s:[1,.6]},terra:{s:.8,b:.4},cantF:{s:1,r:.45,b:.5},altA:{s:1,r:.4,b:.5},choirD:{s:1,r:.5},vstripe:{s:[.75,1],b:1.1},lace:{s:1},honey:{s:.8,r:.5},floorM:{s:.4,r:.3,f:.4,b:.3},lampB:{s:1,e:1.7},lampG:{s:2,e:.7},lampR:{s:1,e:1.2},grate:{s:2,r:.5},rock:{s:1.4,b:2.4},bouq:{s:1},stoneR:{s:.42,b:1.5},brickV:{s:.46,b:1.5},pinkM:{s:.7,r:.4,b:.3},greyM:{s:.7,r:.45,b:.3},ochre:{s:.6},stall:{s:1,r:.5,b:.6},shell:{s:1,r:.5},altF:{s:1,r:.4,b:.4},altB:{s:1,r:.4,b:.4},riser:{s:[1.55,5.9],r:.4},tond:{s:1},blueF:{s:1},floorG:{s:.32,r:.24,f:.42,b:.2},starU:{s:.42},starL:{s:.3,b:.2},goldU:{s:.5},ribU:{s:[.5,1]},ribL:{s:[.42,1]},plaster:{s:.62},plasterL:{s:.62},drape:{s:.95},cornice:{s:[.55,1.4]},vouss:{s:.5,b:1.4},floorU:{s:.3,r:.22,f:.5,b:.25},floorL:{s:.286,r:.3,f:.36,b:.15},floorF:{s:.8,r:.32,f:.3,b:.15},ribZ:{s:[.6,1],b:.2},ribC:{s:[1,1],b:.2},keyG:{s:[.52,1],b:.2},ribD:{s:[.33,1],b:.2},goldW:{s:1.1,b:.2},whiteP:{s:.5,b:.2},glassP:{s:.6,r:.2,e:.55},floorC:{s:.36,r:.28,f:.42,b:.4},stoneC:{s:.42,b:1.2},stoneP:{s:.55,b:.8},stoneW:{s:.6,b:.3,r:.6},tomb:{s:.7,b:2},wood:{s:.9,r:.5,b:.3},woodD:{s:.9,r:.55,b:.3},iron:{s:2,r:.45},brass:{s:2,r:.25,m:1},marble:{s:.6,r:.25},cosmati:{s:1.3,r:.4},"img:coP":{s:1,r:1,b:.3},"img:coQ":{s:1,r:1,b:.2},"img:coK":{s:1,r:.9,b:.5},hchv:{s:1,b:.12},hrng:{s:1,b:.12},hlf:{s:1,b:.12},hkey:{s:1,b:.12},hlac:{s:1,b:.12},hdsc:{s:1,b:.12},hbrd:{s:1,b:.12},hscr:{s:1,b:.12},hvr:{s:1,b:.12},hrib:{s:1,b:.12},hsky:{s:1,b:.12},rb1:{s:1,b:.12},rb2a:{s:1,b:.12},rb2b:{s:1,b:.12},rb3a:{s:1,b:.12},rb3b:{s:1,b:.12},wb1r:{s:1,b:.12},wb1l:{s:1,b:.12},wb2r:{s:1,b:.12},wb2l:{s:1,b:.12},wb3r:{s:1,b:.12},wb3l:{s:1,b:.12},wt1a:{s:1,b:.12},wt1b:{s:1,b:.12},wt2a:{s:1,b:.12},wt2b:{s:1,b:.12},wt3a:{s:1,b:.12},wt3b:{s:1,b:.12},apet:{s:1,b:.12},achv:{s:1,b:.12},alat:{s:1,b:.12},ablk:{s:1,b:.12},acre:{s:1,b:.12},acrs:{s:1,b:.12},amed:{s:1,b:.12},asta:{s:1,b:.12},aflw:{s:1,b:.12},starP:{s:.21},drapP:{s:1,b:.4},drapT:{s:1,b:.4},dmsk:{s:1},bgeP:{s:1,r:.7,b:.05},whtP:{s:1,r:.7,b:.05},redLe:{s:1,r:.4,b:.1},redGl:{s:1,r:.3,b:.05},latJo:{s:1,r:.45,b:.8},latAn:{s:1,r:.45,b:.8},lozMt:{s:1,r:.32,f:.3,b:.2},flagMt:{s:1,r:.45,b:.35},rosMt:{s:1.15,r:.35,b:.1},bronMt:{s:2,r:.4,b:.3},gldMt:{s:1.2,r:.3,b:.3},rosWd:{s:1.6,r:.4,b:.2},chkSf:{s:1,r:.35,b:.15},wlnt:{s:1,r:.45,b:.2},crmP:{s:1.4,b:.1},dadoNb:{s:.9,b:.2},plaTn:{s:.9,b:.4},alW:{s:[.8,.55],b:.5},plaV:{s:.7,b:.1},gldS:{s:1,r:.45,b:.05},briV:{s:[1.9,1.0],b:.4},alF:{s:[1.1,1.05],r:.6,b:.4},ropA:{s:6,b:.4},leafA:{s:1},opTn:{s:1,r:.4,b:.2},dadoMg:{s:[.9,.62],r:.4,b:.4},stoneV:{s:.55,b:.6,r:.6},stoneG:{s:.36,b:.8},pinkS:{s:.8,b:.4,r:.55},wallJo:{s:[.8,.4],b:.3},wallNb:{s:[.8,.4],b:.3},wallMg:{s:[.8,.4],b:.3},cloth:{s:1},red:{s:1},leaf:{s:1},lily:{s:1},candle:{s:1,e:.5},flame:{s:1,e:16},lamp:{s:1,e:4},door:{s:1,r:.7,b:.5},sky:{s:1,e:6},glass:{s:1,e:3.4},img:{s:1,b:.35}};var ve=(i,t,e,n)=>["leg"+i,{t:`${i}. ${t}`,d:n,s:`\u300C\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0DD\uC560\u300D 28\uC7A5\uBA74 \xB7 \uBCF4\uB098\uBCA4\uD22C\uB77C \u300C\uB300\uC804\uAE30\u300D ${e}`,img:"leg"+String(i).padStart(2,"0")}],Gi=Object.fromEntries([ve(1,"\uB2E8\uC21C\uD55C \uC0AC\uB78C\uC758 \uC874\uACBD","1,1","\uC544\uC2DC\uC2DC\uC758 \uD55C \uC18C\uBC15\uD55C \uC0AC\uB78C\uC740 \uAE38\uC5D0\uC11C \uC80A\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uB9CC\uB0A0 \uB54C\uB9C8\uB2E4 \uAC89\uC637\uC744 \uBC97\uC5B4 \uBC1C\uC544\uB798 \uAE54\uC558\uC2B5\uB2C8\uB2E4. \uBA38\uC9C0\uC54A\uC544 \uD070\uC77C\uC744 \uD558\uC5EC \uC628 \uC138\uC0C1 \uC2E0\uC790\uB4E4\uC758 \uC874\uACBD\uC744 \uBC1B\uC744 \uC0AC\uB78C\uC774\uB77C\uB294 \uAC83\uC785\uB2C8\uB2E4. \uB4A4\uC758 \uC2E0\uC804\uC740 \uC9C0\uAE08\uB3C4 \uC544\uC2DC\uC2DC \uAD11\uC7A5\uC5D0 \uC11C \uC788\uB294 \uBBF8\uB124\uB974\uBC14 \uC2E0\uC804\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uAE30\uB465\uC740 \uC5EC\uC12F\uC778\uB370 \uADF8\uB9BC\uC5D0\uB294 \uB2E4\uC12F\uB9CC \uC788\uC2B5\uB2C8\uB2E4."),ve(2,"\uAC00\uB09C\uD55C \uAE30\uC0AC\uC5D0\uAC8C \uB9DD\uD1A0\uB97C \uC8FC\uB2E4","1,2","\uC624\uB798 \uC553\uACE0 \uC77C\uC5B4\uB09C \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC88B\uC740 \uC637\uC744 \uCC28\uB824\uC785\uACE0 \uB098\uC130\uB2E4\uAC00, \uADC0\uC871\uC774\uC9C0\uB9CC \uBAB9\uC2DC \uAC00\uB09C\uD574\uC9C4 \uAE30\uC0AC\uB97C \uB9CC\uB098 \uC785\uB358 \uC637\uC744 \uBC97\uC5B4 \uC90D\uB2C8\uB2E4. \uBCF4\uB098\uBCA4\uD22C\uB77C\uB294 \uC774 \uD55C \uBC88\uC758 \uD589\uB3D9\uC774 \uAC00\uB09C\uD55C \uC774\uB97C \uB3D5\uACE0 \uADC0\uC871\uC758 \uBD80\uB044\uB7EC\uC6C0\uB3C4 \uB35C\uC5B4 \uC8FC\uC5C8\uB2E4\uACE0 \uD480\uC774\uD569\uB2C8\uB2E4. \uB450 \uC0B0\uBE44\uD0C8\uC774 \uB9CC\uB098\uB294 \uACF3\uC5D0 \uC131\uC778\uC758 \uBA38\uB9AC\uAC00 \uB193\uC5EC \uB208\uAE38\uC774 \uADF8\uB9AC\uB85C \uBAA8\uC785\uB2C8\uB2E4."),ve(3,"\uAD81\uC804\uC758 \uAFC8","1,3",'\uC637\uC744 \uC900 \uADF8\uB0A0 \uBC24, \uC2ED\uC790\uAC00\uB97C \uC0C8\uAE34 \uBB34\uAE30\uAC00 \uAC00\uB4DD\uD55C \uAD81\uC804\uC744 \uAFC8\uC5D0\uC11C \uBD05\uB2C8\uB2E4. \uBAA8\uB450 \uB108\uC640 \uB124 \uAE30\uC0AC\uB4E4\uC758 \uAC83\uC774\uB77C\uB294 \uB9D0\uC744 \uB4E3\uACE0, \uADF8\uB294 \uAE30\uC0AC\uB85C \uC131\uACF5\uD55C\uB2E4\uB294 \uB73B\uC73C\uB85C \uC5EC\uACA8 \uB0A8\uCABD \uC544\uD480\uB9AC\uC544\uB85C \uB5A0\uB0A9\uB2C8\uB2E4. \uADF8\uB7EC\uB098 \uC2A4\uD3F4\uB808\uD1A0\uC5D0\uC11C "\uC8FC\uC778\uACFC \uC885 \uAC00\uC6B4\uB370 \uB204\uAC00 \uB354 \uD070 \uAC83\uC744 \uC904 \uC218 \uC788\uB290\uB0D0"\uB294 \uBB3C\uC74C\uC744 \uB4E3\uACE0 \uC544\uC2DC\uC2DC\uB85C \uB3CC\uC544\uC635\uB2C8\uB2E4.'),ve(4,"\uC0B0 \uB2E4\uBBF8\uC544\uB178 \uC2ED\uC790\uAC00\uC758 \uB9D0\uC500","2,1","\uD5C8\uBB3C\uC5B4\uC838 \uAC00\uB358 \uC0B0 \uB2E4\uBBF8\uC544\uB178 \uC131\uB2F9\uC5D0 \uB4E4\uC5B4\uAC00 \uC2ED\uC790\uAC00 \uC55E\uC5D0\uC11C \uAE30\uB3C4\uD558\uB2E4\uAC00, \uAC00\uC11C \uB2F9\uC2E0\uC758 \uC9D1\uC744 \uACE0\uCE58\uB77C\uB294 \uB9D0\uC500\uC744 \uC138 \uBC88 \uB4E3\uC2B5\uB2C8\uB2E4. \uD654\uAC00\uB294 \uC9C0\uBD95\uACFC \uBCBD\uC774 \uBB34\uB108\uC9C4 \uC131\uB2F9\uC744 \uC798\uB77C \uBCF4\uC774\uB4EF \uADF8\uB824 \uC548\uC758 \uC2ED\uC790\uAC00\uC640 \uAE30\uB3C4\uD558\uB294 \uC131\uC778\uC774 \uD568\uAED8 \uBCF4\uC785\uB2C8\uB2E4. \uADF8 \uC2ED\uC790\uAC00\uB294 \uC9C0\uAE08 \uC544\uC2DC\uC2DC\uC758 \uC131\uB140 \uD074\uB77C\uB77C \uB300\uC131\uB2F9\uC5D0 \uC788\uC2B5\uB2C8\uB2E4."),ve(5,"\uC7AC\uC0B0\uC744 \uD3EC\uAE30\uD558\uB2E4","2,4",'\uC544\uBC84\uC9C0\uB294 \uB3C8\uC744 \uB418\uCC3E\uC740 \uB4A4 \uC544\uB4E4\uC744 \uC8FC\uAD50 \uC55E\uC73C\uB85C \uB370\uB824\uAC00 \uC0C1\uC18D\uB3C4 \uD3EC\uAE30\uD558\uAC8C \uD569\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC785\uC740 \uC637\uAE4C\uC9C0 \uBAA8\uB450 \uBC97\uC5B4 \uB3CC\uB824\uC8FC\uACE0, \uC774\uC81C\uBD80\uD130\uB294 "\uD558\uB298\uC5D0 \uACC4\uC2E0 \uC6B0\uB9AC \uC544\uBC84\uC9C0"\uB77C\uACE0 \uB9C8\uC74C \uB193\uACE0 \uBD80\uB97C \uC218 \uC788\uB2E4\uACE0 \uB9D0\uD569\uB2C8\uB2E4. \uC8FC\uAD50\uB294 \uC790\uAE30 \uB9DD\uD1A0\uB85C \uADF8\uB97C \uAC10\uC309\uB2C8\uB2E4. \uD654\uB09C \uC544\uBC84\uC9C0\uC758 \uBB34\uB9AC\uC640 \uC8FC\uAD50\uC758 \uBB34\uB9AC \uC0AC\uC774\uAC00 \uBE44\uC5B4 \uC788\uACE0, \uC704\uC5D0\uB294 \uD558\uB290\uB2D8\uC758 \uC190\uC774 \uBCF4\uC785\uB2C8\uB2E4.'),ve(6,"\uC778\uB178\uCCB8\uC2DC\uC624 3\uC138\uC758 \uAFC8","3,10","\uC0DD\uD65C\uC591\uC2DD\uC744 \uC778\uC900\uD574 \uB2EC\uB77C\uB294 \uCCAD\uC744 \uBC1B\uC740 \uAD50\uD669\uC740 \uB9DD\uC124\uC600\uC2B5\uB2C8\uB2E4. \uB108\uBB34 \uC0C8\uB86D\uACE0 \uC0AC\uB78C\uC774 \uC9C0\uD0A4\uAE30 \uC5B4\uB835\uB2E4\uACE0 \uBCF4\uB294 \uCD94\uAE30\uACBD\uB4E4\uC774 \uC788\uC5C8\uAE30 \uB54C\uBB38\uC785\uB2C8\uB2E4. \uAD50\uD669\uC740 \uC4F0\uB7EC\uC9C0\uB824\uB294 \uB77C\uD14C\uB77C\uB178 \uB300\uC131\uC804\uC744 \uD55C \uAC00\uB09C\uD55C \uC0AC\uB78C\uC774 \uB5A0\uBC1B\uCE58\uB294 \uAFC8\uC744 \uB5A0\uC62C\uB9AC\uACE0, \uADF8\uAC00 \uBC14\uB85C \uC774 \uC0AC\uB78C\uC774\uB77C\uACE0 \uB9D0\uD569\uB2C8\uB2E4. \uC67C\uCABD\uC758 \uC131\uC778\uC740 \uD55C \uC190\uC744 \uD5C8\uB9AC\uC5D0 \uC5B9\uACE0 \uC5B4\uAE68\uB85C \uC131\uB2F9\uC744 \uBC1B\uCE69\uB2C8\uB2E4."),ve(7,"\uC0DD\uD65C\uC591\uC2DD\uC758 \uC778\uC900","3,10","\uAFC8\uC758 \uB73B\uC744 \uAE68\uB2EC\uC740 \uAD50\uD669\uC774 \uD504\uB780\uCE58\uC2A4\uCF54\uC640 \uD615\uC81C\uB4E4\uC758 \uC0DD\uD65C\uC591\uC2DD\uC744 \uC778\uC900\uD558\uACE0, \uD68C\uAC1C\uB97C \uC124\uAD50\uD560 \uC0AC\uBA85\uC744 \uC90D\uB2C8\uB2E4. 1209\uB144 \uBB34\uB835\uC758 \uC77C\uC785\uB2C8\uB2E4. \uBB34\uB98E \uAFC7\uC740 \uD615\uC81C\uB4E4\uACFC \uAD50\uD669 \uCABD \uC0AC\uB78C\uB4E4\uC774 \uB9C8\uC8FC \uBCF4\uACE0, \uAD50\uD669\uC774 \uAC74\uB124\uB294 \uBB38\uC11C\uAC00 \uADF8 \uD55C\uAC00\uC6B4\uB370\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. 1223\uB144\uC5D0 \uD638\uB178\uB9AC\uC624 3\uC138\uAC00 \uC778\uC900\uD55C \uD68C\uCE59\uACFC\uB294 \uB2E4\uB978 \uB54C\uC758 \uC77C\uC785\uB2C8\uB2E4."),ve(8,"\uBD88\uC218\uB808\uC758 \uD658\uC2DC","4,4","\uD615\uC81C\uB4E4\uC774 \uB9AC\uBCF4\uD1A0\uB974\uD1A0\uC758 \uC6C0\uB9C9\uC5D0 \uC0B4 \uB54C, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC8FC\uC77C \uC124\uAD50\uB97C \uD558\uB7EC \uC544\uC2DC\uC2DC\uC5D0 \uAC00 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. \uD55C\uBC24\uC911\uC5D0 \uBE5B\uB098\uB294 \uBD88\uC218\uB808\uAC00 \uC6C0\uB9C9\uC5D0 \uB4E4\uC5B4\uC640 \uC138 \uBC88 \uB3CC\uC558\uACE0, \uD615\uC81C\uB4E4\uC740 \uB5A8\uC5B4\uC838 \uC788\uB294 \uC0AC\uBD80\uAC00 \uB9C8\uC74C\uC73C\uB85C \uD568\uAED8 \uC788\uC74C\uC744 \uAE68\uB2EC\uC558\uC2B5\uB2C8\uB2E4. \uC790\uB294 \uD615\uC81C\uC640 \uB180\uB77C \uAC00\uB9AC\uD0A4\uB294 \uD615\uC81C\uAC00 \uD568\uAED8 \uADF8\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4."),ve(9,"\uD558\uB298 \uC625\uC88C\uC758 \uD658\uC2DC","6,6","\uBC84\uB824\uC9C4 \uC131\uB2F9\uC5D0\uC11C \uD568\uAED8 \uAE30\uB3C4\uD558\uB358 \uD615\uC81C\uAC00 \uD558\uB298\uC5D0 \uB193\uC778 \uC5EC\uB7EC \uC625\uC88C\uB97C \uBD05\uB2C8\uB2E4. \uAC00\uC7A5 \uBE5B\uB098\uB294 \uC790\uB9AC\uB294 \uD0C0\uB77D\uD55C \uCC9C\uC0AC\uC758 \uAC83\uC774\uC5C8\uB294\uB370, \uC774\uC81C \uACB8\uC190\uD55C \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uC704\uD574 \uBE44\uC6CC \uB450\uC5C8\uB2E4\uB294 \uB9D0\uC744 \uB4E3\uC2B5\uB2C8\uB2E4. \uC548\uB0B4\uC11C\uB294 \uC774 \uD615\uC81C\uB97C \uD30C\uCE58\uD53C\uCF54\uB77C\uACE0 \uC801\uC2B5\uB2C8\uB2E4. \uB098\uC911\uC5D0 \uC790\uC2E0\uC744 \uC5B4\uB5BB\uAC8C \uC0DD\uAC01\uD558\uB290\uB0D0\uACE0 \uBB3B\uC790, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC8C4\uC778 \uAC00\uC6B4\uB370 \uAC00\uC7A5 \uD070 \uC8C4\uC778\uC774\uB77C\uACE0 \uB2F5\uD569\uB2C8\uB2E4."),ve(10,"\uC544\uB808\uCD08\uC5D0\uC11C \uB9C8\uADC0\uB4E4\uC744 \uCAD3\uC544\uB0B4\uB2E4","6,9","\uC544\uB808\uCD08\uAC00 \uD3B8\uC744 \uAC08\uB77C \uC2F8\uC6CC \uBB34\uB108\uC9C8 \uC9C0\uACBD\uC774\uC5C8\uC2B5\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC21C\uBC15\uD55C \uC2E4\uBCA0\uC2A4\uD2B8\uB85C \uD615\uC81C\uB97C \uC131\uBB38\uC73C\uB85C \uBCF4\uB0B4 \uD558\uB290\uB2D8\uC758 \uC774\uB984\uC73C\uB85C \uB9C8\uADC0\uB4E4\uC5D0\uAC8C \uB5A0\uB098\uB77C\uACE0 \uC678\uCE58\uAC8C \uD558\uACE0, \uB3C4\uC2DC\uB294 \uD3C9\uD654\uB97C \uB418\uCC3E\uC2B5\uB2C8\uB2E4. \uC2E4\uBCA0\uC2A4\uD2B8\uB85C\uAC00 \uC190\uC744 \uB4E4\uC5B4 \uBA85\uB839\uD558\uACE0, \uB4A4\uC5D0\uC11C \uC131\uC778\uC774 \uBB34\uB98E \uAFC7\uACE0 \uAE30\uB3C4\uD569\uB2C8\uB2E4. \uB9C8\uADC0\uB4E4\uC740 \uBC15\uC950 \uB0A0\uAC1C\uB97C \uB2EC\uACE0 \uC9C0\uBD95 \uC704\uB85C \uB2EC\uC544\uB0A9\uB2C8\uB2E4."),ve(11,"\uC220\uD0C4 \uC55E\uC5D0\uC11C","9,8","\uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC77C\uB8E8\uBBF8\uB098\uD1A0 \uD615\uC81C\uC640 \uD568\uAED8 \uC774\uC9D1\uD2B8\uC758 \uC220\uD0C4\uC744 \uCC3E\uC544\uAC00 \uC2E0\uC559\uC744 \uC804\uD569\uB2C8\uB2E4. \uC5B4\uB290 \uC2E0\uC559\uC774 \uCC38\uB41C\uC9C0 \uBCF4\uC774\uB3C4\uB85D \uBD88 \uC18D\uC5D0 \uB4E4\uC5B4\uAC00\uACA0\uB2E4\uACE0 \uD558\uC9C0\uB9CC, \uC220\uD0C4\uC740 \uBC31\uC131\uC758 \uBC18\uBC1C\uC744 \uAC71\uC815\uD574 \uBC1B\uC544\uB4E4\uC774\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC220\uD0C4\uC740 \uADF8\uC758 \uB9D0\uC744 \uADC0 \uAE30\uC6B8\uC5EC \uB4E3\uACE0 \uC120\uBB3C\uB3C4 \uC8FC\uC5C8\uC73C\uB098, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uBC1B\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uC67C\uCABD\uC5D0\uC11C\uB294 \uC220\uD0C4\uC758 \uC885\uAD50 \uC9C0\uB3C4\uC790\uB4E4\uC774 \uC790\uB9AC\uB97C \uD53C\uD569\uB2C8\uB2E4."),ve(12,"\uD0C8\uD63C","10,4","\uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC0AC\uB78C \uC5C6\uB294 \uACF3\uC5D0\uC11C \uBC24\uB2A6\uB3C4\uB85D \uAE30\uB3C4\uD588\uC2B5\uB2C8\uB2E4. \uD615\uC81C\uB4E4\uC740 \uADF8\uAC00 \uD314\uC744 \uC2ED\uC790\uAC00\uCC98\uB7FC \uBC8C\uB9B0 \uCC44 \uB545\uC5D0\uC11C \uB4E4\uB824 \uC62C\uB77C\uAC00 \uBE5B\uB098\uB294 \uAD6C\uB984\uC5D0 \uC2F8\uC778 \uBAA8\uC2B5\uC744 \uBCF4\uC558\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uC624\uB978\uCABD \uC704\uC5D0\uC11C \uADF8\uB9AC\uC2A4\uB3C4\uAED8\uC11C \uBAB8\uC744 \uAD7D\uD600 \uADF8\uB97C \uCD95\uBCF5\uD558\uC2ED\uB2C8\uB2E4. \uD615\uC81C\uB4E4\uC5D0\uAC8C \uB3CC\uC544\uC62C \uB54C\uBA74 \uADF8\uB294 \uAE30\uB3C4 \uC911\uC5D0 \uBC1B\uC740 \uC740\uCD1D\uC774 \uB4DC\uB7EC\uB098\uC9C0 \uC54A\uB3C4\uB85D \uC870\uC2EC\uD588\uC2B5\uB2C8\uB2E4."),ve(13,"\uADF8\uB808\uCD08\uC758 \uC131\uD0C4","10,7","\uC138\uC0C1\uC744 \uB5A0\uB098\uAE30 \uC138 \uD574 \uC804\uC778 1223\uB144, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uADF8\uB808\uCD08\uC5D0\uC11C \uC9DA\uC744 \uAE50 \uAD6C\uC720\uC5D0 \uC18C\uC640 \uB098\uADC0\uB97C \uB370\uB824\uC640 \uC131\uD0C4 \uBC24\uC744 \uC9C0\uB0C5\uB2C8\uB2E4. \uBD80\uC81C\uC600\uB358 \uADF8\uB294 \uBCF5\uC74C\uC744 \uB178\uB798\uD558\uACE0 \uC124\uAD50\uD588\uC2B5\uB2C8\uB2E4. \uC694\uD55C\uC774\uB77C\uB294 \uAE30\uC0AC\uB294 \uC131\uC778\uC774 \uC7A0\uB4E0 \uC544\uAE30\uB97C \uC548\uC544 \uAE68\uC6B0\uB294 \uAC83\uC744 \uBCF4\uC558\uB2E4\uACE0 \uC804\uD569\uB2C8\uB2E4. \uD654\uAC00\uB294 \uC7A5\uBA74\uC744 \uC131\uB2F9 \uC548\uC73C\uB85C \uC62E\uACA8, \uB4A4\uC5D0\uC11C \uBCF8 \uC2ED\uC790\uAC00\uC640 \uB3C5\uC11C\uB300, \uBB38\uAC04\uC5D0 \uBAA8\uC778 \uC5EC\uC778\uB4E4\uAE4C\uC9C0 \uADF8\uB838\uC2B5\uB2C8\uB2E4."),ve(14,"\uC0D8\uC758 \uAE30\uC801","7,12","\uBAB8\uC774 \uC57D\uD574\uC9C4 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uD55C \uB18D\uBD80\uC758 \uB098\uADC0\uB97C \uD0C0\uACE0 \uB77C \uBCA0\uB974\uB098\uB85C \uC624\uB974\uB358 \uC5EC\uB984\uB0A0, \uB18D\uBD80\uAC00 \uBAA9\uB9D0\uB77C \uC8FD\uACA0\uB2E4\uACE0 \uC678\uCE69\uB2C8\uB2E4. \uC131\uC778\uC774 \uB098\uADC0\uC5D0\uC11C \uB0B4\uB824 \uBB34\uB98E \uAFC7\uACE0 \uAE30\uB3C4\uD558\uC790 \uBC14\uC704\uC5D0\uC11C \uBB3C\uC774 \uD758\uB7EC\uB098\uC635\uB2C8\uB2E4. \uB545\uC5D0 \uC5CE\uB4DC\uB824 \uBB3C\uC744 \uB9C8\uC2DC\uB294 \uB18D\uBD80\uC758 \uBAA8\uC2B5\uC774 \uC0DD\uC0DD\uD569\uB2C8\uB2E4. \uC774 \uADF8\uB9BC\uC740 \uBB38 \uC606, \uC0C8\uB4E4\uC5D0\uAC8C \uC124\uAD50\uD558\uB294 \uC7A5\uBA74\uACFC \uC9DD\uC744 \uC774\uB8F9\uB2C8\uB2E4."),ve(15,"\uC0C8\uB4E4\uC5D0\uAC8C \uC124\uAD50\uD558\uB2E4","12,3","\uBCA0\uBC14\uB0D0 \uADFC\uCC98\uC5D0\uC11C \uC0C8 \uB5BC\uB97C \uB9CC\uB09C \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uD558\uB4EF \uC778\uC0AC\uD558\uACE0, \uAE43\uD138\uACFC \uB0A0\uAC1C\uC640 \uB9D1\uC740 \uACF5\uAE30\uB97C \uC8FC\uC2E0 \uCC3D\uC870\uC8FC\uB97C \uCC2C\uBBF8\uD558\uB77C\uACE0 \uB9D0\uD569\uB2C8\uB2E4. \uC0C8\uB4E4\uC740 \uADF8\uAC00 \uC2ED\uC790\uAC00\uB97C \uAE0B\uACE0 \uBCF4\uB0B4 \uC904 \uB54C\uAE4C\uC9C0 \uB5A0\uB098\uC9C0 \uC54A\uC558\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uBAB8\uC744 \uC219\uC778 \uC131\uC778\uACFC \uB180\uB780 \uB3D9\uB8CC, \uD070 \uB098\uBB34\uB9CC\uC73C\uB85C \uC774\uB8E8\uC5B4\uC9C4 \uACE0\uC694\uD55C \uADF8\uB9BC\uC785\uB2C8\uB2E4. \uC131\uB2F9\uC744 \uB098\uAC08 \uB54C \uB9C8\uC9C0\uB9C9\uC73C\uB85C \uB9CC\uB098\uB294 \uC790\uB9AC\uC5D0 \uC788\uC2B5\uB2C8\uB2E4."),ve(16,"\uCCBC\uB77C\uB178 \uAE30\uC0AC\uC758 \uC8FD\uC74C","11,4","\uCCBC\uB77C\uB178\uC758 \uD55C \uAE30\uC0AC\uAC00 \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uC2DD\uC0AC\uC5D0 \uCD08\uB300\uD569\uB2C8\uB2E4. \uC131\uC778\uC740 \uC870\uC6A9\uD788 \uADF8\uB97C \uBD88\uB7EC, \uC624\uB298 \uB2E4\uB978 \uC138\uC0C1\uC5D0\uC11C \uC2DD\uC0AC\uD558\uAC8C \uB420 \uD14C\uB2C8 \uBAA8\uB4E0 \uC8C4\uB97C \uACE0\uBC31\uD558\uB77C\uACE0 \uAD8C\uD569\uB2C8\uB2E4. \uAE30\uC0AC\uB294 \uACE0\uD574\uD558\uACE0 \uC9D1\uC548\uC77C\uC744 \uC815\uB9AC\uD55C \uB4A4, \uC2DD\uC0AC\uAC00 \uC2DC\uC791\uB420 \uB54C \uC228\uC744 \uAC70\uB461\uB2C8\uB2E4. \uC2DD\uD0C1\uC5D0\uC11C \uC77C\uC5B4\uC120 \uC131\uC778\uACFC \uC4F0\uB7EC\uC9C4 \uAE30\uC0AC\uC5D0\uAC8C \uBAB0\uB824\uB4DC\uB294 \uAC00\uC871\uC758 \uC2AC\uD514\uC774 \uB300\uBE44\uB429\uB2C8\uB2E4."),ve(17,"\uD638\uB178\uB9AC\uC624 3\uC138 \uC55E\uC5D0\uC11C\uC758 \uC124\uAD50","12,7","\uAD50\uD669\uACFC \uCD94\uAE30\uACBD\uB4E4 \uC55E\uC5D0 \uC120 \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC678\uC6CC \uB454 \uC124\uAD50\uB97C \uD55C\uB9C8\uB514\uB3C4 \uB5A0\uC62C\uB9AC\uC9C0 \uBABB\uD569\uB2C8\uB2E4. \uADF8 \uC77C\uC744 \uC194\uC9C1\uD788 \uB9D0\uD558\uACE0 \uC131\uB839\uAED8 \uB3C4\uC6C0\uC744 \uCCAD\uD558\uC790 \uB9D0\uC774 \uD130\uC838 \uB098\uC640 \uB4E3\uB294 \uC774\uB4E4\uC758 \uB9C8\uC74C\uC744 \uC6C0\uC9C1\uC600\uC2B5\uB2C8\uB2E4. \uD131\uC744 \uAD38 \uAD50\uD669\uACFC \uC800\uB9C8\uB2E4 \uB2E4\uB978 \uC790\uC138\uB85C \uB4E3\uB294 \uCD94\uAE30\uACBD\uB4E4\uC758 \uD45C\uC815\uC744 \uC0B4\uD3B4\uBCF4\uC138\uC694. \uB465\uADFC \uCC9C\uC7A5\uC774 \uC788\uB294 \uBC29\uC758 \uAE4A\uC774\uB3C4 \uC798 \uB098\uD0C0\uB098 \uC788\uC2B5\uB2C8\uB2E4."),ve(18,"\uC544\uB97C \uD68C\uC758\uC5D0 \uB098\uD0C0\uB098\uB2E4","4,10",'\uC544\uB97C\uC5D0\uC11C \uC5F4\uB9B0 \uD615\uC81C\uB4E4\uC758 \uD68C\uC758\uC5D0\uC11C \uC548\uD1A0\uB2C8\uC624\uAC00 \uC2ED\uC790\uAC00 \uC704\uC5D0 \uC801\uD78C "\uC720\uB2E4\uC778\uC758 \uC655 \uB098\uC790\uB81B \uC608\uC218"\uB97C \uC8FC\uC81C\uB85C \uC124\uAD50\uD569\uB2C8\uB2E4. \uADF8\uB54C \uBAA8\uB0A0\uB3C4 \uD615\uC81C\uAC00 \uBB38 \uCABD\uC5D0\uC11C, \uBA40\uB9AC \uC788\uC5B4\uC57C \uD560 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uD314\uC744 \uC2ED\uC790\uAC00\uCC98\uB7FC \uBC8C\uB9AC\uACE0 \uD615\uC81C\uB4E4\uC744 \uCD95\uBCF5\uD558\uB294 \uBAA8\uC2B5\uC744 \uBD05\uB2C8\uB2E4. \uC67C\uCABD\uC5D0 \uC120 \uC774\uAC00 \uC548\uD1A0\uB2C8\uC624\uC774\uACE0, \uAC00\uC6B4\uB370 \uBB38\uC5D0 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC788\uC2B5\uB2C8\uB2E4.'),ve(19,"\uC624\uC0C1\uC744 \uBC1B\uB2E4","13,3","1224\uB144 \uC131 \uC2ED\uC790\uAC00 \uD604\uC591 \uCD95\uC77C \uBB34\uB835, \uB77C \uBCA0\uB974\uB098\uC0B0\uC5D0\uC11C \uAE30\uB3C4\uD558\uB358 \uD504\uB780\uCE58\uC2A4\uCF54\uC5D0\uAC8C \uC5EC\uC12F \uB0A0\uAC1C\uC758 \uC138\uB77C\uD54C\uC774 \uB0B4\uB824\uC635\uB2C8\uB2E4. \uADF8 \uB0A0\uAC1C \uC0AC\uC774\uC5D0 \uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2E0 \uBD84\uC774 \uACC4\uC168\uC2B5\uB2C8\uB2E4. \uAE30\uC068\uACFC \uC2AC\uD514\uC774 \uD568\uAED8 \uCC28\uC624\uB978 \uD658\uC2DC\uAC00 \uC0AC\uB77C\uC9C4 \uB4A4, \uADF8\uC758 \uC190\uACFC \uBC1C\uACFC \uC606\uAD6C\uB9AC\uC5D0 \uC0C1\uCC98\uAC00 \uB0A8\uC558\uC2B5\uB2C8\uB2E4. \uC624\uB978\uCABD \uC544\uB798\uC758 \uD615\uC81C\uB294 \uCC45\uC744 \uC77D\uB290\uB77C \uC774 \uC77C\uC744 \uC54C\uC544\uCC28\uB9AC\uC9C0 \uBABB\uD569\uB2C8\uB2E4."),ve(20,"\uC8FD\uC74C\uACFC \uC2B9\uCC9C","14,6","1226\uB144 10\uC6D4 3\uC77C \uC800\uB141, \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uD615\uC81C\uB4E4 \uACC1\uC5D0\uC11C \uC138\uC0C1\uC744 \uB5A0\uB0A9\uB2C8\uB2E4. \uD55C \uD615\uC81C\uB294 \uADF8\uC758 \uC601\uD63C\uC774 \uBE5B\uB098\uB294 \uBCC4\uCC98\uB7FC \uD770 \uAD6C\uB984\uC5D0 \uC2E4\uB824 \uD558\uB298\uB85C \uC624\uB974\uB294 \uAC83\uC744 \uBCF4\uC558\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uADF8\uB9BC\uC740 \uC138 \uCE35\uC785\uB2C8\uB2E4. \uC544\uB798\uC5D0 \uBAB8\uC744 \uB458\uB7EC\uC2FC \uD615\uC81C\uB4E4, \uAC00\uC6B4\uB370\uC5D0 \uC7A5\uB840\uB97C \uC9C0\uB0B4\uB294 \uC774\uB4E4, \uC704\uC5D0 \uC131\uC778\uC744 \uBAA8\uC2DC\uACE0 \uC624\uB974\uB294 \uCC9C\uC0AC\uB4E4\uC774 \uC788\uC2B5\uB2C8\uB2E4."),ve(21,"\uC544\uC6B0\uAD6C\uC2A4\uD2F0\uB178 \uD615\uC81C\uC640 \uC8FC\uAD50\uC5D0\uAC8C \uB098\uD0C0\uB098\uB2E4","14,6",'\uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uB5A0\uB098\uB358 \uB54C, \uBA3C \uB0A8\uCABD\uC5D0\uC11C \uC784\uC885\uC744 \uC55E\uB450\uACE0 \uB9D0\uB3C4 \uBABB \uD558\uB358 \uC544\uC6B0\uAD6C\uC2A4\uD2F0\uB178 \uD615\uC81C\uAC00 \uAC11\uC790\uAE30 "\uC0AC\uBD80\uB2D8, \uAE30\uB2E4\uB824 \uC8FC\uC2ED\uC2DC\uC624. \uC800\uB3C4 \uD568\uAED8 \uAC00\uACA0\uC2B5\uB2C8\uB2E4" \uD558\uACE0 \uC678\uCE5C \uB4A4 \uC228\uC744 \uAC70\uB461\uB2C8\uB2E4. \uC21C\uB840 \uC911\uC774\uB358 \uC544\uC2DC\uC2DC\uC758 \uC8FC\uAD50\uB3C4 \uAC19\uC740 \uBC24 \uC131\uC778\uC744 \uBCF4\uC558\uACE0, \uB3CC\uC544\uC640 \uB54C\uB97C \uB9DE\uCD94\uC5B4 \uBCF4\uB2C8 \uC77C\uCE58\uD588\uC2B5\uB2C8\uB2E4. \uADF8\uB9BC\uC5D0\uB294 \uB450 \uC0AC\uB78C\uC774 \uD55C \uD654\uBA74\uC5D0 \uB098\uB780\uD788 \uC788\uC2B5\uB2C8\uB2E4.'),ve(22,"\uC624\uC0C1\uC744 \uD655\uC778\uD558\uB2E4","15,4","\uC131\uC778\uC758 \uBAB8\uC744 \uBCF4\uB7EC \uC628 \uC0AC\uB78C\uB4E4 \uAC00\uC6B4\uB370 \uC608\uB85C\uB2C8\uBAA8\uB77C\uB294 \uD559\uC2DD \uC788\uB294 \uAE30\uC0AC\uAC00 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. \uD1A0\uB9C8\uC2A4 \uC0AC\uB3C4\uCC98\uB7FC \uC758\uC2EC\uD558\uB358 \uADF8\uB294 \uD615\uC81C\uB4E4 \uC55E\uC5D0\uC11C \uC190\uACFC \uC606\uAD6C\uB9AC\uC758 \uC0C1\uCC98\uB97C \uC9C1\uC811 \uB9CC\uC838 \uBCF4\uACE0 \uBBFF\uAC8C \uB418\uC5C8\uACE0, \uB4A4\uC5D0 \uBCF5\uC74C\uC11C\uC5D0 \uC190\uC744 \uC5B9\uACE0 \uC99D\uC5B8\uD588\uC2B5\uB2C8\uB2E4. \uC704\uCABD \uB4E4\uBCF4\uC5D0\uB294 \uC131\uBAA8\uC790\uC640 \uC2ED\uC790\uAC00\uC640 \uB300\uCC9C\uC0AC\uC758 \uADF8\uB9BC\uC774 \uAC78\uB824 \uC788\uC5B4, \uB2F9\uC2DC \uC131\uB2F9 \uC548\uC774 \uC5B4\uB5A0\uD588\uB294\uC9C0 \uBCF4\uC5EC \uC90D\uB2C8\uB2E4."),ve(23,"\uD074\uB77C\uB77C\uC640 \uC790\uB9E4\uB4E4\uC758 \uC560\uB3C4","15,5","\uC131\uC778\uC758 \uBAB8\uC744 \uC544\uC2DC\uC2DC\uB85C \uC62E\uAE30\uB358 \uD589\uB82C\uC774 \uC0B0 \uB2E4\uBBF8\uC544\uB178\uC5D0 \uBA48\uCDA5\uB2C8\uB2E4. \uD074\uB77C\uB77C\uC640 \uC790\uB9E4\uB4E4\uC740 \uC624\uC0C1\uC774 \uC0C8\uACA8\uC9C4 \uBAB8\uC744 \uBCF4\uACE0 \uC785\uC744 \uB9DE\uCD94\uBA70 \uC791\uBCC4\uD569\uB2C8\uB2E4. \uC0AC\uB78C\uB4E4\uC740 \uB098\uBB47\uAC00\uC9C0\uC640 \uCD1B\uBD88\uC744 \uB4E4\uACE0 \uB178\uB798\uD588\uC2B5\uB2C8\uB2E4. \uC18C\uBC15\uD588\uB358 \uC0B0 \uB2E4\uBBF8\uC544\uB178\uAC00 \uADF8\uB9BC\uC5D0\uC11C\uB294 \uD654\uB824\uD55C \uB300\uB9AC\uC11D \uC131\uB2F9\uC73C\uB85C \uBC14\uB00C\uC5B4 \uC788\uACE0, \uB4A4\uC5D0\uC11C\uB294 \uD55C \uC544\uC774\uAC00 \uAC00\uC9C0\uB97C \uAEBE\uC73C\uB7EC \uB098\uBB34\uC5D0 \uC624\uB985\uB2C8\uB2E4."),ve(24,"\uC2DC\uC131","15,7","\uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uC798 \uC54C\uB358 \uADF8\uB808\uACE0\uB9AC\uC624 9\uC138 \uAD50\uD669\uC740 \uADF8\uC758 \uAE30\uC801\uB4E4\uC744 \uAE00\uB85C \uC801\uACE0 \uC99D\uC778\uC744 \uD1B5\uD574 \uC0B4\uD53C\uAC8C \uD569\uB2C8\uB2E4. \uCD94\uAE30\uACBD\uB4E4\uC774 \uBAA8\uB450 \uB3D9\uC758\uD558\uC790 1228\uB144 7\uC6D4 16\uC77C, \uC131\uC778\uC774 \uCC98\uC74C \uBB3B\uD614\uB358 \uC544\uC2DC\uC2DC\uC758 \uC131 \uC870\uB974\uC870 \uC131\uB2F9\uC5D0\uC11C \uADF8\uB97C \uC131\uC778\uC73C\uB85C \uC120\uD3EC\uD569\uB2C8\uB2E4. \uBCBD\uD654\uAC00 \uB9CE\uC774 \uB5A8\uC5B4\uC838 \uB098\uAC14\uC9C0\uB9CC, \uBAA8\uC5EC\uB4E0 \uC0AC\uB78C\uB4E4\uACFC \uC8FC\uAD50\uB4E4\uC758 \uBAA8\uC2B5\uC740 \uC544\uC9C1 \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4."),ve(25,"\uADF8\uB808\uACE0\uB9AC\uC624 9\uC138\uC758 \uAFC8","\uAE30\uC801 \uBAA8\uC74C 1,2","\uC2DC\uC131\uD558\uAE30 \uC804, \uAD50\uD669\uC758 \uB9C8\uC74C\uC5D0\uB294 \uC606\uAD6C\uB9AC \uC0C1\uCC98\uC5D0 \uB300\uD55C \uC758\uC2EC\uC774 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. \uC5B4\uB290 \uB0A0 \uBC24 \uAFC8\uC5D0 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uB098\uD0C0\uB098 \uC624\uB978\uD314\uC744 \uB4E4\uC5B4 \uC0C1\uCC98\uB97C \uBCF4\uC774\uACE0, \uD750\uB974\uB294 \uD53C\uB97C \uC720\uB9AC\uADF8\uB987\uC5D0 \uBC1B\uAC8C \uD569\uB2C8\uB2E4. \uADF8 \uB4A4 \uAD50\uD669\uC740 \uC624\uC0C1\uC744 \uAD73\uAC8C \uBBFF\uACE0, \uC758\uC2EC\uD558\uB294 \uC774\uB4E4\uC744 \uB098\uBB34\uB790\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uCE68\uB300 \uACC1\uC5D0\uB294 \uC9C0\uD0A4\uB358 \uC774\uB4E4\uC774 \uC549\uC544 \uC788\uC2B5\uB2C8\uB2E4."),ve(26,"\uB808\uB9AC\uB2E4 \uC0AC\uB78C\uC744 \uACE0\uCE58\uB2E4","\uAE30\uC801 \uBAA8\uC74C 1,5","\uCE74\uD0C8\uB8E8\uB0D0\uC758 \uB808\uB9AC\uB2E4 \uADFC\uCC98\uC5D0 \uC0B4\uB358 \uC694\uD55C\uC740 \uB2E4\uB978 \uC0AC\uB78C\uC73C\uB85C \uC798\uBABB \uBCF4\uC5EC \uCE7C\uC5D0 \uCC14\uB9BD\uB2C8\uB2E4. \uC758\uC0AC\uB4E4\uB3C4 \uD3EC\uAE30\uD588\uC9C0\uB9CC \uADF8\uB294 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC774\uB984\uC744 \uACC4\uC18D \uBD88\uB800\uC2B5\uB2C8\uB2E4. \uC131\uC778\uC774 \uB098\uD0C0\uB098 \uBD95\uB300\uB97C \uD480\uACE0 \uC0C1\uCC98\uC5D0 \uC190\uC744 \uB300\uC790 \uC544\uD514\uC774 \uC0AC\uB77C\uC9D1\uB2C8\uB2E4. \uC774 \uC7A5\uBA74\uBD80\uD130 \uB05D\uAE4C\uC9C0\uB294 \uD754\uD788 \u300C\uC131\uB140 \uCCB4\uCE60\uB9AC\uC544\uC758 \uD654\uAC00\u300D \uC791\uD488\uC73C\uB85C \uBD05\uB2C8\uB2E4. \uC548\uB0B4\uC11C\uB294 \uB9C8\uC9C0\uB9C9 \uB2E4\uC12F \uC7A5\uBA74\uC744 \uADF8\uC758 \uAC83\uC73C\uB85C \uC801\uC2B5\uB2C8\uB2E4."),ve(27,"\uB418\uC0B4\uC544\uB098 \uACE0\uD574\uD55C \uC5EC\uC778","\uAE30\uC801 \uBAA8\uC74C 2,1","\uBCA0\uB124\uBCA4\uD1A0 \uADFC\uCC98\uC5D0\uC11C \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uACF5\uACBD\uD558\uB358 \uD55C \uC5EC\uC778\uC774 \uC8FD\uC2B5\uB2C8\uB2E4. \uC7A5\uB840 \uAE30\uB3C4\uB97C \uB4DC\uB9AC\uB294 \uB3D9\uC548 \uADF8\uAC00 \uC77C\uC5B4\uB098 \uC549\uC544 \uC0AC\uC81C\uC778 \uC0BC\uCD0C\uC744 \uBD80\uB974\uACE0, \uC228\uACA8 \uB454 \uC8C4\uB97C \uACE0\uBC31\uD55C \uB4A4 \uD3C9\uD654\uB86D\uAC8C \uB2E4\uC2DC \uB208\uC744 \uAC10\uC2B5\uB2C8\uB2E4. \uC131\uC778\uC758 \uAE30\uB3C4\uB85C \uB3CC\uC544\uC62C \uC218 \uC788\uC5C8\uB2E4\uB294 \uC774\uC57C\uAE30\uC785\uB2C8\uB2E4. \uC67C\uCABD \uC704\uC5D0\uC11C \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uADF8\uB9AC\uC2A4\uB3C4\uAED8 \uCCAD\uD558\uACE0, \uB9C8\uADC0\uB294 \uBE48\uC190\uC73C\uB85C \uCAD3\uACA8\uB0A9\uB2C8\uB2E4."),ve(28,"\uAC07\uD78C \uC774\uB97C \uD480\uC5B4 \uC8FC\uB2E4","\uAE30\uC801 \uBAA8\uC74C 5,4","\uC774\uB2E8\uC73C\uB85C \uACE0\uBC1C\uB418\uC5B4 \uD2F0\uBCFC\uB9AC \uC8FC\uAD50\uC758 \uC9C0\uD558 \uAC10\uC625\uC5D0 \uC1E0\uC0AC\uC2AC\uB85C \uBB36\uC778 \uC54C\uB9AC\uD398\uC758 \uBCA0\uB4DC\uB85C\uAC00, \uC131 \uD504\uB780\uCE58\uC2A4\uCF54 \uCD95\uC77C \uC804\uB0A0 \uADF8\uB987\uB41C \uBBFF\uC74C\uC744 \uBC84\uB9AC\uACE0 \uB3C4\uC6C0\uC744 \uCCAD\uD569\uB2C8\uB2E4. \uCD95\uC77C \uC800\uB141 \uC131\uC778\uC774 \uB4E4\uC5B4\uC640 \uC774\uB984\uC744 \uBD80\uB974\uC790 \uC0AC\uC2AC\uC774 \uBD80\uC11C\uC9D1\uB2C8\uB2E4. \uC8FC\uAD50\uB294 \uBB34\uB98E\uC744 \uAFC7\uACE0 \uD558\uB290\uB2D8\uC744 \uCC2C\uBBF8\uD569\uB2C8\uB2E4. \uC131\uC778\uC740 \uC704\uB85C \uB0A0\uC544\uC624\uB974\uACE0, \uB4A4\uC5D0\uB294 \uB85C\uB9C8\uC758 \uAE30\uB150 \uAE30\uB465\uC744 \uB2EE\uC740 \uD0D1\uC774 \uC11C \uC788\uC2B5\uB2C8\uB2E4."),["ot0",{t:"\uAD6C\uC57D\uC131\uACBD: \uCC3D\uC870",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC624\uB978\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 1\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uC138\uC0C1 \uCC3D\uC870\u300D\uC640 \u300C\uC544\uB2F4\uC758 \uCC3D\uC870\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uBC29\uC8FC\uB97C \uC9D3\uB294 \uB178\uC544\u300D\uC640 \u300C\uBC29\uC8FC\uC5D0 \uB4DC\uB294 \uB3D9\uBB3C\uB4E4\u300D\uC785\uB2C8\uB2E4. \uC57C\uCF54\uD3EC \uD1A0\uB9AC\uD2F0\uC640 \uADF8 \uC791\uC5C5\uC7A5\uC774 \uADF8\uB838\uC2B5\uB2C8\uB2E4. \u300C\uC544\uB2F4\uC758 \uCC3D\uC870\u300D\uC640 \u300C\uBC29\uC8FC\uC5D0 \uB4DC\uB294 \uB3D9\uBB3C\uB4E4\u300D\uC740 \uC4F8 \uC218 \uC788\uB294 \uC0AC\uC9C4\uC774 \uC5C6\uC5B4 \uBCBD\uB9CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",img:"creation"}],["ot1",{t:"\uAD6C\uC57D\uC131\uACBD: \uD558\uC640\uC640 \uC544\uBE0C\uB77C\uD568",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC624\uB978\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 2\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uD558\uC640\uC758 \uCC3D\uC870\u300D\uC640 \u300C\uC6D0\uC8C4\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uC774\uC0AC\uC545\uC758 \uC81C\uC0AC\u300D\uC640 \u300C\uC544\uBE0C\uB77C\uD568\uC744 \uCC3E\uC740 \uCC9C\uC0AC\uB4E4\u300D\uC785\uB2C8\uB2E4. \u300C\uC6D0\uC8C4\u300D\uC640 \u300C\uC774\uC0AC\uC545\uC758 \uC81C\uC0AC\u300D\uB294 \uC61B \uD751\uBC31 \uC0AC\uC9C4\uC5D0 \uC0C9\uC870\uB97C \uC785\uD78C \uAC83\uC774\uB77C \uC0C9\uC740 \uC9D0\uC791\uC785\uB2C8\uB2E4. \u300C\uCC9C\uC0AC\uB4E4\u300D \uC790\uB9AC\uB294 \uBCBD\uB9CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",img:"eve"}],["ot2",{t:"\uAD6C\uC57D\uC131\uACBD: \uB099\uC6D0 \uCD94\uBC29\uACFC \uC774\uC0AC\uC545",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC624\uB978\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 3\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uB099\uC6D0 \uCD94\uBC29\u300D\uACFC \u300C\uC544\uB2F4\uACFC \uD558\uC640\uC758 \uB178\uB3D9\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uC57C\uACF1\uC744 \uCD95\uBCF5\uD558\uB294 \uC774\uC0AC\uC545\u300D\uACFC \u300C\uC774\uC0AC\uC545 \uC55E\uC758 \uC5D0\uC0AC\uC6B0\u300D\uC785\uB2C8\uB2E4. \uC544\uB7AB\uB2E8\uC758 \uB450 \uC7A5\uBA74\uC740 \u300C\uC774\uC0AC\uC545\uC758 \uD654\uAC00\u300D\uAC00 \uADF8\uB838\uACE0, \uC785\uCCB4\uAC10\uACFC \uC0AC\uC2E4\uAC10\uC73C\uB85C \uC0C8\uB85C\uC6B4 \uC774\uD0C8\uB9AC\uC544 \uD68C\uD654\uC758 \uC2DC\uC791\uC744 \uC54C\uB9B0 \uC791\uD488\uC73C\uB85C \uAF3D\uD799\uB2C8\uB2E4.",img:"isaac2"}],["ot3",{t:"\uAD6C\uC57D\uC131\uACBD: \uCE74\uC778\uACFC \uC694\uC149",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC624\uB978\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 4\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uCE74\uC778\uACFC \uC544\uBCA8\uC758 \uC81C\uBB3C\u300D\uACFC \u300C\uC544\uBCA8\uC758 \uC8FD\uC74C\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uAD6C\uB369\uC774\uC5D0 \uB358\uC838\uC9C4 \uC694\uC149\u300D\uACFC \u300C\uC774\uC9D1\uD2B8\uC5D0\uC11C \uD615\uC81C\uB4E4\uC744 \uB9CC\uB09C \uC694\uC149\u300D\uC785\uB2C8\uB2E4. \uB5A8\uC5B4\uC838 \uB098\uAC04 \uACF3\uC774 \uB9CE\uC2B5\uB2C8\uB2E4. \uD751\uBC31 \uC0AC\uC9C4\uC5D0 \uC0C9\uC870\uB97C \uC785\uD78C \uAC83\uC774\uB77C \uC0C9\uC740 \uC9D0\uC791\uC785\uB2C8\uB2E4.",img:"upJos"}],["nt0",{t:"\uC2E0\uC57D\uC131\uACBD: \uCE74\uB098\uC758 \uD63C\uC778",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC67C\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 1\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uC8FC\uB2D8 \uD0C4\uC0DD \uC608\uACE0\u300D\uC640 \u300C\uB9C8\uB9AC\uC544\uC758 \uC5D8\uB9AC\uC0AC\uBCB3 \uBC29\uBB38\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uCE74\uB098\uC758 \uD63C\uC778 \uC794\uCE58\u300D\uC640 \u300C\uB77C\uC790\uB85C\uC758 \uBD80\uD65C\u300D\uC785\uB2C8\uB2E4. \u300C\uCE74\uB098\uC758 \uD63C\uC778 \uC794\uCE58\u300D \uB9D0\uACE0\uB294 \uC4F8 \uC218 \uC788\uB294 \uC0AC\uC9C4\uC774 \uC5C6\uC5B4 \uBCBD\uB9CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",img:"cana"}],["nt1",{t:"\uC2E0\uC57D\uC131\uACBD: \uD0C4\uC0DD\uACFC \uC7A1\uD788\uC2EC",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC67C\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 2\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uC608\uC218\uB2D8\uC758 \uD0C4\uC0DD\u300D\uACFC \u300C\uB3D9\uBC29 \uBC15\uC0AC\uB4E4\uC758 \uACBD\uBC30\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uC7A1\uD788\uC2DC\uB294 \uC608\uC218\uB2D8\u300D\uACFC \u300C\uBE4C\uB77C\uB3C4 \uC55E\uC758 \uC608\uC218\uB2D8\u300D\uC785\uB2C8\uB2E4. \u300C\uC7A1\uD788\uC2DC\uB294 \uC608\uC218\uB2D8\u300D\uC744 \uADF8\uB9B0, \uC774\uB984\uC774 \uC804\uD574\uC9C0\uC9C0 \uC54A\uB294 \uD654\uAC00\uB97C \uC774 \uADF8\uB9BC\uC5D0\uC11C \uB530 \u300C\uC7A1\uD788\uC2EC\uC758 \uD654\uAC00\u300D\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4.",img:"upNat"}],["nt2",{t:"\uC2E0\uC57D\uC131\uACBD: \uC218\uB09C",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC67C\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 3\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uC131\uC804 \uBD09\uD5CC\u300D\uACFC \u300C\uC774\uC9D1\uD2B8 \uD53C\uC2E0\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uAC08\uBC14\uB9AC\uC544\uB85C \uAC00\uB294 \uAE38\u300D\uACFC \u300C\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC\u300D\uC785\uB2C8\uB2E4. \u300C\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC\u300D\uC740 \uC61B \uD751\uBC31 \uC0AC\uC9C4\uC5D0 \uC0C9\uC870\uB97C \uC785\uD78C \uAC83\uC774\uACE0, \uB098\uBA38\uC9C0\uB294 \uBCBD\uB9CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",img:"upCru"}],["nt3",{t:"\uC2E0\uC57D\uC131\uACBD: \uC560\uB3C4\uC640 \uBD80\uD65C",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC67C\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 4\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uC131\uC804\uC5D0\uC11C \uD559\uC790\uB4E4\uACFC \uD1A0\uB860\uD558\uC2DC\uB294 \uC608\uC218\uB2D8\u300D\uACFC \u300C\uC138\uB840\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uC560\uB3C4\u300D\uC640 \u300C\uBB34\uB364\uC744 \uCC3E\uC740 \uC5EC\uC778\uB4E4\u300D\uC785\uB2C8\uB2E4. \u300C\uC560\uB3C4\u300D\uB294 \uC80A\uC740 \uC870\uD1A0\uC758 \uC19C\uC528\uB85C \uBCF4\uB294 \uC774\uAC00 \uB9CE\uC2B5\uB2C8\uB2E4. \uD751\uBC31 \uC0AC\uC9C4\uC5D0\uC11C \uC628 \uC7A5\uBA74\uC758 \uC0C9\uC740 \uC9D0\uC791\uC785\uB2C8\uB2E4.",img:"lament"}],["rose",{t:"\uC7A5\uBBF8\uCC3D\uACFC \uC815\uBA74 \uC548\uCABD \uBCBD",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC785\uAD6C \uC704",d:"\uC7A5\uBBF8\uCC3D \uC67C\uCABD\uC5D0 \u300C\uC131\uB839 \uAC15\uB9BC\u300D\uACFC \uBC14\uC624\uB85C \uC0AC\uB3C4, \uC624\uB978\uCABD\uC5D0 \u300C\uC8FC\uB2D8 \uC2B9\uCC9C\u300D\uACFC \uBCA0\uB4DC\uB85C \uC0AC\uB3C4\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uBB38 \uC704\uC5D0\uB294 \uC544\uAE30\uB97C \uC548\uACE0 \uC6C3\uC73C\uC2DC\uB294 \uC131\uBAA8 \uB9C8\uB9AC\uC544\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uC131\uBAA8 \uC591\uC606\uC758 \uC791\uC740 \uC6D0 \uC548\uC5D0\uB294 \uCC9C\uC0AC\uAC00 \uD55C \uBD84\uC529 \uC788\uC2B5\uB2C8\uB2E4. \uC7A5\uBBF8\uCC3D\uC740 \uAC00\uC6B4\uB370 \uC5F4\uB450 \uC78E, \uBCC4 \uBAA8\uC591 \uC5F4\uB124 \uAC1C, \uBC14\uAE65\uC758 \uAE34 \uC0B4\uB85C \uC774\uB8E8\uC5B4\uC838 \uC788\uACE0, \uC5EC\uAE30\uC11C\uB294 \uC0AC\uC9C4\uC744 \uBCF4\uACE0 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4.",img:"tMad"}],["evang",{t:"\uB124 \uBCF5\uC74C\uC0AC\uAC00\uC758 \uCC9C\uC7A5",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC911\uC559 \uC81C\uB300 \uC704",d:"\uCE58\uB9C8\uBD80\uC5D0\uAC00 \uADF8\uB9B0 \uB124 \uBCF5\uC74C\uC0AC\uAC00\uC785\uB2C8\uB2E4. 1997\uB144 9\uC6D4 26\uC77C \uC9C0\uC9C4 \uB54C \uB9C8\uD0DC\uC624 \uBD80\uBD84\uC774 \uBB34\uB108\uC838 \uB0B4\uB838\uACE0, \uC218\uB9CE\uC740 \uC870\uAC01\uC744 \uB9DE\uCD94\uB294 \uBCF5\uC6D0 \uC791\uC5C5\uC774 \uC774\uC5B4\uC84C\uC2B5\uB2C8\uB2E4.",img:"vEvang"}],["cimcru",{t:"\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC548\uB8CC\uC758 \uD770\uC0C9 \uB0A9\uC774 \uC0B0\uD654\uD574 \uBC1D\uC740 \uACF3\uC774 \uAC80\uAC8C \uBC14\uB00C\uC5B4, \uC9C0\uAE08\uC740 \uC0AC\uC9C4\uC758 \uC74C\uD654\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4. \uC2ED\uC790\uAC00 \uC544\uB798\uC5D0 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC5CE\uB4DC\uB824 \uC788\uC2B5\uB2C8\uB2E4.",img:"cimcru"}],["patmos",{t:"\uD30C\uD2B8\uBAA8\uC2A4\uC758 \uC694\uD55C",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC694\uD55C \uBB35\uC2DC\uB85D \uC5F0\uC791\uC758 \uD55C \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC12C\uC5D0 \uC549\uC740 \uC694\uD55C\uC5D0\uAC8C \uCC9C\uC0AC\uAC00 \uD658\uC2DC\uB97C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4.",img:"patmos"}],["altU",{t:"\uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300",s:"1253\uB144 \uCD95\uC131",d:"\uC778\uB178\uCCB8\uC2DC\uC624 4\uC138\uAC00 \uCD95\uC131\uD558\uC5EC \uC131\uBAA8 \uB9C8\uB9AC\uC544\uAED8 \uBD09\uD5CC\uD55C \uC81C\uB300\uC785\uB2C8\uB2E4. \uC2E0\uC790\uC11D \uCABD\uACFC \uC81C\uB300 \uB4A4\uCABD \uBAA8\uB450\uC5D0\uC11C \uBBF8\uC0AC\uB97C \uB4DC\uB9B4 \uC218 \uC788\uB294 \uAD50\uD669 \uC81C\uB300\uC774\uBA70, 1898\uB144\uC5D0 \uC9C0\uAE08 \uC790\uB9AC\uB85C \uC55E\uB2F9\uACA8\uC84C\uC2B5\uB2C8\uB2E4. \uC55E\uB4A4\uAC00 \uC0C9 \uB3CC\uC744 \uC9DC \uB9DE\uCD98 \uCF54\uC2A4\uB9C8\uD2F0 \uC7A5\uC2DD\uC73C\uB85C \uB36E\uC5EC \uC788\uC2B5\uB2C8\uB2E4."}],["cathedra",{t:"\uAD50\uD669\uC88C",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC81C\uB300 \uB4A4\uCABD \uD55C\uAC00\uC6B4\uB370",d:"\uBD89\uC740 \uB300\uB9AC\uC11D \uAE30\uB465 \uB450 \uAC1C\uAC00 \uC0BC\uAC01 \uC9C0\uBD95\uC744 \uBC1B\uCE69\uB2C8\uB2E4. \uD314\uAC78\uC774\uC5D0\uB294 \uC0AC\uC790\uAC00, \uBC1B\uCE68\uC5D0\uB294 \uC2DC\uD3B8 91\uD3B8\uC758 \uB3C5\uC0AC\uC640 \uC0AC\uC790\uC640 \uC6A9\uC774 \uC0C8\uACA8\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC591\uC606 \uC704\uC758 \uB450 \uC6D0\uC5D0\uB294 \uAC70\uB8E9\uD55C \uAD50\uD669\uB4E4\uC774 \uADF8\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uAE30\uB465 \uB4A4\uC5D0 \uAC00\uB824\uC9C4 \uBCBD\uC740 \uB458\uB808\uC758 \uBE5B\uAE54\uB85C \uBA54\uC6E0\uC2B5\uB2C8\uB2E4."}],["coro",{t:"\uB098\uBB34 \uAC00\uB300",s:"\uB3C4\uBA54\uB2C8\uCF54 \uC778\uB514\uBE44\uB2C8 \xB7 1501\uB144 \uC644\uC131",d:"\uC81C\uB300 \uB4A4\uCABD\uACFC \uC591\uCABD \uB0A0\uAC1C\uB97C \uB450\uB974\uB294 \uBC31\uC5EC \uC11D\uC758 \uD638\uB450\uB098\uBB34 \uAC00\uB300\uC785\uB2C8\uB2E4. \uC0C9\uC774 \uB2E4\uB978 \uB098\uBB34\uB97C \uC9DC \uB9DE\uCD98 \uC0C1\uAC10\uC73C\uB85C \uD504\uB780\uCE58\uC2A4\uCE78 \uC778\uBB3C\uB4E4\uACFC \uBB38\uC774 \uC5F4\uB9B0 \uCC45\uC7A5 \uB4F1\uC744 \uC0C8\uACBC\uC2B5\uB2C8\uB2E4. \uBC1B\uCE68\uACFC \uC870\uAC00\uBE44 \uC9C0\uBD95, \uBFB0\uC871\uD55C \uBC15\uACF5\uC740 \uC0AC\uC9C4\uC744 \uBCF4\uACE0 \uB9CC\uB4E4\uC5C8\uACE0, \uC870\uAC01\uC758 \uC794\uBB34\uB2AC\uB294 \uB2E8\uC21C\uD558\uAC8C \uC62E\uACBC\uC2B5\uB2C8\uB2E4."}],["apTransito",{t:"\uC131\uBAA8\uC640 \uC0AC\uB3C4\uB4E4\uC758 \uC791\uBCC4",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD",d:"\uCE68\uC0C1\uC5D0 \uB204\uC6B0\uC2E0 \uC131\uBAA8 \uB9C8\uB9AC\uC544 \uACC1\uC5D0 \uC0AC\uB3C4\uB4E4\uC774 \uBAA8\uC5EC \uC791\uBCC4\uD569\uB2C8\uB2E4. \uBB3C\uAC10\uC774 \uBC14\uB798\uACE0 \uB5A8\uC5B4\uC838 \uC724\uACFD\uB9CC \uB0A8\uC740 \uACF3\uC774 \uB9CE\uC2B5\uB2C8\uB2E4.",img:"apTransito"}],["apDormitio",{t:"\uC131\uBAA8\uC758 \uC784\uC885",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD, \uAD50\uD669\uC88C \uC67C\uCABD",d:"\uADF8\uB9AC\uC2A4\uB3C4\uAED8\uC11C \uC131\uBAA8\uC758 \uC601\uD63C\uC744 \uBC1B\uC73C\uB7EC \uC624\uC2ED\uB2C8\uB2E4. \uB458\uB808\uC5D0 \uCC9C\uC0AC\uC640 \uC131\uC778\uB4E4\uC774 \uB298\uC5B4\uC11C \uC788\uC2B5\uB2C8\uB2E4.",img:"apDormitio"}],["apAssunta",{t:"\uC131\uBAA8 \uC2B9\uCC9C",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD, \uAD50\uD669\uC88C \uC624\uB978\uCABD",d:"\uCC9C\uC0AC\uB4E4\uC774 \uBC1B\uB4DC\uB294 \uBE5B \uBB34\uB9AC \uC548\uC5D0\uC11C \uC131\uBAA8\uAED8\uC11C \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC5B4\uAE68\uC5D0 \uBA38\uB9AC\uB97C \uAE30\uB300\uC2ED\uB2C8\uB2E4.",img:"apAssunta"}],["apGloria",{t:"\uADF8\uB9AC\uC2A4\uB3C4\uC640 \uC131\uBAA8\uC758 \uC601\uAD11",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD",d:"\uADF8\uB9AC\uC2A4\uB3C4\uC640 \uB098\uB780\uD788 \uC625\uC88C\uC5D0 \uC549\uC73C\uC2E0 \uC131\uBAA8\uAED8\uC11C \uC67C\uCABD\uC758 \uC791\uC740 \uD615\uC81C\uB4E4\uC744 \uADF8\uB9AC\uC2A4\uB3C4\uAED8 \uB9E1\uAE30\uC2ED\uB2C8\uB2E4.",img:"apGloria"}],["trTro",{t:"\uC625\uC88C\uC758 \uD658\uC2DC",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC694\uD55C \uBB35\uC2DC\uB85D\uC758 \uCCAB \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC77C\uACF1 \uBD09\uC778\uC758 \uCC45\uC774 \uB193\uC778 \uC625\uC88C\uB97C \uD0C0\uC6D0 \uBE5B\uC774 \uAC10\uC2F8\uACE0, \uCC9C\uC0AC\uC640 \uC131\uC778\uB4E4\uC774 \uADF8 \uB458\uB808\uB97C \uAC00\uB4DD \uBA54\uC6C1\uB2C8\uB2E4.",img:"trTro"}],["trAng",{t:"\uB124 \uBAA8\uD241\uC774\uC758 \uCC9C\uC0AC\uB4E4",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC694\uD55C \uBB35\uC2DC\uB85D 7\uC7A5\uC758 \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uB124 \uCC9C\uC0AC\uAC00 \uB545\uC758 \uB124 \uBAA8\uD241\uC774\uC5D0 \uC11C\uC11C \uBC14\uB78C\uC744 \uBD99\uC7A1\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uB05D\uBCBD \uC138 \uC7A5\uBA74 \uAC00\uC6B4\uB370 \uD55C\uAC00\uC6B4\uB370\uC5D0 \uC788\uC2B5\uB2C8\uB2E4.",img:"trAngeli"}],["trCri",{t:"\uBB35\uC2DC\uB85D\uC758 \uADF8\uB9AC\uC2A4\uB3C4",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC704\uCABD \uD0C0\uC6D0 \uBE5B \uC548\uC5D0 \uADF8\uB9AC\uC2A4\uB3C4\uAC00 \uC549\uC544 \uC788\uACE0, \uC67C\uCABD\uC758 \uCC9C\uC0AC\uB4E4\uC774 \uB098\uD314\uC744 \uBD91\uB2C8\uB2E4. \uADF8 \uC544\uB798 \uC81C\uB300 \uC55E\uC5D0 \uCC9C\uC0AC\uAC00 \uC788\uACE0, \uC0AC\uB78C\uB4E4\uC774 \uBB34\uB9AC \uC9C0\uC5B4 \uC6B0\uB7EC\uB7EC\uBD05\uB2C8\uB2E4.",img:"trCri"}],["trBab",{t:"\uBC14\uBE4C\uB860\uC758 \uBA78\uB9DD",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uAD50\uB9CC\uD55C \uB3C4\uC2DC\uAC00 \uBB34\uB108\uC838 \uB0B4\uB9BD\uB2C8\uB2E4. \uAE30\uC6B8\uC5B4\uC9C4 \uC9D1\uB4E4\uACFC \uC5F4\uB9B0 \uC131\uBB38, \uADF8 \uC55E\uC5D0 \uB098\uC628 \uC9D0\uC2B9\uB4E4\uC774 \uBCF4\uC785\uB2C8\uB2E4. \uAC00\uC6B4\uB370\uC758 \uD770 \uBD80\uBD84\uC740 \uADF8\uB9BC\uC774 \uB5A8\uC5B4\uC838 \uB098\uAC00 \uBCBD\uB3CC\uC774 \uB4DC\uB7EC\uB09C \uC790\uB9AC\uC785\uB2C8\uB2E4.",img:"trBab"}],["trPie",{t:"\uBCA0\uB4DC\uB85C\uAC00 \uB2E4\uB9AC \uC800\uB294 \uC774\uB97C \uACE0\uCE58\uB2E4",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uC131\uC804 \uBB38 \uC55E\uC5D0\uC11C \uAD6C\uAC78\uD558\uB358 \uC774\uB97C \uBCA0\uB4DC\uB85C\uAC00 \uC190\uC7A1\uC544 \uC77C\uC73C\uD0B5\uB2C8\uB2E4. \uC0AC\uB3C4\uD589\uC804 3\uC7A5\uC758 \uC774\uC57C\uAE30\uC785\uB2C8\uB2E4. \uB4A4\uC5D0\uB294 \uB465\uADFC \uC9C0\uBD95\uC758 \uC131\uC804\uC774 \uC11C \uC788\uC2B5\uB2C8\uB2E4.",img:"trPsto"}],["trMir",{t:"\uBCA0\uB4DC\uB85C\uAC00 \uBCD1\uB4E0 \uC774\uB4E4\uC744 \uACE0\uCE58\uB2E4",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uBCA0\uB4DC\uB85C\uAC00 \uBCD1\uC790\uC640 \uB9C8\uADC0 \uB4E4\uB9B0 \uC774\uB4E4\uC5D0\uAC8C \uC190\uC744 \uBED7\uC2B5\uB2C8\uB2E4. \uAE30\uB465\uC774 \uBE44\uD2C0\uB9B0 \uB2EB\uC9D1 \uC606\uC73C\uB85C \uCAD3\uACA8\uB09C \uB9C8\uADC0\uB4E4\uC774 \uB0A0\uC544\uAC11\uB2C8\uB2E4.",img:"trPmir"}],["trSim",{t:"\uC2DC\uBAAC \uB9C8\uAD6C\uC2A4\uC758 \uCD94\uB77D",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uD558\uB298\uC744 \uB0A0\uC544 \uBCF4\uC774\uB824\uACE0 \uB098\uBB34 \uD0D1\uC5D0\uC11C \uB6F0\uC5B4\uC624\uB978 \uB9C8\uC220\uC0AC \uC2DC\uBAAC\uC744 \uB9C8\uADC0\uB4E4\uC774 \uB5A0\uBC1B\uCE69\uB2C8\uB2E4. \uC544\uB798\uC5D0\uC11C \uBCA0\uB4DC\uB85C\uAC00 \uC190\uC744 \uB4E4\uC5B4 \uAE30\uB3C4\uD558\uACE0, \uACC1\uC5D0 \uBC14\uC624\uB85C\uAC00 \uBB34\uB98E\uC744 \uAFC7\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uC131\uACBD\uC5D0 \uC5C6\uB294 \uC61B \uC804\uC2B9\uC785\uB2C8\uB2E4.",img:"trSim"}],["trPau",{t:"\uBC14\uC624\uB85C\uC758 \uC21C\uAD50",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uC0B0\uACFC \uC0B0 \uC0AC\uC774\uC5D0\uC11C \uBCD1\uC0AC\uB4E4\uC774 \uBC14\uC624\uB85C\uB97C \uCC98\uD615\uD558\uB294 \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC544\uB798\uCABD\uC740 \uBB3C\uAC10\uC774 \uB9CE\uC774 \uB5A8\uC5B4\uC838 \uB098\uAC14\uC2B5\uB2C8\uB2E4.",img:"trPau"}],["cruR",{t:"\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uB9DE\uC740\uD3B8 \uC67C\uCABD \uB0A0\uAC1C\uC758 \uC2ED\uC790\uAC00\uD615\uACFC \uC9DD\uC744 \uC774\uB8F9\uB2C8\uB2E4. \uB450 \uADF8\uB9BC\uC740 \uC800\uB9C8\uB2E4 \uC791\uC740 \uC81C\uB300 \uB4A4 \uBCBD\uC744 \uAC00\uB4DD \uCC44\uC6C1\uB2C8\uB2E4. \uC2AC\uD37C\uD558\uB294 \uCC9C\uC0AC\uB4E4\uC774 \uD558\uB298\uC744 \uB0A0\uACE0, \uC2ED\uC790\uAC00 \uC544\uB798\uC5D0\uB294 \uCC3D\uACFC \uAC08\uB300\uB97C \uB4E0 \uC774\uB4E4\uC774 \uC11C \uC788\uC2B5\uB2C8\uB2E4.",img:"crcR"}],["logN",{t:"\uC0AC\uB3C4\uB4E4\uC758 \uD68C\uB791",s:"\uC54C\uD504\uC2A4 \uBD81\uCABD\uC5D0\uC11C \uC628 \uD654\uAC00 \xB7 1260\uB144\uB300 \uD6C4\uBC18 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uBCBD \uB450\uAED8 \uC548\uC5D0 \uB0B8 \uC881\uC740 \uD1B5\uB85C\uC5D0 \uC138 \uC78E \uC544\uCE58 \uC5EC\uC12F \uCE78\uC774 \uC788\uACE0, \uC548\uCABD \uBCBD\uC5D0 \uC0AC\uB3C4\uB4E4\uC774 \uC591\uCABD\uC5D0 \uC5EC\uC12F\uC529 \uADF8\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC704\uCABD\uC758 \uBFB0\uC871\uD55C \uBC15\uACF5\uACFC \uC6D0 \uC548\uC758 \uCC9C\uC0AC\uAE4C\uC9C0 \uD504\uB791\uC2A4 \uACE0\uB515 \uAC74\uCD95\uC744 \uBD93\uC73C\uB85C \uD749\uB0B4 \uB0C8\uC2B5\uB2C8\uB2E4. \uC0C1\uBD80\uC131\uB2F9\uC758 \uBCBD\uD654\uB294 \uC5EC\uAE30\uC11C \uC2DC\uC791\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uADF8 \uC704\uB85C \uBB3C\uB7EC\uB09C \uBCBD\uC5D0\uB294 \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uBCC0\uBAA8\uC640 \uC625\uC88C\uC758 \uADF8\uB9AC\uC2A4\uB3C4\uAC00 \uC870\uAC01\uC870\uAC01 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4."}],["logS",{t:"\uCC9C\uC0AC\uB4E4\uC758 \uD68C\uB791",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC2ED\uC790\uAC00 \uBAA8\uC591 \uAC74\uBB3C\uC758 \uC67C\uCABD \uD314\uC778 \uC774\uACF3\uC740 \uCC9C\uC0AC\uB4E4\uC5D0\uAC8C \uBC14\uCE5C \uACF5\uAC04\uC785\uB2C8\uB2E4. \uD68C\uB791 \uC548\uC5D0\uB294 \uB0A0\uAC1C\uB97C \uC811\uC740 \uCC9C\uC0AC\uB4E4\uC774 \uC11C \uC788\uACE0, \uC81C\uB300 \uCABD \uBCBD\uC5D0\uB294 \uADF8\uB824\uC9C4 \uC544\uCE58\uB9C8\uB2E4 \uBC18\uC2E0\uC758 \uCC9C\uC0AC\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uADF8 \uC704 \uBCBD\uC5D0\uB294 \uBBF8\uCE74\uC5D8 \uB300\uCC9C\uC0AC\uAC00 \uC6A9\uACFC \uC2F8\uC6B0\uB294 \uC7A5\uBA74\uC774 \uD76C\uBBF8\uD558\uAC8C \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4."}],["coroF",{t:"\uAC00\uB300\uC758 \uC778\uBB3C \uC0C1\uAC10",s:"\uB3C4\uBA54\uB2C8\uCF54 \uC778\uB514\uBE44\uB2C8 \xB7 1501\uB144 \uC644\uC131",d:"\uC81C\uB300 \uCABD \uC790\uB9AC\uC758 \uB4F1\uD310\uC5D0\uB294 \uC0C9\uC774 \uB2E4\uB978 \uB098\uBB34\uB97C \uC9DC \uB9DE\uCD94\uC5B4 \uD504\uB780\uCE58\uC2A4\uCE78 \uC778\uBB3C\uB4E4\uC744 \uC0C8\uACBC\uC2B5\uB2C8\uB2E4. \uC591 \uB05D \uBCBD \uC790\uB9AC\uC758 \uB4F1\uD310\uC5D0\uB294 \uBB38\uC0B4\uACFC \uBC18\uCBE4 \uC5F4\uB9B0 \uCC45\uC7A5\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC81C\uB300 \uCABD \uC11C\uB978\uC5EC\uB35F \uCE78 \uAC00\uC6B4\uB370 \uC0AC\uC9C4\uC5D0\uC11C \uC54C\uC544\uBCFC \uC218 \uC788\uB294 \uC2A4\uBB3C\uD55C \uBD84\uC744 \uC62E\uACBC\uACE0, \uB098\uBA38\uC9C0 \uCE78\uC5D0\uB294 \uC774\uBD84\uB4E4\uC744 \uB418\uD480\uC774\uD574 \uB123\uC5C8\uC2B5\uB2C8\uB2E4. \uC870\uAC01\uC5D0 \uAC00\uB824\uC9C4 \uBD80\uBD84\uC740 \uC5B4\uB461\uAC8C \uB450\uC5C8\uC2B5\uB2C8\uB2E4. \uC55E\uC904\uACFC \uC544\uB798\uCABD\uC758 \uC0C1\uAC10 \uBB34\uB2AC\uB3C4 \uBA87 \uAC00\uC9C0\uB97C \uB418\uD480\uC774\uD588\uC2B5\uB2C8\uB2E4."}],["trCro",{t:"\uBCA0\uB4DC\uB85C \uC0AC\uB3C4\uC758 \uC21C\uAD50",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uBCA0\uB4DC\uB85C\uAC00 \uAC70\uAFB8\uB85C \uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD799\uB2C8\uB2E4. \uC591\uC606\uC758 \uBFB0\uC871\uD55C \uAC74\uBB3C\uC740 \uB85C\uB9C8\uB97C \uB098\uD0C0\uB0C5\uB2C8\uB2E4.",img:"trPcro"}],["altL",{t:"\uD558\uBD80\uC131\uB2F9 \uC911\uC559 \uC81C\uB300",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364 \uBC14\uB85C \uC704 \xB7 1253\uB144 \uCD95\uC131",d:"\uC791\uC740 \uAE30\uB465\uC774 \uBC1B\uCE58\uB294 \uC138\uC78E \uC544\uCE58\uAC00 \uC18D\uC758 \uB124\uBAA8\uB09C \uB3CC\uC744 \uB450\uB985\uB2C8\uB2E4. \uC544\uCE58 \uC704\uB294 \uCF54\uC2A4\uB9C8\uD2F0 \uBAA8\uC790\uC774\uD06C\uB85C \uAFB8\uBA84\uACE0, \uC544\uCE58\uB9C8\uB2E4 \uD478\uB978 \uC720\uB9AC \uB4F1\uC774 \uAC78\uB824 \uC788\uC2B5\uB2C8\uB2E4. \uC81C\uB300 \uB2E8 \uC55E\uC758 \uC791\uC740 \uCC3D\uC0B4\uC740 \uC608\uBD80\uD130 \uBB34\uB364\uC5D0 \uB4F1\uBD88\uC744 \uBC1D\uD788\uB358 \uAD6C\uBA4D\uC785\uB2C8\uB2E4."}],["sermei",{t:"\uCD5C\uD6C4\uC758 \uC2EC\uD310",s:"\uCCB4\uC0AC\uB808 \uC138\uB974\uBA54\uC774 \xB7 1623\uB144",d:"\uD558\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD\uC758 \uB465\uADFC \uCC9C\uC7A5\uC744 \uB36E\uC740 \uBCBD\uD654\uC785\uB2C8\uB2E4. \uBBF8\uC644\uC131\uC73C\uB85C \uB0A8\uC544 \uC788\uB358 14\uC138\uAE30 \uCD08\uC758 \uBCBD\uD654 \uC790\uB9AC\uC5D0 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uBD80\uD65C\uD558\uC2E0 \uADF8\uB9AC\uC2A4\uB3C4 \uC544\uB798\uB85C \uB098\uD314 \uBD80\uB294 \uCC9C\uC0AC\uB4E4\uC774 \uC788\uACE0, \uC67C\uCABD\uC5D0\uB294 \uAD6C\uC6D0\uBC1B\uC740 \uC774\uB4E4\uC774, \uC624\uB978\uCABD\uC5D0\uB294 \uBC8C\uBC1B\uB294 \uC774\uB4E4\uC774 \uBCF4\uC785\uB2C8\uB2E4.",img:"sermei"}],["coroL",{t:"\uD558\uBD80\uC131\uB2F9 \uAC00\uB300",s:"1471\uB144",d:"\uC81C\uB300 \uB4A4\uB97C \uBC18\uC6D0\uC73C\uB85C \uB450\uB978 \uB098\uBB34 \uAC00\uB300\uC785\uB2C8\uB2E4. \uAC00\uB300\uB294 \uC218\uB3C4\uC790\uB4E4\uC774 \uD568\uAED8 \uC549\uC544 \uC131\uBB34\uC77C\uB3C4\uB97C \uBC14\uCE58\uB294 \uC790\uB9AC\uC785\uB2C8\uB2E4. \uC790\uB9AC\uB9C8\uB2E4 \uC78E \uBB34\uB2AC\uB97C \uC0C8\uAE34 \uB124\uBAA8 \uD310\uC774 \uBD99\uC5B4 \uC788\uACE0, \uC591 \uB05D \uD310\uC5D0\uB294 \uAF43\uBCD1\uACFC \uC7A5\uBBF8\uCC3D \uBB34\uB2AC\uAC00 \uC788\uC2B5\uB2C8\uB2E4."}],["crossL",{t:"\uCC44\uC0C9 \uC2ED\uC790\uAC00",s:"\uD558\uBD80\uC131\uB2F9 \uC81C\uB300 \uC704",d:"\uC81C\uB300 \uB4A4 \uC544\uCE58\uC5D0 \uB9E4\uB2EC\uB9B0 \uCC44\uC0C9 \uB098\uBB34 \uC2ED\uC790\uAC00\uC785\uB2C8\uB2E4. \uB9CC\uB4E0 \uC774\uC640 \uC2DC\uAE30\uB294 \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4."}],["vele",{t:"\uB124 \uD3ED\uC758 \uCC9C\uC7A5\uD654",s:"\uC21C\uB840\uC790\uC758 \uC774\uC57C\uAE30 \xB7 \uD558\uBD80\uC131\uB2F9 \uC911\uC559 \uC81C\uB300 \uC704",d:`\uCCAD\uBE48, \uC815\uACB0, \uC21C\uBA85\uC758 \uC6B0\uC758\uD654\uC640 \u300C\uC601\uAD11\uC758 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\u300D\uC785\uB2C8\uB2E4. \uC870\uD1A0 \uACF5\uBC29\uACFC \uADF8 \uC8FC\uBCC0 \uD654\uAC00\uC758 \uC791\uD488\uC73C\uB85C \uBD05\uB2C8\uB2E4. \uC138 \uD3ED\uC740 \uC800\uB9C8\uB2E4 \uAC00\uC6B4\uB370\uC5D0 \uB355\uC744 \uB450\uACE0, \uD55C\uCABD\uC5D0\uB294 \uADF8 \uB355\uC744 \uB530\uB974\uB294 \uC774\uB4E4\uC744, \uB2E4\uB978 \uCABD\uC5D0\uB294 \uBB3C\uB7EC\uB098\uB294 \uC545\uC2B5\uC744 \uADF8\uB838\uC2B5\uB2C8\uB2E4.
\xB7 \uCCAD\uBE48(\uC2E0\uC790\uC11D \uCABD): \uADF8\uB9AC\uC2A4\uB3C4\uAED8\uC11C \uD504\uB780\uCE58\uC2A4\uCF54\uC640 \u300C\uAC00\uB09C \uBD80\uC778\u300D\uC758 \uD63C\uC778\uC744 \uB9FA\uC5B4 \uC8FC\uC2ED\uB2C8\uB2E4. \uD55C\uCABD\uC5D0\uC11C\uB294 \uC80A\uC740\uC774\uAC00 \uAC70\uC9C0\uC5D0\uAC8C \uAC89\uC637\uC744 \uC8FC\uACE0, \uB2E4\uB978 \uCABD \uC0AC\uB78C\uB4E4\uC740 \uAC00\uB09C\uC744 \uBE44\uC6C3\uC2B5\uB2C8\uB2E4.
\xB7 \uC815\uACB0(\uC624\uB978\uCABD): \uC0C1\uC544\uD0D1 \uC548\uC5D0 \uC80A\uC740 \uC5EC\uC778\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC55E\uC5D0\uC11C\uB294 \uD55C \uC0AC\uB78C\uC774 \uC138\uB840\uB97C \uBC1B\uACE0, \u300C\uCC38\uD68C\u300D\uAC00 \uC545\uC2B5\uC744 \uCAD3\uC544\uB0C5\uB2C8\uB2E4.
\xB7 \uC21C\uBA85(\uC67C\uCABD): \uB0A0\uAC1C \uB2EC\uB9B0 \uC218\uC0AC\uAC00 \uBB34\uB98E \uAFC7\uC740 \uD615\uC81C\uC5D0\uAC8C \uBA4D\uC5D0\uB97C \uBA54\uC5B4 \uC90D\uB2C8\uB2E4. \uAD50\uB9CC\uC744 \uB73B\uD558\uB294 \uBC18\uC778\uBC18\uB9C8\uB294 \uB2EC\uC544\uB0A9\uB2C8\uB2E4.
\xB7 \uC601\uAD11(\uC81C\uB300 \uB4A4\uCABD): \uAE08\uBE5B \uC637\uC744 \uC785\uACE0 \uC625\uC88C\uC5D0 \uC549\uC740 \uD504\uB780\uCE58\uC2A4\uCF54 \uB458\uB808\uC5D0\uC11C \uCC9C\uC0AC\uB4E4\uC774 \uCDA4\uCD94\uACE0 \uB178\uB798\uD569\uB2C8\uB2E4. \uC21C\uB840 \uC548\uB0B4\uC11C\uB294 \uC774\uB54C\uB3C4 \uC131\uC778\uC774 \uB9E8\uBC1C\uC778 \uAC83\uC744 \uB208\uC5EC\uACA8\uBCF4\uB77C\uACE0 \uD569\uB2C8\uB2E4.`,img:"poverty"}],["nicola",{t:"\uC131 \uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9",s:"\uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C \uB05D \xB7 1300\uB144 \uBB34\uB835",d:`4\uC138\uAE30 \uBBF8\uB77C\uC758 \uC8FC\uAD50 \uC131 \uB2C8\uCF5C\uB77C\uC624\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uB0A8\uBAB0\uB798 \uAC00\uB09C\uD55C \uC774\uB97C \uB3C4\uC6B4 \uBD84\uC73C\uB85C, \uC0B0\uD0C0\uD074\uB85C\uC2A4 \uC774\uC57C\uAE30\uC758 \uBFCC\uB9AC\uAC00 \uB418\uC5C8\uC2B5\uB2C8\uB2E4.

\uB098\uD3F4\uB808\uC624\uB124 \uC624\uB974\uC2DC\uB2C8 \uCD94\uAE30\uACBD\uC774 \uB9D0\uC744 \uD0C0\uB2E4 \uC0AC\uACE0\uB85C \uC77C\uCC0D \uC138\uC0C1\uC744 \uB5A0\uB09C \uB3D9\uC0DD \uC794 \uAC00\uC5D0\uD0C0\uB178\uB97C \uC704\uD574 \uC9C0\uC5C8\uC2B5\uB2C8\uB2E4. \uC815\uBA74 \uBCBD\uAC10\uC5D0\uB294 \uB450 \uCC9C\uC0AC\uAC00 \uC7A5\uB9C9\uC744 \uAC77\uACE0, \uADF8 \uC548\uC5D0 \uC794 \uAC00\uC5D0\uD0C0\uB178\uAC00 \uB204\uC6CC \uC788\uC2B5\uB2C8\uB2E4. \uBB34\uB364 \uC704 \uADF8\uB9BC\uC740 \uC131 \uB2C8\uCF5C\uB77C\uC624\uC640 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54 \uC0AC\uC774\uC758 \uC131\uBAA8\uC790\uC785\uB2C8\uB2E4.

\uBCBD\uC5D0\uB294 \uB2C8\uCF5C\uB77C\uC624\uC758 \uC0DD\uC560\uAC00 \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uC870\uD1A0\uC640 \uD568\uAED8 \uC77C\uD558\uB358 \uD654\uAC00\uB4E4\uC758 \uC19C\uC528\uB85C \uBD05\uB2C8\uB2E4. \uADF8\uB9BC\uACFC \uBB34\uB364, \uC720\uBB3C \uC9C4\uC5F4\uC7A5\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC5D0\uC11C \uC62E\uACBC\uC2B5\uB2C8\uB2E4.`}],["reliq",{t:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC720\uBB3C",s:"\uC131 \uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9 \uC548 \uC9C4\uC5F4\uC7A5",d:"\uAC00\uC6B4\uB370\uC5D0\uB294 \uC131\uC778\uC774 \uC785\uB358 \uAE30\uC6B4 \uC218\uB3C4\uBCF5\uC774 \uD3BC\uCCD0\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uB458\uB808\uC5D0\uB294 1223\uB144 \uD638\uB178\uB9AC\uC624 3\uC138 \uAD50\uD669\uC774 \uC778\uC900\uD55C \uD68C\uCE59, \uB77C \uBCA0\uB974\uB098\uC5D0\uC11C \uB808\uC624 \uD615\uC81C\uC5D0\uAC8C \uC368 \uC900 \uAC15\uBCF5 \uCABD\uC9C0, \uD074\uB77C\uB77C\uAC00 \uB9CC\uB4E4\uC5C8\uB2E4\uB294 \uC2E0\uBC1C, \uC606\uAD6C\uB9AC \uC0C1\uCC98\uC5D0 \uB300\uC5C8\uB358 \uAC00\uC8FD, \uC57C\uACE0\uBC14 \uBD80\uC778\uC758 \uC218\uAC74, \uC774\uC9D1\uD2B8 \uC220\uD0C4\uC5D0\uAC8C \uBC1B\uC558\uB2E4\uB294 \uC0C1\uC544 \uBFD4\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uBD80\uC778\uC774 \uB9CC\uB4E0 \uC218\uAC74 \uB450 \uC7A5 \uAC00\uC6B4\uB370 \uD558\uB098\uB294 \uC784\uC885 \uB54C \uC131\uC778\uC758 \uB540\uC744 \uB2E6\uC544 \uB4DC\uB9B0 \uAC83\uC774\uB77C\uACE0 \uC804\uD569\uB2C8\uB2E4. \uC9C4\uC5F4\uC7A5\uC758 \uC790\uB9AC\uC640 \uC720\uBB3C\uC758 \uBAA8\uC2B5\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC5D0\uC11C \uC62E\uACBC\uC2B5\uB2C8\uB2E4."}],["sgiov",{t:"\uC138\uB840\uC790 \uC131 \uC694\uD55C \uACBD\uB2F9",s:"\uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C \uB05D \xB7 14\uC138\uAE30 \uCD08",d:`\uC608\uC218\uB2D8\uAED8 \uC138\uB840\uB97C \uBCA0\uD47C \uC131 \uC694\uD55C\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uB098\uD3F4\uB808\uC624\uB124 \uC624\uB974\uC2DC\uB2C8 \uCD94\uAE30\uACBD\uC774 \uC790\uAE30 \uBB34\uB364\uC73C\uB85C \uB9C8\uB828\uD588\uC9C0\uB9CC, \uB4A4\uC5D0 \uB85C\uB9C8\uC5D0 \uBB3B\uD600 \uBB34\uB364\uC740 \uBE48 \uCC44\uB85C \uB0A8\uC558\uC2B5\uB2C8\uB2E4.

\uAC00\uC6B4\uB370 \uCC3D\uC5D0\uB294 \uC61B \uC0C9\uC720\uB9AC\uAC00 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4. \uCC9C\uC0AC\uAC00 \uC988\uCE74\uB974\uC57C\uC5D0\uAC8C \uC694\uD55C\uC758 \uD0C4\uC0DD\uC744 \uC54C\uB9AC\uB294 \uC7A5\uBA74, \uC608\uC218\uB2D8\uACFC \uC694\uD55C, \uC624\uB974\uC2DC\uB2C8 \uC9D1\uC548\uC758 \uBB38\uC7A5\uC785\uB2C8\uB2E4. \uC591\uC606 \uCC3D\uC758 \uC0C9\uC720\uB9AC\uB294 18\uC138\uAE30\uC5D0 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.

\uC81C\uB300 \uC704\uC758 \uC138 \uD3ED \uADF8\uB9BC\uC740 \uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0\uAC00 \uADF8\uB9B0 \uC131\uBAA8\uC790\uC640 \uC138\uB840\uC790 \uC694\uD55C, \uD504\uB780\uCE58\uC2A4\uCF54\uC785\uB2C8\uB2E4. \uADF8 \uC544\uB798 \uCCAD\uB3D9 \uBB38 \uC548\uC5D0\uB294 \uC131\uBAA8\uB2D8\uC758 \uBA38\uB9BF\uC218\uAC74\uC73C\uB85C \uC804\uD574 \uC624\uB294 \uC720\uBB3C\uC774 \uC788\uACE0, 8\uC6D4 15\uC77C\uC5D0 \uACF5\uAC1C\uD569\uB2C8\uB2E4.

\uC2E4\uC81C\uB85C\uB294 \uB098\uBB34 \uAC00\uB85C\uB9C9\uC774\uAC00 \uC785\uAD6C\uB97C \uB9C9\uC9C0\uB9CC, \uC5EC\uAE30\uC11C\uB294 \uB4E4\uC5B4\uAC00 \uBCFC \uC218 \uC788\uAC8C \uAC00\uC6B4\uB370\uB97C \uC5F4\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4.`,img:"joTri"}],["maesta",{t:"\uC131\uBAA8\uC790\uC640 \uB124 \uCC9C\uC0AC, \uC131 \uD504\uB780\uCE58\uC2A4\uCF54",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uC624\uB978\uCABD\uC5D0 \uC120 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBAA8\uC2B5\uC740 \uC131\uC778\uC744 \uADF8\uB9B0 \uAC00\uC7A5 \uC720\uBA85\uD55C \uCD08\uC0C1 \uAC00\uC6B4\uB370 \uD558\uB098\uC785\uB2C8\uB2E4. \uC774 \uADF8\uB9BC \uC544\uB798\uC5D0\uB294 \uCD08\uAE30 \uB3D9\uB8CC \uB2E4\uC12F \uC0AC\uB78C\uC758 \uBAA8\uC2B5\uC774 \uADF8\uB824\uC838 \uC788\uACE0, \uADF8 \uBC11\uC5D0 \uC720\uD574\uAC00 \uBAA8\uC154\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC548\uB0B4\uC11C\uB294 \uD038\uD0C0\uBC1C\uB808\uC758 \uBCA0\uB974\uB098\uB974\uB3C4, \uC2E4\uBCA0\uC2A4\uD2B8\uB85C, \uC601\uAD6D \uC0AC\uB78C \uAD74\uB9AC\uC5D8\uBAA8, \uC5D8\uB808\uD1A0, \uBC1C\uB80C\uD2F0\uB178\uB77C\uACE0 \uC801\uC2B5\uB2C8\uB2E4. \uBC1C\uB80C\uD2F0\uB178\uAC00 \uB204\uAD6C\uC778\uC9C0\uB294 \uBD84\uBA85\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC1E0\uCC3D\uC0B4 \uC548\uCABD\uC774 \uADF8 \uC790\uB9AC\uC785\uB2C8\uB2E4.",img:"maesta"}],["msaints",{t:"\uB2E4\uC12F \uC131\uC778",s:"\uC2DC\uBAA8\uB124 \uB9C8\uB974\uD2F0\uB2C8 \xB7 \uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uC2DC\uC5D0\uB098 \uD654\uAC00 \uC2DC\uBAA8\uB124 \uB9C8\uB974\uD2F0\uB2C8\uAC00 \uC12C\uC138\uD55C \uAE08\uBE5B \uD6C4\uAD11\uACFC \uD568\uAED8 \uC131\uC778\uB4E4\uC744 \uB098\uB780\uD788 \uADF8\uB838\uC2B5\uB2C8\uB2E4.",img:"msaints"}],["youth",{t:"\uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC5B4\uB9B0 \uC2DC\uC808",s:"\uC870\uD1A0 \uACF5\uBC29 \xB7 \uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C \uCC9C\uC7A5",d:"\uC2E0\uC790\uC11D \uCABD \uB9E8 \uC704\uC5D0 \uBC29\uBB38\uACFC \uD0C4\uC0DD, \uADF8 \uC544\uB798\uC5D0 \uB3D9\uBC29 \uBC15\uC0AC\uC758 \uACBD\uBC30\uC640 \uC131\uC804 \uBD09\uD5CC\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC81C\uB300 \uCABD\uC73C\uB85C \uB118\uC5B4\uAC00\uBA74 \uB9E8 \uC704\uC5D0 \uC774\uC9D1\uD2B8 \uD53C\uB09C\uACFC \uBB34\uC8C4\uD55C \uC544\uAE30\uB4E4\uC758 \uC8FD\uC74C, \uADF8 \uC544\uB798\uC5D0 \uC131\uC804\uC5D0\uC11C\uC758 \uD1A0\uB860\uACFC \uC9D1\uC73C\uB85C \uB3CC\uC544\uC634\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4.",img:"nativity"}],["fchild",{t:"\uD0D1\uC5D0\uC11C \uB5A8\uC5B4\uC9C4 \uC544\uC774",s:"\uC870\uD1A0 \uACF5\uBC29 \xB7 \uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uB85C\uB9C8\uC758 \uC2A4\uD53C\uB2C8 \uC9D1\uC548 \uD0D1\uC5D0\uC11C \uD55C \uC544\uC774\uAC00 \uB5A8\uC5B4\uC84C\uC9C0\uB9CC, \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uB3C4\uC6C0\uC73C\uB85C \uB2E4\uCE58\uC9C0 \uC54A\uACE0 \uC0B4\uC544\uB0AC\uB2E4\uB294 \uAE30\uC801\uC785\uB2C8\uB2E4. \uD558\uB298\uC5D0\uC11C \uCC9C\uC0AC\uAC00 \uB0B4\uB824\uC640 \uC544\uC774\uB97C \uBC1B\uCE58\uACE0, \uC544\uB798\uC5D0\uC11C\uB294 \uC0AC\uB78C\uB4E4\uC774 \uBB34\uB98E\uC744 \uAFC7\uACE0 \uAC10\uC0AC\uD569\uB2C8\uB2E4. \uC624\uB978\uCABD \uAC74\uBB3C\uC758 \uC544\uB798\uCABD\uC740 \uC0AC\uC9C4\uC5D0\uC11C \uAC00\uB824\uC838 \uD750\uB9AC\uAC8C \uBA54\uC6E0\uC2B5\uB2C8\uB2E4.",img:"fchild"}],["sessa",{t:"\uC218\uC5D0\uC0AC \uC18C\uB144\uC758 \uC8FD\uC74C\uACFC \uB418\uC0B4\uC544\uB0A8",s:"\uC870\uD1A0 \uACF5\uBC29 \xB7 \uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C \uB05D\uBCBD",d:"\uC218\uC5D0\uC0AC\uC5D0\uC11C \uC9D1\uC774 \uBB34\uB108\uC838 \uD55C \uC18C\uB144\uC774 \uC8FD\uC790, \uC5B4\uBA38\uB2C8\uAC00 \uD504\uB780\uCE58\uC2A4\uCF54\uC5D0\uAC8C \uB9E4\uB2EC\uB824 \uAE30\uB3C4\uD569\uB2C8\uB2E4. \uC81C\uB300 \uCABD \uADF8\uB9BC\uC740 \uBB34\uB108\uC9C4 \uC9D1\uC5D0\uC11C \uC544\uC774\uB97C \uAEBC\uB0B4 \uC2AC\uD37C\uD558\uB294 \uC7A5\uBA74\uC774\uACE0, \uC2E0\uC790\uC11D \uCABD \uADF8\uB9BC\uC740 \uC131\uC778\uC774 \uB098\uD0C0\uB098 \uC544\uC774\uAC00 \uB418\uC0B4\uC544\uB09C \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC131\uC778\uC774 \uC138\uC0C1\uC744 \uB5A0\uB09C \uB4A4\uC5D0 \uC77C\uC5B4\uB0AC\uB2E4\uACE0 \uC804\uD558\uB294 \uAE30\uC801\uC785\uB2C8\uB2E4.",img:"sesD"}],["annun",{t:"\uC218\uD0DC\uACE0\uC9C0",s:"\uC870\uD1A0 \uACF5\uBC29 \xB7 \uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9 \uC785\uAD6C \uC704",d:"\uC544\uCE58 \uC67C\uCABD\uC5D0\uC11C \uAC00\uBE0C\uB9AC\uC5D8 \uCC9C\uC0AC\uAC00 \uC190\uC744 \uB4E4\uC5B4 \uC778\uC0AC\uD558\uACE0, \uC624\uB978\uCABD\uC5D0\uC11C \uB9C8\uB9AC\uC544\uAC00 \uC608\uC218\uB2D8\uC744 \uB0B3\uC73C\uB9AC\uB77C\uB294 \uC18C\uC2DD\uC744 \uB4E3\uC2B5\uB2C8\uB2E4.",img:"tnAn"}],["smad",{t:"\uC131\uBAA8\uC790\uC640 \uB450 \uC131\uC778 \uC655\uC871",s:"\uC2DC\uBAA8\uB124 \uB9C8\uB974\uD2F0\uB2C8 \xB7 \uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uAC00\uC6B4\uB370 \uC131\uBAA8\uC790\uB97C \uB450\uACE0 \uC655\uAD00\uC744 \uC4F4 \uB450 \uC131\uC778\uC774 \uC11C \uC788\uC2B5\uB2C8\uB2E4. \uB450 \uC0AC\uB78C\uC740 \uD5DD\uAC00\uB9AC\uC758 \uC2A4\uD14C\uD30C\uB178\uC640 \uB77C\uB514\uC2AC\uB77C\uC624\uB85C \uBD05\uB2C8\uB2E4. \uC606 \uB05D\uBCBD\uC758 \uC131\uC778\uB4E4\uACFC \uD55C \uBB36\uC74C\uC73C\uB85C \uADF8\uB9B0 \uC791\uD488\uC785\uB2C8\uB2E4.",img:"smad"}],["immac",{t:"원죄 없으신 성모상",s:"알칸타라의 성 베드로 경당에서 큰 아치로 이어진 자리",d:"나무로 깎아 색을 입힌 16세기 말의 성모상입니다. 금빛 옷에 별을 수놓은 푸른 겉옷을 두르고 두 손을 모았습니다. 묵주를 걸치고, 머리 뒤에는 작은 등이 둘린 빛무리가 있습니다. 앞에는 무릎을 꿇고 기도하는 자리와 초를 봉헌하는 자리가 있습니다."}],["cben",{t:"\uCD95\uBCF5\uD558\uB294 \uADF8\uB9AC\uC2A4\uB3C4",s:"\uC624\uB978\uCABD \uB0A0\uAC1C \uACC4\uB2E8 \uBB38 \uC704",d:"\uACC4\uB2E8\uC744 \uC624\uB974\uBA74 \uB098\uC624\uB294 \uBB38 \uC704, \uD478\uB978 \uBCBD\uC758 \uB465\uADFC \uD2C0 \uC548\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. \uADF8\uB298\uC9C4 \uC790\uB9AC\uB77C \uC5B4\uB461\uAC8C \uBCF4\uC785\uB2C8\uB2E4.",img:"tnCb"}],["fben",{t:"\uCD95\uBCF5\uD558\uB294 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54",s:"\uC67C\uCABD \uB0A0\uAC1C \uACC4\uB2E8 \uBB38 \uC704",d:"\uACC4\uB2E8\uC744 \uC624\uB974\uBA74 \uB098\uC624\uB294 \uBB38 \uC704, \uBCC4\uC774 \uB72C \uD478\uB978 \uBCBD\uC758 \uB465\uADFC \uD2C0 \uC548\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. \uB9DE\uC740\uD3B8 \uC624\uB978\uCABD \uB0A0\uAC1C\uC758 \uAC19\uC740 \uC790\uB9AC\uC5D0\uB294 \uCD95\uBCF5\uD558\uB294 \uADF8\uB9AC\uC2A4\uB3C4\uAC00 \uC788\uC2B5\uB2C8\uB2E4.",img:"tsFr"}],["fdeath",{t:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC640 \uC8FD\uC74C",s:"\uC870\uD1A0 \uACF5\uBC29 \xB7 \uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uC655\uAD00\uC744 \uC4F4 \uD574\uACE8\uC774 \uAD00 \uC55E\uC5D0 \uC11C \uC788\uACE0, \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uD55C \uC190\uC73C\uB85C \uADF8 \uC8FD\uC74C\uC744 \uAC00\uB9AC\uD0B5\uB2C8\uB2E4. \uC655\uAD00\uC744 \uC4F4 \uC0AC\uB78C\uB3C4 \uC8FD\uC74C\uC744 \uD53C\uD558\uC9C0 \uBABB\uD55C\uB2E4\uB294 \uB73B\uC785\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \u300C\uD53C\uC870\uBB3C\uC758 \uB178\uB798\u300D\uC5D0\uC11C \uC8FD\uC74C\uC744 \uC790\uB9E4\uB77C\uACE0 \uBD88\uB800\uC2B5\uB2C8\uB2E4.",img:"fdeath"}],["nicNew",{t:"\uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9\uC758 \uB2E4\uB978 \uC7A5\uBA74\uB4E4",s:"\uC870\uD1A0\uC640 \uACF5\uBC29 \xB7 \uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9 \uCC9C\uC7A5\uACFC \uBCBD",d:"\uCC9C\uC7A5\uACFC \uBCBD\uC5D0 \uB2C8\uCF5C\uB77C\uC624\uC758 \uC774\uC57C\uAE30\uAC00 \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uC8C4 \uC5C6\uB294 \uC138 \uC0AC\uB78C\uC758 \uCC98\uD615\uC744 \uB9C9\uACE0, \uD669\uC81C\uC758 \uAFC8\uC5D0 \uB098\uD0C0\uB098 \uAC07\uD78C \uC774\uB4E4\uC744 \uD480\uC5B4 \uC8FC\uAC8C \uD569\uB2C8\uB2E4. \uD3ED\uD48D\uC744 \uB9CC\uB09C \uC120\uC6D0\uB4E4\uC744 \uAD6C\uD558\uB294 \uADF8\uB9BC\uC740 \uB9CE\uC774 \uC0C1\uD588\uC2B5\uB2C8\uB2E4. \uADF8 \uC544\uB798\uB85C\uB294 \uC8FD\uC740 \uC544\uC774\uB97C \uB418\uC0B4\uB9AC\uACE0, \uC885\uC73C\uB85C \uBD99\uC7A1\uD600 \uAC04 \uC18C\uB144\uC744 \uCD95\uC77C\uC5D0 \uBD80\uBAA8\uC5D0\uAC8C \uB3CC\uB824\uBCF4\uB0B4\uB294 \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4.\n\n\uC785\uAD6C \uC544\uCE58 \uC548\uCABD\uC5D0\uB294 \uC5EC\uC12F \uC30D\uC758 \uC131\uC778\uC774 \uC11C \uC788\uC2B5\uB2C8\uB2E4. \uD30C\uB3C4\uBC14\uC758 \uC548\uD1A0\uB2C8\uC624\uC640 \uD504\uB780\uCE58\uC2A4\uCF54, \uD074\uB77C\uB77C\uC640 \uD5DD\uAC00\uB9AC\uC758 \uC5D8\uB9AC\uC0AC\uBCB3\uB3C4 \uC788\uC2B5\uB2C8\uB2E4. \uC785\uAD6C \uBCBD \uC548\uCABD\uC5D0\uB294 \uB9C9\uB2EC\uB808\uB098\uC640 \uC138\uB840\uC790 \uC694\uD55C\uC774 \uC788\uC2B5\uB2C8\uB2E4.",img:"nkSc"}],["mgCom",{t:"\uB9C9\uB2EC\uB808\uB098\uC758 \uB9C8\uC9C0\uB9C9 \uC601\uC131\uCCB4",s:"\uC870\uD1A0\uC640 \uACF5\uBC29 \xB7 \uB9C9\uB2EC\uB808\uB098 \uACBD\uB2F9 \uC67C\uCABD \uBC18\uB2EC \uBCBD",d:"\uAE34 \uC740\uC218 \uC0DD\uD65C \uB05D\uC5D0 \uB9C9\uB2EC\uB808\uB098\uAC00 \uB9C9\uC2DC\uBBF8\uB178 \uC8FC\uAD50\uC5D0\uAC8C \uB9C8\uC9C0\uB9C9 \uC601\uC131\uCCB4\uB97C \uD558\uACE0, \uCC9C\uC0AC\uB4E4\uC774 \uB9C9\uB2EC\uB808\uB098\uB97C \uD558\uB298\uB85C \uB4E4\uC5B4 \uC62C\uB9BD\uB2C8\uB2E4.",img:"mgCm"}],["cathL",{t:"\uC131\uB140 \uCE74\uD0C0\uB9AC\uB098\uC758 \uC0DD\uC560 (\uC67C\uCABD)",s:"\uCE74\uD0C0\uB9AC\uB098 \uACBD\uB2F9 \uC67C\uCABD \uBCBD \xB7 \uBCFC\uB85C\uB0D0\uC758 \uC548\uB4DC\uB808\uC544",d:"\uC815\uBA74\uC5D0\uC11C \uCC0D\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC744 \uBCBD\uC5D0 \uC785\uD614\uC2B5\uB2C8\uB2E4. \uC606\uBCBD\uC740 \uBE44\uC2A4\uB4EC\uD788 \uCC0D\uD600 \uC870\uAE08 \uB298\uC5B4\uB098 \uBCF4\uC785\uB2C8\uB2E4. \uC544\uB798\uC5D0\uB294 \uC131\uC778 \uC138 \uBD84\uACFC \uADF8 \uC55E\uC5D0 \uBB34\uB98E \uAFC7\uC740 \uCD94\uAE30\uACBD, \uADF8\uB9AC\uACE0 \uC2DC\uB098\uC774 \uC0B0\uC5D0 \uCE74\uD0C0\uB9AC\uB098\uB97C \uBB3B\uB294 \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC704\uC5D0\uB294 \uCC9C\uC0AC\uAC00 \uACE0\uBB38 \uBC14\uD034\uB97C \uBD80\uC218\uB294 \uC7A5\uBA74, \uCCA0\uD559\uC790\uB4E4\uACFC \uD1A0\uB860\uD558\uB294 \uC7A5\uBA74, \uCC38\uC218\uB2F9\uD55C \uCE74\uD0C0\uB9AC\uB098\uB97C \uCC9C\uC0AC\uB4E4\uC774 \uC62E\uAE30\uB294 \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4."}],["cathR",{t:"\uC131\uB140 \uCE74\uD0C0\uB9AC\uB098\uC758 \uC0DD\uC560 (\uC624\uB978\uCABD)",s:"\uCE74\uD0C0\uB9AC\uB098 \uACBD\uB2F9 \uC624\uB978\uCABD \uBCBD \xB7 \uBCFC\uB85C\uB0D0\uC758 \uC548\uB4DC\uB808\uC544",d:"\uC815\uBA74\uC5D0\uC11C \uCC0D\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC744 \uBCBD\uC5D0 \uC785\uD614\uC2B5\uB2C8\uB2E4. \uC606\uBCBD\uC740 \uBE44\uC2A4\uB4EC\uD788 \uCC0D\uD600 \uC870\uAE08 \uB298\uC5B4\uB098 \uBCF4\uC785\uB2C8\uB2E4. \uC544\uB798\uC5D0\uB294 \uC8FC\uAD50 \uC131\uC778 \uC138 \uBD84\uACFC, \uC740\uC218\uC790\uB97C \uB9CC\uB09C \uCE74\uD0C0\uB9AC\uB098\uAC00 \uC544\uAE30 \uC608\uC218\uC640 \uC2E0\uBE44\uB85C\uC6B4 \uD63C\uC778\uC744 \uB9FA\uB294 \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC704\uC5D0\uB294 \uD669\uC81C \uC55E\uC5D0 \uC120 \uCE74\uD0C0\uB9AC\uB098, \uAC10\uC625\uC73C\uB85C \uCE74\uD0C0\uB9AC\uB098\uB97C \uCC3E\uC544\uC628 \uD669\uD6C4, \uADF8 \uBBFF\uC74C \uB54C\uBB38\uC5D0 \uCC38\uC218\uB2F9\uD558\uB294 \uD669\uD6C4\uAC00 \uC788\uC2B5\uB2C8\uB2E4."}],["antoL",{t:"\uAD50\uD669 \uC55E\uC5D0\uC11C \uC124\uAD50\uD558\uB294 \uC548\uD1A0\uB2C8\uC624",s:"\uCCB4\uC0AC\uB808 \uC138\uB974\uBA54\uC774 \xB7 \uC548\uD1A0\uB2C8\uC624 \uACBD\uB2F9 \uC67C\uCABD \uBCBD",d:"\uBC18\uB2EC \uBCBD\uC5D0\uC11C \uC548\uD1A0\uB2C8\uC624\uAC00 \uAD50\uD669\uACFC \uCD94\uAE30\uACBD\uB4E4 \uC55E\uC5D0\uC11C \uC124\uAD50\uD569\uB2C8\uB2E4. \uADF8 \uC544\uB798 \uC67C\uCABD\uC740 \uC5EC\uC778\uACFC \uC544\uAE30 \uC55E\uC5D0 \uC120 \uC548\uD1A0\uB2C8\uC624, \uC624\uB978\uCABD\uC740 \uCC45\uC0C1 \uC55E\uC758 \uC548\uD1A0\uB2C8\uC624\uC640 \uADF8 \uBAA8\uC2B5\uC744 \uC9C0\uCF1C\uBCF4\uB294 \uADC0\uC871\uC785\uB2C8\uB2E4.",img:"paPo"}],["antoR",{t:"\uB178\uC0C8\uC758 \uAE30\uC801",s:"\uCCB4\uC0AC\uB808 \uC138\uB974\uBA54\uC774 \xB7 \uC548\uD1A0\uB2C8\uC624 \uACBD\uB2F9 \uC624\uB978\uCABD \uBCBD",d:"\uC131\uCCB4\uB97C \uBBFF\uC9C0 \uC54A\uB358 \uC0AC\uB78C\uC758 \uAD76\uC8FC\uB9B0 \uB178\uC0C8\uAC00, \uBA39\uC774\uB97C \uB450\uACE0\uB3C4 \uC548\uD1A0\uB2C8\uC624\uAC00 \uB4E0 \uC131\uCCB4 \uC55E\uC5D0 \uBB34\uB98E\uC744 \uAFC7\uC2B5\uB2C8\uB2E4. \uC544\uB798\uC5D0\uB294 \uBCD1\uC790\uB97C \uB9CC\uB098\uB294 \uC218\uC0AC\uB4E4\uACFC \uAD50\uD669\uC744 \uBD59\uB294 \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4.",img:"paMu"}],["antoO",{t:"\uC548\uD1A0\uB2C8\uC624\uC758 \uC804\uAD6C\uB85C \uC0B4\uC544\uB09C \uC0AC\uB78C\uB4E4",s:"\uCCB4\uC0AC\uB808 \uC138\uB974\uBA54\uC774 \xB7 \uC548\uD1A0\uB2C8\uC624 \uACBD\uB2F9 \uC785\uAD6C \uC704",d:"\uC67C\uCABD\uC5D0\uC11C\uB294 \uC8FD\uC740 \uC774\uAC00 \uBB34\uB364\uC5D0\uC11C \uB2E4\uC2DC \uC77C\uC5B4\uB098\uACE0, \uC624\uB978\uCABD\uC5D0\uC11C\uB294 \uBC14\uB2E4\uC5D0 \uBE60\uC9C4 \uC0AC\uB78C\uB4E4\uC774 \uBB4D\uC73C\uB85C \uC62C\uB77C\uC635\uB2C8\uB2E4. \uC548\uD1A0\uB2C8\uC624\uC758 \uC804\uAD6C\uB85C \uC77C\uC5B4\uB09C \uAE30\uC801\uC73C\uB85C \uBCF4\uC774\uC9C0\uB9CC, \uC5B4\uB290 \uC774\uC57C\uAE30\uC778\uC9C0\uB294 \uC790\uB8CC\uC5D0\uC11C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC544\uCE58\uC5D0\uB294 \uC774\uB984\uC744 \uC801\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uCD08\uAE30 \uB3D9\uB8CC\uB4E4\uC774 \uB458\uC529 \uADF8\uB824\uC838 \uC788\uACE0, \uCC9C\uC7A5\uC5D0\uB294 \uAD6C\uB984 \uC704\uC5D0 \uC549\uC740 \uC131\uC778\uB4E4\uC774 \uC788\uC2B5\uB2C8\uB2E4.",img:"paFi"}],["stefL",{t:"\uC131 \uC2A4\uD14C\uD30C\uB178\uC758 \uC21C\uAD50",s:"\uB3C4\uB178 \uB3C4\uB2C8 \xB7 \uB8E8\uB3C4\uBE44\uCF54 \uACBD\uB2F9 \uC67C\uCABD \uBCBD",d:"\uAD50\uD68C\uC758 \uCCAB \uC21C\uAD50\uC790 \uC2A4\uD14C\uD30C\uB178\uAC00 \uBB34\uB98E\uC744 \uAFC7\uACE0, \uC0AC\uB78C\uB4E4\uC774 \uC591\uC606\uC5D0\uC11C \uB3CC\uC744 \uB358\uC9D1\uB2C8\uB2E4. \uC2A4\uD14C\uD30C\uB178\uB294 \uC228\uC744 \uAC70\uB450\uBA70 \uC774\uB4E4\uC744 \uC6A9\uC11C\uD574 \uB2EC\uB77C\uACE0 \uAE30\uB3C4\uD588\uC2B5\uB2C8\uB2E4. \uB9E8 \uC704 \uD558\uB298\uC5D0\uB294 \uC0BC\uC704\uC77C\uCCB4 \uD558\uB290\uB2D8\uC774 \uACC4\uC2ED\uB2C8\uB2E4. \uC544\uB798\uC758 \uBD84\uD64D\uBE5B \uCE78\uC740 \uC2E4\uC81C\uB85C\uB3C4 \uADF8\uB9BC\uC774 \uC5C6\uB294 \uC790\uB9AC\uC785\uB2C8\uB2E4.",img:"sfMa"}],["stefR",{t:"\uD68C\uB2F9\uC5D0\uC11C \uB17C\uC7C1\uD558\uB294 \uC131 \uC2A4\uD14C\uD30C\uB178",s:"\uB3C4\uB178 \uB3C4\uB2C8 \xB7 \uB8E8\uB3C4\uBE44\uCF54 \uACBD\uB2F9 \uC624\uB978\uCABD \uBCBD",d:"\uC2A4\uD14C\uD30C\uB178\uAC00 \uB192\uC740 \uC790\uB9AC\uC5D0 \uC549\uC544 \uD68C\uB2F9\uC5D0 \uBAA8\uC778 \uC728\uBC95 \uD559\uC790\uB4E4\uACFC \uB17C\uC7C1\uD569\uB2C8\uB2E4. \uCC9C\uC7A5\uC5D0\uB294 \uC608\uC5B8\uC790\uC640 \uC2DC\uBE4C\uB77C, \uCC9C\uC0AC\uB4E4\uC774, \uC785\uAD6C \uC704\uC5D0\uB294 \uC2A4\uD14C\uD30C\uB178\uAC00 \uC608\uB8E8\uC0B4\uB818 \uBC16\uC73C\uB85C \uB04C\uB824 \uB098\uAC00\uB294 \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC544\uCE58 \uC548\uCABD\uC5D0\uB294 \uC131\uB839\uC744 \uB73B\uD558\uB294 \uBE44\uB458\uAE30\uAC00 \uC788\uC2B5\uB2C8\uB2E4.",img:"sfSe"}],["nicL",{t:"\uC131 \uB2C8\uCF5C\uB77C\uC624\uC758 \uC0DD\uC560",s:"\uC870\uD1A0 \uACF5\uBC29 \xB7 \uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9 \uC606\uBCBD",d:"\uC606\uBCBD\uC5D0\uB294 \uAC00\uB09C\uD55C \uC138 \uC790\uB9E4\uC758 \uBC29\uC5D0 \uAE08\uB369\uC774\uB97C \uB358\uC838 \uC8FC\uB294 \uC7A5\uBA74, \uCC38\uC218\uB2F9\uD560 \uC138 \uC0AC\uB78C\uC744 \uAD6C\uD558\uB294 \uC7A5\uBA74, \uC798\uBABB\uC744 \uB258\uC6B0\uCE58\uB294 \uC9D1\uC815\uAD00\uC744 \uC6A9\uC11C\uD558\uB294 \uC7A5\uBA74, \uBD99\uC7A1\uD600 \uAC04 \uC18C\uB144\uC744 \uAD6C\uD558\uB294 \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB9E8 \uC544\uB798 \uC904\uC5D0\uB294 \uC0AC\uB3C4\uB4E4\uC774 \uC11C \uC788\uC2B5\uB2C8\uB2E4.",img:"nicGold"}],["orsD",{t:"\uADF8\uB9AC\uC2A4\uB3C4\uAED8 \uB4DC\uB9AC\uB294 \uBD09\uD5CC",s:"\uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9 \uC785\uAD6C \uC704 \uC548\uCABD",d:"\uADF8\uB9AC\uC2A4\uB3C4 \uC591\uC606\uC5D0\uC11C \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC640 \uC131 \uB2C8\uCF5C\uB77C\uC624\uAC00 \uC624\uB974\uC2DC\uB2C8 \uC9D1\uC548\uC758 \uD615\uC81C \uB098\uD3F4\uB808\uC624\uB124\uC640 \uC794 \uAC00\uC5D0\uD0C0\uB178\uB97C \uADF8\uB9AC\uC2A4\uB3C4\uAED8 \uC18C\uAC1C\uD569\uB2C8\uB2E4. \uC591\uC606\uC5D0\uB294 \uCD94\uAE30\uACBD\uB4E4\uC774 \uBB34\uB98E\uC744 \uAFC7\uACE0 \uC788\uC2B5\uB2C8\uB2E4.",img:"nicRed"}],["passion",{t:"\uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC218\uB09C",s:"\uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0 \xB7 \uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C \uCC9C\uC7A5",d:"\uC81C\uB300 \uCABD \uB9E8 \uC704\uC5D0 \uC608\uB8E8\uC0B4\uB818 \uC785\uC131\uACFC \uCD5C\uD6C4\uC758 \uB9CC\uCC2C, \uADF8 \uC544\uB798\uC5D0 \uBC1C\uC744 \uC53B\uC5B4 \uC8FC\uC2EC\uACFC \uBD99\uC7A1\uD788\uC2EC\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC2E0\uC790\uC11D \uCABD \uB9E8 \uC704\uB294 \uCC44\uCC0D\uC9C8\uACFC \uAC08\uBC14\uB9AC\uC544\uB85C \uAC00\uB294 \uAE38\uC785\uB2C8\uB2E4. \uCD5C\uD6C4\uC758 \uB9CC\uCC2C \uC67C\uCABD\uC758 \uC791\uC740 \uBD80\uC5CC\uC5D0\uC11C\uB294 \uC2DC\uC885\uB4E4\uC774 \uC811\uC2DC\uB97C \uB2E6\uACE0 \uAC1C\uC640 \uACE0\uC591\uC774\uAC00 \uBD88\uAC00\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. \uC81C\uB300 \uCABD \uB9E8 \uC544\uB798 \uAD6C\uC11D\uC5D0\uB294 \uBAA9\uC744 \uB9E8 \uC720\uB2E4\uAC00 \uC788\uC2B5\uB2C8\uB2E4.",img:"lsupper"}],["ldepo",{t:"\uC2ED\uC790\uAC00\uC5D0\uC11C \uB0B4\uB9BC\uACFC \uBB34\uB364\uC5D0 \uBAA8\uC2EC",s:"\uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0 \xB7 \uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C \uB05D\uBCBD",d:"\uC2E0\uC790\uC11D \uCABD\uC5D0\uB294 \uC2ED\uC790\uAC00\uC5D0\uC11C \uB0B4\uB9AC\uB294 \uC7A5\uBA74\uACFC \uADF8 \uC704\uC5D0 \uC800\uC2B9\uC5D0 \uB0B4\uB824\uAC00\uC2E0 \uADF8\uB9AC\uC2A4\uB3C4\uAC00, \uC81C\uB300 \uCABD\uC5D0\uB294 \uBB34\uB364\uC5D0 \uBAA8\uC2DC\uB294 \uC7A5\uBA74\uACFC \uADF8 \uC704\uC5D0 \uBD80\uD65C\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC704\uC758 \uB450 \uADF8\uB9BC\uC740 \uC544\uCE58\uC640 \uCC9C\uC7A5 \uC0AC\uC774\uC758 \uC138\uBAA8\uAF34 \uC790\uB9AC\uC5D0 \uB9DE\uCD94\uC5B4 \uADF8\uB838\uC2B5\uB2C8\uB2E4.",img:"ldepo"}],["lbench",{t:"\uADF8\uB824\uC9C4 \uC758\uC790\uC640 \uB124 \uC131\uC778",s:"\uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0 \xB7 \uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C \uB05D\uBCBD",d:"\uC9C4\uC9DC\uCC98\uB7FC \uBCF4\uC774\uB3C4\uB85D \uADF8\uB9B0 \uBE48 \uC758\uC790\uC785\uB2C8\uB2E4. \uCC9C\uC744 \uB36E\uC740 \uC758\uC790 \uC704\uB85C \uC131\uC778 \uB124 \uBD84\uC758 \uBC18\uC2E0\uC0C1\uC774 \uC791\uC740 \uC561\uC790\uCC98\uB7FC \uB298\uC5B4\uC11C \uC788\uC2B5\uB2C8\uB2E4.",img:"parch"}],["lcru",{t:"\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC",s:"\uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0 \xB7 \uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uB9CE\uC740 \uC778\uBB3C\uACFC \uB9D0\uB4E4\uC774 \uC2ED\uC790\uAC00 \uC544\uB798\uB97C \uBA54\uC6B4 \uD070 \uC7A5\uBA74\uC73C\uB85C, \uCC9C\uC7A5 \uD55C\uCABD\uC758 \uB450 \uC904 \uB192\uC774\uB97C \uB2E4 \uCC28\uC9C0\uD569\uB2C8\uB2E4. \uC544\uB798\uCABD \uAC00\uC6B4\uB370\uB294 \uD68C\uBCBD\uC774 \uB5A8\uC5B4\uC838 \uB098\uAC00 \uADF8\uB9BC\uC774 \uC0AC\uB77C\uC84C\uC2B5\uB2C8\uB2E4.",img:"lcru"}],["lmad",{t:"\uC131\uBAA8\uC790\uC640 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54, \uC131 \uC694\uD55C",s:"\uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0 \xB7 \uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uAE08\uBE5B \uBC14\uD0D5 \uC704\uC5D0\uC11C \uC131\uBAA8\uC640 \uC544\uAE30\uAC00 \uC11C\uB85C\uB97C \uBC14\uB77C\uBD05\uB2C8\uB2E4. \uD574 \uC9C8 \uB158 \uBE5B\uC744 \uBC1B\uC73C\uBA74 \uD2B9\uD788 \uC544\uB984\uB2E4\uC6CC \u300C\uC11D\uC591\uC758 \uC131\uBAA8\u300D\uB77C\uACE0\uB3C4 \uBD80\uB985\uB2C8\uB2E4. \uC131\uBAA8\uB294 \uC5C4\uC9C0\uB85C \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uAC00\uB9AC\uD0A4\uACE0 \uC788\uC2B5\uB2C8\uB2E4.",img:"lmadonna"}],["lstig",{t:"\uC624\uC0C1\uC744 \uBC1B\uB294 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54",s:"\uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0 \xB7 \uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uB77C \uBCA0\uB974\uB098\uC0B0\uC758 \uBC14\uC704\uC640 \uACE8\uC9DC\uAE30 \uC0AC\uC774\uC5D0\uC11C \uC624\uC0C1\uC744 \uBC1B\uB294 \uC7A5\uBA74\uC785\uB2C8\uB2E4.",img:"lstig"}],["martin",{t:"\uC131 \uB9C8\uB974\uD2F0\uB178 \uACBD\uB2F9",s:"\uC2DC\uBAA8\uB124 \uB9C8\uB974\uD2F0\uB2C8 \xB7 1310\uB144\uB300 \xB7 \uD558\uBD80\uC131\uB2F9 \uC67C\uCABD",d:`4\uC138\uAE30 \uD22C\uB974\uC758 \uC8FC\uAD50 \uC131 \uB9C8\uB974\uD2F0\uB178\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uAD70\uC778\uC774\uB358 \uB9C8\uB974\uD2F0\uB178\uAC00 \uCD94\uC704\uC5D0 \uB5A0\uB294 \uAC70\uC9C0\uC5D0\uAC8C \uB9DD\uD1A0\uB97C \uBC18\uC73C\uB85C \uC798\uB77C \uC900 \uC774\uC57C\uAE30\uB85C \uC798 \uC54C\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4.

\uD504\uB780\uCE58\uC2A4\uCF54\uD68C \uCD9C\uC2E0\uC758 \uC820\uD2F8\uB808 \uB2E4 \uBAAC\uD14C\uD53C\uC624\uB808 \uCD94\uAE30\uACBD\uC774 1312\uB144\uC5D0 \uAE08\uD654 600\uD53C\uC624\uB9AC\uB178\uB97C \uB0B4\uC5B4 \uB9C8\uB828\uD588\uC2B5\uB2C8\uB2E4. \uCD94\uAE30\uACBD\uC740 \uC644\uC131\uC744 \uBCF4\uC9C0 \uBABB\uD558\uACE0 \uADF8\uD574\uC5D0 \uC138\uC0C1\uC744 \uB5A0\uB0AC\uC2B5\uB2C8\uB2E4. \uC785\uAD6C \uC704 \uC548\uCABD\uC5D0 \uC131\uC778 \uC55E\uC5D0 \uBB34\uB98E \uAFC7\uC740 \uCD94\uAE30\uACBD\uC774 \uADF8\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4.

\uC2DC\uBAA8\uB124 \uB9C8\uB974\uD2F0\uB2C8\uAC00 \uB9C8\uB974\uD2F0\uB178\uC758 \uC0DD\uC560 \uC5F4 \uC7A5\uBA74\uC744 \uC591\uCABD \uBCBD\uC5D0\uC11C \uCC9C\uC7A5\uAE4C\uC9C0 \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC785\uAD6C \uC544\uCE58 \uC548\uCABD\uC5D0\uB294 \uC131\uC778 \uC5EC\uB35F \uBD84\uC774 \uB458\uC529 \uC11C \uC788\uC2B5\uB2C8\uB2E4. \uC548\uD1A0\uB2C8\uC624\uC640 \uD504\uB780\uCE58\uC2A4\uCF54, \uB9C9\uB2EC\uB808\uB098\uC640 \uCE74\uD0C0\uB9AC\uB098, \uB450 \uBD84\uC758 \uB8E8\uB3C4\uBE44\uCF54, \uD074\uB77C\uB77C\uC640 \uC5D8\uB9AC\uC0AC\uBCB3\uC785\uB2C8\uB2E4.

\uC81C\uB300 \uC704\uC5D0\uB294 \uC608\uC218 \uC131\uC2EC\uC0C1\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC67C\uCABD \uBCBD\uC758 \uB9C9\uD78C \uC544\uCE58 \uC55E\uC5D0\uB294 \uC131\uB140\uC0C1\uC774 \uC788\uB294\uB370, \uC7A5\uBBF8\uB97C \uC548\uACE0 \uC788\uC5B4 \uD5DD\uAC00\uB9AC\uC758 \uC131\uB140 \uC5D8\uB9AC\uC0AC\uBCB3\uC73C\uB85C \uBCF4\uC785\uB2C8\uB2E4. \uC624\uB978\uCABD \uBCBD\uC758 \uBB38\uC740 \uC548\uB4DC\uB808\uC544 \uACBD\uB2F9\uC73C\uB85C \uC774\uC5B4\uC9D1\uB2C8\uB2E4.

\uBCBD\uD654\uC640 \uB3CC\uBCBD, \uCC9C\uC7A5, \uC81C\uB300\uB294 \uC2E4\uC81C \uC0AC\uC9C4\uC744 \uD3B4\uC11C \uC62E\uACBC\uC2B5\uB2C8\uB2E4. \uBC29\uC758 \uD06C\uAE30\uB294 \uC0AC\uC9C4\uC758 \uBE44\uB840\uB85C \uC5B4\uB9BC\uD55C \uAC83\uC774\uBA70, \uC7B0 \uAC12\uC774 \uC544\uB2D9\uB2C8\uB2E4. \uC0C9\uC720\uB9AC\uB294 \uBC24\uC5D0 \uCC0D\uC740 \uC0AC\uC9C4\uC758 \uBB34\uB2AC\uB97C \uB0AE\uCC98\uB7FC \uBC1D\uD78C \uAC83\uC774\uC5B4\uC11C \uBE5B\uAE54\uC774 \uC2E4\uC81C\uC640 \uB2E4\uB985\uB2C8\uB2E4. \uBD09\uD5CC\uCD08\uC640 \uC548\uB0B4\uD310, \uC758\uC790\uB294 \uC62E\uAE30\uC9C0 \uC54A\uC558\uACE0, \uADF8\uAC83\uB4E4\uC5D0 \uAC00\uB9B0 \uBCBD\uC740 \uAC19\uC740 \uBB34\uB2AC\uB85C \uC774\uC5B4 \uCC44\uC6E0\uC2B5\uB2C8\uB2E4.`,img:"mtPc"}],["smL",{t:"\uB9DD\uD1A0\uB97C \uB098\uB208 \uB9C8\uB974\uD2F0\uB178",s:"\uC2DC\uBAA8\uB124 \uB9C8\uB974\uD2F0\uB2C8 \xB7 \uB9C8\uB974\uD2F0\uB178 \uACBD\uB2F9 \uC67C\uCABD \uBCBD",d:"\uC544\uB798 \uC67C\uCABD\uC5D0\uC11C \uB9C8\uB974\uD2F0\uB178\uAC00 \uCD94\uC704\uC5D0 \uB5A0\uB294 \uC774\uC5D0\uAC8C \uB9DD\uD1A0\uB97C \uC798\uB77C \uC90D\uB2C8\uB2E4. \uADF8 \uC624\uB978\uCABD\uC740 \uADF8\uB0A0 \uBC24 \uAFC8\uC5D0 \uADF8\uB9AC\uC2A4\uB3C4\uAED8\uC11C \uADF8 \uB9DD\uD1A0\uB97C \uC785\uACE0 \uB098\uD0C0\uB098\uC2E0 \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC704\uB85C\uB294 \uC544\uC774\uB97C \uC0B4\uB9B0 \uAE30\uC801\uACFC \uBB35\uC0C1, \uCC9C\uC7A5\uC5D0\uB294 \uC131\uC778\uC758 \uC7A5\uB840\uAC00 \uC774\uC5B4\uC9D1\uB2C8\uB2E4.",img:"mtP1"}],["smR",{t:"\uBB34\uAE30\uB97C \uB0B4\uB824\uB193\uC740 \uB9C8\uB974\uD2F0\uB178",s:"\uC2DC\uBAA8\uB124 \uB9C8\uB974\uD2F0\uB2C8 \xB7 \uB9C8\uB974\uD2F0\uB178 \uACBD\uB2F9 \uC624\uB978\uCABD \uBCBD",d:"\uAE30\uC0AC\uB85C \uC11C\uC784\uB418\uB294 \uC7A5\uBA74\uACFC, \uD669\uC81C \uC55E\uC5D0\uC11C \uC2ED\uC790\uAC00\uB9CC \uB4E4\uACE0 \uB098\uC11C\uACA0\uB2E4\uBA70 \uBB34\uAE30\uB97C \uBC84\uB9AC\uB294 \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC704\uB85C\uB294 \uBBF8\uC0AC \uC911\uC758 \uAE30\uC801\uACFC \uBD88\uC758 \uAE30\uC801, \uCC9C\uC7A5\uC5D0\uB294 \uC131\uC778\uC758 \uC784\uC885\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4.",img:"mtP4"}],["ch_madd",{t:"\uB9C8\uB9AC\uC544 \uB9C9\uB2EC\uB808\uB098 \uACBD\uB2F9",s:"\uC870\uD1A0\uC640 \uACF5\uBC29 \xB7 14\uC138\uAE30 \uCD08 \xB7 \uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD",d:`\uBD80\uD65C\uD558\uC2E0 \uC608\uC218\uB2D8\uC744 \uCC98\uC74C \uB9CC\uB09C \uC131\uB140 \uB9C8\uB9AC\uC544 \uB9C9\uB2EC\uB808\uB098\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4.

\uC544\uC2DC\uC2DC\uC758 \uC8FC\uAD50\uC774\uC790 \uC791\uC740 \uD615\uC81C\uC600\uB358 \uD14C\uC624\uBC1C\uB3C4 \uD3F0\uD0C0\uB178\uAC00 \uAE08\uD654 600\uD53C\uC624\uB9AC\uB178\uB97C \uB4E4\uC5EC \uB9C8\uB828\uD588\uACE0, \uC774\uACF3 \uBC14\uB2E5 \uC544\uB798\uC5D0 \uBB3B\uD614\uC2B5\uB2C8\uB2E4. \uC8FC\uAD50\uB294 \uBCBD\uD654\uC5D0 \uB450 \uBC88 \uB098\uC635\uB2C8\uB2E4. \uD55C \uBC88\uC740 \uC8FC\uAD50\uBCF5\uC744 \uC785\uACE0 \uC131 \uB8E8\uD53C\uB178 \uC55E\uC5D0, \uB610 \uD55C \uBC88\uC740 \uC218\uB3C4\uBCF5\uC744 \uC785\uACE0 \uB9C9\uB2EC\uB808\uB098 \uC55E\uC5D0 \uBB34\uB98E\uC744 \uAFC7\uC5C8\uC2B5\uB2C8\uB2E4.

\uC591\uCABD \uBCBD\uC758 \uB9C9\uB2EC\uB808\uB098 \uC0DD\uC560\uB294 \uC870\uD1A0\uC640 \uACF5\uBC29\uC774 \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uBCBD \uC544\uB798\uCABD\uC758 \uC0C9\uB3CC \uD310\uC740 \uC2E0\uC790\uC11D\uC5D0 \uC788\uB358 \uC61B \uCE78\uB9C9\uC774\uC5D0\uC11C \uAC00\uC838\uC628 \uAC83\uC785\uB2C8\uB2E4. \uCC3D \uC606\uC5D0\uB294 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0C1\uC774 \uC788\uC2B5\uB2C8\uB2E4.

\uBCBD\uD654\uC640 \uC0C9\uB3CC \uD310, \uCC9C\uC7A5, \uC0C9\uC720\uB9AC\uB294 \uC2E4\uC81C \uC0AC\uC9C4\uC744 \uD3B4\uC11C \uC62E\uACBC\uC2B5\uB2C8\uB2E4. \uAC00\uB824\uC838 \uBCF4\uC774\uC9C0 \uC54A\uB294 \uC544\uB798\uCABD \uC77C\uBD80\uB294 \uB458\uB808\uC758 \uBB34\uB2AC\uB85C \uBA54\uC6E0\uC2B5\uB2C8\uB2E4.`,img:"mgZos"}],["mgL",{t:"\uADF8\uB9AC\uC2A4\uB3C4\uC758 \uBC1C\uC5D0 \uAE30\uB984\uC744 \uBC14\uB984, \uB77C\uC790\uB85C\uB97C \uC0B4\uB9AC\uC2EC",s:"\uC870\uD1A0\uC640 \uACF5\uBC29 \xB7 \uB9C9\uB2EC\uB808\uB098 \uACBD\uB2F9 \uC67C\uCABD \uBCBD",d:"\uBC14\uB9AC\uC0AC\uC774\uC758 \uC9D1\uC5D0\uC11C \uB9C9\uB2EC\uB808\uB098\uAC00 \uB208\uBB3C\uB85C \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uBC1C\uC744 \uC53B\uACE0, \uC774\uC5B4 \uADF8\uB9AC\uC2A4\uB3C4\uAED8\uC11C \uB77C\uC790\uB85C\uB97C \uBB34\uB364\uC5D0\uC11C \uBD88\uB7EC\uB0B4\uC2ED\uB2C8\uB2E4. \uB9E8 \uC704 \uBC18\uB2EC \uBCBD\uC5D0\uB294 \uB9C9\uB2EC\uB808\uB098\uC758 \uB9C8\uC9C0\uB9C9 \uC601\uC131\uCCB4\uAC00 \uC788\uC2B5\uB2C8\uB2E4.",img:"mgLaz"}],["mgR",{t:"\uB098\uB97C \uBD99\uB4E4\uC9C0 \uB9C8\uB77C, \uB9C8\uB974\uC138\uC720\uB85C \uAC00\uB294 \uBC30",s:"\uC870\uD1A0\uC640 \uACF5\uBC29 \xB7 \uB9C9\uB2EC\uB808\uB098 \uACBD\uB2F9 \uC624\uB978\uCABD \uBCBD",d:"\uBD80\uD65C\uD558\uC2E0 \uADF8\uB9AC\uC2A4\uB3C4\uAED8\uC11C \uB9C9\uB2EC\uB808\uB098\uC5D0\uAC8C \uB098\uD0C0\uB098\uC2DC\uB294 \uC7A5\uBA74\uACFC, \uB9C9\uB2EC\uB808\uB098 \uC77C\uD589\uC758 \uBC30\uAC00 \uB9C8\uB974\uC138\uC720\uC5D0 \uB2FF\uB294 \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uB9E8 \uC704 \uBC18\uB2EC \uBCBD\uC5D0\uC11C\uB294 \uB9C9\uB2EC\uB808\uB098\uAC00 \uCC9C\uC0AC\uB4E4\uC5D0\uAC8C \uB4E4\uB824 \uC62C\uB77C\uAC11\uB2C8\uB2E4. \uC544\uB798\uC5D0\uB294 \uC8FC\uAD50 \uD3F0\uD0C0\uB178\uAC00 \uC131\uB140\uC758 \uC190\uC744 \uC7A1\uACE0 \uBB34\uB98E \uAFC7\uACE0 \uC788\uC2B5\uB2C8\uB2E4.",img:"mgNoli"}],["ch_anto",{t:"\uD30C\uB3C4\uBC14\uC758 \uC131 \uC548\uD1A0\uB2C8\uC624 \uACBD\uB2F9",s:"\uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uAC00\uC6B4\uB370",d:`\uD504\uB780\uCE58\uC2A4\uCF54\uD68C\uC758 \uC774\uB984\uB09C \uC124\uAD50\uC790, \uD30C\uB3C4\uBC14\uC758 \uC131 \uC548\uD1A0\uB2C8\uC624\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uC548\uD1A0\uB2C8\uC624\uB294 1231\uB144\uC5D0 \uC138\uC0C1\uC744 \uB5A0\uB0AC\uACE0 \uC774\uB4EC\uD574 \uC131\uC778\uC774 \uB418\uC5C8\uC2B5\uB2C8\uB2E4.

\uC0C9\uC720\uB9AC \uCC3D\uC740 14\uC138\uAE30\uC5D0 \uC870\uBC18\uB2C8 \uB514 \uBCF4\uB2C8\uB178\uAC00 \uB9CC\uB4E4\uC5C8\uB2E4\uACE0 \uC804\uD569\uB2C8\uB2E4. \uC61B \uBCBD\uD654\uB294 1610\uB144\uC5D0 \uCCB4\uC0AC\uB808 \uC138\uB974\uBA54\uC774\uAC00 \uADF8\uB9B0 \uC548\uD1A0\uB2C8\uC624\uC758 \uC0DD\uC560\uB85C \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uC67C\uCABD \uBCBD\uC740 \uAD50\uD669 \uC55E\uC758 \uC124\uAD50, \uC624\uB978\uCABD \uBCBD\uC740 \uB178\uC0C8\uC758 \uAE30\uC801, \uC785\uAD6C \uC704\uB294 \uC8FD\uC74C\uACFC \uBC14\uB2E4\uC5D0\uC11C \uC0B4\uC544\uB09C \uC0AC\uB78C\uB4E4\uC785\uB2C8\uB2E4.

\uC81C\uB300 \uC704\uC5D0\uB294 \uC0B0\uB4DC\uB85C \uB2E4 \uBCA0\uB974\uC1FC\uAC00 \uB9CC\uB4E0 \uD604\uB300\uC758 \uC548\uD1A0\uB2C8\uC624\uC0C1\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC544\uAE30 \uC608\uC218\uB97C \uC548\uC740 \uBAA8\uC2B5\uC785\uB2C8\uB2E4. \uC785\uAD6C \uC591\uC606\uC5D0\uB294 \uACE0\uD574\uC18C\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uBC14\uB2E5\uC5D0\uB294 1641\uB144\uC5D0 \uC138\uC0C1\uC744 \uB5A0\uB09C \uC544\uC2DC\uC2DC\uC758 \uC8FC\uAD50 \uD14C\uADF8\uB9AC\uBAA8 \uD14C\uADF8\uB9AC\uBBF8\uC758 \uBB34\uB364 \uB3CC\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB193\uC778 \uC790\uB9AC\uC640 \uC0C8\uAE40\uC740 \uB2E8\uC21C\uD558\uAC8C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4.

\uBCBD\uD654\uC640 \uB3CC\uBCBD, \uCC9C\uC7A5, \uC0C9\uC720\uB9AC, \uC548\uD1A0\uB2C8\uC624\uC0C1\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC744 \uD3B4\uC11C \uC62E\uACBC\uC2B5\uB2C8\uB2E4. \uCC3D \uC606\uC758 \uB3CC\uB9BC\uB760\uC5D0\uB294 \u300CA.D. MDCX\u300D, \uACE7 1610\uB144\uC774\uB77C\uB294 \uAE00\uC790\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uCC9C\uC7A5\uC758 \uC131\uC778 \uD55C \uBD84\uC740 \uB9E4\uB2EC\uB9B0 \uB4F1\uC5D0 \uAC00\uB824 \uC77C\uBD80\uB9CC \uC62E\uACBC\uC2B5\uB2C8\uB2E4. \uBC29\uC758 \uD06C\uAE30\uB294 \uC0AC\uC9C4\uC758 \uBE44\uB840\uB85C \uC5B4\uB9BC\uD55C \uAC83\uC785\uB2C8\uB2E4.`}],["ch_ludo",{t:"\uC131 \uB8E8\uB3C4\uBE44\uCF54 \uACBD\uB2F9",s:"\uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \xB7 \uC785\uAD6C \uCABD",d:`\uD504\uB791\uC2A4\uC758 \uC655 \uC131 \uB8E8\uB3C4\uBE44\uCF54\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uBCBD\uD654 \uB54C\uBB38\uC5D0 \uC131 \uC2A4\uD14C\uD30C\uB178 \uACBD\uB2F9\uC774\uB77C\uACE0\uB3C4 \uBD80\uB985\uB2C8\uB2E4.

\uB9C8\uB974\uD2F0\uB178 \uACBD\uB2F9\uACFC \uD568\uAED8 \uC820\uD2F8\uB808 \uB2E4 \uBAAC\uD14C\uD53C\uC624\uB808 \uCD94\uAE30\uACBD\uC758 \uBB38\uC7A5\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uCD94\uAE30\uACBD\uC740 1312\uB144\uC5D0 \uC138\uC0C1\uC744 \uB5A0\uB0AC\uC744 \uB54C \uB9C8\uB974\uD2F0\uB178 \uACBD\uB2F9\uC774 \uC544\uC9C1 \uACF5\uC0AC \uC911\uC774\uC5B4\uC11C \uC774\uACF3\uC5D0 \uBB3B\uD614\uC2B5\uB2C8\uB2E4. \uC0C9\uC720\uB9AC \uCC3D\uC5D0\uB294 \uC131\uBAA8\uB2D8 \uACC1\uC758 \uB8E8\uB3C4\uBE44\uCF54 \uC655\uACFC, \uC548\uD1A0\uB2C8\uC624 \uC55E\uC5D0 \uBB34\uB98E \uAFC7\uC740 \uCD94\uAE30\uACBD\uC774 \uC788\uC2B5\uB2C8\uB2E4.

\uBCBD\uC5D0\uB294 \uB3C4\uB178 \uB3C4\uB2C8\uAC00 1575\uB144\uC5D0 \uCCAB \uC21C\uAD50\uC790 \uC2A4\uD14C\uD30C\uB178\uC758 \uC0DD\uC560\uB97C \uADF8\uB9AC\uAE30 \uC2DC\uC791\uD588\uACE0, \uC774\uB4EC\uD574 \uB3C4\uB2C8\uAC00 \uC138\uC0C1\uC744 \uB5A0\uB098\uC790 \uC81C\uC790\uB4E4\uC774 \uB9C8\uCCE4\uC2B5\uB2C8\uB2E4. \uC624\uB978\uCABD \uBCBD\uC740 \uD68C\uB2F9\uC758 \uB17C\uC7C1, \uC785\uAD6C \uC704\uB294 \uC608\uB8E8\uC0B4\uB818 \uBC16\uC73C\uB85C \uB04C\uB824 \uB098\uAC00\uB294 \uC2A4\uD14C\uD30C\uB178, \uC67C\uCABD \uBCBD\uC740 \uC21C\uAD50\uC785\uB2C8\uB2E4. \uC785\uAD6C \uC544\uCE58 \uC591\uC606\uC758 \uB450 \uC5EC\uC778\uC740 \uC790\uCF54\uBAA8 \uC870\uB974\uC81C\uD2F0\uAC00 1659\uB144\uC5D0 \uADF8\uB9B0 \uC0AC\uB791\uACFC \uD604\uBA85\uC785\uB2C8\uB2E4. \uCC9C\uC7A5\uC5D0\uB294 \uB3C4\uB2C8\uAC00 \uADF8\uB9B0 \uC608\uC5B8\uC790\uC640 \uC2DC\uBE4C\uB77C\uB4E4\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC2DC\uBE4C\uB77C\uB294 \uC61B \uC138\uACC4\uC758 \uC5EC\uC131 \uC608\uC5B8\uC790\uC785\uB2C8\uB2E4.

\uC81C\uB300 \uC704\uC5D0\uB294 \uB8E8\uCE74 \uBCF5\uC74C 15\uC7A5\uC758 \uC138 \uBE44\uC720\uB85C \uBCF4\uC774\uB294 \uCCAD\uB3D9 \uBD80\uC870\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uC67C\uCABD\uBD80\uD130 \uC783\uC5B4\uBC84\uB9B0 \uC740\uC804\uC744 \uCC3E\uB294 \uC5EC\uC778, \uB418\uCC3E\uC740 \uC591\uC744 \uC548\uC740 \uBAA9\uC790, \uB3CC\uC544\uC628 \uC544\uB4E4\uC744 \uB9DE\uB294 \uC544\uBC84\uC9C0\uC785\uB2C8\uB2E4. \uBAA9\uC790 \uC704\uC5D0\uB294 \uC2ED\uC790\uAC00\uC5D0 \uB2EC\uB9AC\uC2E0 \uC608\uC218\uB2D8\uC774 \uACC4\uC2ED\uB2C8\uB2E4. \uD558\uB290\uB2D8\uC758 \uC790\uBE44\uB97C \uB9D0\uD558\uB294 \uC7A5\uBA74\uB4E4\uC774\uB77C, \uACE0\uD574\uC18C\uAC00 \uC788\uB294 \uC774 \uACBD\uB2F9\uACFC \uC798 \uC5B4\uC6B8\uB9BD\uB2C8\uB2E4.

\uACBD\uB2F9\uC758 \uB124 \uBAA8\uC11C\uB9AC\uC5D0\uB294 \uACE0\uD574\uC131\uC0AC\uB97C \uB4DC\uB9AC\uB294 \uACE0\uD574\uC18C\uAC00 \uC788\uC2B5\uB2C8\uB2E4.

\uBCBD\uD654\uC640 \uCC9C\uC7A5, \uC0C9\uC720\uB9AC, \uCCAD\uB3D9 \uBD80\uC870, \uACE0\uD574\uC18C\uB294 \uC2E4\uC81C \uC0AC\uC9C4\uC744 \uD3B4\uC11C \uC62E\uACBC\uC2B5\uB2C8\uB2E4. \uC548\uD1A0\uB2C8\uC624 \uACBD\uB2F9\uACFC\uC758 \uC0AC\uC774 \uD1B5\uB85C\uC5D0\uB294 \uB09C\uAC04\uC774 \uC788\uC9C0\uB9CC, \uC9C0\uB098\uAC08 \uC218 \uC788\uAC8C \uBE90\uC2B5\uB2C8\uB2E4. \uBD89\uC740 \uAE54\uAC1C\uC640 \uC548\uB0B4\uD310, \uC758\uC790\uB3C4 \uC62E\uAE30\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uBC29\uC758 \uD06C\uAE30\uB294 \uC0AC\uC9C4\uC758 \uBE44\uB840\uB85C \uC5B4\uB9BC\uD55C \uAC83\uC774\uACE0, \uD604\uAD00\uC73C\uB85C \uB098\uAC00\uB294 \uBB38\uC758 \uC790\uB9AC\uB294 \uC2E4\uC81C\uC640 \uB2E4\uB985\uB2C8\uB2E4.`}],["valent",{t:"\uC131 \uBC1C\uB80C\uD2F0\uB178\uC758 \uC790\uB9AC",s:"\uB9C9\uB2EC\uB808\uB098 \uACBD\uB2F9\uACFC \uC548\uD1A0\uB2C8\uC624 \uACBD\uB2F9 \uC0AC\uC774",d:"\uB9C9\uB2EC\uB808\uB098 \uACBD\uB2F9\uACFC \uC548\uD1A0\uB2C8\uC624 \uACBD\uB2F9\uC744 \uC787\uB294 \uC791\uC740 \uCE78\uC785\uB2C8\uB2E4. \uC2E0\uC790\uC11D\uC73C\uB85C \uB098\uAC00\uC9C0 \uC54A\uACE0\uB3C4 \uB450 \uACBD\uB2F9\uC744 \uC624\uAC08 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBC14\uAE65\uBCBD\uC5D0\uB294 \uC881\uC740 \uC0C9\uC720\uB9AC \uCC3D\uACFC \uC1E0\uCC3D\uC0B4\uC774 \uC788\uACE0, \uADF8 \uC704\uC5D0 \uB9CE\uC774 \uC9C0\uC6CC\uC9C4 \uC61B \uBCBD\uD654\uAC00 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4. \uAE30\uB465\uC5D0\uB294 \uB450 \uC190\uC744 \uBAA8\uC740 \uC218\uB3C4\uC790\uAC00 \uADF8\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uCC9C\uC7A5\uC758 \uBB38\uC7A5\uC774 \uB204\uAD6C\uC758 \uAC83\uC778\uC9C0\uB294 \uC790\uB8CC\uC5D0\uC11C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4."}],["ch_x",{t:"\uC131 \uBCA0\uB4DC\uB85C \uB370 \uC54C\uCE78\uD0C0\uB77C \uACBD\uB2F9",s:"\uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uAC00\uC6B4\uB370",d:`16\uC138\uAE30 \uC5D0\uC2A4\uD30C\uB0D0\uC758 \uD504\uB780\uCE58\uC2A4\uCF54\uD68C \uC218\uB3C4\uC790 \uC131 \uBCA0\uB4DC\uB85C \uB370 \uC54C\uCE78\uD0C0\uB77C\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uC5C4\uACA9\uD55C \uAC00\uB09C\uACFC \uAE30\uB3C4\uB85C \uC0B4\uC558\uACE0, \uC544\uBE4C\uB77C\uC758 \uC131\uB140 \uB370\uB808\uC0AC\uB97C \uB3C4\uC6B4 \uBD84\uC785\uB2C8\uB2E4. \uC131 \uC548\uB4DC\uB808\uC544 \uACBD\uB2F9\uC774\uB77C\uACE0\uB3C4 \uBD80\uB974\uACE0, \uC9C0\uAE08 \uBB38 \uC55E\uC758 \uC548\uB0B4\uD310\uC5D0\uB294 \u300C\uC6D0\uC8C4 \uC5C6\uC73C\uC2E0 \uC131\uBAA8 \uACBD\uB2F9\u300D\uC774\uB77C\uACE0 \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4.

\uBC14\uAE65\uC5D0 \uC885\uD0D1\uC774 \uBD99\uC5B4 \uC788\uC5B4 \uB2E4\uB978 \uACBD\uB2F9\uBCF4\uB2E4 \uC791\uACE0, \uBCBD\uC5D0 \uADF8\uB9BC\uC774 \uC5C6\uC774 \uB3CC\uC774 \uADF8\uB300\uB85C \uB4DC\uB7EC\uB098 \uC788\uC2B5\uB2C8\uB2E4. \uC548\uCABD \uC606\uBB38\uC73C\uB85C \uB9C8\uB974\uD2F0\uB178 \uACBD\uB2F9\uACFC \uC774\uC5B4\uC9D1\uB2C8\uB2E4.

\uCC3D \uC544\uB798 \uBD89\uC740 \uCC9C \uC55E\uC5D0\uB294 \uD314\uAC78\uC774\uAC00 \uB2EC\uB9B0 \uD070 \uB098\uBB34 \uC758\uC790\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uC5B4\uB5A4 \uC758\uC790\uC778\uC9C0\uB294 \uC790\uB8CC\uC5D0\uC11C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC624\uB978\uCABD\uC758 \uBE44\uC2A4\uB4EC\uD55C \uB3CC\uBCBD\uC740 \uC885\uD0D1\uC744 \uBC1B\uCE58\uB294 \uBCBD\uC73C\uB85C \uBCF4\uC785\uB2C8\uB2E4.

\uBAA8\uC2B5\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC744 \uD3B4\uC11C \uC62E\uACBC\uC2B5\uB2C8\uB2E4. \uC606\uBC29\uC758 \uBAA8\uD241\uC774\uC640 \uCC9C\uC7A5\uC740 \uB2E8\uC21C\uD558\uAC8C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4.`}],["nvPrep",{t:"\uC218\uB09C\uC744 \uC900\uBE44\uD558\uC2DC\uB294 \uADF8\uB9AC\uC2A4\uB3C4",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uD654\uAC00 \xB7 1260~1265\uB144 \uBB34\uB835 \xB7 \uC2E0\uC790\uC11D \uC624\uB978\uCABD \uBCBD",d:"\uC624\uB978\uCABD \uBCBD\uC758 \uCCAB \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC138\uC6CC\uC9C4 \uC2ED\uC790\uAC00\uC640 \uADF8 \uACC1\uC5D0 \uBAA8\uC778 \uC0AC\uB78C\uB4E4\uC774 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4. \uC637\uC744 \uB0B4\uC5B4 \uC8FC\uC2DC\uB294 \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC790\uB9AC\uB294 \uAC70\uC758 \uC9C0\uC6CC\uC84C\uC2B5\uB2C8\uB2E4. \uB9DE\uC740\uD3B8 \uBCBD\uC5D0\uC11C\uB294 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC637\uC744 \uBC97\uC5B4 \uC544\uBC84\uC9C0\uC5D0\uAC8C \uB3CC\uB824\uC90D\uB2C8\uB2E4. \uC131\uB2F9\uC5D0\uC11C \uAC00\uC7A5 \uC624\uB798\uB41C \uBCBD\uD654\uC774\uBA70, 1300\uB144 \uBB34\uB835 \uACBD\uB2F9 \uC785\uAD6C\uB97C \uB6AB\uC73C\uBA74\uC11C \uC7A5\uBA74\uB9C8\uB2E4 \uD55C\uCABD\uC774 \uC798\uB824 \uB098\uAC14\uC2B5\uB2C8\uB2E4.",img:"nvPrep"}],["nvCru",{t:"\uC2ED\uC790\uAC00 \uACC1\uC758 \uC131\uBAA8\uC640 \uC694\uD55C",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uD654\uAC00 \xB7 1260~1265\uB144 \uBB34\uB835 \xB7 \uC2E0\uC790\uC11D \uC624\uB978\uCABD \uBCBD",d:"\uC2ED\uC790\uAC00 \uC704\uC758 \uC608\uC218\uB2D8\uAED8\uC11C \uC5B4\uBA38\uB2C8\uB97C \uC694\uD55C\uC5D0\uAC8C \uB9E1\uAE30\uC2DC\uB294 \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC131\uBAA8\uC640 \uC5EC\uC778\uB4E4, \uC694\uD55C\uC774 \uB0A8\uC544 \uC788\uACE0, \uC2ED\uC790\uAC00\uAC00 \uC788\uB358 \uAC00\uC6B4\uB370\uB294 \uACBD\uB2F9 \uC785\uAD6C\uB97C \uB6AB\uC744 \uB54C \uC5C6\uC5B4\uC84C\uC2B5\uB2C8\uB2E4.",img:"nvCru"}],["nvDep",{t:"\uC2ED\uC790\uAC00\uC5D0\uC11C \uB0B4\uB9AC\uC2EC",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uD654\uAC00 \xB7 1260~1265\uB144 \uBB34\uB835 \xB7 \uC2E0\uC790\uC11D \uC624\uB978\uCABD \uBCBD",d:"\uC0AC\uB2E4\uB9AC\uC5D0 \uC624\uB978 \uC0AC\uB78C\uACFC \uADF8 \uACC1\uC758 \uC0AC\uB78C\uB4E4\uC774 \uB0A8\uC544 \uC788\uACE0, \uC544\uB798\uC5D0\uC11C\uB294 \uBD89\uC740 \uC637\uC744 \uC785\uC740 \uC774\uAC00 \uBB34\uB98E\uC744 \uAFC7\uACE0 \uBC1C\uC758 \uBABB\uC744 \uBE7C\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uC608\uC218\uB2D8\uC758 \uBAB8\uC774 \uC788\uB358 \uC67C\uCABD\uC740 \uAC70\uC758 \uC798\uB824 \uB098\uAC14\uC2B5\uB2C8\uB2E4.",img:"nvDep"}],["nvLam",{t:"\uC8FC\uB2D8\uC758 \uC8FD\uC74C\uC744 \uC2AC\uD37C\uD568",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uD654\uAC00 \xB7 1260~1265\uB144 \uBB34\uB835 \xB7 \uC2E0\uC790\uC11D \uC624\uB978\uCABD \uBCBD",d:"\uB204\uC6B0\uC2E0 \uC608\uC218\uB2D8 \uB458\uB808\uC5D0 \uC0AC\uB78C\uB4E4\uC774 \uBAA8\uC5EC \uC6B8\uACE0, \uC67C\uCABD\uC5D0\uC11C \uC131\uBAA8\uAED8\uC11C \uC815\uC2E0\uC744 \uC783\uACE0 \uC4F0\uB7EC\uC9C0\uC2ED\uB2C8\uB2E4. \uC704\uC5D0\uC11C\uB294 \uCC9C\uC0AC\uAC00 \uB0B4\uB824\uC635\uB2C8\uB2E4. \uC624\uB978\uCABD\uC774 \uC798\uB824 \uB098\uAC14\uC2B5\uB2C8\uB2E4.",img:"nvLam"}],["nvEmm",{t:"\uC5E0\uB9C8\uC624\uC758 \uC800\uB141 \uC2DD\uC0AC\uB85C \uBCF4\uC774\uB294 \uC7A5\uBA74",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uD654\uAC00 \xB7 1260~1265\uB144 \uBB34\uB835 \xB7 \uC2E0\uC790\uC11D \uC624\uB978\uCABD \uBCBD",d:"\uAC74\uBB3C\uACFC \uC0C9\uBA74\uB9CC \uB0A8\uC544 \uAC70\uC758 \uC54C\uC544\uBCFC \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uBD80\uD65C\uD558\uC2E0 \uC608\uC218\uB2D8\uAED8\uC11C \uC5E0\uB9C8\uC624\uC5D0\uC11C \uC81C\uC790\uB4E4\uACFC \uD568\uAED8\uD558\uC2E0 \uC800\uB141 \uC2DD\uC0AC\uB85C \uBD05\uB2C8\uB2E4. \uB9DE\uC740\uD3B8 \uBCBD\uC5D0\uB294 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC8FD\uC74C\uC774 \uC788\uC2B5\uB2C8\uB2E4.",img:"nvEmm"}],["nvMad",{t:"\uC131\uBAA8\uC790\uC640 \uCC9C\uC0AC",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uD654\uAC00 \xB7 1260~1265\uB144 \uBB34\uB835 \xB7 \uC2E0\uC790\uC11D \uC624\uB978\uCABD \uBCBD",d:"\uB3CC\uBCBD\uC5D0 \uC870\uAC01\uB9CC \uB0A8\uC740 \uBCBD\uD654\uC785\uB2C8\uB2E4. \uC544\uAE30 \uC608\uC218\uB2D8\uC744 \uC548\uC740 \uC131\uBAA8\uC640 \uCC9C\uC0AC\uAC00 \uC5B4\uB834\uD48B\uC774 \uBCF4\uC785\uB2C8\uB2E4. \uC704\uC758 \uC218\uB09C \uC5F0\uC791\uACFC\uB294 \uB530\uB85C \uADF8\uB9B0 \uAC83\uC73C\uB85C, \uC55E\uBC14\uB2E5\uC5D0 \uC788\uB358 \uCD94\uAE30\uACBD\uC758 \uBB34\uB364\uACFC \uC774\uC5B4\uC838 \uC788\uC5C8\uC744 \uAC83\uC73C\uB85C \uBD05\uB2C8\uB2E4.",img:"nvMad"}],["nvRen",{t:"\uC7AC\uC0B0\uC744 \uD3EC\uAE30\uD558\uB294 \uD504\uB780\uCE58\uC2A4\uCF54",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uD654\uAC00 \xB7 1260~1265\uB144 \uBB34\uB835 \xB7 \uC2E0\uC790\uC11D \uC67C\uCABD \uBCBD",d:"\uC67C\uCABD \uBCBD\uC758 \uCCAB \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC637\uC744 \uBC97\uC5B4 \uC544\uBC84\uC9C0\uC5D0\uAC8C \uB3CC\uB824\uC900 \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uC8FC\uAD50\uAC00 \uAC89\uC637\uC73C\uB85C \uAC10\uC2F8 \uC90D\uB2C8\uB2E4. \uC544\uBC84\uC9C0\uAC00 \uC788\uB358 \uCABD\uC740 \uACBD\uB2F9 \uC785\uAD6C\uB97C \uB6AB\uC744 \uB54C \uC798\uB824 \uB098\uAC14\uC2B5\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0DD\uC560\uB97C \uADF8\uB9B0 \uBCBD\uD654 \uC5F0\uC791 \uAC00\uC6B4\uB370 \uB9E4\uC6B0 \uC774\uB978 \uAC83\uC73C\uB85C, \uC0C1\uBD80\uC131\uB2F9\uC758 28\uC7A5\uBA74\uBCF4\uB2E4 \uBA3C\uC800 \uADF8\uB838\uC2B5\uB2C8\uB2E4.",img:"nvRen"}],["nvInn",{t:"\uC778\uB178\uCCB8\uC2DC\uC624 3\uC138\uC758 \uAFC8",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uD654\uAC00 \xB7 1260~1265\uB144 \uBB34\uB835 \xB7 \uC2E0\uC790\uC11D \uC67C\uCABD \uBCBD",d:"\uAD50\uD669\uC774 \uC7A0\uC790\uB9AC\uC5D0\uC11C \uAFC8\uC744 \uAFC9\uB2C8\uB2E4. \uAFC8\uC18D\uC5D0\uC11C \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uAE30\uC6B8\uC5B4\uC9C0\uB294 \uB77C\uD14C\uB77C\uB178 \uC131\uB2F9\uC744 \uB5A0\uBC1B\uCE69\uB2C8\uB2E4. \uC67C\uCABD \uB05D\uC5D0 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC77C\uBD80 \uBCF4\uC774\uACE0, \uC131\uB2F9\uC740 \uC798\uB824 \uB098\uAC14\uC2B5\uB2C8\uB2E4.",img:"nvInn"}],["nvBird",{t:"\uC0C8\uB4E4\uC5D0\uAC8C \uC124\uAD50\uD558\uB294 \uD504\uB780\uCE58\uC2A4\uCF54",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uD654\uAC00 \xB7 1260~1265\uB144 \uBB34\uB835 \xB7 \uC2E0\uC790\uC11D \uC67C\uCABD \uBCBD",d:"\uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uD615\uC81C\uC640 \uD568\uAED8 \uC11C\uC11C \uB098\uBB34\uC640 \uB545\uC5D0 \uBAA8\uC778 \uC0C8\uB4E4\uC5D0\uAC8C \uD558\uB290\uB2D8\uC744 \uCC2C\uBBF8\uD558\uB77C\uACE0 \uC774\uB985\uB2C8\uB2E4. \uB2E4\uC12F \uC7A5\uBA74 \uAC00\uC6B4\uB370 \uBE44\uAD50\uC801 \uC798 \uB0A8\uC740 \uADF8\uB9BC\uC785\uB2C8\uB2E4.",img:"nvBird"}],["nvSti",{t:"\uC624\uC0C1\uC744 \uBC1B\uB294 \uD504\uB780\uCE58\uC2A4\uCF54",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uD654\uAC00 \xB7 1260~1265\uB144 \uBB34\uB835 \xB7 \uC2E0\uC790\uC11D \uC67C\uCABD \uBCBD",d:"\uB77C \uBCA0\uB974\uB098 \uC0B0\uC758 \uBC14\uC704 \uC704\uB85C \uC5EC\uC12F \uB0A0\uAC1C\uB97C \uB2E8 \uC138\uB77C\uD54C\uC774 \uB098\uD0C0\uB0A9\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC788\uB358 \uC790\uB9AC\uB294 \uAC70\uC758 \uC798\uB824 \uB098\uAC00\uACE0 \uC138\uB77C\uD54C\uACFC \uC0B0\uC774 \uB0A8\uC558\uC2B5\uB2C8\uB2E4.",img:"nvSti"}],["nvDea",{t:"\uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC8FD\uC74C",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uD654\uAC00 \xB7 1260~1265\uB144 \uBB34\uB835 \xB7 \uC2E0\uC790\uC11D \uC67C\uCABD \uBCBD",d:"\uB9CE\uC774 \uC9C0\uC6CC\uC84C\uC9C0\uB9CC, \uB204\uC6CC \uC788\uB294 \uD504\uB780\uCE58\uC2A4\uCF54\uC640 \uADF8\uB97C \uB458\uB7EC\uC2FC \uD615\uC81C\uB4E4\uC758 \uC5BC\uAD74\uC774 \uBCF4\uC785\uB2C8\uB2E4. \uD615\uC81C\uB4E4\uC774 \uC606\uAD6C\uB9AC\uC758 \uC0C1\uCC98\uB97C \uAC00\uB9AC\uD0A4\uACE0, \uCC9C\uC0AC\uB4E4\uC774 \uC601\uD63C\uC744 \uD558\uB298\uB85C \uBAA8\uC154 \uAC00\uB294 \uC7A5\uBA74\uC774\uC5C8\uC2B5\uB2C8\uB2E4.",img:"nvDea"}],["nvJac",{t:"\uCC9C\uC0AC\uC758 \uC778\uB3C4\uB97C \uBC1B\uB294 \uC57C\uACE0\uBC14 \uBD80\uC778",s:"\uD398\uB974\uB514\uB09C\uB3C4 \uC138\uB974\uBA54\uC774\uAC00 1618\uB144\uC5D0 \uB2E4\uC2DC \uADF8\uB9BC \xB7 \uC2E0\uC790\uC11D \uC67C\uCABD \uBCBD",d:"\uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBC97\uC774\uB358 \uB85C\uB9C8\uC758 \uADC0\uBD80\uC778\uC785\uB2C8\uB2E4. \uC131\uC778\uC774 \uC138\uC0C1\uC744 \uB5A0\uB0A0 \uC988\uC74C \uCC9C\uC0AC\uAC00 \uBD80\uC778\uC744 \uB85C\uB9C8\uC5D0\uC11C \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uB85C \uC774\uB04C\uC5C8\uB2E4\uACE0 \uC804\uD569\uB2C8\uB2E4. \uBD80\uC778\uC740 \uC774 \uC55E\uC758 \uBC14\uB2E5\uC5D0 \uBB3B\uD614\uB2E4\uAC00 \uC9C0\uAE08\uC740 \uC131\uC778\uC758 \uBB34\uB364 \uB9DE\uC740\uD3B8\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. \uC790\uB8CC\uC5D0 \uC801\uD78C \uC790\uB9AC\uC640 \uBAA8\uC2B5\uC744 \uBCF4\uACE0 \uC774 \uADF8\uB9BC\uC73C\uB85C \uC9D0\uC791\uD588\uC2B5\uB2C8\uB2E4.",img:"nvJac"}],["pulpit",{t:"\uC131 \uC2A4\uD0C0\uB2C8\uC2AC\uB77C\uC624\uC758 \uC131\uAC00\uB300 \uBC1C\uCF54\uB2C8",s:"\uD478\uCD08 \uCE74\uD310\uB098\uC758 \uBCBD\uD654 \xB7 14\uC138\uAE30 \uC804\uBC18 \xB7 \uC2E0\uC790\uC11D \uC67C\uCABD",d:"\uBCBD \uB450\uAED8\uB97C \uD30C\uC11C \uB9CC\uB4E0 \uBC1C\uCF54\uB2C8\uC785\uB2C8\uB2E4. \uB09C\uAC04\uACFC \uC55E\uD310\uC740 \uC61B \uCE78\uB9C9\uC774\uC758 \uC0C9\uB3CC \uD310\uC744 \uB2E4\uC2DC \uC4F4 \uAC83\uC785\uB2C8\uB2E4. \uB4B7\uBCBD\uC5D0\uB294 \uB05D\uB0B4 \uC644\uC131\uD558\uC9C0 \uBABB\uD55C \u300C\uC131\uBAA8 \uB300\uAD00\u300D\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC544\uCE58 \uC548\uCABD\uC5D0\uB294 \uD3F4\uB780\uB4DC\uC758 \uC8FC\uAD50 \uC131 \uC2A4\uD0C0\uB2C8\uC2AC\uB77C\uC624\uC758 \uC21C\uAD50\uC640, \uADF8\uAC00 \uC8FD\uC740 \uC0AC\uB78C\uC744 \uC0B4\uB9B0 \uC774\uC57C\uAE30, \uC2ED\uC790\uAC00\uD615\uC774 \uC788\uC2B5\uB2C8\uB2E4. 1337\uB144 \uBB34\uB835\uC758 \uADF8\uB9BC\uC73C\uB85C \uBD05\uB2C8\uB2E4. \uB09C\uAC04\uC5D0 \uAC00\uB824 \uBCF4\uC774\uC9C0 \uC54A\uB294 \uBCBD \uC544\uB798\uCABD\uC740 \uB458\uB808\uC758 \uBE5B\uAE54\uB85C \uBA54\uC6E0\uC2B5\uB2C8\uB2E4.",img:"nvCor"}],["cath",{t:"\uC131\uB140 \uCE74\uD0C0\uB9AC\uB098 \uACBD\uB2F9",s:"\uD558\uBD80\uC131\uB2F9 \uC785\uAD6C \uB9DE\uC740\uD3B8 \uB05D",d:`4\uC138\uAE30 \uCD08 \uC54C\uB809\uC0B0\uB4DC\uB9AC\uC544\uC5D0\uC11C \uC21C\uAD50\uD55C \uC131\uB140 \uCE74\uD0C0\uB9AC\uB098\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uD669\uC81C\uAC00 \uBD80\uB978 \uCCA0\uD559\uC790\uB4E4\uACFC \uD1A0\uB860\uD574 \uC774\uACBC\uACE0, \uACE0\uBB38 \uBC14\uD034\uAC00 \uBD80\uC11C\uC9C0\uC790 \uCC38\uC218\uB418\uC5C8\uB2E4\uACE0 \uC804\uD569\uB2C8\uB2E4.

1367\uB144\uC5D0 \uAD6C\uBE44\uC624\uC758 \uAC74\uCD95\uAC00 \uAC00\uD0C0\uD3EC\uB124\uAC00 \uC9C0\uC5C8\uC2B5\uB2C8\uB2E4. \uC5D0\uC2A4\uD30C\uB0D0\uC758 \uC54C\uBCF4\uB974\uB178\uC2A4 \uCD94\uAE30\uACBD\uC774 \uC774\uACF3\uC5D0 \uBB3B\uD614\uB2E4\uAC00, \uB4A4\uC5D0 \uC720\uD574\uAC00 \uD1A8\uB808\uB3C4\uB85C \uC62E\uACA8\uC84C\uC2B5\uB2C8\uB2E4. \uBCFC\uB85C\uB0D0\uC758 \uC548\uB4DC\uB808\uC544\uAC00 1368\uB144 \uBB34\uB835 \uCE74\uD0C0\uB9AC\uB098\uC758 \uC0DD\uC560\uB97C \uADF8\uB838\uC2B5\uB2C8\uB2E4.

\uC591\uC606\uC5D0\uB294 \uB098\uBB34 \uAC00\uB300\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uBCBD\uACFC \uCC9C\uC7A5\uC758 \uADF8\uB9BC\uC740 \uC2E4\uC81C \uC131\uB2F9\uC744 \uCC0D\uC740 \uC0AC\uC9C4\uC5D0\uC11C \uC62E\uACBC\uC2B5\uB2C8\uB2E4. \uC0C9\uC720\uB9AC\uB294 \uB0AE\uC758 \uBE5B\uC5D0 \uB9DE\uCDB0 \uB530\uB85C \uB123\uC5C8\uC2B5\uB2C8\uB2E4.`}],["abate",{t:"\uC131 \uC548\uD1A0\uB2C8\uC624 \uC544\uBE60\uC2A4 \uACBD\uB2F9",s:"\uD558\uBD80\uC131\uB2F9 \uC785\uAD6C \uCABD \uC624\uB978\uD3B8",d:`3~4\uC138\uAE30 \uC774\uC9D1\uD2B8 \uC0AC\uB9C9\uC5D0\uC11C \uAE30\uB3C4\uD558\uBA70 \uC0B0 \uC218\uB3C4\uC790\uB4E4\uC758 \uC544\uBC84\uC9C0, \uC131 \uC548\uD1A0\uB2C8\uC624\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uD30C\uB3C4\uBC14\uC758 \uC548\uD1A0\uB2C8\uC624\uC640\uB294 \uB2E4\uB978 \uBD84\uC785\uB2C8\uB2E4.

1360\uB144\uC5D0 \uBD09\uD5CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC591\uC606\uC758 \uB450 \uBB34\uB364\uC5D0\uB294 14\uC138\uAE30 \uD6C4\uBC18\uC5D0 \uC0B4\uD574\uB41C \uC2A4\uD3F4\uB808\uD1A0 \uACF5\uC791 \uBE14\uB77C\uC2A4\uCF54 \uD398\uB974\uB09C\uB370\uC2A4\uC640 \uC544\uB4E4 \uAC00\uB974\uC2DC\uC544\uAC00 \uBB3B\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C\uB85C\uB294 \uC774\uACF3\uC5D0 \uC61B \uBB18\uC9C0\uC758 \uACE0\uC694\uD55C \uC548\uB730\uB85C \uB098\uAC00\uB294 \uBB38\uC774 \uC788\uC2B5\uB2C8\uB2E4.

\uC624\uB978\uCABD\uC774 \uBE14\uB77C\uC2A4\uCF54, \uC67C\uCABD\uC774 \uAC00\uB974\uC2DC\uC544\uC758 \uBB34\uB364\uC785\uB2C8\uB2E4. \uBB34\uB364\uC758 \uC790\uB9AC\uC640 \uD2C0\uC740 \uC0AC\uC9C4\uC744 \uB530\uB790\uC9C0\uB9CC, \uC11D\uAD00\uC758 \uC0C8\uAE40\uC740 \uC54C\uC544\uBCFC \uC218 \uC5C6\uC5B4 \uB2E8\uC21C\uD558\uAC8C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC61B \uBCBD\uD654\uB294 \uB0A8\uC544 \uC788\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.`}],["emper",{t:"\uC774\uB978\uBC14 \uCF58\uC2A4\uD0C4\uD2F0\uB178\uD3F4\uB9AC\uC2A4 \uD669\uC81C\uC758 \uBB34\uB364",s:"\uD558\uBD80\uC131\uB2F9 \uC785\uAD6C \uCABD \uBCBD",d:"\uBFB0\uC871\uD55C \uB3CC \uB2EB\uC9D1 \uC544\uB798 \uB204\uC6B4 \uBAA8\uC2B5\uC774 \uC0C8\uACA8\uC9C4 \uAE30\uB150 \uBB34\uB364\uC785\uB2C8\uB2E4. \uB77C\uD2F4 \uC81C\uAD6D\uC758 \uD669\uC81C\uC600\uB358 \uBE0C\uB9AC\uC5D4\uC758 \uC694\uD55C\uACFC \uAD00\uB828\uB41C \uAC83\uC73C\uB85C \uBCF4\uAE30\uB3C4 \uD569\uB2C8\uB2E4. \uC694\uD55C\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBC97\uC73C\uB85C 1228\uB144 \uC2DC\uC131\uC2DD\uC5D0 \uCC38\uC11D\uD588\uACE0, \uB9D0\uB144\uC5D0 \uC791\uC740 \uD615\uC81C\uD68C\uC5D0 \uB4E4\uC5B4\uC654\uC2B5\uB2C8\uB2E4. \uC870\uAC01\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC744 \uC595\uAC8C \uB3CB\uC6B4 \uBAA8\uD615\uC5D0 \uC785\uD78C \uAC83\uC785\uB2C8\uB2E4."}],["nepis",{t:"\uB124\uD53C\uC2A4 \uBC1C\uCF54\uB2C8",s:"1458\uB144 \xB7 \uD558\uBD80\uC131\uB2F9 \uC785\uAD6C \uCABD \uBCBD",d:"\uBCBD\uC744 \uAE4A\uAC8C \uD30C\uC11C \uB9CC\uB4E0 \uC131\uAC00\uB300 \uBC1C\uCF54\uB2C8\uC785\uB2C8\uB2E4. \uB09C\uAC04\uC5D0\uB294 \uAE00\uC744 \uC0C8\uAE34 \uB3CC\uD310\uC774 \uC788\uACE0, \uADF8 \uC544\uB798\uC5D0\uB294 \uC0C9\uB3CC \uD310\uC744 \uBC14\uB451\uD310\uCC98\uB7FC \uBD99\uC600\uC2B5\uB2C8\uB2E4. \uB09C\uAC04\uACFC \uC0C9\uB3CC \uD310\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC5D0\uC11C \uC62E\uACBC\uC2B5\uB2C8\uB2E4."}],["sebast",{t:"\uC131 \uC138\uBC14\uC2A4\uD2F0\uC544\uB178 \uACBD\uB2F9",s:"\uD558\uBD80\uC131\uB2F9 \uC785\uAD6C \uC548\uCABD",d:`3\uC138\uAE30 \uB85C\uB9C8\uC758 \uC21C\uAD50\uC790 \uC131 \uC138\uBC14\uC2A4\uD2F0\uC544\uB178\uC5D0\uAC8C \uBC14\uCE5C \uC791\uC740 \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uAD70\uC778\uC774\uB358 \uC138\uBC14\uC2A4\uD2F0\uC544\uB178\uB294 \uC2E0\uC559\uC744 \uB4DC\uB7EC\uB0C8\uB2E4\uAC00 \uD654\uC0B4\uC744 \uB9DE\uC558\uACE0, \uC0B4\uC544\uB09C \uB4A4 \uB2E4\uC2DC \uC21C\uAD50\uD588\uB2E4\uACE0 \uC804\uD569\uB2C8\uB2E4. \uC0AC\uB78C\uB4E4\uC740 \uC804\uC5FC\uBCD1\uC774 \uB3CC \uB54C \uC774 \uC131\uC778\uC5D0\uAC8C \uAE30\uB3C4\uD588\uC2B5\uB2C8\uB2E4.

\uC815\uBB38\uC73C\uB85C \uB4E4\uC5B4\uC640 \uC67C\uCABD\uC5D0\uC11C \uCC98\uC74C \uB9CC\uB098\uB294 \uC791\uC740 \uBC29\uC785\uB2C8\uB2E4. \uD3C9\uBA74\uB3C4\uC5D0 \uB9DE\uCDB0 \uBCBD \uC548\uCABD\uC5D0 \uBC29\uC744 \uB450\uC5C8\uC2B5\uB2C8\uB2E4. \uC1E0\uCC3D\uC0B4 \uBB38\uC774 \uBC14\uAE65\uCABD\uC73C\uB85C \uC5F4\uB824 \uC788\uC5B4, \uC548\uC73C\uB85C \uAC78\uC5B4 \uB4E4\uC5B4\uAC08 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBCF8\uB514\uB294 \uC606\uC758 \uC131 \uB9C8\uB974\uD2F0\uB178 \uACBD\uB2F9\uC73C\uB85C \uAC00\uB294 \uD1B5\uB85C \uAD6C\uC2E4\uC744 \uD55C \uAC83\uC73C\uB85C \uBCF4\uC785\uB2C8\uB2E4. \uC131 \uC138\uBC14\uC2A4\uD2F0\uC544\uB178 \uACBD\uB2F9\uC774\uB77C\uB294 \uC774\uB984\uC740 1594\uB144 \uAE30\uB85D\uC5D0 \uCC98\uC74C \uB098\uC635\uB2C8\uB2E4. \uC9C0\uAE08\uC758 \uAFB8\uBC08\uC740 1646\uB144\uC5D0 \uC774\uB8E8\uC5B4\uC84C\uACE0, \uC9C0\uB864\uB77C\uBAA8 \uB9C8\uB974\uD154\uB9AC\uC758 \uC19C\uC528\uB85C \uBD05\uB2C8\uB2E4.

\uC81C\uB300 \uADF8\uB9BC\uC5D0\uC11C \uC131\uC778\uC740 \uD654\uC0B4\uC744 \uB9DE\uC740 \uCC44 \uC131\uBAA8\uC790\uB97C \uBC14\uB77C\uBD05\uB2C8\uB2E4. \uC67C\uCABD \uBCBD\uC5D0\uB294 \uC131\uB140 \uC774\uB808\uB124\uAC00 \uC4F0\uB7EC\uC9C4 \uC131\uC778\uC744 \uB3CC\uBCF4\uB294 \uC7A5\uBA74\uC774, \uC624\uB978\uCABD \uBCBD\uC5D0\uB294 \uB2E4\uC2DC \uC0B4\uC544\uB09C \uC131\uC778\uC774 \uD669\uC81C \uC55E\uC5D0 \uC120 \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC67C\uCABD \uAE00\uD310\uC5D0\uB294 \u300C\uD654\uC0B4\uC5D0 \uAFF0\uB6AB\uB9B0 \uC774\uB97C \uB85C\uB9C8\uC758 \uC774\uB808\uB124\uAC00 \uB3CC\uBCF8\uB2E4\u300D\uB294 \uB73B\uC758 \uB77C\uD2F4\uC5B4\uAC00 \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uD30C\uB780 \uCC9C\uC7A5\uC5D0\uB294 \uAD6C\uB984\uC744 \uD0C4 \uC544\uAE30 \uCC9C\uC0AC \uB137\uC774 \uC788\uC2B5\uB2C8\uB2E4.

\uC81C\uB300\uC640 \uBCBD\uACFC \uCC9C\uC7A5\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC744 \uD3B4\uC11C \uC62E\uACBC\uC2B5\uB2C8\uB2E4. \uBC29\uC758 \uD06C\uAE30\uB294 \uC0AC\uC9C4\uC758 \uBE44\uB840\uC5D0 \uB9DE\uCD98 \uAC83\uC774\uBA70, \uC7B0 \uAC12\uC774 \uC544\uB2D9\uB2C8\uB2E4. \uC0AC\uC9C4\uC5D0 \uBCF4\uC774\uC9C0 \uC54A\uB294 \uC606\uBCBD\uC758 \uB9E8 \uC544\uB798\uC640 \uC81C\uB300 \uC544\uB798\uCABD, \uAE30\uB465 \uB4A4\uCABD\uC740 \uBCF4\uC774\uB294 \uBB34\uB2AC\uB97C \uC774\uC5B4 \uCC44\uC6E0\uACE0, \uBB38 \uC704\uC758 \uC548\uCABD \uBCBD\uC740 \uAFB8\uBC08\uC5C6\uC774 \uB450\uC5C8\uC2B5\uB2C8\uB2E4. \uBB38 \uBC14\uAE65 \uBCBD \uC704 \uC67C\uCABD \uB465\uADFC \uD2C0\uC758 \uADF8\uB9BC\uC740 \uC0AC\uC9C4\uC774 \uC5C6\uC5B4 \uBE44\uC6CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4.`}],["door",{t:"\uD558\uBD80\uC131\uB2F9 \uC815\uBB38",s:"\uC544\uB798 \uAD11\uC7A5 \uCABD \uC785\uAD6C",d:"\uC21C\uB840\uC790\uB4E4\uC774 \uD558\uBD80\uC131\uB2F9\uC73C\uB85C \uB4E4\uC5B4\uC624\uB294 \uC30D\uBB38\uC785\uB2C8\uB2E4. \uC548\uCABD\uC5D0\uB294 \uBC14\uB78C\uC744 \uB9C9\uB294 \uB098\uBB34 \uCE78\uB9C9\uC774\uAC00 \uC788\uB294\uB370, \uADF8 \uC0DD\uAE40\uC0C8\uB294 \uC9D0\uC791\uC73C\uB85C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC5B4\uB461\uACE0 \uB0AE\uC740 \uC544\uB798\uCE35\uC740 \uD68C\uAC1C\uD558\uB294 \uC0B6\uC744, \uBC1D\uACE0 \uB192\uC740 \uC704\uCE35\uC740 \uC601\uAD11\uC744 \uB098\uD0C0\uB0B8\uB2E4\uACE0 \uD480\uC774\uD569\uB2C8\uB2E4. \uC774 \uD504\uB85C\uADF8\uB7A8\uC5D0\uC11C\uB294 \uC131\uB2F9 \uC548\uB9CC \uB458\uB7EC\uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4."}],["down",{t:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364\uC73C\uB85C \uB0B4\uB824\uAC00\uB294 \uACC4\uB2E8",s:"\uD558\uBD80\uC131\uB2F9 \uC2E0\uC790\uC11D \uC911\uAC04",d:"\uACBD\uB2F9 \uCE35\uACC4\uC640 \uAD75\uC740 \uAE30\uB465 \uC0AC\uC774\uC5D0\uC11C \uBCBD\uC744 \uB530\uB77C \uB0B4\uB824\uAC00\uBA70, \uC591\uCABD\uC5D0 \uD558\uB098\uC529 \uC788\uC2B5\uB2C8\uB2E4. \uB450 \uACC4\uB2E8\uC740 \uBB34\uB364 \uC55E\uC5D0\uC11C \uB9CC\uB0A9\uB2C8\uB2E4. \u300C\uC131\uC778\uC758 \uBB34\uB364\uC73C\uB85C \uB0B4\uB824\uAC00\uAE30\u300D \uD45C\uC2DC\uB97C \uB204\uB974\uBA74 \uC800\uC808\uB85C \uAC78\uC5B4 \uB0B4\uB824\uAC11\uB2C8\uB2E4."}],["up",{t:"\uC0C1\uBD80\uC131\uB2F9\uC73C\uB85C \uC62C\uB77C\uAC00\uB294 \uACC4\uB2E8",s:"\uD558\uBD80\uC131\uB2F9 \uC591\uCABD \uB0A0\uAC1C",d:"\uC81C\uB300 \uC606\uC5D0\uC11C \uBC14\uAE65\uCABD\uC73C\uB85C \uC624\uB974\uB294 \uB3CC\uACC4\uB2E8\uC785\uB2C8\uB2E4. \uC624\uB978\uCABD \uB0A0\uAC1C\uC758 \uB09C\uAC04\uC740 \uBD84\uD64D\uBE5B \uB3CC\uAE30\uB465\uC744 \uC791\uC740 \uC544\uCE58\uB85C \uC774\uC740 \uBAA8\uC591\uC774\uACE0, \uC67C\uCABD \uB0A0\uAC1C\uC758 \uB09C\uAC04\uC740 \uB3CC\uD310\uC5D0 \uBA38\uB9AC\uAC00 \uB465\uADFC \uAD6C\uBA4D\uC744 \uC904\uC9C0\uC5B4 \uB6AB\uC740 \uBAA8\uC591\uC785\uB2C8\uB2E4. \uCE35\uACC4\uCC38\uC758 \uBB38\uC73C\uB85C \uB4E4\uC5B4\uAC00 \uACC4\uC18D \uC62C\uB77C\uAC00\uBA74 \uC0C1\uBD80\uC131\uB2F9\uC758 \uB0A0\uAC1C\uC5D0 \uB2FF\uC2B5\uB2C8\uB2E4."}],["upL",{t:"\uD558\uBD80\uC131\uB2F9\uC73C\uB85C \uC62C\uB77C\uAC00\uB294 \uACC4\uB2E8",s:"\uC57C\uACE0\uBC14 \uBD80\uC778\uC758 \uBB34\uB364 \uC591\uC606",d:"\uBB34\uB364 \uC55E \uCE35\uACC4\uCC38\uC758 \uC591\uC606\uC5D0\uC11C \uACC4\uB2E8\uC774 \uC2DC\uC791\uB429\uB2C8\uB2E4. \uB05D\uAE4C\uC9C0 \uC624\uB974\uBA74 \uD558\uBD80\uC131\uB2F9 \uC2E0\uC790\uC11D\uC785\uB2C8\uB2E4. \u300C\uD558\uBD80\uC131\uB2F9\uC73C\uB85C \uC62C\uB77C\uAC00\uAE30\u300D \uD45C\uC2DC\uB97C \uB204\uB974\uBA74 \uC800\uC808\uB85C \uAC78\uC5B4 \uC62C\uB77C\uAC11\uB2C8\uB2E4."}],["downU",{t:"\uD558\uBD80\uC131\uB2F9\uC73C\uB85C \uB0B4\uB824\uAC00\uB294 \uACC4\uB2E8",s:"\uC0C1\uBD80\uC131\uB2F9 \uC591\uCABD \uB0A0\uAC1C",d:"\uBB38\uC73C\uB85C \uB4E4\uC5B4\uAC00 \uB0B4\uB824\uAC00\uB2E4 \uCE35\uACC4\uCC38\uC5D0\uC11C \uBC14\uAE65\uCABD\uC73C\uB85C \uB3CC\uC544 \uB05D\uAE4C\uC9C0 \uB0B4\uB824\uAC00\uBA74, \uD558\uBD80\uC131\uB2F9 \uB0A0\uAC1C\uC758 \uB3CC\uACC4\uB2E8 \uC704\uB85C \uB098\uC635\uB2C8\uB2E4."}],["tomb",{t:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364",s:"\uD558\uBD80\uC131\uB2F9 \uC911\uC559 \uC81C\uB300 \uBC14\uB85C \uC544\uB798",d:"1230\uB144 5\uC6D4 \uC131\uC778\uC758 \uC720\uD574\uB97C \uC131 \uC870\uB974\uC870 \uC131\uB2F9\uC5D0\uC11C \uC774\uACF3\uC73C\uB85C \uC62E\uACBC\uC2B5\uB2C8\uB2E4. \uB3C4\uB09C\uC744 \uC5FC\uB824\uD55C \uC5D8\uB9AC\uC544 \uD615\uC81C\uAC00 \uAE4A\uC774 \uAC10\uCD94\uC5B4 \uBB3B\uC740 \uB4A4\uB85C \uC790\uB9AC\uAC00 \uCC28\uCE30 \uC78A\uD614\uACE0, 1818\uB144 12\uC6D4\uC5D0 52\uC77C \uB3D9\uC548 \uB545\uC744 \uD310 \uB05D\uC5D0 \uC1E0\uCC3D\uC0B4\uC5D0 \uC2F8\uC778 \uB3CC\uAD00\uC744 \uCC3E\uC558\uC2B5\uB2C8\uB2E4. 1820\uB144 \uBE44\uC624 7\uC138 \uAD50\uD669\uC774 \uC131\uC778\uC758 \uC720\uD574\uC784\uC744 \uD655\uC778\uD588\uC2B5\uB2C8\uB2E4. \uAC00\uC6B4\uB370 \uB3CC\uAE30\uB465\uC740 \uBC14\uC704\uB97C \uB2E4\uB4EC\uC740 \uAC83\uC73C\uB85C, 13\uC138\uAE30\uC758 \uC1E0\uB9C9\uB300\uAC00 \uAC10\uC2FC \uB3CC\uAD00\uC744 \uADF8\uB300\uB85C \uBC1B\uCE58\uACE0 \uC788\uC2B5\uB2C8\uB2E4. 1978\uB144\uC5D0 \uC720\uD574\uB97C \uB2E4\uC2DC \uC0B4\uD53C\uACE0 \uBCF4\uC874 \uCC98\uB9AC\uB97C \uD55C \uB4A4 \uB3CC\uAD00\uC5D0 \uB3C4\uB85C \uBAA8\uC168\uC2B5\uB2C8\uB2E4. \uC7A0\uC2DC \uBA38\uBB3C\uB7EC \uAE30\uB3C4\uD574 \uBCF4\uC138\uC694."}],["cript",{t:"\uBB34\uB364 \uACBD\uB2F9",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364 \xB7 \uC6B0\uACE0 \uD0C0\uB974\uD0A4 \xB7 1925~1932\uB144",d:"\uCC98\uC74C\uC5D0\uB294 \uC21C\uB840\uC790\uAC00 \uB0B4\uB824\uC62C \uC218 \uC788\uB294 \uACBD\uB2F9\uC774 \uC5C6\uC5C8\uC2B5\uB2C8\uB2E4. \uBB34\uB364\uC744 \uCC3E\uC740 \uB4A4 \uD30C\uC2A4\uCFE0\uC54C\uB808 \uBCA8\uB9AC\uAC00 \uC2E0\uACE0\uC804 \uC591\uC2DD\uC73C\uB85C \uC9C0\uD558 \uACBD\uB2F9\uC744 \uC9C0\uC5B4 1824\uB144\uC5D0 \uB9C8\uCCE4\uC9C0\uB9CC, \uC131\uB2F9\uACFC \uC5B4\uC6B8\uB9AC\uC9C0 \uC54A\uB294\uB2E4\uB294 \uB9D0\uC774 \uC774\uC5B4\uC84C\uC2B5\uB2C8\uB2E4. \uADF8\uB798\uC11C \uD0C0\uB974\uD0A4\uAC00 \uAFB8\uBC08\uC744 \uAC77\uC5B4 \uB0B4\uACE0 \uAC70\uCE5C \uB3CC\uB9CC \uB0A8\uAE34 \uC9C0\uAE08\uC758 \uBAA8\uC2B5\uC73C\uB85C \uACE0\uCCE4\uC2B5\uB2C8\uB2E4. \uAC00\uC6B4\uB370 \uC131\uC778\uC758 \uBB34\uB364\uC774 \uC788\uACE0, \uB124 \uBAA8\uD241\uC774\uC5D0\uB294 \uCCAB \uB3D9\uB8CC \uB124 \uC0AC\uB78C\uC774, \uC81C\uB300 \uB9DE\uC740\uD3B8\uC5D0\uC11C \uBA87 \uB2E8 \uC62C\uB77C\uAC04 \uCE35\uACC4\uCC38\uC5D0\uB294 \uC57C\uACE0\uBC14 \uBD80\uC778\uC774 \uC7A0\uB4E4\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. \uADF8 \uC591\uC606\uC73C\uB85C \uD558\uBD80\uC131\uB2F9\uACFC \uC774\uC5B4\uC9C0\uB294 \uACC4\uB2E8\uC774 \uC788\uC2B5\uB2C8\uB2E4."}],["criptB",{t:"\uBB34\uB364 \uB4A4\uCABD",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364 \xB7 \uC81C\uB300 \uB4A4",d:"\uC21C\uB840\uC790\uB4E4\uC740 \uC81C\uB300 \uC55E\uC5D0\uC11C \uAE30\uB3C4\uD55C \uB4A4 \uB3CC\uAE30\uB465\uC744 \uD55C \uBC14\uD034 \uB3CC\uBA70, \uB4A4\uCABD\uC758 \uB0AE\uC740 \uB2E8\uC5D0 \uBB34\uB98E\uC744 \uAFC7\uAE30\uB3C4 \uD569\uB2C8\uB2E4. \uC591\uCABD \uBAA8\uD241\uC774\uC758 \uCC3D\uC0B4 \uC548\uC5D0 \uB9DB\uC138\uC624 \uD615\uC81C\uC640 \uC548\uC824\uB85C \uD615\uC81C\uAC00 \uC7A0\uB4E4\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. \uBB38 \uB108\uBA38\uC758 \uC791\uC740 \uBC29\uC740 \uD3C9\uBA74\uB3C4\uC5D0\uC11C\uB9CC \uD655\uC778\uD574 \uB2EB\uC544 \uB450\uC5C8\uC2B5\uB2C8\uB2E4."}],["votive",{t:"\uC774\uD0C8\uB9AC\uC544 \uAD6D\uBBFC\uC758 \uB4F1",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364",d:"\uD574\uB9C8\uB2E4 10\uC6D4 4\uC77C \uCD95\uC77C\uC774\uBA74 \uC774\uD0C8\uB9AC\uC544\uC758 \uD55C \uC9C0\uBC29\uC774 \uCC28\uB840\uB85C \uB3CC\uC544\uAC00\uBA70 \uC774 \uB4F1\uC5D0 \uAE30\uB984\uC744 \uBC14\uCE69\uB2C8\uB2E4. \uB4F1\uC5D0\uB294 \uB2E8\uD14C\uC758 \u300C\uC2E0\uACE1\u300D \uCC9C\uAD6D\uD3B8 26\uACE1\uC5D0\uC11C \uB530\uC628 \uAE00\uC774 \uC788\uB294\uB370, \uC790\uC2E0\uC758 \uBE5B\uC740 \uADF8\uBD84 \uBE5B\uC758 \uD55C \uC904\uAE30\uC77C \uBFD0\uC774\uB77C\uB294 \uB73B\uC785\uB2C8\uB2E4."}],["leone",{t:"\uB808\uC624 \uD615\uC81C\uC758 \uBB34\uB364",s:"\uCCAB \uB3D9\uB8CC \xB7 1271\uB144 \uC120\uC885 \xB7 \uC81C\uB300\uB97C \uBC14\uB77C\uBCFC \uB54C \uC55E \uC67C\uCABD",d:"\uC131\uC778\uC758 \uACE0\uD574 \uC0AC\uC81C\uC774\uC790 \uBE44\uC11C\uC600\uB358 \uD615\uC81C\uC785\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uADF8\uC758 \uB9D1\uC740 \uB9C8\uC74C\uC744 \uC544\uAEF4 \u300C\uD558\uB290\uB2D8\uC758 \uC5B4\uB9B0\uC591\u300D\uC774\uB77C\uACE0 \uBD88\uB800\uC2B5\uB2C8\uB2E4. 1224\uB144 \uB77C \uBCA0\uB974\uB098\uC0B0\uC5D0\uC11C \uD568\uAED8 \uC9C0\uB0C8\uACE0, \uB9C8\uC74C\uC774 \uD798\uB4E4\uB358 \uB54C\uC5D0 \uC131\uC778\uC774 \uC190\uC218 \uC368 \uC900 \uAC15\uBCF5 \uCABD\uC9C0\uB97C \uD3C9\uC0DD \uD488\uACE0 \uB2E4\uB154\uC2B5\uB2C8\uB2E4. \uADF8 \uCABD\uC9C0\uAC00 \uC9C0\uAE08\uB3C4 \uC774 \uB300\uC131\uB2F9\uC5D0 \uC788\uC2B5\uB2C8\uB2E4."}],["rufino",{t:"\uB8E8\uD53C\uB178 \uD615\uC81C\uC758 \uBB34\uB364",s:"\uCCAB \uB3D9\uB8CC \xB7 1270\uB144 \uC120\uC885 \xB7 \uC81C\uB300\uB97C \uBC14\uB77C\uBCFC \uB54C \uC55E \uC624\uB978\uCABD",d:"\uC544\uC2DC\uC2DC\uC758 \uADC0\uC871\uC73C\uB85C \uC131\uB140 \uD074\uB77C\uB77C\uC758 \uC0AC\uCD0C\uC785\uB2C8\uB2E4. \uB9D0\uC218\uAC00 \uC801\uACE0 \uB298 \uAE30\uB3C4\uC5D0 \uC7A0\uACA8 \uC788\uB358 \uD615\uC81C\uB85C, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uADF8\uB97C \uB450\uACE0 \uC0B4\uC544 \uC788\uC744 \uB54C \uC774\uBBF8 \uD558\uB298\uC5D0\uC11C \uC131\uC778\uC774 \uB41C \uC0AC\uB78C\uC774\uB77C\uACE0 \uD588\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uB808\uC624, \uC548\uC824\uB85C \uD615\uC81C\uC640 \uD568\uAED8 \uC2A4\uC2B9\uC5D0 \uB300\uD55C \uAE30\uC5B5\uC744 \uBAA8\uC544 \uC804\uD588\uC2B5\uB2C8\uB2E4. \uCC3D\uC0B4\uC758 \uBA85\uD328\uC5D0\uB294 \uC120\uC885\uD55C \uD574\uAC00 1249\uB144\uC73C\uB85C \uBCF4\uC774\uB294\uB370, \uC21C\uB840 \uC548\uB0B4\uC11C\uB294 1270\uB144\uC73C\uB85C \uC801\uACE0 \uC788\uC2B5\uB2C8\uB2E4."}],["angelo",{t:"\uC548\uC824\uB85C \uD615\uC81C\uC758 \uBB34\uB364",s:"\uCCAB \uB3D9\uB8CC \xB7 1258\uB144 \uC120\uC885 \xB7 \uC81C\uB300\uB97C \uBC14\uB77C\uBCFC \uB54C \uB4A4 \uC624\uB978\uCABD",d:"\uC548\uC824\uB85C \uD0C4\uD06C\uB808\uB514\uB294 \uAE30\uC0AC \uCD9C\uC2E0\uC73C\uB85C \uCCAB \uB3D9\uB8CC\uAC00 \uB41C \uC0AC\uB78C\uC785\uB2C8\uB2E4. \uD615\uC81C\uB4E4\uC740 \uADF8\uC758 \uC608\uC758 \uBC14\uB984\uACFC \uB2E4\uC815\uD568\uC744 \uBCF8\uBC1B\uC744 \uC810\uC73C\uB85C \uAF3D\uC558\uC2B5\uB2C8\uB2E4. \uC131\uC778\uC774 \uC228\uC744 \uAC70\uB450\uAE30 \uC804 \uB808\uC624 \uD615\uC81C\uC640 \uD568\uAED8 \u300C\uD0DC\uC591\uC758 \uCC2C\uAC00\u300D\uB97C \uBD88\uB7EC \uB4DC\uB838\uB2E4\uACE0 \uD569\uB2C8\uB2E4."}],["masseo",{t:"\uB9DB\uC138\uC624 \uD615\uC81C\uC758 \uBB34\uB364",s:"\uCCAB \uB3D9\uB8CC \xB7 1280\uB144 \uC120\uC885 \xB7 \uC81C\uB300\uB97C \uBC14\uB77C\uBCFC \uB54C \uB4A4 \uC67C\uCABD",d:"\uD0A4\uAC00 \uD06C\uACE0 \uB9D0\uC19C\uC528\uAC00 \uC88B\uC558\uB358 \uB9C8\uB9AC\uB0D0\uB178\uC758 \uB9DB\uC138\uC624\uC785\uB2C8\uB2E4. \u300C\uC65C \uC628 \uC138\uC0C1\uC774 \uB2F9\uC2E0\uC744 \uB530\uB985\uB2C8\uAE4C\u300D \uD558\uACE0 \uBB3B\uC790, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uD558\uB290\uB2D8\uAED8\uC11C \uC790\uAE30\uBCF4\uB2E4 \uB354 \uBABB\uB09C \uC0AC\uB78C\uC744 \uCC3E\uC9C0 \uBABB\uD558\uC168\uAE30 \uB54C\uBB38\uC774\uB77C\uACE0 \uB2F5\uD588\uB2E4\uACE0 \u300C\uC794\uAF43\uC1A1\uC774\u300D\uB294 \uC804\uD569\uB2C8\uB2E4. \uB124 \uC0AC\uB78C \uAC00\uC6B4\uB370 \uAC00\uC7A5 \uC624\uB798 \uC0B4\uC558\uC2B5\uB2C8\uB2E4."}],["jacopa",{t:"\uC57C\uACE0\uBC14 \uBD80\uC778\uC758 \uBB34\uB364",s:"\uC57C\uCF54\uD30C \uB370\uC774 \uC138\uD14C\uC194\uB9AC \xB7 1239\uB144 \uC120\uC885 \xB7 \uACC4\uB2E8\uC774 \uB9CC\uB098\uB294 \uACF3",d:"\uB85C\uB9C8\uC758 \uADC0\uBD80\uC778\uC785\uB2C8\uB2E4. \uD68C\uADDC \uC778\uC900\uC744 \uCCAD\uD558\uB7EC \uB85C\uB9C8\uC5D0 \uC628 \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uB3C4\uC6B4 \uB4A4\uB85C \uBC97\uC774 \uB418\uC5C8\uACE0, \uC131\uC778\uC740 \uBD80\uC778\uC744 \u300C\uC57C\uACE0\uBC14 \uD615\uC81C\u300D\uB77C\uACE0 \uBD88\uB800\uC2B5\uB2C8\uB2E4. \uC784\uC885 \uB54C \uC218\uC758\uB85C \uC4F8 \uCC9C\uACFC \uCD08\uB97C \uAC00\uC9C0\uACE0 \uC640 \uACC1\uC744 \uC9C0\uCF30\uC2B5\uB2C8\uB2E4. \uCC3D\uC0B4\uC758 \uBA85\uD328\uC5D0\uB294 \u300C\uB85C\uB9C8\uC758 \uADC0\uBD80\uC778, \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uC9C0\uADF9\uD788 \uACF5\uACBD\uD55C \uC774\u300D\uB77C\uACE0 \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uCC3D\uC0B4 \uB108\uBA38 \uB3CC\uC5D0\uB294 \u300C\uAC70\uB8E9\uD558\uACE0 \uACE0\uADC0\uD55C \uB85C\uB9C8 \uC5EC\uC778 \uC57C\uACE0\uBC14\uAC00 \uC5EC\uAE30 \uC7A0\uB4E4\uB2E4\u300D\uB77C\uB294 \uB77C\uD2F4\uC5B4 \uAE00\uC774 \uC788\uACE0, \uADF8 \uC704 \uAD6C\uB9AC \uD568\uC5D0 \uC720\uACE8\uC774 \uBAA8\uC154\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uD558\uBD80\uC131\uB2F9 \uC67C\uCABD\uC5D0 \uC788\uB358 \uBB34\uB364\uC744 1932\uB144\uC5D0 \uC774\uACF3\uC73C\uB85C \uC62E\uACBC\uC2B5\uB2C8\uB2E4."}]]);var yu=(i,t,e)=>i>t?2:i<e?0:1,pc=(i,t)=>yu(i.p[1],10.5,0)===yu(t.y,9,-1.2);function Mu({cam:i,canvas:t,poi:e,me:n,INFO:s,cur:r,pick:o,gw:a=1}){let l=document.querySelector("#marks"),c=document.querySelector("#hud"),u=6,m=[],f=document.querySelector("#card"),g=!0,x=[0,0,1,1],S=null,d=0,p=new Map,w=220,C=260;for(let M=0;M<u;M++){let h=document.createElement("button");h.className="mk",h.tabIndex=-1,h.innerHTML="<i></i><span></span>",h.hidden=!0,h.onclick=b=>{b.stopPropagation(),h._q&&o(h._q),h.blur()},l.append(h),m.push({b:h,k:null})}let R=()=>{let M=t.getBoundingClientRect(),h=c.getBoundingClientRect();x=[M.left-h.left,M.top-h.top,M.width,M.height,h.width,h.height];let b=f.getBoundingClientRect();S=b.width?[b.left-h.left,b.top-h.top,b.right-h.left,b.bottom-h.top]:null};addEventListener("resize",()=>{d=0});function A(){if(!g||c.hidden)return;d++%12===0&&R();let M=performance.now(),h=Math.min(devicePixelRatio||1,3),b=L=>(Math.round(L*h)/h).toFixed(2),F=i.matrixWorldInverse.elements,U=i.projectionMatrix.elements,[z,Y,O,W,Z,et]=x,X=Math.min(Z,et)<520,tt=[],K=i.position.x,st=i.position.y,Et=i.position.z;for(let L of e){if(L.in&&(n.x<L.in[0]||n.x>L.in[1]||n.z<L.in[2]||n.z>L.in[3]||n.y<L.in[4]||n.y>L.in[5])||!L.in&&!pc(L,n))continue;let rt=L.p[0]-K,wt=L.p[1]-st,Rt=L.p[2]-Et,pt=Math.hypot(rt,Rt),zt=(L.r||12)*1.2,se=p.get(L),Ot=se?1.08:1;if(pt>zt*Ot||Math.abs(wt)>(L.up?16:4.5)*Ot||L.n[1]===0&&rt*L.n[0]+Rt*L.n[2]>(se?.25:0))continue;let[Zt,me,ie]=L.p,Re=F[0]*Zt+F[4]*me+F[8]*ie+F[12],_e=F[1]*Zt+F[5]*me+F[9]*ie+F[13],Me=F[2]*Zt+F[6]*me+F[10]*ie+F[14];if(Me>-.4)continue;let le=U[0]*Re/-Me,Ye=U[5]*_e/-Me;if(Math.abs(le)>(se?1:.95)||Math.abs(Ye)>(se?.99:.94))continue;let Ce=L.k===r();tt.push({q:L,x:z+(le+1)/2*O,y:Y+(1-Ye)/2*W,h:pt,near:pt<zt/1.2*(se&&se.l?1.08:1),a:Ce,o:se,s:(Ce?-9:0)-(se?.55:0)-(L.gate?.7:0)+Math.hypot(le,Ye)+pt/zt*.7})}tt.sort((L,rt)=>L.s-rt.s);let bt=[];for(let L of tt){if(bt.length>=(X?4:u))break;let rt=L.o?6:16,wt=L.o?2:14;if(S&&L.x>S[0]-rt&&L.x<S[2]+rt&&L.y>S[1]-rt&&L.y<S[3]+rt||L.x<wt||L.y<wt||L.x>Z-wt||L.y>et-wt||bt.some(Zt=>Zt.q.k===L.q.k||Math.hypot(Zt.x-L.x,Zt.y-L.y)<(L.q.gate||Zt.q.gate?30:44)-(L.o&&Zt.o?10:0)))continue;let Rt=s[L.q.k]?L.q.gate?L.q.name.length*18*a+38:Math.max(L.q.story?120*a:0,s[L.q.k].t.length*15*a+34):0;if(!Rt)continue;L.lx=Rt+12>Z?Z/2:Math.max(Rt/2+6,Math.min(Z-Rt/2-6,L.x));let pt=L.o&&L.o.l,zt=pt?-4:6,se=!!((L.near||L.a||L.q.gate||!bt.length||pt&&bt.length<2)&&!(S&&L.lx+Rt/2+zt>S[0]&&L.lx-Rt/2-zt<S[2]&&L.y+48+zt>S[1]&&L.y+24-zt<S[3])&&!bt.some(Zt=>Zt.l&&Math.abs(Zt.y-L.y)<(Zt.q.story||L.q.story?52:34)+zt&&Math.abs(Zt.lx-L.lx)<(Zt.w+Rt)/2+zt));L.w=Rt;let Ot=L.o||{l:se,t:M,since:M};se===Ot.l?Ot.t=M:M-Ot.t>(se?C:w)&&(Ot.l=se,Ot.t=M),L.l=Ot.l,L.st=Ot,bt.push(L)}p.clear();for(let L of bt)p.set(L.q,L.st);let ee=[];for(let L of m){let rt=bt.find(wt=>wt.q===L.b._q&&!wt.e);rt?rt.e=L:ee.push(L)}for(let L of bt)L.e||(L.e=ee.pop());for(let L of ee)L.k!==null&&(L.k=null,L.b.hidden=!0,L.b._q=null);for(let L of bt){let{b:rt}=L.e;rt._q!==L.q&&(L.e.k=L.q.k,rt._g=!!L.q.gate,rt.classList.toggle("gate",rt._g),rt.classList.toggle("story",!!L.q.story),rt.querySelector("span").dataset.c=L.q.story||"",rt.querySelector("span").textContent=L.q.name||s[L.q.k].t,rt.setAttribute("aria-label",s[L.q.k].t+" \uD574\uC124 \uBCF4\uAE30")),rt._q=L.q,rt.hidden=!1,rt.classList.toggle("on",L.a),rt.classList.toggle("name",L.l);let wt=`translate3d(${b(L.x)}px,${b(L.y)}px,0)`,Rt=`translate3d(calc(-50% + ${b(L.lx-L.x)}px),0,0)`;rt._T!==wt&&(rt.style.transform=rt._T=wt),rt._D!==Rt&&(rt.lastChild.style.transform=rt._D=Rt)}}return{draw:A,toggle(){return g=!g,l.hidden=!g,g}}}function bu(i,t,e,n=3){let s=(d,p,w,C)=>{let R=i.createBiquadFilter();return R.type=d,R.frequency.value=p,w&&(R.gain.value=w),C&&(R.Q.value=C),R},r=d=>{let p=i.createGain();return p.gain.value=d,p},o=[s("highpass",130,0,.6),s("peaking",320,-2,.9),s("peaking",2700,-7,.8),s("highshelf",4200,-9),s("lowpass",5200,0,.5)],a=t;for(let d of o)a.connect(d),a=d;let l=i.sampleRate,c=4.6,u=Math.round(l*c),m=i.createBuffer(2,u,l);for(let d=0;d<2;d++){let p=m.getChannelData(d),w=0;for(let C=0;C<u;C++){let R=C/l,A=Math.min(1,.42*Math.exp(-R*.9)+.05);w+=(Math.random()*2-1-w)*A,p[C]=w*Math.exp(-6.9*R/c)*Math.min(1,R/.05)*(1+.9*R)}}let f=i.createDelay(.2),g=i.createConvolver(),x=r(.5),S=r(.62);f.delayTime.value=.045,g.buffer=m,n&1&&a.connect(x),x.connect(e),n&2&&a.connect(f),f.connect(g),g.connect(S),S.connect(e)}function Su({btn:i,load:t,label:e}){let n=!0,s=null,r,o,a=null,l=null,c=null,u=0,m=!1;try{n=localStorage.getItem("music")!=="off"}catch{}let f=()=>{i.setAttribute("aria-pressed",n),e(i,n)};function g(){if(clearTimeout(u),!n||!a||l)return;if(c){try{c.stop()}catch{}c=null}let p=l=s.createBufferSource();p.buffer=a,p.connect(o),p.onended=()=>{l===p&&(l=null,u=setTimeout(g,12*1e3))},p.start()}let x=(p,w)=>{let C=r.gain,R=s.currentTime;C.cancelScheduledValues(R),C.setValueAtTime(C.value,R),C.linearRampToValueAtTime(p,R+w)};async function S(p){if(s=s||p,!(!s||!n||m)){if(r||(r=s.createGain(),r.gain.value=0,r.connect(s.destination),o=s.createGain(),bu(s,o,r)),!a){m=!0;try{a=await s.decodeAudioData(await t())}catch{}m=!1}a&&n&&(g(),x(.105,4))}}function d(p){n=!n;try{localStorage.setItem("music",n?"on":"off")}catch{}if(f(),n)S(p);else if(r){clearTimeout(u),x(0,1.2);let w=l;l=null,w&&(c=w,w.stop(s.currentTime+1.3))}}return f(),{start:S,toggle:d,chapel:bu,VOL:.105,get buf(){return a},get state(){return{on:n,playing:!!l,gain:r?r.gain.value:0,len:a?a.duration:0,ctx:s?s.state:null}}}}var li=(i,t,e,n,s,r,o)=>({k:i,name:t,lv:"L",box:e,chapel:1,gate:{k:i,name:t,p:n,n:s,r,gate:1,to:o}}),Ba=(i,t,e,n)=>[t>0?7.35:-n,t>0?n:-7.35,e-3.5,e+3.5],gc=[li("nicola","\uC131 \uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9",[14.9,23.6,-3.3,3.3],[15,3.35,0],[-1,0,0],11,[16.7,0,21,2.4,0]),li("sgiov","\uC138\uB840\uC790 \uC131 \uC694\uD55C \uACBD\uB2F9",[-23.6,-14.9,-3.3,3.3],[-15,3.35,0],[1,0,0],11,[-16.9,0,-21,2.4,0]),li("ch_madd","\uB9C8\uB9AC\uC544 \uB9C9\uB2EC\uB808\uB098 \uACBD\uB2F9",Ba("",1,12,14.8),[7,3.3,12],[-1,0,0],21,[9.2,12,14.6,2.6,12]),li("ch_anto","\uD30C\uB3C4\uBC14\uC758 \uC131 \uC548\uD1A0\uB2C8\uC624 \uACBD\uB2F9",Ba("",1,23,14.8),[7,3.3,23],[-1,0,0],21,[9.2,23,14.6,2.6,23]),li("ch_ludo","\uC131 \uB8E8\uB3C4\uBE44\uCF54 \uACBD\uB2F9",Ba("",1,34,14.8),[7,3.3,34],[-1,0,0],21,[9.2,34,14.6,2.6,34]),li("martin","\uC131 \uB9C8\uB974\uD2F0\uB178 \uACBD\uB2F9",Ba("",-1,34,15.5),[-7,3.3,34],[1,0,0],21,[-9.6,34,-14.6,2.8,34]),li("ch_x","\uC131 \uBCA0\uB4DC\uB85C \uB370 \uC54C\uCE78\uD0C0\uB77C \uACBD\uB2F9",[-12.5,-7.35,20.5,25.4],[-7,3.3,23],[1,0,0],21,[-9,23,-12,2.4,23]),li("cath","\uC131\uB140 \uCE74\uD0C0\uB9AC\uB098 \uACBD\uB2F9",[18.95,27,41.7,48.3],[19,3.4,45],[-1,0,0],17,[20.4,45,26,2.4,45]),li("abate","\uC131 \uC548\uD1A0\uB2C8\uC624 \uC544\uBE60\uC2A4 \uACBD\uB2F9",[9.8,16.2,50.45,58],[13,3.4,50.5],[0,0,-1],12,[13,52,13,2.4,57]),li("sebast","\uC131 \uC138\uBC14\uC2A4\uD2F0\uC544\uB178 \uACBD\uB2F9",[-12.2,-9.2,37.1,41.2],[-10.7,3.2,39.5],[0,0,1],8,[-10.735,39.7,-10.735,2.15,37.3]),{k:"p_laur",name:"\uC131 \uB77C\uC6B0\uB80C\uC2DC\uC624 \uACBD\uB2F9",lv:"L",box:[7.4,14.95,26.2,31]},{k:"p_link",name:"\uACBD\uB2F9\uC744 \uC787\uB294 \uD1B5\uB85C",lv:"L",box:[7.5,15,6.9,31]},{k:"p_tR",name:"\uC624\uB978\uCABD \uB0A0\uAC1C",lv:"L",box:[7,15,-6.6,6.9]},{k:"p_tL",name:"\uC67C\uCABD \uB0A0\uAC1C",lv:"L",box:[-15,-7,-6.6,6.9]},{k:"p_cross",name:"\uC911\uC559 \uC81C\uB300",lv:"L",box:[-7,7,-6.2,6.5]},{k:"p_apse",name:"\uAC00\uB300",lv:"L",box:[-7,7,-16,-6.2]},{k:"p_nave",name:"\uC2E0\uC790\uC11D",lv:"L",box:[-7,7,6.5,39.5]},{k:"p_nar",name:"\uC785\uAD6C \uCABD \uB113\uC740 \uBC29",lv:"L",box:[-19,19,39.5,50.6]},{k:"p_uapse",name:"\uC81C\uB300 \uB4A4\uCABD",lv:"U",box:[-7,7,-16,-6.2]},{k:"p_ucross",name:"\uC911\uC559 \uC81C\uB300",lv:"U",box:[-7,7,-6.2,6.5]},{k:"p_utR",name:"\uC624\uB978\uCABD \uB0A0\uAC1C",lv:"U",box:[7,16,-6.6,6.6]},{k:"p_utL",name:"\uC67C\uCABD \uB0A0\uAC1C",lv:"U",box:[-16,-7,-6.6,6.6]},{k:"p_unave",name:"\uC2E0\uC790\uC11D",lv:"U",box:[-7,7,6.5,51]}],mc={p_nar:["\uC785\uAD6C \uCABD \uB113\uC740 \uBC29","\uC544\uB798 \uAD11\uC7A5\uC758 \uC815\uBB38\uC73C\uB85C \uB4E4\uC5B4\uC624\uBA74 \uCC98\uC74C \uB9CC\uB098\uB294 \uACF3\uC785\uB2C8\uB2E4. \uC2E0\uC790\uC11D\uC774 \uC788\uB294 \uAE34 \uACF5\uAC04\uACFC \uC9C1\uAC01\uC73C\uB85C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4. \uC815\uBB38 \uB9DE\uC740\uD3B8 \uB05D\uC5D0\uB294 \uC131\uB140 \uCE74\uD0C0\uB9AC\uB098 \uACBD\uB2F9\uC774, \uADF8 \uC624\uB978\uD3B8\uC5D0\uB294 \uC131 \uC548\uD1A0\uB2C8\uC624 \uC544\uBE60\uC2A4 \uACBD\uB2F9\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uBCBD\uC744 \uB530\uB77C \uCCB4\uB974\uD0A4 \uAC00\uBB38\uC758 \uBB34\uB364, \uB124\uD53C\uC2A4 \uBC1C\uCF54\uB2C8, \uBE0C\uB9AC\uC5D4\uC758 \uC694\uD55C\uC73C\uB85C \uC804\uD558\uB294 \uBB34\uB364\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4."],p_nave:["\uD558\uBD80\uC131\uB2F9 \uC2E0\uC790\uC11D","\uC81C\uB300\uB85C \uC774\uC5B4\uC9C0\uB294 \uAE34 \uBC29\uC785\uB2C8\uB2E4. \uB0AE\uACE0 \uAD75\uC740 \uC544\uCE58\uAC00 \uC774\uC5B4\uC838 \uC5B4\uB461\uACE0 \uACE0\uC694\uD569\uB2C8\uB2E4. \uC591\uC606 \uBCBD\uC5D0\uB294 \uC774 \uB300\uC131\uB2F9\uC5D0\uC11C \uAC00\uC7A5 \uC624\uB798\uB41C \uBCBD\uD654\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uD55C\uCABD\uC740 \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC218\uB09C, \uB9DE\uC740\uCABD\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0DD\uC560\uC785\uB2C8\uB2E4. \uB098\uC911\uC5D0 \uBCBD\uC744 \uB6AB\uC5B4 \uACBD\uB2F9\uC744 \uB0B4\uBA74\uC11C \uADF8\uB9BC\uC774 \uC798\uB824 \uB098\uAC00 \uC77C\uBD80\uB9CC \uB0A8\uC558\uC2B5\uB2C8\uB2E4. \uC81C\uB300\uB97C \uBC14\uB77C\uBCFC \uB54C \uC624\uB978\uCABD\uC5D0 \uACBD\uB2F9\uC774 \uC14B, \uC67C\uCABD\uC5D0 \uB458 \uC788\uC2B5\uB2C8\uB2E4. \uC2E0\uC790\uB4E4\uC774 \uC549\uB294 \uC774 \uAE34 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC2E0\uB791(\u8EAB\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_laur:["\uC131 \uB77C\uC6B0\uB80C\uC2DC\uC624 \uACBD\uB2F9","\uD30C\uB3C4\uBC14\uC758 \uC131 \uC548\uD1A0\uB2C8\uC624 \uACBD\uB2F9\uACFC \uC2A4\uD14C\uD30C\uB178 \uACBD\uB2F9 \uC0AC\uC774\uC5D0 \uC788\uB294 \uC791\uC740 \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uAD7D\uC740 \uBCBD\uC5D0\uB294 \uBD80\uC81C\uC774\uC790 \uC21C\uAD50\uC790\uC778 \uB77C\uC6B0\uB80C\uC2DC\uC624\uC758 \uC21C\uAD50\uAC00 \uADF8\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC785\uAD6C \uC544\uCE58 \uC704\uC5D0\uB294 \uAC9F\uC138\uB9C8\uB2C8\uC5D0\uC11C \uAE30\uB3C4\uD558\uC2DC\uB294 \uC608\uC218\uB2D8\uACFC \uBD99\uC7A1\uD788\uC2DC\uB294 \uC608\uC218\uB2D8\uC774 \uC788\uACE0, \uCC9C\uC7A5\uC5D0\uB294 \uAD6C\uC138\uC8FC \uADF8\uB9AC\uC2A4\uB3C4\uC640 \uB124 \uBCF5\uC74C\uC0AC\uAC00\uAC00 \uC788\uC2B5\uB2C8\uB2E4. 1368\uB144 \uBB34\uB835\uC5D0 \uC548\uB4DC\uB808\uC544 \uB370 \uBC14\uB974\uD1A8\uB9AC\uAC00 \uADF8\uB9B0 \uAC83\uC73C\uB85C \uBD05\uB2C8\uB2E4. \uC9C0\uAE08\uC740 \uB098\uBB34 \uACE0\uD574\uC18C\uAC00 \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4."],p_link:["\uACBD\uB2F9\uC744 \uC787\uB294 \uD1B5\uB85C","\uC624\uB978\uCABD \uC138 \uACBD\uB2F9\uC740 \uBCBD\uC5D0 \uB6AB\uB9B0 \uB0AE\uC740 \uD1B5\uB85C\uB85C \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uC2E0\uC790\uC11D\uC73C\uB85C \uB098\uAC00\uC9C0 \uC54A\uACE0\uB3C4 \uACBD\uB2F9\uC5D0\uC11C \uACBD\uB2F9\uC73C\uB85C, \uB2E4\uC2DC \uC624\uB978\uCABD \uB0A0\uAC1C\uB85C \uAC08 \uC218 \uC788\uC2B5\uB2C8\uB2E4."],p_cross:["\uD558\uBD80\uC131\uB2F9 \uC911\uC559 \uC81C\uB300","\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364 \uBC14\uB85C \uC704\uC5D0 \uB193\uC778 \uC81C\uB300\uB85C, 1253\uB144\uC5D0 \uCD95\uC131\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uACE0\uAC1C\uB97C \uB4E4\uBA74 \uCC9C\uC7A5\uC5D0 \uB124 \uD3ED\uC758 \uADF8\uB9BC\uC774 \uBCF4\uC785\uB2C8\uB2E4. \uCCAD\uBE48\uACFC \uC815\uACB0\uACFC \uC21C\uBA85, \uADF8\uB9AC\uACE0 \uC601\uAD11 \uC18D\uC758 \uD504\uB780\uCE58\uC2A4\uCF54\uC785\uB2C8\uB2E4. \uC591\uC606\uC740 \uB450 \uB0A0\uAC1C\uB85C \uC774\uC5B4\uC9D1\uB2C8\uB2E4."],p_apse:["\uD558\uBD80\uC131\uB2F9 \uAC00\uB300","1471\uB144\uC5D0 \uB9CC\uB4E0 \uB098\uBB34 \uAC00\uB300\uAC00 \uB465\uADFC \uBCBD\uC744 \uB530\uB77C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4. \uADF8 \uC704\uC758 \u300C\uCD5C\uD6C4\uC758 \uC2EC\uD310\u300D\uC740 1623\uB144 \uCCB4\uC0AC\uB808 \uC138\uB974\uBA54\uC774\uAC00 \uADF8\uB838\uC2B5\uB2C8\uB2E4."],p_tR:["\uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C","\uC870\uD1A0\uC640 \uC81C\uC790\uB4E4\uC774 \uC608\uC218\uB2D8\uC758 \uC5B4\uB9B0 \uC2DC\uC808\uACFC \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uAE30\uC801\uC744 \uADF8\uB9B0 \uACF3\uC785\uB2C8\uB2E4. \uBCBD \uC544\uB798\uCABD\uC5D0\uB294 \uCE58\uB9C8\uBD80\uC5D0\uAC00 \uADF8\uB9B0 \uC131\uBAA8\uC790\uC640 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC788\uACE0, \uADF8 \uC544\uB798\uC5D0 \uCD08\uAE30 \uB3D9\uB8CC \uB2E4\uC12F \uBD84\uC774 \uBB3B\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uB05D\uC5D0\uB294 \uC131 \uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB3CC\uACC4\uB2E8\uC740 \uC0C1\uBD80\uC131\uB2F9\uC73C\uB85C \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uC2ED\uC790\uAC00 \uBAA8\uC591 \uAC74\uBB3C\uC758 \uD314\uC5D0 \uD574\uB2F9\uD558\uB294 \uC774 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC218\uB791(\u8896\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_tL:["\uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C","\uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0\uAC00 \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC218\uB09C\uC744 \uADF8\uB9B0 \uACF3\uC785\uB2C8\uB2E4. \uAC00\uC7A5 \uD070 \uADF8\uB9BC\uC740 \u300C\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC\u300D\uC774\uACE0, \uADF8 \uC544\uB798\uCABD\uC5D0\uB294 \uC131\uBAA8\uC790\uC640 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54, \uC131 \uC694\uD55C\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB05D\uC5D0\uB294 \uC138\uB840\uC790 \uC131 \uC694\uD55C \uACBD\uB2F9\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC2ED\uC790\uAC00 \uBAA8\uC591 \uAC74\uBB3C\uC758 \uD314\uC5D0 \uD574\uB2F9\uD558\uB294 \uC774 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC218\uB791(\u8896\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_unave:["\uC0C1\uBD80\uC131\uB2F9 \uC2E0\uC790\uC11D","\uB192\uC740 \uCC3D\uC73C\uB85C \uBE5B\uC774 \uC3DF\uC544\uC9C0\uB294 \uBC1D\uC740 \uBC29\uC785\uB2C8\uB2E4. \uBCBD \uC544\uB798\uCABD\uC5D0\uB294 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0DD\uC560 \uC2A4\uBB3C\uC5EC\uB35F \uC7A5\uBA74\uC774 \uC785\uAD6C \uCABD\uC73C\uB85C \uAC14\uB2E4\uAC00 \uB418\uB3CC\uC544\uC624\uBA70 \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uADF8 \uC704 \uCC3D \uC591\uC606\uC5D0\uB294 \uAD6C\uC57D\uACFC \uC2E0\uC57D \uC774\uC57C\uAE30\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uC2E0\uC790\uB4E4\uC774 \uC549\uB294 \uC774 \uAE34 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC2E0\uB791(\u8EAB\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_ucross:["\uC0C1\uBD80\uC131\uB2F9 \uC911\uC559 \uC81C\uB300","\uC2E0\uC790\uC11D\uACFC \uB450 \uB0A0\uAC1C\uAC00 \uB9CC\uB098\uB294 \uC790\uB9AC\uC785\uB2C8\uB2E4. \uCC9C\uC7A5\uC5D0\uB294 \uB124 \uBCF5\uC74C\uC0AC\uAC00\uAC00 \uADF8\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4. 1997\uB144 \uC9C0\uC9C4 \uB54C \uCC9C\uC7A5 \uC77C\uBD80\uAC00 \uBB34\uB108\uC84C\uB2E4\uAC00 \uBCF5\uC6D0\uB418\uC5C8\uC2B5\uB2C8\uB2E4."],p_uapse:["\uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD","\uAC00\uC6B4\uB370\uC5D0 \uAD50\uD669\uC88C\uAC00 \uC788\uACE0, \uC591\uC606\uC73C\uB85C \uB098\uBB34 \uAC00\uB300\uAC00 \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uBCBD\uC5D0\uB294 \uCE58\uB9C8\uBD80\uC5D0\uAC00 \uADF8\uB9B0 \uC131\uBAA8\uB2D8\uC758 \uB9C8\uC9C0\uB9C9 \uB0A0\uB4E4\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uBB3C\uAC10 \uC18D\uC758 \uB0A9\uC774 \uAC80\uAC8C \uBCC0\uD574 \uBC1D\uACE0 \uC5B4\uB450\uC6B4 \uACF3\uC774 \uB4A4\uBC14\uB010 \uB4EF \uBCF4\uC785\uB2C8\uB2E4. \uC81C\uB300 \uB4A4\uC758 \uC774 \uB465\uADFC \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC571\uC2A4\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_utR:["\uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C","\uBCA0\uB4DC\uB85C\uC640 \uBC14\uC624\uB85C \uC0AC\uB3C4\uC758 \uC774\uC57C\uAE30\uAC00 \uADF8\uB824\uC9C4 \uACF3\uC785\uB2C8\uB2E4. \uADF8\uB9BC\uC774 \uB9CE\uC774 \uBC14\uB798\uACE0 \uB5A8\uC5B4\uC838 \uB098\uAC14\uB294\uB370, \uC774\uAC83\uC774 \uC9C0\uAE08\uC758 \uC2E4\uC81C \uBAA8\uC2B5\uC785\uB2C8\uB2E4. \uC704\uCABD\uC5D0\uB294 \uC0AC\uB3C4\uB4E4\uC774 \uC11C \uC788\uB294 \uD68C\uB791\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC2ED\uC790\uAC00 \uBAA8\uC591 \uAC74\uBB3C\uC758 \uD314\uC5D0 \uD574\uB2F9\uD558\uB294 \uC774 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC218\uB791(\u8896\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_utL:["\uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C","\uCE58\uB9C8\uBD80\uC5D0\uAC00 \uADF8\uB9B0 \uBB35\uC2DC\uB85D \uC7A5\uBA74\uB4E4\uACFC \u300C\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC\u300D\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uBB3C\uAC10\uC774 \uBCC0\uD574 \uD751\uBC31 \uC0AC\uC9C4\uC758 \uC6D0\uD310\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4. \uC704\uCABD\uC5D0\uB294 \uCC9C\uC0AC\uB4E4\uC774 \uC11C \uC788\uB294 \uD68C\uB791\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC2ED\uC790\uAC00 \uBAA8\uC591 \uAC74\uBB3C\uC758 \uD314\uC5D0 \uD574\uB2F9\uD558\uB294 \uC774 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC218\uB791(\u8896\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."]};for(let i of gc)mc[i.k]&&(Gi[i.k]={t:mc[i.k][0],s:i.lv==="U"?"\uC0C1\uBD80\uC131\uB2F9":"\uD558\uBD80\uC131\uB2F9",d:mc[i.k][1]});var wu=gc.filter(i=>i.gate).map(i=>i.gate),_1=(i,t,e)=>{let n=Math.abs(t-11)<.8?"U":t>-.4&&t<3.2?"L":null;return n&&gc.find(s=>s.lv===n&&i>=s.box[0]&&i<=s.box[1]&&e>=s.box[2]&&e<=s.box[3])||null};function Tu({me:i,NAME:t,zone:e,show:n,hold:s,busy:r,compact:o,pinned:a}){let l=document.querySelector("#where"),c=l.querySelector("b"),u=l.querySelector("i"),m=new Set,f,g=null,x=0,S=0;return l.onclick=()=>{g&&(n(g.k,!0),s(15e3),S=a())},()=>{let d=e(),p=d==="U"||d==="L"||d==="S"?_1(i.x,i.y,i.z):null,w=d+(p?p.k:""),C=performance.now();w!==f&&(f=w,g=p,x=C,S&&a()===S&&s(0),S=0,c.textContent=p&&p.chapel?p.name:t[d][0],u.textContent=p?(p.chapel?t[p.lv][0]:p.name)+" \xB7 \uC124\uBA85 \uBCF4\uAE30":t[d][1],l.classList.toggle("has",!!p)),g&&!m.has(g.k)&&C-x>700&&!r()&&(m.add(g.k),n(g.k,!!g.chapel&&!o),s(g.chapel?o?8e3:15e3:5e3),S=a())}}var Vi="\uC21C\uB840\uC790\uC758 \uC774\uC57C\uAE30",xc="\uBA38\uBB3C\uB7EC \uC0DD\uAC01\uD558\uAE30",Eu=[["st_hill",Vi,"\uC9C0\uC625\uC758 \uC5B8\uB355, \uB099\uC6D0\uC758 \uC5B8\uB355","\uD558\uBD80\uC131\uB2F9 \uC815\uBB38",[-18.85,3.1,46.2],[1,0,0],7,"\uC774 \uC131\uB2F9\uC774 \uC120 \uC790\uB9AC\uB294 \uBCF8\uB798 \uC131 \uBC16\uC758 \uCC98\uD615\uC7A5\uC774\uC5C8\uC2B5\uB2C8\uB2E4. \uC0AC\uB78C\uB4E4\uC740 \u300C\uC9C0\uC625\uC758 \uC5B8\uB355\u300D\uC774\uB77C\uACE0 \uBD88\uB800\uC2B5\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC131\uC778\uC774 \uB41C \uB2E4\uC74C \uB0A0\uC778 1228\uB144 7\uC6D4 17\uC77C, \uADF8\uB808\uACE0\uB9AC\uC624 9\uC138 \uAD50\uD669\uC774 \uC774\uACF3\uC5D0 \uCCAB \uB3CC\uC744 \uB193\uACE0 \u300C\uB099\uC6D0\uC758 \uC5B8\uB355\u300D\uC774\uB77C\uACE0 \uBD88\uB800\uC2B5\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC774\uACF3\uC774 \uC5B8\uC820\uAC00 \uCC9C\uAD6D\uC758 \uBB38\uC774\uB77C \uBD88\uB9B4 \uAC83\uC774\uB77C\uACE0 \uBBF8\uB9AC \uB9D0\uD588\uB2E4\uB294 \uC774\uC57C\uAE30\uB3C4 14\uC138\uAE30 \uCC45\uC5D0 \uC804\uD569\uB2C8\uB2E4. \uC0AC\uB78C\uB4E4\uC774 \uAC00\uC7A5 \uAEBC\uB9AC\uB358 \uB545\uC774 \uC21C\uB840\uC790\uAC00 \uAC00\uC7A5 \uADF8\uB9AC\uC6CC\uD558\uB294 \uACF3\uC774 \uB418\uC5C8\uC2B5\uB2C8\uB2E4."],["st_doors",Vi,"\uB098\uBB34 \uBB38\uC5D0 \uC0C8\uAE34 \uB124 \uC131\uC778","\uD558\uBD80\uC131\uB2F9 \uC815\uBB38",[-18.85,.7,43.8],[1,0,0],7,"\uC815\uBB38\uC758 \uB098\uBB34 \uBB38\uC9DD\uC5D0\uB294 \uB124 \uC131\uC778\uC758 \uC0B6\uC774 \uC0C8\uACA8\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uD55C\uCABD \uBB38\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uC640 \uD074\uB77C\uB77C\uB85C, 1564\uB144\uC5D0 \uAD6C\uBE44\uC624\uC758 \uC6B0\uACE8\uB9AC\uB178\uAC00 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uB978 \uCABD \uBB38\uC740 \uD30C\uB3C4\uBC14\uC758 \uC548\uD1A0\uB2C8\uC624\uC640 \uD234\uB8E8\uC988\uC758 \uB8E8\uB3C4\uBE44\uCF54\uB85C, 1573\uB144\uC5D0 \uD3FC\uD398\uC624\uAC00 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uBC14\uAE65 \uAD11\uC7A5\uC758 \uD68C\uB791 \uBCBD\uC5D0\uB294 \uC21C\uB840\uC790\uB4E4\uC774 \uB9D0\uC744 \uB9E4\uC5B4 \uB450\uB358 \uACE0\uB9AC\uAC00 \uC544\uC9C1 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4. \uC5EC\uAE30\uC11C\uB294 \uBB38\uC5D0 \uC0C8\uAE34 \uBAA8\uC2B5\uC744 \uC62E\uAE30\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4."],["st_head",Vi,"\uC628 \uD615\uC81C\uD68C\uC758 \uBA38\uB9AC\uC694 \uC5B4\uBA38\uB2C8","\uBB34\uB364 \uACBD\uB2F9",[4.3,-3.7,14.6],[-1,0,0],5.4,"1230\uB144 4\uC6D4, \uADF8\uB808\uACE0\uB9AC\uC624 9\uC138 \uAD50\uD669\uC740 \uC774 \uC131\uB2F9\uC744 \uC791\uC740 \uD615\uC81C\uD68C \uC804\uCCB4\uC758 \u300C\uBA38\uB9AC\uC694 \uC5B4\uBA38\uB2C8\u300D\uB85C \uC120\uC5B8\uD588\uC2B5\uB2C8\uB2E4. \uD55C \uB2EC \uB4A4 \uC131\uC778\uC758 \uC720\uD574\uB97C \uC62E\uAE30\uB294 \uB0A0\uC5D0\uB294 \uC5EC\uB7EC \uB098\uB77C\uC5D0\uC11C \uC628 \uD615\uC81C \uC774\uCC9C\uC5EC \uBA85\uC774 \uD589\uB82C\uC5D0 \uD568\uAED8\uD588\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uC138\uACC4 \uC5B4\uB514\uC5D0 \uC788\uB4E0, \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uAE38\uC744 \uAC77\uB294 \uC774\uB4E4\uC5D0\uAC8C \uC774\uACF3\uC740 \uC5B4\uBA38\uB2C8\uC758 \uC9D1\uC785\uB2C8\uB2E4."],["st_test",Vi,"\uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uB0A8\uAE34 \uB9D0","\uBB34\uB364 \uB4A4\uCABD",[0,-3.5,-1.95],[0,0,-1],5,`\uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC720\uC5B8\uC758 \uCCAB\uBA38\uB9AC\uC5D0\uC11C \uB098\uBCD1 \uD658\uC790\uB4E4\uC744 \uB5A0\uC62C\uB9BD\uB2C8\uB2E4. \uBCF4\uAE30\uC870\uCC28 \uC5ED\uACB9\uB358 \uADF8\uB4E4\uC5D0\uAC8C \uC8FC\uB2D8\uAED8\uC11C \uC790\uC2E0\uC744 \uB370\uB824\uAC00\uC168\uACE0, \uADF8\uB4E4\uACFC \uD568\uAED8 \uC9C0\uB0B4\uACE0 \uB098\uB2C8 \uC5ED\uACB9\uB358 \uAC83\uC774 \uBAB8\uACFC \uB9C8\uC74C\uC758 \uB2E8\uB9DB\uC73C\uB85C \uBC14\uB00C\uC5C8\uB2E4\uACE0 \uD588\uC2B5\uB2C8\uB2E4. \uADF8\uC758 \uD68C\uAC1C\uB294 \uAC70\uAE30\uC11C \uC2DC\uC791\uB418\uC5C8\uC2B5\uB2C8\uB2E4.
\uC2DC\uC5D0\uB098\uC5D0\uC11C \uBCD1\uC774 \uAE4A\uC5B4 \uB9D0\uD560 \uD798\uC870\uCC28 \uC5C6\uC744 \uB54C\uC5D0\uB294 \uD615\uC81C\uB4E4\uC5D0\uAC8C \uC138 \uAC00\uC9C0\uB9CC \uBD80\uD0C1\uD588\uC2B5\uB2C8\uB2E4. \uC11C\uB85C \uC0AC\uB791\uD560 \uAC83, \uAC70\uB8E9\uD55C \uAC00\uB09C\uC744 \uC0AC\uB791\uD558\uACE0 \uC9C0\uD0AC \uAC83, \uC5B4\uBA38\uB2C8\uC778 \uAD50\uD68C\uC5D0 \uCDA9\uC2E4\uD560 \uAC83\uC785\uB2C8\uB2E4.`],["st_elia",Vi,"\uC5D8\uB9AC\uC544 \uD615\uC81C\uC758 \uD3B8\uC9C0","\uC0C1\uBD80\uC131\uB2F9 \xB7 \u300C\uC8FD\uC74C\uACFC \uC2B9\uCC9C\u300D \uC544\uB798",[-6.45,12.95,37],[1,0,0],7,"\uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC138\uC0C1\uC744 \uB5A0\uB098\uC790 \uC5D8\uB9AC\uC544 \uD615\uC81C\uAC00 \uC628 \uD615\uC81C\uD68C\uC5D0 \uC54C\uB838\uB2E4\uACE0 \uC804\uD558\uB294 \uD3B8\uC9C0\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uADF8\uB294 \uC774\uC81C \uC6B0\uB9AC\uAC00 \u300C\uC6B0\uB9AC \uB208\uC758 \uBE5B\u300D\uC744 \uC783\uACE0 \uACE0\uC544\uAC00 \uB418\uC5C8\uB2E4\uBA70, \uD568\uAED8 \uC6B8\uC5B4 \uB2EC\uB77C\uACE0 \uC501\uB2C8\uB2E4. \uADF8\uB7EC\uBA74\uC11C\uB3C4 \uD070 \uAE30\uC068\uC744 \uD558\uB098 \uC804\uD569\uB2C8\uB2E4. \uC131\uC778\uC758 \uBAB8\uC5D0 \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uB2E4\uC12F \uC0C1\uCC98\uAC00 \uC788\uC5C8\uB2E4\uB294 \uC18C\uC2DD\uC785\uB2C8\uB2E4. \uBCD1\uC73C\uB85C \uAD73\uC5B4 \uC788\uB358 \uBAB8\uC740 \uC138\uC0C1\uC744 \uB5A0\uB09C \uB4A4 \uC5B4\uB9B0\uC544\uC774\uCC98\uB7FC \uBD80\uB4DC\uB7EC\uC6CC\uC84C\uACE0, \uC5BC\uAD74\uC740 \uBE5B\uB0AC\uB2E4\uACE0 \uC801\uC5C8\uC2B5\uB2C8\uB2E4."],["st_cross",Vi,"\uC0AC\uB77C\uC9C4 \uC2ED\uC790\uAC00","\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC2E0\uC790\uC11D\uACFC \uC81C\uB300 \uC0AC\uC774\uC758 \uB192\uC740 \uACF3",[0,18,7.2],[0,0,1],24,"\uC608\uC804\uC5D0\uB294 \uC774 \uB192\uC740 \uACF3\uC5D0 \uB4E4\uBCF4\uAC00 \uAC00\uB85C\uB193\uC774\uACE0, \uADF8 \uC704\uC5D0 \uD070 \uCC44\uC0C9 \uC2ED\uC790\uAC00\uAC00 \uC11C \uC788\uC5C8\uC2B5\uB2C8\uB2E4. 1236\uB144\uC5D0 \uC5D8\uB9AC\uC544 \uD615\uC81C\uC758 \uBD80\uD0C1\uC73C\uB85C \uC900\uD0C0 \uD53C\uC0AC\uB178\uAC00 \uADF8\uB838\uACE0, \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uBC1C\uCE58\uC5D0\uB294 \uBB34\uB98E \uAFC7\uACE0 \uAE30\uB3C4\uD558\uB294 \uC5D8\uB9AC\uC544\uAC00 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. \uC2ED\uC790\uAC00\uB294 17\uC138\uAE30 \uBB34\uB835\uAE4C\uC9C0 \uC774\uACF3\uC5D0 \uC788\uB2E4\uAC00 \uC0AC\uB77C\uC84C\uC2B5\uB2C8\uB2E4. \uBCBD\uD654 \u300C\uC624\uC0C1\uC744 \uD655\uC778\uD558\uB2E4\u300D\uC5D0 \uB4E4\uBCF4 \uC704\uC758 \uC2ED\uC790\uAC00\uAC00 \uADF8\uB824\uC838 \uC788\uC5B4, \uC61B \uBAA8\uC2B5\uC744 \uC9D0\uC791\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",1],["st_glass",Vi,"\uBE5B\uC73C\uB85C \uC77D\uB294 \uC131\uACBD","\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC81C\uB300 \uB4A4\uCABD \uC0C9\uC720\uB9AC \uCC3D",[0,21.6,-11.4],[0,0,1],19,"\uC81C\uB300 \uB4A4\uCABD\uC758 \uC138 \uCC3D\uC5D0\uB294 \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC5B4\uB9B0 \uC2DC\uC808\uACFC \uD65C\uB3D9, \uC218\uB09C\uC774 \uADF8\uC640 \uC9DD\uC744 \uC774\uB8E8\uB294 \uAD6C\uC57D \uC774\uC57C\uAE30\uC640 \uB098\uB780\uD788 \uC788\uC2B5\uB2C8\uB2E4. \uC774\uD0C8\uB9AC\uC544\uC5D0\uC11C \uAC00\uC7A5 \uBA3C\uC800 \uB9CC\uB4E0 \uADF8\uB9BC \uC0C9\uC720\uB9AC \uCC3D\uC73C\uB85C, 13\uC138\uAE30 \uC911\uC5FD \uC54C\uD504\uC2A4 \uBD81\uCABD\uC5D0\uC11C \uC628 \uC7A5\uC778\uB4E4\uC758 \uC19C\uC528\uC785\uB2C8\uB2E4. \uC21C\uB840 \uC548\uB0B4\uC11C\uB294 \uD504\uB791\uC2A4 \uD654\uD30C\uB85C \uC801\uC5C8\uC9C0\uB9CC, \uBBF8\uC220\uC0AC \uCC45\uC740 \uC774 \uCC3D\uC744 \uB3C5\uC77C \uCABD \uC7A5\uC778\uC758 \uAC83\uC73C\uB85C, \uC2E0\uC790\uC11D\uC758 \uC77C\uBD80 \uCC3D\uC744 \uD504\uB791\uC2A4 \uC7A5\uC778\uC758 \uAC83\uC73C\uB85C \uBD05\uB2C8\uB2E4. \uAE00\uC744 \uC77D\uC9C0 \uBABB\uD558\uB358 \uC774\uB4E4\uB3C4 \uBE5B \uC18D\uC5D0\uC11C \uC131\uACBD\uC744 \uC77D\uC5C8\uC2B5\uB2C8\uB2E4. \uC5EC\uAE30\uC11C\uB294 \uCC3D\uC758 \uADF8\uB9BC\uC744 \uB2E8\uC21C\uD558\uAC8C \uB098\uD0C0\uB0C8\uC2B5\uB2C8\uB2E4.",1],["st_pass",Vi,"\uB9C9\uD600 \uBC84\uB9B0 \uBE44\uBC00 \uD1B5\uB85C","\uD558\uBD80\uC131\uB2F9 \xB7 \uC81C\uB300 \uB4A4 \uAC00\uB300",[2.7,1.1,-7.6],[0,0,-1],5.5,"\uD55C\uB54C \uC774 \uAC00\uB300\uC5D0\uC11C \uC81C\uB300 \uC544\uB798\uC758 \uBB34\uB364\uAE4C\uC9C0 \uC774\uC5B4\uC9C0\uB294 \uBE44\uBC00 \uD1B5\uB85C\uAC00 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. 1442\uB144\uC5D0 \uC774\uC6C3 \uB3C4\uC2DC \uD398\uB8E8\uC790\uAC00 \uC131\uC778\uC758 \uC720\uD574\uB97C \uB2EC\uB77C\uACE0 \uD588\uC9C0\uB9CC \uAD50\uD669\uC740 \uAC70\uC808\uD588\uACE0, 1476\uB144\uC5D0\uB294 \uC2DD\uC2A4\uD1A0 4\uC138 \uAD50\uD669\uC758 \uBA85\uC73C\uB85C \uD1B5\uB85C\uAC00 \uB9C9\uD614\uC2B5\uB2C8\uB2E4. \uADF8 \uB4A4\uB85C \uBB34\uB364\uC758 \uC815\uD655\uD55C \uC790\uB9AC\uB294 \uC78A\uD614\uACE0, \uC5EC\uB7EC \uBC88 \uCC3E\uC740 \uB05D\uC5D0 1818\uB144\uC5D0\uC57C \uB2E4\uC2DC \uB4DC\uB7EC\uB0AC\uC2B5\uB2C8\uB2E4."],["md_tomb",xc,"\uBB34\uB364 \uC55E\uC5D0\uC11C","\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364",[0,-3.6,2],[0,0,1],7,`\uADF8\uB294 \uAC00\uC9C4 \uAC83\uC744 \uBAA8\uB450 \uB0B4\uB824\uB193\uACE0 \uC774 \uB3CC \uC18D\uC5D0 \uB204\uC6E0\uC2B5\uB2C8\uB2E4.
\uB098\uB294 \uC9C0\uAE08 \uBB34\uC5C7\uC744 \uC950\uACE0 \uC774 \uC55E\uC5D0 \uC11C \uC788\uC2B5\uB2C8\uAE4C? \uC774 \uC0AC\uB78C\uC744 \uC6B0\uB9AC\uC5D0\uAC8C \uBCF4\uB0B4 \uC8FC\uC2E0 \uBD84\uAED8 \uACE0\uB9D9\uB2E4\uB294 \uB9D0 \uD55C\uB9C8\uB514\uB97C \uB4DC\uB824 \uBCF4\uC138\uC694.`],["md_low",xc,"\uB0AE\uACE0 \uC5B4\uB450\uC6B4 \uACF3\uC5D0\uC11C","\uD558\uBD80\uC131\uB2F9 \xB7 \uC2E0\uC790\uC11D",[-3.4,1.25,15.5],[1,0,0],6,`\uC774 \uC544\uB798\uCE35\uC758 \uC5B4\uB460\uC740 \uD68C\uAC1C\uD558\uB294 \uC0B6\uC744 \uB2EE\uC558\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uC5B4\uB460\uC5D0 \uB208\uC774 \uC775\uC73C\uBA74 \uAE08\uBE5B\uC774 \uC870\uAE08\uC529 \uBCF4\uC774\uAE30 \uC2DC\uC791\uD569\uB2C8\uB2E4.
\uB0B4 \uC548\uC5D0\uC11C \uC544\uC9C1 \uBE5B\uC744 \uAE30\uB2E4\uB9AC\uB294 \uACF3\uC740 \uC5B4\uB514\uC785\uB2C8\uAE4C?`],["md_up",xc,"\uB192\uACE0 \uBC1D\uC740 \uACF3\uC5D0\uC11C","\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC2E0\uC790\uC11D",[-3.4,12.2,15.5],[1,0,0],6,`\uC704\uCE35\uC758 \uBE5B\uC740 \uD558\uB290\uB2D8 \uC548\uC5D0\uC11C \uB204\uB9AC\uB294 \uC601\uAD11\uC744 \uB5A0\uC62C\uB9AC\uAC8C \uD569\uB2C8\uB2E4. \uADF8\uB7F0\uB370 \uC774 \uC131\uB2F9\uC740 \uC5B4\uB450\uC6B4 \uC544\uB798\uCE35\uC744 \uB51B\uACE0 \uC11C \uC788\uC2B5\uB2C8\uB2E4.
\uBCBD\uC744 \uB530\uB77C \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0B6\uC744 \uAC78\uC73C\uBA70, \uB0B4 \uB9C8\uC74C\uC5D0 \uAC00\uC7A5 \uC624\uB798 \uB0A8\uB294 \uC7A5\uBA74\uC740 \uBB34\uC5C7\uC785\uB2C8\uAE4C?`]];for(let[i,t,e,n,,,,s]of Eu)Gi[i]={t:e,s:t+" \xB7 "+n,d:s};var Au=Eu.map(([i,t,,,e,n,s,,r])=>({k:i,p:e,n,r:s,story:t,...r?{up:1}:{}}));var Wi=-5.5+.64,ka=Wi+1.53,za=[],wi=(i,t,e,n,s,r,o,a)=>za.push({k:i,name:t,p:e,n:[0,1,0],r:s,gate:1,in:n,need:r,path:o,face:a}),Ru=i=>[...i].reverse();for(let i of[1,-1]){let t=(a,l)=>i>0?[a,l]:[-l,-a],e=[[0,16,-5.5],[0,18.55,Wi],[i*5.6,18.55,ka],[i*5.5,23.9,ka],[i*5.2,27.85,0],[i*5.2,29.25,0]],n=[0,2.2,0],s=[...Ru(e).slice(0,5),[0,14.4,-5.5]];wi("upL","\uD558\uBD80\uC131\uB2F9\uC73C\uB85C \uC62C\uB77C\uAC00\uAE30",[i*2.7,Wi+1.95,18.55],[-1.36,1.36,17.1,19.6,-5.5-.1,Wi+.1],6,"L",e.slice(1),n),wi("upL","\uD558\uBD80\uC131\uB2F9\uC73C\uB85C \uC62C\uB77C\uAC00\uAE30",[i*5.6,-2.0,22.6],[...t(1.36,6.6),17.5,22.6,Wi+.1,ka+.4],8,"L",e.slice(2),n),i>0&&wi("upL","\uD558\uBD80\uC131\uB2F9\uC73C\uB85C \uC62C\uB77C\uAC00\uAE30",[0,Wi+2.95,19.4],[-4.4,4.4,6.6,17.1,-5.5-.1,Wi+.1],14,"L",e,n),wi("down","\uC131\uC778\uC758 \uBB34\uB364\uC73C\uB85C \uB0B4\uB824\uAC00\uAE30",[i*5.2,1.15,27.9],[-7,7,6,46,-.3,.3],19,"C",s,[0,-5.5+1.8,0]),wi("down","\uC131\uC778\uC758 \uBB34\uB364\uC73C\uB85C \uB0B4\uB824\uAC00\uAE30",[i*2.7,Wi+1.2,18.55],[...t(1.5,6.6),17.5,24.6,ka-.1,ka+2.0],8,"C",s.slice(3),[0,-5.5+1.8,0]);let r=[[i*7.7,-5.7,0],...[[i*12.27,i>0?-5.5:-5.9,2.75],[i*12.27,-7.6,2.75],[i*16.3,-7.6,2.75]],[i*16.3,-16,6.9],[i*12,-16,6.9],[i*12,-6.4,11],[i*11.4,-2,11]],o=[...Ru(r).slice(1),[i*6.6,-3.2,0]];wi("up","\uC0C1\uBD80\uC131\uB2F9\uC73C\uB85C \uC62C\uB77C\uAC00\uAE30",[i*9.4,2.3,-5.6],[...t(1,15),-6.6,9,-.3,.4],13,"U",r,[0,13,2]),wi("up","\uC0C1\uBD80\uC131\uB2F9\uC73C\uB85C \uC62C\uB77C\uAC00\uAE30",[i*16.3,7.6,-13],[...t(15.2,17.2),-15,-4.4,2.6,6.8],12,"U",r.slice(4),[0,13,2]),wi("up","\uC0C1\uBD80\uC131\uB2F9\uC73C\uB85C \uC62C\uB77C\uAC00\uAE30",[i*12,11+1.4,-8],[...t(11,17.2),-17.1,-9,6.7,10],12,"U",r.slice(6),[0,13,2]),wi("downU","\uD558\uBD80\uC131\uB2F9\uC73C\uB85C \uB0B4\uB824\uAC00\uAE30",[i*12,11+1.9,-6.4],[...t(2,15),-6.3,9,11-.2,11+.2],13,"L",o,[0,1.8,0])}var Iu=za,_c=new Set(za.map(i=>i.k)),Cu=(i,t)=>{let e=i.in;return t.x>=e[0]&&t.x<=e[1]&&t.z>=e[2]&&t.z<=e[3]&&t.y>=e[4]&&t.y<=e[5]},Lu=(i,t)=>za.filter(e=>e.k===i).sort((e,n)=>Cu(n,t)-Cu(e,t)||Math.hypot(e.p[0]-t.x,e.p[2]-t.z)-Math.hypot(n.p[0]-t.x,n.p[2]-t.z))[0],Uu=(i,t)=>{function e(n,s,r=i.y){let a=(A,M,h)=>A+","+M+","+Math.round(h*2),l=(A,M)=>Math.hypot(i.x+A*.3-n,i.z+M*.3-s),c={i:0,j:0,y:i.y,c:0,h:l(0,0)},u=new Map([[a(0,0,i.y),c]]),m=[c],f=c,g=(A,M)=>A.c+A.h*1.35<M.c+M.h*1.35,x=A=>{let M=m.push(A)-1;for(;M;){let h=M-1>>1;if(!g(m[M],m[h]))break;[m[M],m[h]]=[m[h],m[M]],M=h}},S=()=>{let A=m[0],M=m.pop();if(m.length){m[0]=M;let h=0;for(;;){let b=h*2+1;if(b>=m.length||(b+1<m.length&&g(m[b+1],m[b])&&b++,!g(m[b],m[h])))break;[m[h],m[b]]=[m[b],m[h]],h=b}}return A};for(let A=0;m.length&&A<9e3;A++){let M=S();if(!M.z){if(M.z=1,Math.abs(M.y-r)<1.6&&((M.h<f.h||Math.abs(f.y-r)>=1.6)&&(f=M),M.h<.22))break;for(let[h,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let F=M.i+h,U=M.j+b,z=i.x+F*.3,Y=i.z+U*.3,O=M.y;{let tt=u.get(a(F,U,O));if(tt&&(tt.z||tt.c<=M.c+Math.hypot(h,b)*.3))continue}for(let tt of[.34,.67,1])if(O=t(z-h*.3*(1-tt),Y-b*.3*(1-tt),O),O===null)break;if(O===null)continue;let W=M.c+Math.hypot(h,b)*.3,Z=a(F,U,O),et=u.get(Z);if(et&&et.c<=W)continue;let X={i:F,j:U,y:O,c:W,h:l(F,U),p:M};u.set(Z,X),x(X)}}}let d=[];for(let A=f;A.p;A=A.p)d.unshift([i.x+A.i*.3,i.z+A.j*.3,A.y]);if(!d.length)return null;let p=[],w=[i.x,i.z,i.y],C=0,R=(A,M)=>{let h=Math.ceil(Math.hypot(M[0]-A[0],M[1]-A[1])/.1),b=A[2];for(let F=1;F<=h;F++)if(b=t(A[0]+(M[0]-A[0])*F/h,A[1]+(M[1]-A[1])*F/h,b),b===null)return!1;return Math.abs(b-M[2])<.3};for(;C<d.length;){let A=C;for(let M=Math.min(d.length-1,C+48);M>C;M-=M-C>12?5:1)if(R(w,d[M])){A=M;break}p.push(d[A]),w=d[A],C=A+1}return p}return e},Pu=i=>Math.atan2(Math.sin(i),Math.cos(i));function Du({me:i,step:t,route:e,foot:n}){let s=null;return{get on(){return!!s},get left(){return s?s.P.length:0},stop(){s=null},go(o,a){let l=o.path[0],c=Math.hypot(l[0]-i.x,l[1]-i.z)<.4?[]:e(l[0],l[1],l[2]);if(!c)return!1;let u=c[c.length-1];if(u&&Math.hypot(u[0]-l[0],u[1]-l[1])>.6)return!1;s={P:[...c,...o.path],face:o.face,wait:!!a,v:0,stuck:0,re:0,t:0};let m=s;return a&&a.then(()=>{m.wait=!1},()=>{s===m&&(s=null)}),!0},step(o,a){if(!s||s.wait)return;let l=s.P[0];if(!l){let w=s.face,C=Pu(Math.atan2(i.x-w[0],i.z-w[2])-i.yaw);s.t+=o,a||(i.yaw+=C*(1-Math.exp(-o*3)),i.pitch+=(.06-i.pitch)*(1-Math.exp(-o*3))),(a||Math.abs(C)<.02||s.t>4)&&(s=null);return}let c=l[0]-i.x,u=l[1]-i.z,m=Math.hypot(c,u);if(m<.06){s.P.shift();return}let f=Pu(Math.atan2(-c,-u)-i.yaw);a||(i.yaw+=Math.sign(f)*Math.min(Math.abs(f),Math.min(2.4,Math.abs(f)*3.2+.05)*o)),s.v+=(2.6*(a?.9:Math.max(.1,Math.cos(Math.min(1.45,Math.abs(f)))))-s.v)*(1-Math.exp(-o*6));let g=Math.min(m,s.v*o),x=i.x,S=i.z;t(c/m*g,u/m*g);let d=Math.hypot(i.x-x,i.z-S),p=i.bob;if(i.bob+=d*1.38,Math.floor(p)!==Math.floor(i.bob)&&n(),!a){let w=Math.max(-.3,Math.min(.22,(l[2]-i.y)/Math.max(1.5,m)*.55+.03));i.pitch+=(w-i.pitch)*(1-Math.exp(-o*1.8))}if(d<g*.2){if(s.stuck+=o,s.stuck>.25){s.stuck=0;let w=s.re++<8&&e(l[0],l[1],l[2]);w?s.P=[...w,...s.P.slice(1)]:s=null}}else s.stuck=0}}}var ct=i=>document.querySelector(i);var Ha=i=>{ct("#status").textContent=i};addEventListener("error",i=>{i.error&&Ha("\uBB38\uC81C\uAC00 \uC0DD\uACBC\uC2B5\uB2C8\uB2E4: "+i.message)});ct("#view").addEventListener("webglcontextlost",i=>{i.preventDefault(),ct("#load").hidden=!1,ct("#load span").textContent="\uD654\uBA74\uC744 \uB2E4\uC2DC \uC5EC\uB294 \uC911\uC785\uB2C8\uB2E4",setTimeout(()=>location.reload(),800)});(async()=>{Ha("\uC131\uB2F9 \uBB38\uC744 \uC5EC\uB294 \uC911");let i=await(await fetch("data/meta.json",{cache:"no-cache"})).json(),t=_=>_+"?"+i.files[_],e=_=>t("img/"+_+".jpg"),n=ct("#view"),s=new La({canvas:n,antialias:!1,powerPreference:"high-performance",stencil:!1});s.toneMapping=Cn,s.outputColorSpace=ts;let r=Math.min(devicePixelRatio,2),o=new or;o.background=new te(5063479);let a=new on(64,1,.06,160);a.rotation.order="YXZ";let l={uEye:{value:new V},uRefl:{value:null},uReflM:{value:new we},uReflY:{value:-99},uReflOn:{value:0},uClip:{value:-99},uTime:{value:0},uHaze:{value:new te},uHz:{value:0}},c=`attribute vec3 aL; attribute vec3 aD; varying vec3 vE,vDr,vN,vW; varying vec2 vUv; uniform vec2 uS; uniform mat4 uReflM; varying vec4 vR;
void main(){ vE=max(exp2(aL*20.-13.3)-1e-4,0.); vDr=aD; vN=normal; vUv=uv*uS; vW=position; vR=uReflM*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);} `,u=`precision highp float; uniform sampler2D map; uniform sampler2D uRefl; uniform samplerCube uEnv; uniform float uEnvOn,uR,uF,uB,uEm,uM,uReflY,uReflOn,uClip,uTime,uHz,uFl; uniform vec3 uEye,uHaze; varying vec3 vE,vDr,vN,vW; varying vec2 vUv; varying vec4 vR;
float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
void main(){ if(vW.y<uClip) discard; vec3 alb=texture2D(map,vUv).rgb; vec3 n=normalize(vN), V=normalize(uEye-vW); float dist=length(uEye-vW);
 vec3 dp1=dFdx(vW),dp2=dFdy(vW); vec2 d1=dFdx(vUv),d2=dFdy(vUv); float fade=exp(-dist*.09);
 if(uB>0.){ float h=lum(texture2D(map,vUv,1.).rgb),hx=lum(texture2D(map,vUv+d1,1.).rgb)-h,hy=lum(texture2D(map,vUv+d2,1.).rgb)-h; vec3 r1=cross(dp2,n),r2=cross(n,dp1); float det=dot(dp1,r1); vec3 g=sign(det)*(hx*r1+hy*r2)*.02*uB; n=normalize(max(abs(det),1e-9)*n-g*fade); }
 vec3 D=normalize(vDr+1e-4); float rel=clamp(1.+(dot(n,D)-dot(normalize(vN),D))*1.35,.35,1.8);
 vec3 E=vE*rel; float fr=.04+.96*pow(1.-max(dot(n,V),0.),5.); vec3 H=normalize(D+V); float sp=pow(max(dot(n,H),0.),mix(220.,8.,uR))*mix(1.6,.12,uR);
 vec3 col=alb*E*(1.-uM*.8); vec3 sc=mix(vec3(1.),alb*1.6,uM); col+=E*sp*sc*(uM>0.?1.:.35);
 if(uEnvOn>.5){ vec3 R=reflect(-V,n); vec3 env=textureLod(uEnv,vec3(-R.x,R.yz),uR*6.).rgb; float k=uM>0.?.75:fr*(1.-uR)*.9; 
  if(uF>0.&&uReflOn>.5&&abs(vW.y-uReflY)<.03){ vec2 q=vR.xy/vR.w+n.xz*.035; float lod=uR*7.+.6; vec3 a=textureLod(uRefl,q,lod).rgb+textureLod(uRefl,q+vec2(.004,.002),lod).rgb+textureLod(uRefl,q-vec2(.004,.002),lod).rgb; env=a/3.; k=uF*(.10+.75*pow(1.-max(dot(normalize(vN),V),0.),3.))*(.6+.8*lum(alb)); }
  col+=env*k*sc; }
 col+=alb*uEm*(uFl>0.?1.+.12*sin(uTime*9.+vW.x*31.+vW.z*17.)+.08*sin(uTime*23.+vW.x*11.):1.);
 float hz=1.-exp(-dist*uHz); col=mix(col,uHaze,hz); gl_FragColor=vec4(col,1.);} `,m={},f=[],g=Math.min(screen.width,screen.height)<700,x=s.extensions.has("WEBGL_compressed_texture_astc"),S={},d=[],p=navigator.hardwareConcurrency>2?3:2,w=6,C=new Map,R=()=>{let _=new Worker(t("enc.js"));_.busy=null,_.onmessage=I=>tt(_,I.data),d.push(_)},A=null,M=["U","S"],h=[],b=[],F=[],U=0,z=0,Y=_=>_.startsWith("img:")?"img/"+_.slice(4)+".jpg":"tex/"+_.replace(":","_")+".webp",O=null,W=async _=>{if(!_.ok)throw new Error("\uC790\uB8CC "+_.status);return new Response(_.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()},Z=fetch(t("data/th.bin")).then(W).then(_=>{O=new Uint8Array(_)}).catch(()=>{});function et(_){if(S[_])return S[_];let I=i.avg[_]||[150,128,100],B=O?i.th.indexOf(_):-1,k=B<0?new Uint8Array([...I,255]):new Uint8Array(576).map((it,ht)=>ht%4===3?255:O[B*432+(ht>>2)*3+ht%4]),J=new Ui(k,B<0?1:12,B<0?1:12);return B>=0&&(J.wrapS=J.wrapT=ji,J.minFilter=J.magFilter=$e),J.colorSpace=rn,J.needsUpdate=!0,S[_]={k:_,ph:J,map:null,st:0,use:[],lv:new Set,bytes:0}}function X(_,I){_.st=0,_.fail=(_.fail||0)+1,_.err=I,_.fail<3?setTimeout(()=>rt([_]),500*_.fail):(_.st=3,_.ft=performance.now(),z++)}function tt(_,I){let B=_.busy;_.busy=null,I.err?X(B,I.err):F.push([B,I]),bt()}let K=new V,st=(_,I)=>Math.min(..._.use.map(B=>B.geometry.boundingSphere.center.distanceTo(I)-B.geometry.boundingSphere.radius*.8)),Et=_=>{let I=A?A.lv:M;return([..._.lv].some(B=>I.includes(B))?0:1e3)+st(_,A?A.p:a.position)};function bt(){if(h.length&&C.size<w&&C.size+b.length<14){let _=new Map(h.map(I=>[I,Et(I)]));for(h.sort((I,B)=>_.get(I)-_.get(B));h.length&&C.size<w&&C.size+b.length<14;){let I=h.shift(),B=new AbortController;C.set(I,B),fetch(t(Y(I.k)),{signal:B.signal}).then(k=>{if(!k.ok)throw new Error(I.k+" "+k.status);return k.blob()}).then(k=>{C.get(I)===B&&(C.delete(I),b.push([I,k]))},k=>{C.get(I)===B&&(C.delete(I),X(I,String(k.message||k)))}).then(bt)}}if(!(F.length>4||!b.length)){for(;b.length&&d.length<p&&d.every(_=>_.busy);)R();for(let _ of d)if(!_.busy&&b.length){let I=0;for(let J=1;J<b.length;J++)Et(b[J][0])<Et(b[I][0])&&(I=J);let[B,k]=b.splice(I,1)[0];_.busy=B,_.postMessage({id:B.k,blob:k,astc:x})}b.length&&d.length<p&&bt()}}function ee(_){let I=B=>![...B.lv].some(k=>_.includes(k));h=h.filter(B=>I(B)?(B.st=0,!1):!0),b=b.filter(([B])=>I(B)?(B.st=0,!1):!0);for(let[B,k]of[...C])I(B)&&(C.delete(B),B.st=0,k.abort());for(let B in pt)_.includes(B)||(pt[B].abort(),delete pt[B],delete Rt[B])}let L=()=>!!(A||h.length||C.size);function rt(_){for(let I of _)I.st===0&&(I.st=1,h.push(I));bt()}function wt(_=1){for(;_-- >0&&F.length;){let[I,B]=F.shift();if(I.st!==1)continue;let k=B.lv,J=B.astc?new ur(k,k[0].width,k[0].height,ks):new Ui(k[0].data,k[0].width,k[0].height);B.astc||(J.mipmaps=k),J.colorSpace=rn,J.wrapS=J.wrapT=ji,J.minFilter=Gn,J.magFilter=$e,J.generateMipmaps=!1,J.anisotropy=16,J.needsUpdate=!0,I.bytes=k.reduce((it,ht)=>it+ht.data.byteLength,0),s.initTexture(J);for(let it of k)it.data=null;B.astc||(J.image={width:k[0].width,height:k[0].height,data:null}),I.map=J,I.st=2,z++;for(let it of I.use)it.material.uniforms.map.value=J}bt()}let Rt={},pt={};function zt(_){if(Rt[_])return Rt[_];let I=pt[_]=new AbortController,B=Rt[_]=(async()=>{let k=await fetch(t("data/"+_+".bin"),{signal:I.signal}).then(W);if(await Z,I.signal.aborted)throw new Error("\uBA48\uCDA4");delete pt[_];let J=0,it=(gt,ut)=>{let Nt=new gt(k,J,ut).slice();return J+=Nt.byteLength,Nt},ht=function(){this.array=null};for(let[gt,ut,Nt]of i.lv[_]){let Pt=gt.split(":")[0],$t=vu[Pt]||{},ye=[].concat($t.s||1),Ue=new Qe,We=(ui,he,Kn,Ti)=>Ue.setAttribute(ui,new xn(he,Kn,Ti));We("position",it(Float32Array,ut*3),3),We("uv",it(Float32Array,ut*2),2);let Yi=it(Uint32Array,Nt);We("normal",it(Int16Array,ut*4),4,!0),We("aL",it(Uint16Array,ut*4),4,!0),We("aD",it(Int8Array,ut*4),4,!0),Ue.setIndex(new xn(Yi,1)),Ue.computeBoundingSphere();for(let ui of["uv","normal","aL","aD"])Ue.attributes[ui].onUpload(ht);let Jn=new Qe;Jn.setAttribute("position",Ue.attributes.position),Jn.setIndex(Ue.index),Jn.boundingSphere=Ue.boundingSphere;let fs=et(gt),Xa=new Ne({vertexShader:c,fragmentShader:u,uniforms:{...l,map:{value:fs.map||fs.ph},uS:{value:new Wt(ye[0],ye[1]??ye[0])},uEnv:{value:m[_]||null},uEnvOn:{value:m[_]?1:0},uR:{value:$t.r??.8},uF:{value:$t.f||0},uB:{value:$t.b??.6},uEm:{value:$t.e||0},uM:{value:$t.m||0},uFl:{value:Pt==="flame"?1:0}}}),$n=new je(Ue,Xa);$n.matrixAutoUpdate=!1,$n.userData.level=_,$n.userData.key=gt,$n.visible=!1,$n.raycast=function(ui,he){this.geometry=Jn,je.prototype.raycast.call(this,ui,he),this.geometry=Ue},fs.use.push($n),fs.lv.add(_),o.add($n),f.push($n)}return!0})();return B.catch(()=>{Rt[_]===B&&(delete Rt[_],delete pt[_])}),B}let se=_=>Object.values(S).filter(I=>I.lv.has(_)),Ot=_=>Rt[_]&&se(_).length>0&&se(_).every(I=>I.st>=2),Zt={};async function me(_){for(let I of Object.values(S))I.st===3&&performance.now()-I.ft>1e4&&(I.st=I.fail=0);await Promise.all(_.map(zt));for(let I of _)rt(se(I))}let ie=_=>{let I=_.flatMap(se);return I.length?I.filter(B=>B.st>=2).length/I.length:0},Re={};function _e(_,I){if(h.length||C.size||b.length||F.length||d.some(B=>B.busy))_e.t=I;else if(I-(_e.t||0)>3e3)for(;d.length;)d.pop().terminate();for(let B of["U","L","C","S"])(_.includes(B)||!Re[B])&&(Re[B]=I);for(let B of Object.values(S))if(B.st===2&&[...B.lv].every(k=>I-Re[k]>(g?6e3:2e4))){for(let k of B.use)k.material.uniforms.map.value=B.ph;B.map.dispose(),B.map=null,B.st=0,B.bytes=0}h=h.filter(B=>{let k=[...B.lv].some(J=>_.includes(J));return k||(B.st=0),k})}let Me=new _i;{let _=new Ne({transparent:!0,depthWrite:!1,blending:ki,side:Rn,uniforms:{uTime:l.uTime},vertexShader:"varying vec2 v;varying vec3 w;void main(){v=uv;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;varying vec3 w;uniform float uTime;void main(){float a=smoothstep(0.,.25,v.x)*smoothstep(1.,.75,v.x)*pow(max(1.-v.y,0.),1.5)*smoothstep(0.,.04,v.y);a*=.7+.3*sin(w.y*1.3+w.z*2.+uTime*.12);gl_FragColor=vec4(vec3(1.,.88,.68)*a*.075,1.);}"}),I=[],B=[],k=[];for(let ht of[12,23,34,45])for(let gt=0;gt<4;gt++){let ut=I.length/3,Nt=6.4,Pt=-1.1+gt*.7;I.push(-Nt,11+8.3+gt*.2,ht+Pt,-Nt,11+13.6,ht+Pt+.6,4.6,11+.1,ht+Pt+3.2,4.6,11+4.4,ht+Pt+3.8),B.push(0,0,1,0,0,1,1,1),k.push(ut,ut+1,ut+2,ut+1,ut+3,ut+2)}let J=new Qe;J.setAttribute("position",new ze(I,3)),J.setAttribute("uv",new ze(B,2)),J.setIndex(k);let it=new je(J,_);it.renderOrder=9,Me.add(it),o.add(Me)}let le=new hr(new Qe,new Ne({transparent:!0,depthWrite:!1,blending:ki,uniforms:{uTime:l.uTime,uEye:l.uEye},vertexShader:"uniform float uTime;uniform vec3 uEye;varying float a;void main(){vec3 p=position*10.;p+=vec3(sin(uTime*.1+p.y),uTime*.05,cos(uTime*.08+p.x))*.7;p=mod(p-uEye,10.)-5.+uEye;vec4 m=viewMatrix*vec4(p,1.);float d=-m.z;a=smoothstep(5.,2.,d)*smoothstep(.4,1.2,d)*.35;gl_PointSize=clamp(5./d,1.,4.);gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.85,.6)*a*smoothstep(.5,.1,d)*.4,1.);}"}));{let _=new Float32Array(2700).map(()=>Math.random());le.geometry.setAttribute("position",new xn(_,3)),le.frustumCulled=!1,o.add(le)}let Ye=_=>{for(let I of f)I.visible=_.includes(I.userData.level)},Ce={U:[0,16,16],L:[0,3,8],C:[0,-5.5+2,8],S:[12,10.6,-11.5]};function ln(_){if(Zt[_])return;Zt[_]=!0;let I=Me.visible,B=le.visible,k=l.uEye.value.clone(),J=l.uReflOn.value;Me.visible=le.visible=!1,l.uReflOn.value=0;let it=new as(128,{type:He,generateMipmaps:!0,minFilter:Gn}),ht=new Oi(.1,120,it);ht.position.set(...Ce[_]),l.uEye.value.set(...Ce[_]),Ye([_]),ht.update(s,o),m[_]=it.texture;for(let gt of f)gt.userData.level===_&&(gt.material.uniforms.uEnv.value=it.texture,gt.material.uniforms.uEnvOn.value=1);l.uEye.value.copy(k),l.uReflOn.value=J,Me.visible=I,le.visible=B}let tn=new Be(512,512,{type:He,generateMipmaps:!0,minFilter:Gn}),en=new Ui(new Uint8Array([0,0,0,255]),1,1);en.needsUpdate=!0,l.uRefl.value=en;let N=new on;function fn(_){let I=new V,B=new V,k=new V(0,1,0).applyQuaternion(a.quaternion);a.getWorldPosition(I),a.getWorldDirection(B),N.position.set(I.x,2*_-I.y,I.z),B.y*=-1,k.y*=-1,N.up.copy(k),N.lookAt(N.position.clone().add(B)),N.fov=a.fov,N.aspect=a.aspect,N.near=.06,N.far=70,N.updateProjectionMatrix(),N.updateMatrixWorld(),N.matrixWorldInverse.copy(N.matrixWorld).invert(),l.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(N.projectionMatrix).multiply(N.matrixWorldInverse),l.uReflY.value=_,l.uClip.value=_+.004,l.uReflOn.value=0;let J=Me.visible;Me.visible=le.visible=!1,l.uRefl.value=en,s.setRenderTarget(tn),s.clear(),s.render(o,N),s.setRenderTarget(null),Me.visible=J,le.visible=!0,l.uClip.value=-99,l.uRefl.value=tn.texture,l.uReflOn.value=1}let pe=new Fa(s,new Be(4,4,{type:He,samples:4}));pe.addPass(new Oa(o,a));let be=new qs(new Wt(256,256),.32,.75,1.1);pe.addPass(be);let vt=new Xs({uniforms:{tDiffuse:{value:null},uEx:{value:1},uT:{value:0},uFade:{value:1},uPx:{value:new Wt}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float uEx,uT,uFade;uniform vec2 uPx;varying vec2 v;
 vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777);const mat3 b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
 void main(){vec3 c=texture2D(tDiffuse,v).rgb*uEx;vec2 q=v-.5;c*=1.-dot(q,q)*.75;c=aces(c);c=mix(12.92*c,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));float g=fract(sin(dot(v*vec2(913.,711.)+uT,vec2(12.9898,78.233)))*43758.5453)-.5;gl_FragColor=vec4((c+g*.014)*uFade,1.);}`});pe.addPass(vt);let Pe=62,Gt=1,Jt=g;function T(){let _=n.clientWidth||innerWidth,I=n.clientHeight||innerHeight;s.setPixelRatio(r),s.setSize(_,I,!1),pe.setPixelRatio(r),pe.setSize(_,I),a.aspect=_/I,Pe=_<I?74:62,a.fov=Pe/Gt,a.updateProjectionMatrix();let B=Math.min(1.3,(Jt?700:1100)/Math.max(_,I));tn.setSize(Math.round(_*B),Math.round(I*B))}new ResizeObserver(()=>T()).observe(n),T();let v=.27,E={x:0,z:46.5,y:11,eye:11+1.62,yaw:0,pitch:.06,v:0,sv:0,w:0,bob:0},lt=(_,I,B)=>I>=_.x0&&I<=_.x1&&B>=_.z0&&B<=_.z1&&(!_.circle||Math.hypot(I-_.circle[0],B-_.circle[1])<=_.circle[2]),nt=(_,I,B)=>{if(_.ax&&(I=B),!_.ramp)return _.y;let[k,J,it,ht]=_.ramp;return J+(ht-J)*Math.max(0,Math.min(1,(I-k)/(it-k)))};function mt(_,I,B){let k=null,J=.75;for(let it of i.walk)if(lt(it,_,I)){let ht=nt(it,I,_),gt=Math.abs(ht-B)-(it.ramp?.6:0);Math.abs(ht-B)<.85&&gt<J&&(J=gt,k=ht)}return k}function _t(_,I,B){let k=mt(_,I,B);if(k===null)return null;for(let J=0;J<8;J++){let it=J*Math.PI/4;if(mt(_+Math.cos(it)*v,I+Math.sin(it)*v,k)===null)return null}for(let J of i.solid)if(Math.abs(J.y-k)<.3&&_>J.x0-v&&_<J.x1+v&&I>J.z0-v&&I<J.z1+v)return null;return k}function Q(_,I){let B=Math.max(1,Math.ceil(Math.hypot(_,I)/.08)),k=0;for(let J=0;J<B;J++){let it=E.x+_/B,ht=E.z+I/B,gt=_t(it,ht,E.y);if(gt!==null){E.x=it,E.z=ht,E.y=gt,k++;continue}if(gt=_t(it,E.z,E.y),gt!==null&&Math.abs(_)>1e-5){E.x=it,E.y=gt,k+=.6;continue}gt=_t(E.x,ht,E.y),gt!==null&&Math.abs(I)>1e-5&&(E.z=ht,E.y=gt,k+=.6)}return k/B}let j={U:{x:0,z:47.5,y:11,yaw:0,pitch:.1},L:{x:-12.9,z:45,y:0,yaw:-1.5708,pitch:.08},C:{x:0,z:14.9,y:-5.5,yaw:0,pitch:.05}},dt=0,It=null;function P(_,I){It=typeof _=="string"?j[_]:_,I&&(Object.assign(E,It),E.eye=E.y+1.62,E.v=E.w=E.sv=0,It=null,dt=0)}let $=()=>E.y>9?"U":E.y>-1.2&&E.y<4&&E.z>-6.7&&Math.abs(E.x)<15.2?"L":E.y<-1.2?"C":E.z<-6.7&&Math.abs(E.x)>8.5||E.y>.5?"S":"L",at={U:["\uC0C1\uBD80\uC131\uB2F9","Basilica superiore"],L:["\uD558\uBD80\uC131\uB2F9","Basilica inferiore"],C:["\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364","Tomba di San Francesco"],S:["\uB450 \uC131\uB2F9\uC744 \uC787\uB294 \uACC4\uB2E8","Scala"]},ft={U:1.5,L:1.7,C:.88,S:1.1},Mt={U:[.0035,[.3,.24,.18]],L:[.003,[.05,.04,.03]],C:[.003,[.1,.06,.03]],S:[.001,[.2,.2,.2]]},St=1.15,Lt={},ot={ArrowUp:"f",KeyW:"f",ArrowDown:"b",KeyS:"b",ArrowLeft:"sl",ArrowRight:"sr",KeyA:"sl",KeyD:"sr",KeyQ:"l",KeyE:"r",PageUp:"pu",KeyR:"pu",PageDown:"pd",KeyF:"pd",ShiftLeft:"run",ShiftRight:"run"},Ht=!1;addEventListener("keydown",_=>{if(_.metaKey||_.ctrlKey||_.altKey)return;let I=document.querySelector(".sheet:not([hidden])");if(I){["Escape","Enter","Space"].includes(_.code)&&(I.hidden=!0,_.preventDefault());return}if(!ct("#zoom").hidden){["Escape","Enter","Space"].includes(_.code)&&(vc(),_.preventDefault());return}if(!Ht){_.code==="Escape"&&ne&&Se();return}if(ot[_.code]){Lt[ot[_.code]]=1,_.preventDefault();return}_.code==="Digit1"&&P("U"),_.code==="Digit2"&&P("L"),_.code==="Digit3"&&P("C"),_.code==="KeyM"&&(ct("#map").hidden=!ct("#map").hidden),_.code==="KeyN"&&Ve(),_.code==="KeyB"&&ct("#bgm").click(),_.code==="Enter"&&(_.preventDefault(),ct("#card").classList.contains("open")?us():mn&&ct("#card").classList.add("open")),_.code==="KeyT"&&ct("#mkBtn").click(),(_.code==="Escape"||_.code==="KeyH")&&xe()}),addEventListener("keyup",_=>{ot[_.code]&&(Lt[ot[_.code]]=0)}),addEventListener("blur",()=>{for(let _ in Lt)Lt[_]=0});let Bt=0,Tt=!1,jt=0;function Ie(){let _=ct("#guide");_.hidden||_.classList.contains("out")||(clearTimeout(jt),_.classList.add("out"),jt=setTimeout(()=>{_.hidden=!0},700))}function dn(){let _=ct("#guide");clearTimeout(jt),Bt=0,Tt=!0,_.classList.remove("out"),_.hidden=!1,jt=setTimeout(Ie,8e3)}let pn=null,Xi=0,Sn=new Map,Ys=0,_n=null,Ze=1;n.addEventListener("pointerdown",_=>{if(n.setPointerCapture(_.pointerId),Sn.set(_.pointerId,[_.clientX,_.clientY]),Sn.size===1)pn=[_.clientX,_.clientY],_n=[_.clientX,_.clientY,performance.now()];else{_n=null;let[I,B]=[...Sn.values()];Ys=Math.hypot(I[0]-B[0],I[1]-B[1])/Ze}}),n.addEventListener("pointermove",_=>{if(!Sn.has(_.pointerId)||!Ht)return;if(Sn.set(_.pointerId,[_.clientX,_.clientY]),_n&&Math.hypot(_.clientX-_n[0],_.clientY-_n[1])>9&&(_n=null),Sn.size>1){let[B,k]=[...Sn.values()];Ze=Math.max(1,Math.min(4.5,Math.hypot(B[0]-k[0],B[1]-k[1])/Ys)),pn=null;return}if(!pn)return;let I=.0046/Gt*(g?1.4:1.1);_n||(Bt+=Math.hypot(_.clientX-pn[0],_.clientY-pn[1]),Bt>70&&Ie(),E.yaw+=(_.clientX-pn[0])*I,E.pitch=Math.max(-1.2,Math.min(1.45,E.pitch+(_.clientY-pn[1])*I)),Xi=performance.now(),re&&(re.face=null,re.free=!0)),pn=[_.clientX,_.clientY]});let Zs=_=>{Sn.delete(_.pointerId),_.type==="pointerup"&&_n&&performance.now()-_n[2]<450&&Ht&&H(_.clientX,_.clientY),_n=null,pn=Sn.size===1?[...Sn.values()][0]:null};for(let _ of["pointerup","pointercancel"])n.addEventListener(_,Zs);n.addEventListener("wheel",_=>{_.preventDefault(),Ze=Math.max(1,Math.min(4.5,Ze*Math.exp(-_.deltaY*.0015)))},{passive:!1});for(let _ of["gesturestart","gesturechange","dblclick"])addEventListener(_,I=>I.preventDefault());let ls={x:0,y:0};{let _=ct("#stick"),I=ls,B=_.querySelector("i"),k=null,J=it=>{let ht=_.getBoundingClientRect(),gt=ht.width/2,ut=(it.clientX-ht.left-gt)/gt,Nt=(it.clientY-ht.top-gt)/gt,Pt=Math.hypot(ut,Nt);Pt>1&&(ut/=Pt,Nt/=Pt),I.x=Math.abs(ut)<.16?0:ut,I.y=Math.abs(Nt)<.16?0:Nt,B.style.transform=`translate(${ut*gt*.5}px,${Nt*gt*.5}px)`,Un(),Ze=1};_.addEventListener("pointerdown",it=>{k=it.pointerId,_.setPointerCapture(k),J(it)}),_.addEventListener("pointermove",it=>{it.pointerId===k&&J(it)});for(let it of["pointerup","pointercancel"])_.addEventListener(it,ht=>{ht.pointerId===k&&(k=null,I.x=I.y=0,B.style.transform="")})}for(let _ of[n,ct("#stick"),ct("#zoom")])for(let I of["touchstart","touchmove"])_.addEventListener(I,B=>{B.cancelable&&B.target.id!=="zx"&&B.preventDefault()},{passive:!1});let ci=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Ln=()=>matchMedia("(display-mode: standalone),(display-mode: fullscreen)").matches||navigator.standalone===!0,hi=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),cs=300;function wn(){let _=document.documentElement,I=innerHeight>innerWidth,B=(I?Math.max:Math.min)(screen.width,screen.height),k=Math.min(200,B-innerHeight),J=Ln(),it=ci&&(k>4||hi());if(_.classList.toggle("under",it),_.style.setProperty("--ih",innerHeight+(J?k:0)+"px"),it){let ht=J?8:g&&I?72:k+8,gt=J?k+8:g?k:24;for(let ut of[n,ct("#shade")])ut.style.top=cs-ht+"px",ut.style.height=innerHeight+ht+gt+"px";scrollTo(0,cs)}else n.style.top=n.style.height="",scrollTo(0,0)}addEventListener("resize",wn),addEventListener("scroll",()=>{let _=document.documentElement.classList.contains("under")?cs:0;Math.abs(scrollY-_)>1&&scrollTo(0,_)}),wn(),setTimeout(wn,400);let Ga=ct("#fsT").textContent,Dr=ct("#fsWhy").textContent;{let _=document.documentElement,I=_.requestFullscreen||_.webkitRequestFullscreen,B=document.exitFullscreen||document.webkitExitFullscreen,k=[...document.querySelectorAll(".full")],J=k.map(ut=>ut.textContent),it=0,ht=!1;for(let ut of["touchmove","touchend","touchcancel"])for(let Nt of[n,ct("#stick")])Nt.addEventListener(ut,()=>{it=performance.now()},{passive:!0});let gt=ut=>{_.classList.toggle("fs",ci&&hi()),ut&&!hi()&&ci&&!ht&&performance.now()-it<1500&&(ht=!0,ct("#fsT").textContent="\uC804\uCCB4 \uD654\uBA74\uC774 \uD480\uB838\uC2B5\uB2C8\uB2E4",ct("#fsWhy").textContent="\uC544\uC774\uD328\uB4DC\uC758 \uC0AC\uD30C\uB9AC\uB294 \uD654\uBA74\uC744 \uC544\uB798\uB85C \uB04C\uBA74 \uC804\uCCB4 \uD654\uBA74\uC744 \uB05D\uB0C5\uB2C8\uB2E4. \uD648 \uD654\uBA74\uC5D0 \uCD94\uAC00\uD574\uC11C \uC5F4\uBA74 \uB04C\uC5B4\uB3C4 \uD480\uB9AC\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",ct("#fsHelp ol").hidden=!1,ct("#fsMore").hidden=!0,ct("#fsAgain").hidden=!1,ct("#fsHelp").hidden=!1),k.forEach((Nt,Pt)=>{Nt.textContent=hi()?"\uC804\uCCB4 \uD654\uBA74 \uB05D\uB0B4\uAE30":J[Pt],Nt.hidden=Ln()&&!hi()}),wn(),setTimeout(wn,350)};for(let ut of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(ut,gt);gt(),k.forEach(ut=>ut.onclick=()=>{if(hi()){B.call(document);return}if(!I){ct("#fsT").textContent=Ga,ct("#fsWhy").textContent=Dr,ct("#fsHelp ol").hidden=!1,ct("#fsMore").hidden=!0,ct("#fsHelp").hidden=!1;return}let Nt=I.call(_);Nt&&Nt.catch&&Nt.catch(()=>{ct("#fsHelp").hidden=!1})})}ct("#fsAgain").onclick=()=>{ct("#fsHelp").hidden=!0,document.querySelector("#top .full").click()},document.querySelectorAll("[data-close]").forEach(_=>_.onclick=()=>{_.closest(".sheet").hidden=!0}),ct("#helpBtn").onclick=()=>dn(),ct("#infoBtn").onclick=()=>{ct("#info").hidden=!1,ct("#info").scrollTop=0},ct("#moreBtn").onclick=()=>{ct("#moreBtn").setAttribute("aria-expanded",ct("#tools").classList.toggle("on"))},ct("#tools").addEventListener("click",()=>{ct("#tools").classList.remove("on"),ct("#moreBtn").setAttribute("aria-expanded",!1)});let re=null,cn=0,Un=()=>{re=null,Tn.visible=!1,D.on&&(D.stop(),Ut=[])},hs=new yr,Tn=new je(new gr(.2,.27,40).rotateX(-Math.PI/2),new Ne({transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.4,1.,.45,.85);}"}));Tn.visible=!1,Tn.renderOrder=8,o.add(Tn);let y=Uu(E,_t),D=Du({me:E,step:Q,route:y,foot:()=>Dn()});function q(_,I,B,k){D.stop();let J=y(_,I,k);if(!J){re=B?{P:[],face:B}:null;return}re={P:J,face:B,t:0};let it=J[J.length-1];Tn.position.set(it[0],it[2]+.02,it[1]),Tn.visible=!0}function H(_,I){let B=n.getBoundingClientRect();hs.setFromCamera(new Wt((_-B.left)/B.width*2-1,1-(I-B.top)/B.height*2),a);let k=hs.intersectObjects(f.filter(Pt=>Pt.visible),!1)[0];if(!k)return;let J=k.face.normal,it=k.point;if(i.seats.some(Pt=>it.x>Pt.x0-.05&&it.x<Pt.x1+.05&&it.z>Pt.z0-.05&&it.z<Pt.z1+.05&&it.y>Pt.y+.03&&it.y<Pt.y+1.2)){let Pt=mt(it.x,it.z,E.y);if(Pt!==null){cn=0,q(it.x,it.z,null,Pt);return}}if(J.y>.6){let Pt=mt(it.x,it.z,it.y);if(Pt!==null&&Math.abs(Pt-it.y)<.5){cn=0,q(it.x,it.z,null,it.y);return}}let ht=null,gt=1,ut=hs.ray.origin,Nt=hs.ray.direction;for(let Pt of i.poi){let $t=[Pt.p[0]-ut.x,Pt.p[1]-ut.y,Pt.p[2]-ut.z],ye=$t[0]*Nt.x+$t[1]*Nt.y+$t[2]*Nt.z;if(ye<.3||ye>k.distance+(Pt.up?4:1.2)||!Pt.up&&Math.abs(Pt.n[1])<.5&&Nt.x*Pt.n[0]+Nt.z*Pt.n[2]>.05)continue;let Ue=Math.sqrt(Math.max(0,$t[0]**2+$t[1]**2+$t[2]**2-ye*ye)),We=Math.hypot(Pt.p[0]-it.x,(Pt.p[1]-it.y)*.8,Pt.p[2]-it.z),Yi=k.object.userData.key.startsWith("img:"),Jn=Math.min(Ue/(Pt.up?3.2:Math.min(1.5,.75+ye*.03)),We/(Pt.up?4.8:Yi?2.3:1.7));Jn<gt&&(gt=Jn,ht=Pt)}ht?G(ht):(cn=0,q(it.x+J.x*1.3,it.z+J.z*1.3))}function G(_){if(_c.has(_.k)){let it=_.path?_:Lu(_.k,E);if(Un(),cn=0,Je(_.k,!1),D.go(it,Promise.all(["S",it.need].map(zt)))){Ut=["S",it.need];return}Ut=[]}if(_.gate&&_.to){Je(_.k,!0),cn=performance.now()+2e4;let[it,ht,gt,ut,Nt]=_.to;q(it,ht,[gt,ut,Nt]);return}Je(_.k,!0),cn=performance.now()+(_.story?2e4:6e3);let I=_.up?5.2:_.hi?5.5:Math.min(3.1,(_.r||3)*.85),B=_.p[0]+_.n[0]*I,k=_.p[2]+_.n[2]*I,J=Math.hypot(_.p[0]-E.x,_.p[2]-E.z);_.up||J<I+.6?re={P:[],face:_.p}:q(B,k,_.p)}let yt=_=>Math.atan2(Math.sin(_),Math.cos(_));function Ft(_){if(!re)return;let I=re.P[0];if(I){let B=I[0]-E.x,k=I[1]-E.z,J=Math.hypot(B,k);if(J<.06){re.P.shift();return}let it=Math.atan2(-B,-k),ht=yt(it-E.yaw);(!re.free||performance.now()-Xi>2500)&&(E.yaw+=Math.sign(ht)*Math.min(Math.abs(ht),Math.min(2.4,Math.abs(ht)*3.2+.05)*_)),re.v=Zn(re.v||0,re.free?2.3:2.5*Math.max(.12,Math.cos(Math.min(1.45,Math.abs(ht)))),1-Math.exp(-_*6));let gt=Math.min(J,re.v*_),ut=E.x,Nt=E.z;Q(B/J*gt,k/J*gt);let Pt=Math.hypot(E.x-ut,E.z-Nt),$t=E.bob;if(E.bob+=Pt*1.38,Math.floor($t)!==Math.floor(E.bob)&&Dn(),Pt<gt*.2){if(re.stuck=(re.stuck||0)+_,re.stuck>.2){let ye=re.P[re.P.length-1],Ue=(re.re=(re.re||0)+1)<6&&y(ye[0],ye[1],ye[2]);re.stuck=0,Ue?re.P=Ue:re.face?re.P=[]:Un()}}else re.stuck=0;re&&!re.free&&(E.pitch=Zn(E.pitch,.06,_*1.5))}else if(re.face){let B=re.face,k=B[0]-E.x,J=B[2]-E.z,it=Math.max(.6,Math.hypot(k,J)),ht=yt(Math.atan2(-k,-J)-E.yaw),gt=Math.max(-.6,Math.min(1.15,Math.atan2(B[1]-E.eye,it))),ut=1-Math.exp(-_*4);Tn.visible=!1,E.yaw+=ht*ut,E.pitch+=(gt-E.pitch)*ut,Math.abs(ht)<.01&&Math.abs(gt-E.pitch)<.01&&Un()}else Un()}document.querySelectorAll("[data-go]").forEach(_=>_.onclick=()=>{cn=0,Je(null),ae(_.dataset.go),_.blur()}),ct("#menuBtn").onclick=()=>xe(),ct("#sndBtn").onclick=()=>Ve(),ct("#card").onclick=_=>{if(_.target.closest("#big"))us();else{let I=ct("#card").classList;I.contains("mini")?(I.remove("mini"),I.add("open"),Un()):I.toggle("open"),Wa=0,ct("#card").scrollTop=0}},ct("#mapBtn").onclick=()=>ct("#map").hidden=!ct("#map").hidden;let xt=0,At=0,Vt=()=>performance.now()<At,Xt={U:26,L:24,C:99};async function ae(_){let I=++xt,B=_==="U"?["U","S"]:_==="L"?["L","S"]:["C","L"],k=_==="C"?["C"]:[_],J=j[_],it=(Nt,Pt)=>{ct("#load i").style.width=Nt+"%",ct("#load span").textContent=Pt};Un(),Ze=1,Ut=B,At=performance.now()+9e5,A={lv:k,p:new V(J.x,J.y+1.62,J.z)},ee(k);let ht=setTimeout(()=>{I===xt&&A&&(it(0,at[_][0]+" \uBB38\uC744 \uC5EC\uB294 \uC911"),ct("#load").hidden=!1)},120);for(;;)try{await Promise.all(k.map(zt));break}catch{if(I!==xt||(it(0,navigator.onLine?"\uB2E4\uC2DC \uBC1B\uB294 \uC911\uC785\uB2C8\uB2E4":"\uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911\uC785\uB2C8\uB2E4"),await new Promise(Pt=>setTimeout(Pt,1500)),I!==xt))return clearTimeout(ht)}if(I!==xt)return clearTimeout(ht);let gt=se(k[0]);for(let Nt of gt)Nt.st===3&&(Nt.st=Nt.fail=0);rt(gt);let ut=gt.filter(Nt=>st(Nt,A.p)<Xt[_]);window.__need=ut.length+"/"+gt.length;for(let Nt;(Nt=ut.filter(Pt=>Pt.st>=2).length)<ut.length;){let Pt=(Nt/ut.length*100).toFixed(0);if(it(Pt,at[_][0]+" \uBCBD\uD654\uB97C \uD3BC\uCE58\uB294 \uC911 "+Pt+"%"),wt(4),await new Promise($t=>setTimeout($t,30)),I!==xt)return clearTimeout(ht)}clearTimeout(ht),ct("#load").hidden=!0,A=null,M=k,P(_,!Ht),Se(),At=performance.now()+3e3}let Ut=[],ne=!1;function Se(){Ht=ne=!0,ct("#title").hidden=!0,ct("#hud").hidden=!1,n.focus({preventScroll:!0}),Tt||dn(),qn.start(kt)}function xe(){Ht=!1,Un();for(let _ in Lt)Lt[_]=0;ct("#title").hidden=!1,ct("#hud").hidden=!0,ct("#title").classList.add("again")}let kt=null,Ae,Dt,Oe=!0;function de(){if(kt)return;try{kt=new AudioContext}catch{return}Ae=kt.createGain(),Ae.gain.value=Oe?.5:0,Ae.connect(kt.destination),Dt=kt.createConvolver();let _=kt.sampleRate*4,I=kt.createBuffer(2,_,kt.sampleRate);for(let ut=0;ut<2;ut++){let Nt=I.getChannelData(ut);for(let Pt=0;Pt<_;Pt++)Nt[Pt]=(Math.random()*2-1)*Math.pow(1-Pt/_,3.6)}Dt.buffer=I;let B=kt.createGain();B.gain.value=.5,Dt.connect(B),B.connect(Ae)}function Dn(){if(!kt||!Oe)return;let _=kt.currentTime,I=kt.sampleRate*.09|0,B=kt.createBuffer(1,I,kt.sampleRate),k=B.getChannelData(0);for(let ut=0;ut<I;ut++)k[ut]=(Math.random()*2-1)*Math.pow(1-ut/I,5);let J=kt.createBufferSource();J.buffer=B;let it=kt.createBiquadFilter();it.type="bandpass",it.frequency.value=260+Math.random()*160,it.Q.value=.8;let ht=kt.createGain();ht.gain.value=.3,J.connect(it),it.connect(ht),ht.connect(Ae);let gt=kt.createGain();gt.gain.value={U:.8,L:.55,C:.3,S:.5}[$()],ht.connect(gt),gt.connect(Dt),J.start(_)}function Ve(){Oe=!Oe,ct("#sndBtn").textContent=Oe?"\uD6A8\uACFC\uC74C \uCF2C":"\uD6A8\uACFC\uC74C \uB054",kt?Ae.gain.value=Oe?.5:0:de()}let qn=Su({btn:ct("#bgm"),load:async()=>(await fetch(t("snd/salve.mp3"))).arrayBuffer(),label:(_,I)=>{_.setAttribute("aria-label",I?"\uBC30\uACBD\uC74C\uC545 \uB044\uAE30":"\uBC30\uACBD\uC74C\uC545 \uCF1C\uAE30")}});ct("#bgm").onclick=()=>{de(),qn.toggle(kt),ct("#bgm").blur()};let Yn=_=>{de(),kt&&(kt.state!=="running"&&kt.resume(),!(_.target.closest&&_.target.closest("#bgm"))&&Ht&&!qn.state.len&&qn.start(kt))};for(let _ of["click","touchend","keydown"])addEventListener(_,Yn,{passive:!0});document.addEventListener("visibilitychange",()=>{kt&&(document.hidden?kt.suspend():kt.resume())});let mn=null,ce=Mu({cam:a,canvas:n,poi:[...i.poi.filter(_=>!_c.has(_.k)),...Iu,...wu,...Au],me:E,INFO:Gi,cur:()=>mn,gw:.84,pick:_=>G(_)});ct("#mkBtn").onclick=()=>{ct("#mkBtn").textContent=ce.toggle()?"\uD45C\uC2DC \uCF2C":"\uD45C\uC2DC \uB054"};function ke(){if(performance.now()<cn)return;let _=[-Math.sin(E.yaw)*Math.cos(E.pitch),Math.sin(E.pitch),-Math.cos(E.yaw)*Math.cos(E.pitch)],I=null,B=.62;for(let k of i.poi){if(!pc(k,E))continue;let J=[k.p[0]-E.x,k.p[1]-E.eye,k.p[2]-E.z],it=Math.hypot(...J),ht=Math.hypot(J[0],J[2]);if(Math.abs(J[1])>(k.up?16:4.5))continue;let gt=k.r||12;if(ht>gt||k.up&&E.pitch<.32||k.hi&&E.pitch<.14||k.n[1]===0&&J[0]*k.n[0]+J[2]*k.n[2]>0)continue;let ut=(J[0]*_[0]+J[1]*_[1]+J[2]*_[2])/it,Nt=ut-ht/gt*.12+(k.up?.05:0);Nt>B&&(B=Nt,I=k)}Je(I&&I.k,!1)}function Je(_,I){if(_===mn){I&&ct("#card").classList.add("open");return}mn=_;let B=ct("#card"),k=Gi[_];if(!k){B.classList.remove("on","open");return}ct("#card h2").textContent=k.t,ct("#card .s").textContent=k.s,ct("#card p").textContent=k.d,ct("#big").hidden=!k.img,B.classList.toggle("open",!!I),B.classList.add("on"),B.scrollTop=0}let qt={k:1,x:0,y:0},Le=ct("#zoom img"),gn=()=>{Le.style.transform=`translate(${qt.x}px,${qt.y}px) scale(${qt.k})`};function us(){let _=Gi[mn];if(!(!_||!_.img)){Le.src=e(_.img),Le.alt=_.t,ct("#zoom figcaption").textContent=_.t+" \xB7 "+_.s,qt.k=1,qt.x=qt.y=0,gn(),ct("#zoom").hidden=!1;for(let I in Lt)Lt[I]=0}}function vc(){ct("#zoom").hidden=!0}{let _=ct("#zoom"),I=new Map,B=0,k=1,J=0;_.addEventListener("pointerdown",ht=>{if(ht.target.id!=="zx"&&(_.setPointerCapture(ht.pointerId),I.set(ht.pointerId,[ht.clientX,ht.clientY]),J=0,I.size===2)){let[gt,ut]=[...I.values()];B=Math.hypot(gt[0]-ut[0],gt[1]-ut[1]),k=qt.k}}),_.addEventListener("pointermove",ht=>{let gt=I.get(ht.pointerId);if(!gt)return;let ut=ht.clientX-gt[0],Nt=ht.clientY-gt[1];if(J+=Math.abs(ut)+Math.abs(Nt),I.set(ht.pointerId,[ht.clientX,ht.clientY]),I.size===1)qt.k>1&&(qt.x+=ut,qt.y+=Nt);else{let[Pt,$t]=[...I.values()],ye=Math.max(1,Math.min(6,k*Math.hypot(Pt[0]-$t[0],Pt[1]-$t[1])/B)),Ue=(Pt[0]+$t[0])/2-innerWidth/2,We=(Pt[1]+$t[1])/2-innerHeight/2;qt.x=Ue-(Ue-qt.x)*ye/qt.k,qt.y=We-(We-qt.y)*ye/qt.k,qt.k=ye}qt.k===1&&(qt.x=qt.y=0),gn()});let it=0;for(let ht of["pointerup","pointercancel"])_.addEventListener(ht,gt=>{if(I.delete(gt.pointerId),ht==="pointerup"&&J<8){let ut=performance.now();ut-it<320?(qt.k=qt.k>1?1:2.6,qt.x=qt.y=0,gn(),it=0):it=ut}});ct("#zx").onclick=vc}let Va=ct("#map canvas"),Ke=Va.getContext("2d"),yc="",Nr=document.createElement("canvas"),qi=2.3,Fr=_=>75+_*qi,Or=_=>42+_*qi;Nr.width=Va.width=300,Nr.height=Va.height=350;function Nu(_){if(_!==yc){yc=_;let I=Nr.getContext("2d");I.setTransform(2,0,0,2,0,0),I.clearRect(0,0,150,175);let B=_==="U"?11:_==="C"?-5.5:0;I.fillStyle="#b99b6f";for(let k of i.walk)(k.ramp?!(_==="S"||_==="C"&&Math.min(k.ramp[1],k.ramp[3])<-1.2||_==="L"&&Math.max(k.ramp[1],k.ramp[3])<7&&Math.max(k.ramp[1],k.ramp[3])>-1.2||_==="U"&&k.ramp[3]===11):_==="C"?k.y>-1.2:_==="S"?Math.abs(k.x0)<8&&Math.abs(k.x1)<8:Math.abs(k.y-B)>(_==="L"?.6:.1)&&!(_==="L"&&k.y>2&&k.y<5))||(I.globalAlpha=k.ramp?.5:.95,k.circle?(I.beginPath(),I.arc(Fr(0),Or(0),k.circle[2]*qi,Math.PI,0),I.fill()):I.fillRect(Fr(k.x0),Or(k.z0),(k.x1-k.x0)*qi,(k.z1-k.z0)*qi));I.globalAlpha=1,I.fillStyle="#4a3323";for(let k of i.solid)!k.hole&&(k.y===B||_==="L"&&k.y===.54)&&_!=="S"&&I.fillRect(Fr(k.x0),Or(k.z0),(k.x1-k.x0)*qi,(k.z1-k.z0)*qi)}Ke.setTransform(1,0,0,1,0,0),Ke.clearRect(0,0,300,350),Ke.drawImage(Nr,0,0),Ke.setTransform(2,0,0,2,0,0),Ke.translate(Fr(E.x),Or(E.z)),Ke.rotate(-E.yaw),Ke.fillStyle="rgba(255,240,200,.35)",Ke.beginPath(),Ke.moveTo(0,0),Ke.arc(0,0,16,-Math.PI/2-.5,-Math.PI/2+.5),Ke.fill(),Ke.fillStyle="#fff",Ke.beginPath(),Ke.moveTo(0,-5),Ke.lineTo(3.6,4),Ke.lineTo(-3.6,4),Ke.fill()}let Wa=0;function Fu(_){let I=ct("#card").classList,B=Math.hypot(E.v,E.sv)>.35,k=re&&re.P.length||D.left;B||k?(Wa=_+500,I.add("mini"),(B||!re?.face)&&I.remove("open")):_>Wa&&(I.remove("mini"),I.contains("open")&&(cn=Math.max(cn,_+400)))}let Mc="",bc=performance.now(),Js=0,$s=0,Zn=(_,I,B)=>_+(I-_)*B;function Sc(_){let I=1-Math.exp(-_*9),B=Lt.run?5.2:2.5,k=((Lt.f?1:0)-(Lt.b?.8:0)-ls.y)*B,J=((Lt.sr?1:0)-(Lt.sl?1:0)+ls.x)*B*.7,it=((Lt.l?1:0)-(Lt.r?1:0))*1.45;(k||J||it)&&Un(),Ft(_),D.step(_,!!pn||performance.now()-Xi<2500),Ut.length&&!D.on&&!Vt()&&(Ut=[]),E.v=Zn(E.v,k,I),E.sv=Zn(E.sv,J,I),E.w=Zn(E.w,it,1-Math.exp(-_*11)),E.yaw+=E.w*_,E.pitch=Math.max(-1.2,Math.min(1.45,E.pitch+((Lt.pu?1:0)-(Lt.pd?1:0))*_*.9)),!Lt.pu&&!Lt.pd&&!pn&&!re&&!D.on&&Math.abs(E.v)>1&&E.pitch>.5&&(E.pitch=Zn(E.pitch,.12,_*1.2));let ht=Math.sin(E.yaw),gt=Math.cos(E.yaw),ut=(-ht*E.v+gt*E.sv)*_,Nt=(-gt*E.v-ht*E.sv)*_,Pt=E.x,$t=E.z;Math.hypot(ut,Nt)>1e-5&&Q(ut,Nt);let ye=Math.hypot(E.x-Pt,E.z-$t),Ue=E.bob;E.bob+=ye*1.38,Math.floor(Ue)!==Math.floor(E.bob)&&Dn(),E.eye=Zn(E.eye,E.y+1.62,1-Math.exp(-_*11))}function Br(_){let I=performance.now(),B=Math.min(.12,(I-bc)/1e3);bc=I,_&&(B=0),l.uTime.value=I/1e3%1e3;let k=$();Ht&&ct("#zoom").hidden?Sc(B):ne||(E.yaw=Math.sin(I/9e3)*.16),It?(dt-=B*2.6,(dt<=0||_)&&P(It,!0)):dt=_?1:Math.min(1,dt+B*1.4);let J=$();J!==Mc&&(Mc=J,document.querySelectorAll("#hud [data-go]").forEach(ut=>ut.setAttribute("aria-pressed",ut.dataset.go===J)));let it={U:["U","S"],L:["L","S","C"],C:["C","L"],S:["S","U","L"]}[J];if(wt(1),A||(M=[J]),$s%30===0&&!A){let ut=[...it,...Ut];J==="U"&&Math.abs(E.x)>8.5&&ut.push("L"),J==="L"&&Math.abs(E.x)>8.5&&E.z<0&&ut.push("U"),J==="L"&&!ut.includes("C")&&ut.push("C"),J==="U"&&Math.abs(E.x)<=8.5&&ut.splice(0,99,"U","S",...Ut),me([...new Set(ut)]).catch(()=>{}),_e(ut,I);for(let Nt of it)if(Ot(Nt)&&!Zt[Nt]){ln(Nt);break}}Ye(it.filter(ut=>Rt[ut])),Me.visible=J==="U"||J==="S"&&E.y>7,St=_?ft[J]:Zn(St,ft[J],1-Math.exp(-B*1.6)),vt.uniforms.uEx.value=St,vt.uniforms.uT.value=I%977/977,vt.uniforms.uFade.value=Math.max(0,dt)*(ne||Ht?1:.8),l.uHz.value=Mt[J][0],l.uHaze.value.setRGB(...Mt[J][1]);let ht=E.bob*Math.PI;a.position.set(E.x+Math.cos(ht)*.012*Math.min(1,Math.abs(E.v)),E.eye+Math.abs(Math.sin(ht))*.028*Math.min(1,Math.abs(E.v)),E.z),a.rotation.set(E.pitch,E.yaw,0),(!ct("#zoom").hidden||E.v>.5||re&&re.P.length)&&(Ze=Zn(Ze,1,1-Math.exp(-B*4))),Math.abs(Gt-Ze)>.001&&(Gt=Zn(Gt,Ze,1-Math.exp(-B*12)),a.fov=Pe/Gt,a.updateProjectionMatrix()),Tn.visible&&Tn.scale.setScalar(1+.12*Math.sin(I/180)),a.updateMatrixWorld(),l.uEye.value.copy(a.position);let gt=J==="U"?11:J==="L"?0:J==="C"?-5.5:null;gt!==null&&Math.abs(E.y-gt)<.05?fn(gt):(l.uReflOn.value=0,l.uReflY.value=-99),!ct("#map").hidden&&Ht&&Nu(J==="S"?E.y>5.6?"U":"L":J),Ht&&(Ou(),Fu(I)),Ht&&$s%6===0&&ke(),Ht&&ce.draw(),$s++,pe.render(B),_||(Js=Js*.97+Math.min(200,I-(Br.p||I))*.03,Br.p=I,$s>240&&$s%90===0&&Js>38&&Ht&&ct("#load").hidden&&!h.length&&document.visibilityState==="visible"&&(document.documentElement.classList.contains("plain")?Jt?r>Math.min(devicePixelRatio,1.5)&&(r-=.25,T()):(Jt=!0,T()):document.documentElement.classList.add("plain"),Js=20))}let Ou=Tu({me:E,NAME:at,zone:$,show:Je,hold:_=>{cn=performance.now()+_},pinned:()=>cn,busy:()=>!Ht||!ct("#guide").hidden||performance.now()<cn,compact:!0});window.__t={bgm:qn,tap:H,walkTo:q,route:y,enter:ae,size:T,get pr(){return r},get auto(){return re},get slow(){return Js},ASTC:x,TEX:S,prog:ie,full:Ot,mem:()=>{let _={};for(let I of["U","L","C","S"])_[I]=+(se(I).reduce((B,k)=>B+k.bytes,0)/1e6).toFixed(1);return _.all=+(Object.values(S).reduce((I,B)=>I+B.bytes,0)/1e6).toFixed(1),_.raw=Object.values(S).filter(I=>I.map&&!I.map.isCompressedTexture).map(I=>I.k),_},me:E,go:P,frame:Br,begin:Se,keys:Lt,tick:Sc,free:_t,step:Q,zone:$,scn:i,START:j,look:ke,openZoom:us,get cur(){return mn}};let wc=()=>{Br(),requestAnimationFrame(wc)};g||(ct("#map").hidden=!1),"serviceWorker"in navigator&&isSecureContext&&(navigator.serviceWorker.register("sw.js").catch(()=>{}),(async()=>{let _=["./","data/meta.json","manifest.webmanifest","icon-180.png","icon-192.png"],I=/KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\//i.test(navigator.userAgent),B=[...new Set([...Object.keys(i.files).map(he=>t(he)),...[...document.querySelectorAll("script[src]")].map(he=>he.src)].map(he=>new URL(he,location.href).href))],k=new Set(B),J=await caches.open("hub-"+"assisi");for(let he of await J.keys())/\?[0-9a-f]{8}$/.test(he.url)&&!k.has(he.url)&&J.delete(he);let it=async()=>new Set((await J.keys()).map(he=>he.url)),ht=async()=>{let he=await it();return B.every(Kn=>he.has(Kn))&&_.every(Kn=>he.has(new URL(Kn,location.href).href))},gt=ct("#offBtn"),ut=ct("#save"),Nt=he=>{ct("#offMsg").textContent=he,ct("#saveMsg").textContent=he},Pt="\uC57D "+i.mb+"MB",$t=await ht()?"done":Ln()&&localStorage.getItem("nosave")?"paused":"idle",ye=!1,Ue=!1,We=()=>{let he=Ln(),Kn=!!window.__inst,Ti=!he&&(ci||I);gt.hidden=$t==="done"&&(he||!(Kn||Ti)),ut.hidden=!($t==="run"||$t==="paused"||$t==="bad"),ct("#saveBtn").textContent=gt.textContent=$t==="run"?"\uBA48\uCD94\uAE30":"\uC774\uC5B4\uC11C \uC800\uC7A5",$t!=="run"&&($t==="done"?(Nt(he||!Ti?"\uC804\uCCB4\uAC00 \uC800\uC7A5\uB418\uC5B4 \uC788\uC5B4 \uC778\uD130\uB137 \uC5C6\uC774\uB3C4 \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.":"\uD648 \uD654\uBA74\uC5D0 \uCD94\uAC00\uD558\uBA74 \uC571\uCC98\uB7FC \uC5F4\uB9BD\uB2C8\uB2E4."),gt.textContent="\uD648 \uD654\uBA74\uC5D0 \uC124\uCE58\uD558\uAE30"):$t==="bad"?Nt("\uB2E4 \uBC1B\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uBC1B\uC740 \uB370\uAE4C\uC9C0\uB294 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4."):$t==="paused"?Nt(Ue?"\uC9C0\uAE08\uC740 \uD734\uB300\uD3F0 \uB370\uC774\uD130\uB77C \uC804\uCCB4 \uC800\uC7A5("+Pt+")\uC744 \uBBF8\uB8E8\uC5C8\uC2B5\uB2C8\uB2E4.":"\uC804\uCCB4 \uC800\uC7A5\uC744 \uBA48\uCD94\uC5C8\uC2B5\uB2C8\uB2E4. "+Pt+", \uC640\uC774\uD30C\uC774\uC5D0\uC11C \uAD8C\uD569\uB2C8\uB2E4."):Ti?(gt.textContent="\uD648 \uD654\uBA74\uC5D0 \uC124\uCE58\uD558\uAE30",Nt("\uD648 \uD654\uBA74\uC5D0\uC11C \uCC98\uC74C \uC5F4\uBA74 \uC804\uCCB4("+Pt+")\uAC00 \uC800\uC808\uB85C \uC800\uC7A5\uB429\uB2C8\uB2E4. \uC640\uC774\uD30C\uC774\uC5D0\uC11C \uAD8C\uD569\uB2C8\uB2E4.")):(gt.textContent=Kn&&!he?"\uD648 \uD654\uBA74\uC5D0 \uC124\uCE58\uD558\uACE0 \uC804\uCCB4 \uC800\uC7A5":"\uC778\uD130\uB137 \uC5C6\uC774 \uBCF4\uB3C4\uB85D \uC804\uCCB4 \uC800\uC7A5",Nt(Pt+", \uC640\uC774\uD30C\uC774\uC5D0\uC11C \uAD8C\uD569\uB2C8\uB2E4.")))},Yi=async()=>{if($t==="run"||$t==="done")return;$t="run",ye=Ue=!1,localStorage.removeItem("nosave"),Nt("\uC804\uCCB4\uB97C \uC800\uC7A5\uD558\uB294 \uC911 0%"),We(),navigator.storage?.persist?.().catch(()=>{});let he=0;await Promise.all(_.map(async Nn=>{try{let fi=await fetch(Nn,{cache:"reload"});if(!fi.ok)throw 0;await J.put(Nn,fi)}catch{he++}}));let Kn=await it(),Ti=B.filter(Nn=>!Kn.has(Nn)),Tc=async()=>{let Nn=await it();$t==="run"&&!ye&&Nt("\uC804\uCCB4\uB97C \uC800\uC7A5\uD558\uB294 \uC911 "+Math.floor(B.filter(fi=>Nn.has(fi)).length/B.length*100)+"% \xB7 \uB05D\uB0A0 \uB54C\uAE4C\uC9C0 \uCF1C \uB450\uC138\uC694")},Bu=setInterval(Tc,700);Tc(),await Promise.all([0,1,2,3].map(async()=>{for(;Ti.length&&!ye&&he<8;){for(;L()&&!ye;)await new Promise(fi=>setTimeout(fi,250));if(ye)break;let Nn=Ti.shift();if(!Nn)break;try{if(await J.match(Nn))continue;let fi=await fetch(Nn);if(!fi.ok)throw 0;await J.put(Nn,fi)}catch{he++}}})),clearInterval(Bu),$t=await ht()?"done":ye?"paused":"bad",$t==="done"&&localStorage.setItem("saved","1"),We()},Jn=()=>{ye=!0,localStorage.setItem("nosave","1")},fs=async()=>{let he=window.__inst;window.__inst=null,he.prompt(),await he.userChoice.catch(()=>{}),We()};ct("#saveBtn").onclick=()=>$t==="run"?Jn():Yi(),gt.onclick=()=>{if($t==="run")return Jn();if(!Ln()&&(ci||I)&&$t!=="paused"&&$t!=="bad")return Xa();window.__inst&&fs(),Yi()};let Xa=()=>{ct("#info").hidden=!0,ct("#fsAgain").hidden=!0,ct("#fsT").textContent="\uD648 \uD654\uBA74\uC5D0 \uC124\uCE58\uD558\uAE30";let he=ct("#fsHelp ol");he.hidden=I,ct("#fsMore").hidden=I,ct("#fsWhy").textContent=I?"\uC9C0\uAE08\uC740 \uB2E4\uB978 \uC571 \uC548\uC5D0\uC11C \uC5F4\uB824 \uC788\uC5B4 \uC124\uCE58\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uD654\uBA74\uC758 \uBA54\uB274\uC5D0\uC11C \u300C\uB2E4\uB978 \uBE0C\uB77C\uC6B0\uC800\uB85C \uC5F4\uAE30\u300D\uB97C \uACE8\uB77C "+(ci?"\uC0AC\uD30C\uB9AC":"\uD06C\uB86C")+"\uC5D0\uC11C \uC5F0 \uB2E4\uC74C, \uB2E4\uC2DC \uC774 \uB2E8\uCD94\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694.":($n?"\uC544\uC774\uD328\uB4DC":"\uC544\uC774\uD3F0")+"\uC5D0\uC11C\uB294 \uC544\uB798 \uC21C\uC11C\uB300\uB85C \uC9C1\uC811 \uCD94\uAC00\uD574 \uC8FC\uC154\uC57C \uD569\uB2C8\uB2E4.",ct("#fsMore").textContent="\uCC98\uC74C \uC5F4\uBA74 \uC804\uCCB4("+Pt+")\uAC00 \uC800\uC808\uB85C \uC800\uC7A5\uB418\uACE0, \uADF8 \uB4A4\uB85C\uB294 \uC778\uD130\uB137 \uC5C6\uC774\uB3C4 \uC5F4\uB9BD\uB2C8\uB2E4. \uC640\uC774\uD30C\uC774\uC5D0\uC11C \uC5EC\uC2DC\uAE30\uB97C \uAD8C\uD569\uB2C8\uB2E4.",ct("#fsHelp").hidden=!1,ct("#fsHelp").scrollTop=0},$n=!/iPhone|iPod/.test(navigator.userAgent),ui=()=>{if(!($t==="done"||$t==="run"||!navigator.onLine||localStorage.getItem("nosave")||!(Ln()||localStorage.getItem("saved")))){if(navigator.connection?.type==="cellular"){$t="paused",Ue=!0,We();return}Yi()}};addEventListener("caninstall",We),addEventListener("appinstalled",()=>{window.__inst=null,We()}),addEventListener("online",ui),document.addEventListener("visibilitychange",()=>{!document.hidden&&$t==="bad"&&ui()}),We(),ui(),window.__save={get state(){return $t},all:B,paint:We}})().catch(_=>console.warn(_))),ct("#title").classList.add("ready"),wn(),Ha(""),wc()})().catch(i=>{console.error(i),Ha(navigator.onLine?"\uC2DC\uC791\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4: "+i.message:"\uC778\uD130\uB137\uC5D0 \uC5F0\uACB0\uB418\uC5B4 \uC788\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uCC98\uC74C \uD55C \uBC88\uC740 \uC5F0\uACB0\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.")});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
