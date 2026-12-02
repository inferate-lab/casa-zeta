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

// Paleta: bandas de color saturado (rosa, amarillo, verde ácido, cian, azul, violeta, naranja)
// con contornos oscuros, como pintura líquida psicodélica.
export const PSY = /* glsl */ `
vec3 rainbow(float t){
  // paleta coseno muy saturada
  vec3 c = 0.5 + 0.5*cos(6.28318*(t + vec3(0.0, 0.33, 0.67)));
  c = pow(c, vec3(1.35));               // más saturación
  return c*1.15;
}

// Patrón líquido: domain warping + bandas.
// band: 0 = mármol continuo, 1 = bandas planas con contornos
vec3 psy(vec2 p, float t, float hue, float band){
  vec2 q = vec2(fbm(p + vec2(0.0, t*0.07)), fbm(p + vec2(5.2, 1.3) - t*0.05));
  vec2 r = vec2(fbm(p + 3.2*q + vec2(1.7, 9.2) + t*0.09), fbm(p + 3.2*q + vec2(8.3, 2.8) - t*0.06));
  float v = fbm(p + 3.0*r) * 1.6 + length(q) * 1.2 + hue;

  float k = v * 2.1;
  float idx = floor(k);
  float f = fract(k);

  vec3 smoothC = rainbow(v * 0.9);
  vec3 bandC = rainbow(idx * 0.137 + hue);
  // algunas bandas negras, como en el mármol de referencia
  float blackBand = step(0.82, fract(idx * 0.618 + 0.11));
  bandC = mix(bandC, vec3(0.02, 0.0, 0.04), blackBand * 0.92);
  // contorno oscuro entre bandas
  float edge = smoothstep(0.0, 0.05, f) * smoothstep(1.0, 0.93, f);
  bandC *= mix(0.15, 1.0, edge);

  return mix(smoothC, bandC, band);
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
  col *= 0.82;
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
uniform float uTime; uniform float uHue; uniform float uPale; uniform float uAlpha; uniform float uSeed;
varying vec3 vObj; varying vec3 vWorld; varying vec3 vN; varying float vMeltF; varying float vPart;
${NOISE}
${PSY}
void main(){
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 faceN = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
  if (dot(faceN, V) < 0.0) faceN = -faceN;
  vec3 N = normalize(mix(normalize(vN), faceN, clamp(vMeltF * 1.4, 0.0, 1.0)));
  if (dot(N, V) < 0.0) N = -N;

  float ang = atan(vObj.z, vObj.x);
  vec2 sp = vObj.xz * 0.55 + vec2(vObj.y * 0.7, -vObj.y * 0.45) + uSeed;
  vec3 base = psy(sp, uTime * 1.3, uHue, 0.7);

  // sombrero: puntos luminosos
  if (vPart > 0.9) {
    vec2 g = vec2(ang * 3.2, vObj.y * 5.0 + vObj.x * 0.3);
    vec2 cell = fract(g) - 0.5;
    vec2 id = floor(g);
    float rnd = fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453);
    float dots = smoothstep(0.24, 0.16, length(cell)) * step(0.55, rnd);
    base = mix(base, vec3(1.0, 0.98, 0.92), dots * 0.9);
  }
  // laminillas bajo el sombrero
  else if (vPart > 0.4) {
    float gills = 0.5 + 0.5 * sin(ang * 90.0);
    base = mix(base * 0.35, base * 0.9, gills);
  }
  // tallo: más pastel
  else {
    base = mix(base, vec3(0.97, 0.95, 1.0), 0.22);
  }
  base = mix(base, vec3(dot(base, vec3(0.33))) * 0.35 + 0.65, uPale);

  // iluminación húmeda / brillante
  vec3 L1 = normalize(vec3(0.6, 0.9, 0.7));
  vec3 L2 = normalize(vec3(-0.8, 0.2, -0.4));
  float dif = max(dot(N, L1), 0.0) * 0.75 + 0.25;
  float back = max(dot(N, L2), 0.0) * 0.35;
  vec3 H = normalize(L1 + V);
  float spec = pow(max(dot(N, H), 0.0), 90.0) * 1.4 + pow(max(dot(N, H), 0.0), 12.0) * 0.18;
  float fres = pow(1.0 - max(dot(N, V), 0.0), 2.6);

  vec3 R = reflect(-V, N);
  vec3 env = psy(R.xy * 0.5 + R.z * 0.3, uTime, uHue + 0.4, 1.0);

  vec3 col = base * dif + base * back * rainbow(uHue + 0.5);
  col += env * fres * 0.45;
  col += rainbow(vObj.y * 0.4 + uTime * 0.1 + uHue) * fres * 0.4;
  col += vec3(1.0) * spec * 0.8;
  // el derretido se ve más brillante, como esmalte líquido
  col += env * vMeltF * 0.25;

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
  vec3 c = 0.5 + 0.5 * cos(6.28318 * (vR * 2.0 + vec3(0.0, 0.33, 0.67)));
  gl_FragColor = vec4(c * 1.4, a * (0.35 + 0.65 * vTw));
}
`;
