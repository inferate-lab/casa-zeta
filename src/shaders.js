// ---------------------------------------------------------------
// GLSL compartido: ruido, fbm y patrón líquido psicodélico
// Paleta inspirada en mármol líquido / bandas arcoíris sobre negro
// ---------------------------------------------------------------
export const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec2 mod289(vec2 x){return x-floor(x*(1.0/289.0))*289.0;}
vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}

float snoise(vec2 v){
  const vec4 C=vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);
  vec2 i=floor(v+dot(v,C.yy)); vec2 x0=v-i+dot(i,C.xx);
  vec2 i1=(x0.x>x0.y)?vec2(1.0,0.0):vec2(0.0,1.0);
  vec4 x12=x0.xyxy+C.xxzz; x12.xy-=i1; i=mod289(i);
  vec3 p=permute(permute(i.y+vec3(0.0,i1.y,1.0))+i.x+vec3(0.0,i1.x,1.0));
  vec3 m=max(0.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.0);
  m=m*m; m=m*m;
  vec3 x=2.0*fract(p*C.www)-1.0; vec3 h=abs(x)-0.5; vec3 ox=floor(x+0.5); vec3 a0=x-ox;
  m*=1.79284291400159-0.85373472095314*(a0*a0+h*h);
  vec3 g; g.x=a0.x*x0.x+h.x*x0.y; g.yz=a0.yz*x12.xz+h.yz*x12.yw;
  return 130.0*dot(m,g);
}

float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy; i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}

float fbm(vec2 p){
  float v=0.0, a=0.5;
  for(int i=0;i<3;i++){ v+=a*snoise(p); p=p*2.03+vec2(17.1,9.3); a*=0.5; }
  return v;
}
`;

// Paleta de la pintura de referencia (óleo empastado) + destellos neón
export const PSY = /* glsl */ `
vec3 paint(float t){
  t = fract(t);
  vec3 c0 = vec3(0.078, 0.090, 0.263); // #141743
  vec3 c1 = vec3(0.227, 0.412, 0.635); // #3A69A2
  vec3 c2 = vec3(0.282, 0.282, 0.412); // #484869
  vec3 c3 = vec3(0.157, 0.718, 0.498); // #28B77F
  vec3 c4 = vec3(0.459, 0.600, 0.294); // #75994B
  vec3 c5 = vec3(0.820, 0.855, 0.467); // #D1DA77
  vec3 c6 = vec3(0.937, 0.216, 0.008); // #EF3702
  vec3 c7 = vec3(0.561, 0.157, 0.267); // #8F2844
  float x = t * 8.0; float k = fract(x); k = k * k * (3.0 - 2.0 * k);
  int i = int(floor(x));
  vec3 a = c0, b = c1;
  if (i == 1) { a = c1; b = c2; } else if (i == 2) { a = c2; b = c3; } else if (i == 3) { a = c3; b = c4; }
  else if (i == 4) { a = c4; b = c5; } else if (i == 5) { a = c5; b = c6; } else if (i == 6) { a = c6; b = c7; } else if (i == 7) { a = c7; b = c0; }
  return mix(a, b, k);
}
vec3 rainbow(float t){ return paint(t); }

vec3 neon(float i){
  i = mod(i, 6.0);
  if (i < 1.0) return vec3(0.01, 0.0, 0.03);      // negro
  if (i < 2.0) return vec3(0.08, 0.12, 1.0);      // azul eléctrico
  if (i < 3.0) return vec3(1.0, 0.0, 0.55);       // magenta
  if (i < 4.0) return vec3(0.1, 1.0, 0.35);       // verde neón
  if (i < 5.0) return vec3(1.0, 0.04, 0.16);      // rojo
  return vec3(0.1, 1.0, 0.35);                    // verde (domina, como la referencia)
}
// Líquido de fibras neón: domain warping + pinceladas estiradas a lo largo del flujo
vec3 psy(vec2 p, float t, float hue, float band){
  vec2 q = vec2(fbm(p + vec2(0.0, t*0.06)), fbm(p + vec2(5.2, 1.3) - t*0.045));
  vec2 r = vec2(fbm(p + 3.0*q + vec2(1.7, 9.2) + t*0.08), fbm(p + 3.0*q + vec2(8.3, 2.8) - t*0.05));
  float v = fbm(p + 2.6*r) * 1.2 + length(q) * 0.9 + hue;
  vec2 dir = normalize(r + 1e-3);
  vec2 per = vec2(-dir.y, dir.x);
  float s1 = snoise(vec2(dot(p, per) * 46.0, dot(p, dir) * 4.0 + t * 0.06));
  float s2 = snoise(vec2(dot(p, per) * 120.0, dot(p, dir) * 10.0));
  float fib = s1 * 0.22 + s2 * 0.1;
  float k = (v + fib) * 3.4;
  vec3 col = mix(neon(floor(k)), neon(floor(k) + 1.0), smoothstep(0.82, 1.0, fract(k)) * 0.5);
  col *= 0.78 + 0.22 * (0.5 + 0.5 * s1);        // relieve de pincelada
  col = mix(col, paint(v * 0.5), 1.0 - band);   // band < 1 suaviza hacia la paleta pictórica
  return col;
}
`;

// ---------------- Fondo a pantalla completa ----------------
export const bgVert = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }
`;

