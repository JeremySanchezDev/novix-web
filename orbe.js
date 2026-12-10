"use strict";var NovixOrbe=(()=>{var $e=Object.defineProperty;var Gt=Object.getOwnPropertyDescriptor;var qt=Object.getOwnPropertyNames;var Vt=Object.prototype.hasOwnProperty;var Wt=(r,e)=>{for(var i in e)$e(r,i,{get:e[i],enumerable:!0})},Kt=(r,e,i,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of qt(e))!Vt.call(r,a)&&a!==i&&$e(r,a,{get:()=>e[a],enumerable:!(n=Gt(e,a))||n.enumerable});return r};var Jt=r=>Kt($e({},"__esModule",{value:!0}),r);var lo={};Wt(lo,{buildHarmony:()=>_e,buildPalette:()=>ot,createOrb:()=>Lt,toHex:()=>At});var de=Math.PI*2,Fe=.62,$t=58,Qt=168,ne=(r,e,i)=>Math.min(i,Math.max(e,r)),Qe=(r,e,i)=>r+(e-r)*i;function wt(r){let e=(r/Math.PI%1+1)%1,i=e<Fe?.5*(e/Fe):.5+.5*((e-Fe)/(1-Fe));return .5+.5*Math.cos(de*i)}var Se=class{bpm=104;targetBpm=104;phase=0;level=0;amp=0;swayMix=.65;pose={nod:0,follow:0,sway:0,roll:0};corr=0;rejects=0;locked=!1;swayTarget=.65;swayUntil=0;lastBeatAt=Number.NEGATIVE_INFINITY;random;constructor(e=Math.random){this.random=e}start(e){let i=92+this.random()*26;this.bpm=i,this.targetBpm=i,this.corr=0,this.rejects=0,this.locked=!1,this.level=0,this.lastBeatAt=Number.NEGATIVE_INFINITY,this.swayTarget=.65,this.swayUntil=e+4e3+this.random()*3e3}stop(){this.level=0,this.corr=0,this.locked=!1,this.lastBeatAt=Number.NEGATIVE_INFINITY}isLive(e){return e-this.lastBeatAt<900&&this.level>.015}beat(e,i){this.lastBeatAt=i;let n=ne(Number(e.level)||0,0,1),a=ne(Number(e.beat)||0,0,1);this.level+=(n-this.level)*.35;let f=Number(e.bpm);if(Number.isFinite(f)&&f>0&&(this.targetBpm=ne(f,$t,Qt)),a<=.22)return;let l=((this.phase+this.corr)%Math.PI+Math.PI)%Math.PI,d=l>Math.PI/2?l-Math.PI:l,c=0;this.locked?Math.abs(d)<.42*Math.PI?c=.32*(.6+.4*a):this.rejects>=3&&(c=.6):(c=.7,this.locked=!0),c>0?(this.corr-=d*c,this.rejects=0):this.rejects+=1}step(e,i,n){let a=ne(e,0,.1);i-this.lastBeatAt>2e3&&(this.locked=!1);let f=n&&this.isLive(i);this.bpm+=(this.targetBpm-this.bpm)*(1-Math.exp(-a*1.4));let l=this.corr*(1-Math.exp(-a*7));this.corr-=l,this.phase+=a*Math.PI*(this.bpm/60)+l,(this.phase>=de||this.phase<0)&&(this.phase=(this.phase%de+de)%de);let d=n?f?.6+.4*ne((this.level-.03)/.3,0,1):.82:0;this.amp+=(d-this.amp)*(1-Math.exp(-a*2.6)),!n&&this.amp<.001&&(this.amp=0),n&&i>=this.swayUntil&&(this.swayTarget=this.swayTarget>.7?.38:1,this.swayUntil=i+5e3+this.random()*4e3),this.swayMix+=(this.swayTarget-this.swayMix)*(1-Math.exp(-a*.9));let c=ne((this.bpm-75)/65,0,1),x=this.amp*Qe(.86,1,c),R=this.amp*this.swayMix;return this.pose.nod=wt(this.phase)*x,this.pose.follow=wt(this.phase-.42)*x,this.pose.sway=Math.cos(this.phase-.18)*R*Qe(.056,.034,c),this.pose.roll=-Math.cos(this.phase-.3)*R*Qe(.15,.09,c),this.pose}};var Zt=`#version 300 es
in vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,eo=`#version 300 es
precision highp float;

out vec4 outColor;

uniform vec2  uRes;
uniform float uTime;
uniform float uFlow;     // tiempo del humo interior: se acumula para no dar saltos al cambiar de estado
uniform float uEnergy;
uniform vec4  uMode;     // listening · thinking · speaking · error
uniform vec4  uBurst;    // origin xy · strength · age 0..1
uniform vec2  uLook;     // mirada suavizada -1..1
uniform float uBlink;    // 0 abierto .. 1 cerrado (hacia 0.15)
uniform float uTilt;     // leve inclinación de la cabeza, en radianes
uniform float uMouth;    // 0 cerrado (intacto) .. 1 boca frontal 3D abierta al arrastrar archivos
uniform vec4  uExpr;     // x: happy (^ ^) · y: curious/wide · z: focused/thinking · w: wince (> <)
uniform vec4  uExpr2;    // x: music vibe · y: winkRight (| ^ breve) · z: sleepy · w: joyBounce
uniform vec4  uExpr3;    // groove musical: x: cabeceo (0..1) · y: seguimiento del cuerpo · z: balanceo lateral · w: inclinación (rad)
uniform vec3  uDeep;
uniform vec3  uShade;
uniform vec3  uMid;      // Polo A (p. ej. violeta eléctrico #7A00CC)
uniform vec3  uLight;    // Puente cromático (magenta vivo)
uniform vec3  uIce;
uniform vec3  uHarmony;  // Polo B (p. ej. rojo escarlata #D1002E)
uniform sampler2D uParticles; // r: cobertura del polo A · g: del polo B

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Arco circular exacto (forma ^ para ojos felices y guiño) con puntas redondeadas.
float sdHappyArc(vec2 p, float ra, float rb, vec2 sc) {
  p.x = abs(p.x);
  return ((sc.y * p.x > sc.x * p.y) ? length(p - sc * ra) : abs(length(p) - ra)) - rb;
}

float sdSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h);
}

