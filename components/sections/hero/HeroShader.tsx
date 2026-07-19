"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* ============================================================= */
/*  HeroShader — fondo shader ambiental (design.md §11, capa 2).   */
/*  Humo/energía lenta sobre carbón + barridos tenues rojo/azul    */
/*  (franjas bandera), baja intensidad. Nunca compite con texto.   */
/*  Carga lazy, fuera del path de LCP.                             */
/* ============================================================= */

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uRes;

  // hash + value noise + fbm (barato)
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    float a = hash(i), b = hash(i + vec2(1.0,0.0));
    float c = hash(i + vec2(0.0,1.0)), d = hash(i + vec2(1.0,1.0));
    vec2 u = f*f*(3.0-2.0*f);
    return mix(a,b,u.x) + (c-a)*u.y*(1.0-u.x) + (d-b)*u.x*u.y;
  }
  float fbm(vec2 p){
    float v = 0.0, a = 0.5;
    for(int i=0;i<5;i++){ v += a*noise(p); p *= 2.02; a *= 0.5; }
    return v;
  }

  void main(){
    vec2 uv = vUv;
    float agp = uRes.x / max(uRes.y, 1.0);
    vec2 p = uv; p.x *= agp;

    float t = uTime * 0.035;
    // humo lento (aliento del dragón)
    vec2 q = vec2(fbm(p*1.6 + vec2(t, -t*0.6)), fbm(p*1.6 + vec2(-t*0.7, t)));
    float smoke = fbm(p*2.2 + q*1.4 + vec2(0.0, t));

    // base near-black cálido
    vec3 col = vec3(0.052, 0.047, 0.049);

    // brasa roja (aliento del dragón) desde abajo-izquierda
    float ember = smoothstep(0.95, 0.0, distance(uv, vec2(0.16, 0.04)));
    ember *= (0.5 + smoke * 0.85);
    col += vec3(0.87, 0.10, 0.13) * ember * 0.55;
    col += vec3(1.0, 0.36, 0.12) * pow(ember, 2.4) * 0.16;

    // azul bandera abajo-derecha, muy tenue
    float blue = smoothstep(0.9, 0.0, distance(uv, vec2(0.86, 0.9)));
    col += vec3(0.02, 0.22, 0.63) * blue * (0.09 + smoke * 0.05);

    // viñeta para foco central
    float vig = smoothstep(1.2, 0.3, distance(uv, vec2(0.5, 0.42)));
    col *= mix(0.58, 1.0, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function ShaderPlane() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const { size, viewport } = useThree();
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(size.width, size.height) },
    }),
    [] // eslint-disable-line react-hooks/exhaustive-deps
  );

  useFrame((_, delta) => {
    if (mat.current) {
      mat.current.uniforms.uTime.value += delta;
      mat.current.uniforms.uRes.value.set(size.width, size.height);
    }
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function HeroShader({ paused = false }: { paused?: boolean }) {
  return (
    <Canvas
      className="!absolute inset-0"
      frameloop={paused ? "never" : "always"}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      camera={{ position: [0, 0, 1] }}
    >
      <ShaderPlane />
    </Canvas>
  );
}