export const bgFrag = /* glsl */ `
uniform float uTime; uniform vec2 uRes; uniform vec2 uMouse; uniform float uScroll;
uniform float uDim; uniform float uHue; uniform float uBand; uniform float uSeed;
varying vec2 vUv;
${NOISE}
${PSY}
void main(){
  vec2 uv = vUv;
  vec2 p = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  // el cursor tuerce el líquido
  vec2 m = (uMouse - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  float d = length(p - m);
  p += normalize(p - m + 1e-4) * 0.08 * exp(-d * 4.0);
  p = p * 0.62 + vec2(uSeed, uScroll * 0.22);
  vec3 col = psy(p, uTime, uHue + uScroll * 0.06, uBand);
  // viñeta y atenuación para leer el contenido
  float vig = smoothstep(1.25, 0.2, length((uv - 0.5) * vec2(1.2, 1.0)));
  col *= mix(0.35, 1.0, vig);
  col *= 0.95;
  col = mix(col, col * 0.14, uDim);
  gl_FragColor = vec4(col, 1.0);
}
`;

// ---------------- Hongo derretible ----------------
export const shroomVert = /* glsl */ `
#define TOUCHES 6
uniform float uTime;
uniform vec3 uTouch[TOUCHES];
uniform float uAmt[TOUCHES];
uniform float uMelt;
uniform float uFloor;
uniform float uHeight;
attribute float aPart;
varying vec3 vObj;
varying vec3 vWorld;
varying vec3 vN;
varying float vMeltF;
varying float vPart;
${NOISE}
void main(){
  vec3 p = position;
  vec3 n = normal;
  vObj = position;
  vPart = aPart;

  // derretido local donde el cursor toca
  float m = 0.0;
  for(int i = 0; i < TOUCHES; i++){
    vec3 d = p - uTouch[i];
    m += uAmt[i] * exp(-dot(d, d) * 5.0);
  }
  m = min(m, 1.6);

  float ang = atan(p.z, p.x);
  float drip = 0.55 + 0.45 * snoise(vec3(cos(ang) * 2.0, sin(ang) * 2.0 + p.y * 1.2, uTime * 0.35));
  float hN = clamp((p.y - uFloor) / uHeight, 0.0, 1.0);

  // cae como cera caliente, se hincha y tiembla
  p.y -= m * drip * 0.6;
  p.xz *= 1.0 + m * 0.22;
  p += n * m * 0.05 * sin(uTime * 7.0 + p.y * 12.0);

  // derretido total (al hacer clic): charco que luego se recompone
  float g = uMelt;
  float gDrip = 0.6 + 0.4 * snoise(vec3(cos(ang) * 1.5, sin(ang) * 1.5, uTime * 0.25));
  float melt = smoothstep(0.0, 1.0, g * (0.75 + 0.5 * gDrip) * (0.4 + hN));
  p.y = mix(p.y, uFloor + (p.y - uFloor) * 0.06, melt);
  p.xz *= 1.0 + g * 0.85 * (1.1 - hN * 0.4) * (0.85 + 0.3 * gDrip);
  p.y += g * 0.04 * snoise(vec3(p.xz * 3.0, uTime));
  p.y = max(p.y, uFloor - 0.02);

  // respiración sutil
  p += n * 0.012 * sin(uTime * 1.6 + p.y * 3.0);

  vMeltF = clamp(m + g * 1.2, 0.0, 1.0);
  vec4 w = modelMatrix * vec4(p, 1.0);
  vWorld = w.xyz;
  vN = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

export const shroomFrag = /* glsl */ `
uniform float uTime; uniform float uAlpha; uniform float uSeed;
uniform vec3 uCap; uniform vec3 uStem; uniform vec3 uGill; uniform vec3 uDot;
varying vec3 vObj; varying vec3 vWorld; varying vec3 vN; varying float vMeltF; varying float vPart;
${NOISE}
${PSY}
vec3 hash3(vec3 p){
  p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)));
  return fract(sin(p) * 43758.5453);
}
// lunares 3D: distancia al borde del círculo más cercano (negativo = dentro)
float dots(vec3 p, float dens){
  p = p * dens + uSeed;
  vec3 i = floor(p), f = fract(p);
  float m = 9.0;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
    vec3 g = vec3(float(x), float(y), float(z));
    vec3 h = hash3(i + g);
    vec3 o = g + 0.5 + (h - 0.5) * 0.55;
    float r = 0.16 + 0.22 * h.x;
    m = min(m, length(o - f) - r);
  }
  return m / dens;
}
void main(){
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 faceN = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
  if (dot(faceN, V) < 0.0) faceN = -faceN;
  vec3 N = normalize(mix(normalize(vN), faceN, clamp(vMeltF * 0.8, 0.0, 0.6)));
  if (dot(N, V) < 0.0) N = -N;

  float ang = atan(vObj.z, vObj.x);
  vec3 base;
  float d;
  if (vPart > 0.9) {             // sombrero
    base = uCap * (0.85 + 0.25 * smoothstep(0.0, 0.8, vObj.y - 1.0));
    d = dots(vObj, 5.5);
  } else if (vPart > 0.4) {      // laminillas
    float gills = smoothstep(0.35, 0.65, 0.5 + 0.5 * sin(ang * 70.0));
    base = mix(uDot, uGill, gills);
    d = 1.0;
  } else {                       // tallo
    base = uStem;
    d = dots(vObj, 9.0);
  }
  float aa = fwidth(d) * 1.2 + 1e-4;
  float dotMask = 1.0 - smoothstep(-aa, aa, d);
  base = mix(base, uDot, dotMask);

  // plástico brillante, como esculturas pop
  vec3 L1 = normalize(vec3(0.6, 0.9, 0.7));
  vec3 L2 = normalize(vec3(-0.8, 0.3, -0.4));
  float dif = max(dot(N, L1), 0.0) * 0.7 + 0.3;
  float back = max(dot(N, L2), 0.0) * 0.3;
  vec3 H = normalize(L1 + V);
  float nh = max(dot(N, H), 0.0);
  float spec = pow(nh, 70.0) * 1.1 + pow(nh, 10.0) * 0.12;
  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  vec3 R = reflect(-V, N);
  vec3 env = paint(R.y * 0.25 + 0.15 + uSeed * 0.01);

  vec3 col = base * dif + base * back * vec3(0.4, 0.7, 1.0);
  col += env * fres * 0.6;
  col += vec3(1.0) * spec * (1.0 - dotMask * 0.5);
  col += base * vMeltF * 0.25; // el derretido brilla como esmalte
  gl_FragColor = vec4(col, uAlpha);
}
`;

// ---------------- Esporas flotantes ----------------
export const sporeVert = /* glsl */ `
uniform float uTime; uniform float uPR;
attribute float aRnd;
varying float vR; varying float vTw;
void main(){
  vec3 p = position;
  p.y += sin(uTime * 0.4 + aRnd * 30.0) * 0.25 + uTime * 0.06 * (0.3 + aRnd);
  p.y = mod(p.y + 50.0, 56.0) - 50.0;
  p.x += sin(uTime * 0.3 + aRnd * 10.0) * 0.3;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (4.0 + aRnd * 9.0) * uPR / -mv.z;
  vR = aRnd;
  vTw = 0.5 + 0.5 * sin(uTime * (1.0 + aRnd * 3.0) + aRnd * 50.0);
}
`;

export const sporeFrag = /* glsl */ `
varying float vR; varying float vTw;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  vec3 c = vR < 0.33 ? vec3(0.82, 0.86, 0.47) : (vR < 0.66 ? vec3(0.16, 0.72, 0.5) : vec3(0.94, 0.3, 0.1));
  gl_FragColor = vec4(c * 1.3, a * (0.25 + 0.55 * vTw));
}
`;