// Ojos > < para reacciones breves de error / «ups».
float sdWince(vec2 p, float dir) {
  vec2 q = vec2(p.x * dir, abs(p.y));
  return sdSegment(q, vec2(-0.068, 0.105), vec2(0.062, 0.0)) - 0.036;
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.60;
  for (int i = 0; i < 3; i++) {
    sum += amp * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + 1.7;
    amp *= 0.5;
  }
  return sum;
}

mat2 turn(float a) {
  return mat2(cos(a), -sin(a), sin(a), cos(a));
}

// Humo: ruido deformado por otro ruido, girando alrededor del centro.
float smoke(vec2 p, float t, float spin, float seed) {
  vec2 q = turn(spin + (1.0 - length(p)) * 0.9) * p * 1.8 + seed;
  vec2 warp = vec2(
    fbm(q + vec2(t * 0.31, -t * 0.22)),
    fbm(q + vec2(5.2 - t * 0.27, 1.3 + t * 0.35))
  );
  return fbm(q + (warp - 0.5) * 1.5);
}

// Banda suave alrededor de un arco de radio y ángulo dados.
float arc(vec2 p, float radius, float width, float angle, float span) {
  float d = (length(p) - radius) / width;
  vec2 dir = vec2(cos(angle), sin(angle));
  float along = acos(clamp(dot(normalize(p + 1e-5), dir), -1.0, 1.0)) / span;
  return exp(-d * d) * (1.0 - smoothstep(0.55, 1.0, along));
}

void main() {
  float minDim = min(uRes.x, uRes.y);
  vec2 uv = (2.0 * gl_FragCoord.xy - uRes) / max(minDim, 1.0);

  float listening = uMode.x;
  float thinking  = uMode.y;
  float speaking  = uMode.z;
  float fault     = uMode.w;
  float happy     = uExpr.x;
  float curious   = uExpr.y;
  float focused   = uExpr.z;
  float wince     = uExpr.w;
  float music     = uExpr2.x;
  float winkR     = uExpr2.y;
  float sleepy    = uExpr2.z;
  float joyBounce = uExpr2.w;
  float nodDip    = uExpr3.x;
  float nodFollow = uExpr3.y;
  float grooveX   = uExpr3.z;
  float grooveRoll = uExpr3.w;
  float activity  = clamp(
    max(max(listening * 0.55, thinking * 0.72), max(speaking * (0.45 + 0.55 * uEnergy), music * 0.45)),
    0.0,
    1.2
  );

  // Flotación suave y groove musical (cabeceo + balanceo lateral) calculado en un único reloj de fase (groove.ts):
  // sin doble conteo ni rebotes; el shader solo lo aplica.
  float swayX = grooveX * music;
  float musicNodBodyY = (-0.036 * nodFollow + 0.014) * music;
  float joyHopY = 0.036 * abs(sin(uTime * 10.5)) * joyBounce;
  float floatY = 0.009 * sin(uTime * 1.35) * (1.0 - max(fault, wince) * 0.7) * (1.0 - sleepy * 0.45) + musicNodBodyY + joyHopY;
  float shakeX = 0.015 * sin(uTime * 38.0) * max(fault, wince * 0.85) + swayX;
  float bounce = uBurst.z * 0.040 * cos(uBurst.w * 10.5) * exp(-uBurst.w * 3.8);
  float breath = 1.0 + 0.0045 * sin(uTime * 1.15) + 0.012 * speaking * uEnergy + 0.016 * listening + 0.008 * music * nodDip + bounce;

  float radiusScale = 0.82 * breath;
  vec2 p = (uv - vec2(shakeX, floatY)) / radiusScale;
  float r = length(p);

  float pixel = 1.5 / (max(minDim, 1.0) * 0.41);
  float mask = 1.0 - smoothstep(1.0 - pixel, 1.0, r);
  if (mask <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  float z = sqrt(max(1.0 - min(r * r, 1.0), 0.0));
  float t = uFlow;
  vec2 inner = p - uLook * 0.018;

  // ------------------ 1. Color vivo: partículas tras el vidrio ------------------
  vec2 drift = vec2(smoke(inner, t, t * 0.26, 2.0), smoke(inner, t, -t * 0.20, 9.0)) - 0.5;
  vec2 lens = (inner * (0.78 + 0.22 * z) + drift * 0.30) * 0.5 + 0.5;
  vec2 glow = textureLod(uParticles, lens, 2.2).rg * 0.40;
  glow += textureLod(uParticles, lens + vec2(0.045, 0.015), 3.0).rg * 0.15;
  glow += textureLod(uParticles, lens - vec2(0.045, 0.015), 3.0).rg * 0.15;
  glow += textureLod(uParticles, lens + vec2(-0.015, 0.045), 3.0).rg * 0.15;
  glow += textureLod(uParticles, lens - vec2(-0.015, 0.045), 3.0).rg * 0.15;

  float total = glow.r + glow.g;
  // 1 = polo B (carmesí, el dominante) · 0 = polo A (violeta).
  float balance = smoothstep(0.20, 0.80, glow.g / max(total, 0.001) + drift.x * 0.55);
  vec3 poleA = mix(uMid, uHarmony, 0.34);
  vec3 color = mix(poleA, uHarmony, balance) * 0.93;
  color *= 0.91 + 0.12 * smoothstep(0.1, 0.55, total) + 0.10 * activity;

  // ------------------ 2. Humo alrededor del borde ------------------
  float rim = smoothstep(0.38, 0.92, r);
  float dark = smoke(inner, t, t * 0.34, 0.0);
  float wisp = smoke(inner, t * 1.15, -t * 0.27, 4.0);
  color = mix(color, mix(uMid, uHarmony, 0.14), rim * smoothstep(0.40, 0.80, wisp) * 0.72);
  color = mix(color, mix(uDeep, uHarmony, 0.16), rim * smoothstep(0.38, 0.76, dark) * 0.86);

  // Sombras de volumen fijas de la escena: arriba, derecha y abajo.
  float shade =
    arc(p, 0.93, 0.13, 1.60, 1.05) * 0.75 +
    arc(p, 0.90, 0.11, 0.18, 0.95) * 0.55 +
    arc(p, 0.95, 0.09, -1.65, 0.85) * 0.80;
  color = mix(color, uDeep, clamp(shade * (0.55 + 0.9 * dark), 0.0, 0.88));

  color = mix(color, vec3(0.76, 0.05, 0.10) * (0.35 + 0.65 * z), fault * 0.82);

  // ------------------ 3. Ojos expresivos y su halo ------------------
  // Inclinación lateral suave + asentimiento 3D en perspectiva (ojos bajan y se comprimen apenas al bajar la cabeza).
  float totalTilt = uTilt + grooveRoll * music;
  float nodPitchY = (-0.125 * nodDip + 0.035) * music;
  vec2 gaze = uLook * 0.21 + vec2(0.015, 0.058 + nodPitchY + uMouth * 0.25 - sleepy * 0.035 + joyHopY * 0.35);
  vec2 eyeSpace = p - gaze;
  eyeSpace = mat2(cos(totalTilt), -sin(totalTilt), sin(totalTilt), cos(totalTilt)) * eyeSpace;
  eyeSpace.x *= 1.0 + 0.15 * uLook.x * uLook.x;
  eyeSpace.y *= 1.0 + 0.12 * uLook.y * uLook.y + 0.08 * nodDip * music - 0.035 * uLook.y * eyeSpace.x * eyeSpace.x;

  float speakBounce = 1.0 + 0.07 * speaking * uEnergy * sin(uTime * 15.0);
  float musicPulse = 1.0 - 0.05 * music * nodDip;
  float stateOpen = (1.0 + 0.08 * listening + 0.06 * curious - 0.18 * thinking - 0.22 * fault) * speakBounce * musicPulse;
  stateOpen = mix(stateOpen, 0.24, sleepy);
  float openFactor = mix(stateOpen, 0.15, clamp(uBlink, 0.0, 1.0));

  // Al pasar de barra (| |) a arco feliz (^ ^) o guiño, primero acorta suavemente la barra a óvalo
  // para evitar cualquier pico triangular («paraguas») a mitad del morph.
  float happyL = clamp(happy, 0.0, 1.0);
  float happyR = clamp(max(happy, winkR), 0.0, 1.0);

  float halfW = 0.068 + 0.018 * curious + 0.012 * sleepy;
  float halfHLeft = max(0.016, 0.224 * openFactor * (1.0 - 0.18 * focused) * mix(1.0, 0.32, smoothstep(0.0, 0.75, happyL)));
  float halfHRight = max(0.016, 0.224 * openFactor * (1.0 + 0.07 * curious + 0.06 * focused) * mix(1.0, 0.32, smoothstep(0.0, 0.75, happyR)));
  float eyeOffset = 0.255;
  float wLeft = (halfW + 0.024 * happyL) * (1.0 - 0.05 * uLook.x);
  float wRight = (halfW + 0.024 * happyR) * (1.0 + 0.05 * uLook.x);
  float rLeft = min(0.056 + 0.022 * curious + 0.024 * happyL, min(wLeft, halfHLeft));
  float rRight = min(0.056 + 0.022 * curious + 0.024 * happyR, min(wRight, halfHRight));

  vec2 epL = eyeSpace - vec2(-eyeOffset, -0.012 * focused);
  vec2 epR = eyeSpace - vec2(eyeOffset, 0.020 * curious + 0.012 * focused);

  float dLeft = sdRoundBox(epL, vec2(wLeft, halfHLeft), rLeft);
  float dRight = sdRoundBox(epR, vec2(wRight, halfHRight), rRight);

  // Morph simétrico hacia arcos felices (^ ^) o guiño relámpago puntual (| ^), conservando el parpadeo natural.
  if (happyL > 0.001 || happyR > 0.001) {
    float arcStroke = mix(0.042, 0.024, clamp(uBlink, 0.0, 1.0));
    vec2 arcSc = vec2(0.867, 0.498); // ~60° por lado: arco limpio y separado
    vec2 squash = vec2(1.0, 1.0 + 0.55 * clamp(uBlink, 0.0, 1.0));
    if (happyL > 0.001) {
      float dHappyL = sdHappyArc((epL - vec2(0.0, -0.088)) * squash, 0.135, arcStroke, arcSc);
      dLeft = mix(dLeft, dHappyL, smoothstep(0.12, 1.0, happyL));
    }
    if (happyR > 0.001) {
      float dHappyR = sdHappyArc((epR - vec2(0.0, -0.088)) * squash, 0.135, arcStroke, arcSc);
      dRight = mix(dRight, dHappyR, smoothstep(0.12, 1.0, happyR));
    }
  }

  // Morph suave hacia > < en errores / «ups».
  if (wince > 0.001) {
    dLeft = mix(dLeft, sdWince(epL, 1.0), wince);
    dRight = mix(dRight, sdWince(epR, -1.0), wince);
  }

  float dEyes = min(dLeft, dRight);
  float eyeAlpha = 1.0 - smoothstep(-pixel * 0.85, pixel * 0.85, dEyes);

  float halo = exp(-pow(max(dEyes, 0.0) / 0.100, 1.3));
  vec3 haloCol = mix(color, vec3(1.0, 0.90, 0.95), 0.74);
  color = mix(color, haloCol, halo * (0.62 + 0.18 * activity + 0.15 * max(happy, music * 0.7)) * (1.0 - 0.4 * uBlink));

  if (uBurst.z > 0.001) {
    float bDist = length(p - uBurst.xy);
    float wave = exp(-pow((bDist - uBurst.w * 1.25) * 9.0, 2.0)) * (1.0 - uBurst.w);
    float flash = exp(-bDist * bDist * 5.5) * (1.0 - uBurst.w);
    color += mix(uIce, vec3(1.0), 0.5) * (wave * 0.65 + flash * 0.45) * uBurst.z;
  }

  color = mix(color, vec3(0.940, 0.940, 0.942), eyeAlpha);

  // ------------------ 4. Cristal exterior ------------------
  vec2 rp = p - uLook * 0.022;
  float glassMask = 1.0 - eyeAlpha;
  vec3 milk = mix(vec3(0.66, 0.60, 0.66), uIce, 0.18);

  // Corona translúcida: se ve el color de dentro a través de un gris cristalino.
  float shell = smoothstep(0.855, 0.915, r);
  vec3 shellCol = mix(color * 0.42, vec3(0.46, 0.41, 0.46), 0.46);
  float shellShade = arc(rp, 0.96, 0.12, 1.45, 1.1) + arc(rp, 0.96, 0.10, 0.25, 0.9)
    + arc(rp, 0.97, 0.10, -1.75, 0.8);
  shellCol *= 1.0 - 0.62 * clamp(shellShade, 0.0, 1.0);
  color = mix(color, shellCol, shell * 0.88);

  // Destellos finos de la corona.
  color = mix(color, milk, arc(rp, 0.865, 0.052, 2.45, 0.72) * 0.50 * glassMask);
  color = mix(color, milk, arc(rp, 0.900, 0.055, -0.95, 0.80) * 0.52 * glassMask);
  color = mix(color, milk, arc(rp, 0.965, 0.045, 3.05, 0.75) * 0.34);
  color = mix(color, milk, arc(rp, 0.965, 0.045, -0.80, 0.60) * 0.30);

  // Reflejo grande arriba a la derecha, con borde izquierdo en S.
  float wavy = 0.006 * sin(uTime * 0.7);
  float edgeX = 0.10 + 0.18 * smoothstep(0.76, 0.46, rp.y) - 0.07 * smoothstep(0.46, 0.08, rp.y) + wavy;
  float highlight =
    smoothstep(-0.008, 0.014, rp.x - edgeX) *
    (1.0 - smoothstep(0.80, 0.875, length(rp))) *
    smoothstep(-0.12, 0.46, rp.y);
  float hiGrad = 0.36 + 0.36 * smoothstep(0.05, 0.75, rp.y);
  color = mix(color, mix(color, milk, 0.78), highlight * hiGrad * glassMask);

  // Lámina inferior izquierda.
  float sheetX = -0.15 - 0.68 * smoothstep(-0.88, -0.06, rp.y)
    + 0.035 * sin(rp.y * 11.0) + wavy;
  float sheetTop = -0.17 + 0.60 * (rp.x + 0.99);
  float sheet =
    smoothstep(0.010, -0.010, rp.x - sheetX) *
    smoothstep(0.012, -0.012, rp.y - sheetTop);
  color = mix(color, milk, sheet * (0.07 + 0.22 * smoothstep(0.62, 0.98, r)) * glassMask);

  color *= 1.0 - 0.22 * smoothstep(0.975, 1.0, r);

  // ------------------ 5. Boca frontal 3D (al arrastrar archivos hacia el orbe) ------------------
  if (uMouth > 0.001) {
    float mouthY = -0.14;
    float mouthRx = 0.90;
    float mx = clamp(p.x / mouthRx, -1.0, 1.0);
    float chord = sqrt(max(0.0, 1.0 - mx * mx));
    float openAmt = smoothstep(0.0, 1.0, uMouth);
    float yTop = mouthY + (0.010 + openAmt * 0.34) * chord;
    float yBot = mouthY - (0.010 + openAmt * 0.44) * chord;

    float inX = 1.0 - smoothstep(mouthRx - pixel * 1.6, mouthRx + pixel * 0.6, abs(p.x));
    float belowTop = 1.0 - smoothstep(yTop - pixel * 1.25, yTop + pixel * 1.25, p.y);
    float aboveBot = smoothstep(yBot - pixel * 1.25, yBot + pixel * 1.25, p.y);
    float mouthMask = inX * belowTop * aboveBot * smoothstep(0.0, 0.06, uMouth);

    // Bisel luminoso 3D en el contorno de ambas mandíbulas (labio superior e inferior).
    float dTop = abs(p.y - yTop);
    float dBot = abs(p.y - yBot);
    float lipRim = (exp(-pow(dTop / max(pixel * 2.1, 0.022), 2.0)) * 0.85
      + exp(-pow(dBot / max(pixel * 2.1, 0.022), 2.0)) * 0.65)
      * inX * smoothstep(0.04, 0.25, chord) * openAmt;
    color += mix(uIce, uLight, 0.38) * lipRim * 0.42 * (1.0 - mouthMask * 0.6);

    // Interior volumétrico de la cavidad bucal: paladar oscuro, piso con rebote y vórtice de succión.
    if (mouthMask > 0.001) {
      vec2 cav = vec2(p.x / max(mouthRx, 0.01), (p.y - mouthY) / max(0.08, openAmt * 0.42 * max(chord, 0.25)));
      float cavR = length(cav);
      // Paladar superior más oscuro y mandíbula inferior con leve rebote luminoso (profundidad 3D frontal).
      float floorBounce = smoothstep(0.08, -0.75, cav.y) * 0.22;
      float backCrease = exp(-pow((p.y - mouthY) / max(0.032, openAmt * 0.045), 2.0)) * 0.45;
      vec3 cavityCol = mix(uDeep * 0.14, vec3(0.025, 0.018, 0.038), 0.72);
      cavityCol += mix(uMid, uHarmony, 0.5) * floorBounce * (1.0 - cavR * 0.55);
      cavityCol *= 1.0 - backCrease;

      // Vórtice de succión suave hacia el fondo de la boca.
      float pull = 0.5 + 0.5 * sin(cavR * 13.0 - uTime * 8.5);
      float vortex = exp(-cavR * cavR * 2.6) * (0.28 + 0.26 * pull) * openAmt;
      cavityCol += mix(uLight, uIce, 0.45) * vortex * 0.65;

      color = mix(color, cavityCol, mouthMask);
    }
  }

  color += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  outColor = vec4(clamp(color, 0.0, 1.0) * mask, mask);
}`,to=`#version 300 es
in vec4 aParticle; // x · y · diámetro · opacidad
in float aPole;
uniform float uScale;
out float vAlpha;
out float vPole;
void main() {
  gl_Position = vec4(aParticle.xy, 0.0, 1.0);
  gl_PointSize = aParticle.z * uScale;
  vAlpha = aParticle.w;
  vPole = aPole;
}`,oo=`#version 300 es
precision mediump float;
in float vAlpha;
in float vPole;
out vec4 outColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float ring = exp(-pow((d - 0.62) / 0.17, 2.0)) * (1.0 - smoothstep(0.85, 1.0, d));
  float a = ring * vAlpha;
  outColor = vec4(a * (1.0 - vPole), a * vPole, 0.0, 1.0);
}`,Rt=500,et=.5,Ie=Rt*et,ge=128,ve=5,ro=r=>r<=0?0:r>=1?1:r<.5?Math.pow(2,20*r-10)/2:1-Math.pow(2,10-20*r)/2;function ao(){let r=[],e=new Float32Array(Ie*ve),i=0,n=0,a=0,f=()=>{let l=Math.random()*2-1,d=Math.random()*Math.PI*2,c=Math.sqrt(1-l*l)*.82,x=Math.cos(d)*c,R=Math.sin(d)*c,G=.66+.42*Math.sin(x*2.3+i*.9)*Math.cos(R*2.1-i*.7)+.14*Math.sin(i*.55);r[a]={x,y:R,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,age:0,pole:Math.random()<G?1:0},a=(a+1)%Ie};return{data:e,step(l){for(i+=l,n+=l*Rt;n>=1;n-=1)f();for(let d=0;d<Ie;d+=1){let c=r[d],x=d*ve;if(c&&(c.age+=l),!c||c.age>=et){e.fill(0,x,x+ve);continue}let R=Math.sin(c.y*4.1+i*1.7)+.5*Math.sin(c.x*7.3-i*2.3),G=Math.cos(c.x*3.7-i*1.4)+.5*Math.cos(c.y*6.9+i*2.1);c.vx+=R*.923*l,c.vy+=(G*.923-2.974*.32)*l,c.x+=c.vx*l,c.y+=c.vy*l;let q=c.age/et;e[x]=c.x,e[x+1]=c.y,e[x+2]=(.34+.62*ro(q))*(ge/2),e[x+3]=(c.pole?.575:.625)*.11*Math.sin(Math.PI*q),e[x+4]=c.pole}}}}var io={idle:0,listening:1,thinking:2,speaking:3,interrupted:0,error:4},tt=276,Et=.96;function T(r){let e=Number(r);return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}function Ze(r,e,i){let n=i;return n<0&&(n+=1),n>1&&(n-=1),n<1/6?r+(e-r)*6*n:n<1/2?e:n<2/3?r+(e-r)*(2/3-n)*6:r}function se(r,e,i){let n=((Number(r)||0)%360+360)%360/360,a=T(e),f=T(i);if(a===0)return[f,f,f];let l=f<.5?f*(1+a):f+a-f*a,d=2*f-l;return[Ze(d,l,n+1/3),Ze(d,l,n),Ze(d,l,n-1/3)]}function Tt(r){let e=((Number(r)||0)+36e4)%360;return e>305||e<65?-42:68}function ot(r,e){let i=T(e),n=((Number(r)||0)+36e4)%360;if(i<.02)return[[.03,.032,.038],[.09,.095,.11],[.18,.19,.22],[.34,.36,.4],[.78,.8,.84]];let a=Tt(n),f=(n+a*.48+360)%360;return[se(n,i*.92,.04),se(n,i*.96,.13),se(n,Math.min(1,i*1.04),.4),se(f,Math.min(1,i*1.02),.45),se((n+14)%360,i*.55,.88)]}function _e(r,e){let i=T(e);if(i<.02)return[.36,.38,.43];let n=((Number(r)||0)+36e4)%360,a=(n+Tt(n)+360)%360;return se(a,Math.min(1,i*1.04),.41)}function At(r){return"#"+r.map(e=>Math.round(T(e)*255).toString(16).padStart(2,"0")).join("")}function no(r){let e=T(r[0]),i=T(r[1]),n=T(r[2]),a=Math.max(e,i,n),f=Math.min(e,i,n),l=(a+f)/2,d=a-f;if(d===0)return{hue:tt,saturation:0};let c=l>.5?d/(2-a-f):d/(a+f),x=0;return a===e?x=(i-n)/d+(i<n?6:0):a===i?x=(n-e)/d+2:x=(e-i)/d+4,{hue:x*60,saturation:c*100}}var be=ot(tt,Et),so=_e(tt,Et);function Ue(r,e,i){let n=r.createShader(e);if(!n)throw new Error("No se pudo crear el shader WebGL2.");if(r.shaderSource(n,i),r.compileShader(n),!r.getShaderParameter(n,r.COMPILE_STATUS)){let a=r.getShaderInfoLog(n);throw r.deleteShader(n),new Error(a||"No se pudo compilar el shader del orbe.")}return n}function Lt(r){if(!r)return null;let e=r.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance"});if(!e)return null;let i=Ue(e,e.VERTEX_SHADER,Zt),n=Ue(e,e.FRAGMENT_SHADER,eo),a=e.createProgram();if(!a)throw new Error("No se pudo crear el programa WebGL2.");if(e.attachShader(a,i),e.attachShader(a,n),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(a)||"No se pudo enlazar el orbe.");e.deleteShader(i),e.deleteShader(n);let f=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let l={pos:e.getAttribLocation(a,"aPos"),res:e.getUniformLocation(a,"uRes"),time:e.getUniformLocation(a,"uTime"),flow:e.getUniformLocation(a,"uFlow"),energy:e.getUniformLocation(a,"uEnergy"),mode:e.getUniformLocation(a,"uMode"),burst:e.getUniformLocation(a,"uBurst"),look:e.getUniformLocation(a,"uLook"),blink:e.getUniformLocation(a,"uBlink"),tilt:e.getUniformLocation(a,"uTilt"),mouth:e.getUniformLocation(a,"uMouth"),expr:e.getUniformLocation(a,"uExpr"),expr2:e.getUniformLocation(a,"uExpr2"),expr3:e.getUniformLocation(a,"uExpr3"),deep:e.getUniformLocation(a,"uDeep"),shade:e.getUniformLocation(a,"uShade"),mid:e.getUniformLocation(a,"uMid"),light:e.getUniformLocation(a,"uLight"),ice:e.getUniformLocation(a,"uIce"),harmony:e.getUniformLocation(a,"uHarmony")},d=e.createVertexArray();e.bindVertexArray(d),e.bindBuffer(e.ARRAY_BUFFER,f),e.enableVertexAttribArray(l.pos),e.vertexAttribPointer(l.pos,2,e.FLOAT,!1,0,0),e.enable(e.BLEND);let c=e.createProgram();if(!c)throw new Error("No se pudo crear el programa de partículas.");let x=[Ue(e,e.VERTEX_SHADER,to),Ue(e,e.FRAGMENT_SHADER,oo)];if(x.forEach(t=>e.attachShader(c,t)),e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(c)||"No se pudieron enlazar las partículas.");x.forEach(t=>e.deleteShader(t));let R=ao(),G=e.createVertexArray(),q=e.createBuffer();e.bindVertexArray(G),e.bindBuffer(e.ARRAY_BUFFER,q),e.bufferData(e.ARRAY_BUFFER,R.data.byteLength,e.DYNAMIC_DRAW);let rt=e.getAttribLocation(c,"aParticle"),at=e.getAttribLocation(c,"aPole");e.enableVertexAttribArray(rt),e.vertexAttribPointer(rt,4,e.FLOAT,!1,ve*4,0),e.enableVertexAttribArray(at),e.vertexAttribPointer(at,1,e.FLOAT,!1,ve*4,16);let xe=e.createTexture();e.bindTexture(e.TEXTURE_2D,xe),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,ge,ge,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D);let Ne=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,Ne),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,xe,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(a),e.uniform1i(e.getUniformLocation(a,"uParticles"),0);let Pt=e.getUniformLocation(c,"uScale"),_=0,N=0,V=0,Bt=!0,it=0,W=!1,kt=()=>{e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,Ne),e.viewport(0,0,ge,ge),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(c),e.uniform1f(Pt,1),e.bindVertexArray(G),e.bindBuffer(e.ARRAY_BUFFER,q),e.bufferSubData(e.ARRAY_BUFFER,0,R.data),e.blendFunc(e.ONE,e.ONE),e.drawArrays(e.POINTS,0,Ie),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,xe),e.generateMipmap(e.TEXTURE_2D),e.viewport(0,0,_,N)};for(let t=0;t<40;t+=1)R.step(1/60);let K=0,nt=0,le=0,ce=0,ue=0,me=0,p=0,A=[0,0,0,0],st=[0,0,0,0],ye=()=>r.clientWidth>0&&r.clientWidth<=120,J=0,$=0,O=0,Q=0,Z=!1,Me=!1,Ce=0,F=0,C=0,lt=0,ct=0,De=0,g=0,H=0,D=0,we=0,ut=0,X=!0,mt=0,Re=0,Y=!1,z=!1,Ee="happy",Oe=0,he=new Se,L=performance.now(),ee=0,B=0,k=0,pe=0,S=0,E=[0,0,0,0],w=[0,0,0,0],P=[0,0,0,0],He=(t,o=!1)=>{if(o||Ee==="bright"){Ee="happy",Oe=t+5e3+Math.random()*3200;return}Ee="bright",Oe=t+2300+Math.random()*1100},U=0,j=null,Xe=0,Te=-1,ht=0,pt=0,te=1,oe=0,Ft=900,M=[[...be[0]],[...be[1]],[...be[2]],[...be[3]],[...be[4]]],Ae=[...so],fe=()=>{let t=Math.min(window.devicePixelRatio||1,2),o=Math.max(1,Math.round(r.clientWidth*t)),s=Math.max(1,Math.round(r.clientHeight*t));o===_&&s===N||(_=o,N=s,r.width=_,r.height=N,e.viewport(0,0,_,N))},ft=typeof ResizeObserver<"u"?new ResizeObserver(fe):null;ft?.observe(r);let Le=(t=!0)=>{j={start:performance.now(),double:t&&Math.random()<.16}},dt=()=>{if(window.clearTimeout(Xe),W)return;let t=1500+Math.pow(Math.random(),1.7)*4300;Xe=window.setTimeout(()=>{!W&&Bt&&Le(!0),dt()},t)};dt();let bt=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,St=t=>{if(!j){U=0;return}let o=100,s=200,b=90,u=t-j.start;if(u<s){let m=u<o?u/o:1-(u-o)/o;U=bt(Math.max(0,Math.min(1,m)));return}if(j.double){let m=s+b,y=m+s;if(u<m){U=0;return}if(u<y){let v=u-m,qe=v<o?v/o:1-(v-o)/o;U=bt(Math.max(0,Math.min(1,qe)));return}}U=0,j=null},gt=t=>{if(Me)return;let o=r.getBoundingClientRect();if(o.width<=0||o.height<=0)return;let s=o.left+o.width*.5,b=o.top+o.height*.5,u=Math.max(1,Math.min(o.width,o.height)*.65),m=(t.clientX-s)/u,y=-(t.clientY-b)/u,v=Math.hypot(m,y);v>1&&(m/=v,y/=v),O=m,Q=y,Z=!0,L=performance.now()},Pe=()=>{Me||(Z=!1,O=0,Q=0)},Ut=(t,o)=>{let s=r.getBoundingClientRect();if(s.width<=0||s.height<=0)return;let b=t-(s.left+s.width*.5),u=o-(s.top+s.height*.5),m=Math.hypot(b,u),y=Math.max(700,Math.min(s.width,s.height)*1.8),v=m>0?Math.min(1,Math.sqrt(m/y))/m:0;O=Math.max(-1,Math.min(1,b*v*(ye()?1.55:1))),Q=Math.max(-1,Math.min(1,-u*v*(ye()?1.55:1))),Me=!0,Z=!0,Ce=performance.now(),L=Ce};window.addEventListener("pointermove",gt,{passive:!0}),window.addEventListener("blur",Pe),document.addEventListener("mouseleave",Pe);let I=(t,o)=>{let s=r.getBoundingClientRect(),b=Math.min(s.width,s.height);if(b<=0)return!1;let u=((t-s.left)*2-s.width)/b/.82,m=-(((o-s.top)*2-s.height)/b/.82);return u*u+m*m>1.05?!1:(ht=Math.max(-.9,Math.min(.9,u)),pt=Math.max(-.9,Math.min(.9,m)),Te=performance.now(),Le(!1),!0)},Ye=r.parentElement?.querySelector(".orb-hit")??null,vt=t=>{if(L=performance.now(),B=Math.max(B,L+360),t.detail===0){let o=r.getBoundingClientRect();I(o.left+o.width/2,o.top+o.height/2);return}I(t.clientX,t.clientY),Ye?.blur()};Ye?.addEventListener("click",vt);let ze=()=>{kt(),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(a),e.bindVertexArray(d),e.uniform2f(l.res,_,N),e.uniform1f(l.time,K),e.uniform1f(l.flow,nt),e.uniform1f(l.energy,ce),e.uniform4f(l.mode,A[0],A[1],A[2],A[3]),e.uniform4f(l.burst,ht,pt,oe,te),e.uniform2f(l.look,J,$),e.uniform1f(l.blink,U),e.uniform1f(l.tilt,De),e.uniform1f(l.mouth,H),e.uniform4f(l.expr,E[0],E[1],E[2],E[3]),e.uniform4f(l.expr2,w[0],w[1],w[2],w[3]),e.uniform4f(l.expr3,P[0],P[1],P[2],P[3]),e.uniform3f(l.deep,M[0][0],M[0][1],M[0][2]),e.uniform3f(l.shade,M[1][0],M[1][1],M[1][2]),e.uniform3f(l.mid,M[2][0],M[2][1],M[2][2]),e.uniform3f(l.light,M[3][0],M[3][1],M[3][2]),e.uniform3f(l.ice,M[4][0],M[4][1],M[4][2]),e.uniform3f(l.harmony,Ae[0],Ae[1],Ae[2]),e.drawArrays(e.TRIANGLES,0,3)},xt=t=>{if(W)return;V=requestAnimationFrame(xt),it=t,le||(le=t);let o=Math.min(.1,Math.max(0,(t-le)/1e3));le=t,fe();let s=1;K+=o*s,nt+=o*(1+.45*A[0]+.8*A[2]*(.5+ce)+.2*A[1]+.28*w[0]),me+=o*(1.2+(p===3?2.8:0)+(p===1?1.5:.25)),p===3?ue=.55+.28*Math.abs(Math.sin(me*2.1))+.14*Math.abs(Math.sin(me*5.3+1.7)):p===1?ue=.36+.12*Math.abs(Math.sin(me*1.8)):p===2?ue=.2+.08*Math.abs(Math.sin(me*.9)):ue=.06,ce+=(ue-ce)*Math.min(1,o*5.5);let b=D>.5?.84+.16*Math.sin(K*6.4):0,u=D>.5?12:24;H+=(b-H)*Math.min(1,o*u),D===0&&H<.002&&(H=0);for(let h=0;h<4;h+=1)A[h]+=(st[h]-A[h])*Math.min(1,o*5.4);let m=p!==0||D>.5||H>.08,y=Y&&!m?1:0;y>.5&&t>=Oe&&He(t,!1);let v=y>.5,qe=v&&Ee==="happy",Be=he.step(o,t,v),Ve=!m&&(t<ee||qe)?1:0,_t=!m&&Ve<.5&&t<B?1:0,Nt=(p===1||!m&&t<k)&&Ve<.5?1:0,Ct=p===2?1:0,Dt=p===4||t<pe?1:0,ke=p===0&&!Y&&!z&&D===0&&t-L>45e3&&t>=ee&&t>=B&&t>=k?1:0,Ot=t<S?1:0,We=[Ve,Nt,Ct,Dt],Ke=[y,_t,ke,Ot];for(let h=0;h<4;h+=1){let zt=We[h]>E[h]?9.5:6.2,jt=Ke[h]>w[h]?h===2?1.8:8.5:h===2?10:5.2;E[h]+=(We[h]-E[h])*(1-Math.exp(-o*zt)),w[h]+=(Ke[h]-w[h])*(1-Math.exp(-o*jt)),We[h]===0&&E[h]<.002&&(E[h]=0),Ke[h]===0&&w[h]<.002&&(w[h]=0)}P[0]=Be.nod,P[1]=Be.follow,P[2]=Be.sway,P[3]=Be.roll;let ae=O,ie=Q,yt=Me&&t-Ce>2500,Je=!Z||yt;if(t>=mt&&(X=p===0&&!X,mt=t+(X?7e3+Math.random()*9e3:6e3+Math.random()*8e3),X&&(F=C=0,g=0)),p!==0&&(X=!1),Re+=((X?1:0)-Re)*(1-Math.exp(-o*.9)),Je&&p!==2&&!X&&y<.5&&ke<.5&&!z&&t>=lt){let h=ye()?1.5:1;F=(Math.random()*2-1)*.6*h,C=(Math.random()*2-1)*.34*h,ct=t+260,lt=t+1100+Math.random()*2900,g=F*.3+(Math.random()*2-1)*.03,Math.hypot(F,C)>.4&&Math.random()<.4&&!j&&Le(!1)}Je?p===1?g=.09:p===2?g=.11:y>.5?(F=C=0,g=0):z?(F=C=0,g=.025):ke>.5&&(F=C=0,g=.04):(F=C=0,g=-O*.035),Je&&p!==2&&(y>.5?(ae=0,ie=.05):z?(ae=Math.sin(K*.45)*.06,ie=.03):ke>.5?(ae=0,ie=-.1):(ae=F,ie=C)),De+=(g-De)*(1-Math.exp(-o*2.2));let Ht=p===2||p===3?2.4:p===1?1.8:y>.5?2.1:1.1-.4*Re;ut+=o*Ht;let Xt=p===0?y>.5?.006:.022-.01*Re:.03,Yt=1+Math.sin(ut)*Xt;r.style.transform=`scale(${Yt.toFixed(4)})`,(!Z||yt)&&p===2&&(ae=Math.sin(K*1.45)*.24,ie=Math.cos(K*1.1)*.1+.16);let Mt=1-Math.exp(-o*(t<ct?22:Z?ye()?30:20:5));J+=(ae-J)*Mt,$+=(ie-$)*Mt,St(t),Te>=0&&(te=Math.min(1,(t-Te)/Ft),oe=Math.min(1,te/.08)*Math.pow(1-te,1.35),te>=1&&(Te=-1,te=1,oe=0)),R.step(Math.min(o,1/30)*s*(1+.35*A[0]+.55*A[2]*(.5+ce))),ze()},je=()=>{V||W||(le=0,V=requestAnimationFrame(xt))},Ge=()=>{cancelAnimationFrame(V),V=0},re=()=>{document.hidden||(Ge(),je())};document.addEventListener("visibilitychange",re),window.addEventListener("focus",re),window.addEventListener("pageshow",re);let It=window.setInterval(()=>{W||document.hidden||(!V||performance.now()-it>1500)&&(Ge(),je())},1e3);return fe(),je(),{lookAt:Ut,setState(t){let o=p;p=io[t]??0,(p!==0||o!==0)&&(L=performance.now()),p===4&&(pe=Math.max(pe,performance.now()+1300)),st=[p===1?1:0,p===2?1:0,p===3?1:0,p===4?1:0]},setColors(t,o){if(!Array.isArray(t)||t.length<5)return;for(let u=0;u<5;u+=1){let m=t[u];M[u][0]=T(m[0]),M[u][1]=T(m[1]),M[u][2]=T(m[2])}let s=Number(o?.hue),b=Number(o?.saturation);if(!Number.isFinite(s)||!Number.isFinite(b)){let u=no(M[2]);Number.isFinite(s)||(s=u.hue),Number.isFinite(b)||(b=u.saturation)}Ae=_e(s,T(b/100))},setMouth(t){window.clearTimeout(we),we=0,D=t?1:0,L=performance.now(),t&&(O=0,Q=.06),g=0},swallow(){window.clearTimeout(we);let t=()=>{let o=performance.now();L=o,D=0,g=.07,ee=Math.max(ee,o+1500),S=Math.max(S,o+540);let s=r.getBoundingClientRect();s.width>0&&s.height>0&&I(s.left+s.width*.5,s.top+s.height*.58)};H<.35?(D=1,we=window.setTimeout(t,185)):t()},setMusicPlaying(t){if(t&&!Y){let o=performance.now();L=o,z=!1,he.start(o),He(o,!0),S=Math.max(S,o+460)}t||he.stop(),Y=t},setAudioBeat(t){Y&&he.beat(t,performance.now())},setWatchingVideo(t){t&&!z&&(L=performance.now()),z=t,t&&(Y=!1)},react(t){let o=performance.now();L=o;let s=r.getBoundingClientRect(),b=s.left+s.width*.5,u=s.top+s.height*.5;t==="wake"?(O=0,Q=.08,g=.06,k=Math.max(k,o+1e3),s.width>0&&I(b,u)):t==="happy"?(g=(Math.random()<.5?-1:1)*.12,ee=Math.max(ee,o+1700),S=Math.max(S,o+620),s.width>0&&I(b,u-s.height*.08)):t==="wink"?(g=.06,B=Math.max(B,o+380)):t==="curious"?(g=.13,k=Math.max(k,o+1500)):t==="video"?(g=.09,k=Math.max(k,o+1150)):t==="nudge"?(g=.12,k=Math.max(k,o+1500),j={start:o,double:!0},s.width>0&&I(b,u)):t==="music"?(g=(g>=0?-1:1)*.08,he.start(o),He(o,!0),S=Math.max(S,o+560),s.width>0&&I(b,u-s.height*.06)):t==="track_end"?(Y=!1,g=.04,B=Math.max(B,o+360),Le(!1)):t==="click"?(B=Math.max(B,o+360),s.width>0&&I(b,u)):t==="error"&&(g=-.1,pe=Math.max(pe,o+1350))},snapshot(){return fe(),ze(),r.toDataURL("image/png")},portrait(t=128){fe();let o=[J,$,U,oe],s=[...E],b=[...w],u=[...P];J=$=U=oe=0,E.fill(0),w.fill(0),P.fill(0),ze();let m=Math.min(_,N)*.832,y=document.createElement("canvas");y.width=y.height=t,y.getContext("2d")?.drawImage(r,(_-m)/2,(N-m)/2,m,m,0,0,t,t),[J,$,U,oe]=o;for(let v=0;v<4;v+=1)E[v]=s[v],w[v]=b[v],P[v]=u[v];return y.toDataURL("image/png")},burst(t,o){return I(t,o)},destroy(){W=!0,Ge(),window.clearTimeout(Xe),ft?.disconnect(),Ye?.removeEventListener("click",vt),window.removeEventListener("pointermove",gt),window.removeEventListener("blur",Pe),document.removeEventListener("mouseleave",Pe),document.removeEventListener("visibilitychange",re),window.removeEventListener("focus",re),window.removeEventListener("pageshow",re),window.clearInterval(It),e.deleteBuffer(f),e.deleteBuffer(q),e.deleteFramebuffer(Ne),e.deleteTexture(xe),e.deleteProgram(c),e.deleteProgram(a),e.getExtension("WEBGL_lose_context")?.loseContext()}}}window.NovixOrb={create:Lt,palette:ot,harmony:_e,toHex:At};return Jt(lo);})();
