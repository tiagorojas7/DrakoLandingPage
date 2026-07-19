"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/* ─── Types ─────────────────────────────────────────────────── */
export interface SilkAuroraProps {
  baseColor?: string;
  midColor?: string;
  sheenColor?: string;
  accentColor?: string;
  speed?: number;
  intensity?: number;
  grain?: number;
  vignette?: number;
  mouseInfluence?: number;
  interactive?: boolean;
  className?: string;
}

/* ─── Helpers ────────────────────────────────────────────────── */
function hexToRgb(hex: string): [number, number, number] {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return r
    ? [parseInt(r[1], 16) / 255, parseInt(r[2], 16) / 255, parseInt(r[3], 16) / 255]
    : [0, 0, 0];
}

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return s;
}

/* ─── GLSL ───────────────────────────────────────────────────── */
const VERT = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG = `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2  u_res;
  uniform vec2  u_mouse;
  uniform vec3  u_base;
  uniform vec3  u_mid;
  uniform vec3  u_sheen;
  uniform vec3  u_accent;
  uniform float u_intensity;
  uniform float u_grain;
  uniform float u_vignette;
  uniform float u_mouseInf;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f*f*(3.0-2.0*f);
    return mix(
      mix(hash(i), hash(i+vec2(1,0)), u.x),
      mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x),
      u.y);
  }
  float fbm(vec2 p) {
    float v=0., a=0.5;
    for(int i=0;i<6;i++){ v+=a*noise(p); p=p*2.03+vec2(.31,.17); a*=.5; }
    return v;
  }

  void main() {
    vec2 uv  = v_uv;
    float ar = u_res.x / max(u_res.y, 1.0);
    vec2  p  = vec2(uv.x*ar, uv.y);
    float t  = u_time * 0.032;

    /* mouse warp */
    vec2  md    = uv - u_mouse;
    float mdist = length(md);
    p += md * (0.05 * u_mouseInf / max(mdist*6.0+0.08, 0.08));

    /* domain warp (ribbon turbulence) */
    vec2 q = vec2(fbm(p*1.3 + vec2(t,  -t*.55)),
                  fbm(p*1.3 + vec2(-t*.7, t*1.1)));
    vec2 r = vec2(fbm(p*2.0 + q*1.5 + vec2(.2, t)),
                  fbm(p*2.0 + q*1.5 + vec2(-.3,-t)));
    float f = fbm(p*1.8 + r*1.2);

    /* base */
    vec3 col = mix(u_base, u_mid, f * 0.55);

    /* ribbon — sheen (rojo Drako, parte superior) */
    float rib1 = smoothstep(.28,.82, fbm(p*.85 + vec2(t*.45, 0.)));
    rib1 *= smoothstep(1.,0., abs(uv.y - 0.32)*2.1);
    col = mix(col, u_sheen, rib1 * 0.38 * u_intensity);

    /* ribbon — accent (azul bandera, parte inferior) */
    float rib2 = smoothstep(.22,.72, fbm(p*1.05 + vec2(-t*.38, .18)));
    rib2 *= smoothstep(1.,0., abs(uv.y - 0.74)*2.4);
    col = mix(col, u_accent, rib2 * 0.20 * u_intensity);

    /* ember glow TL (brasa roja) */
    float g1 = smoothstep(.88, 0., length(uv - vec2(.11,.07))*1.55);
    col += u_sheen * g1 * 0.34 * u_intensity;

    /* accent glow BR */
    float g2 = smoothstep(.88, 0., length(uv - vec2(.89,.93))*1.55);
    col += u_accent * g2 * 0.18 * u_intensity;

    /* film grain */
    float gr = hash(uv * u_res + vec2(u_time*119.7, u_time*93.3));
    col += (gr - 0.5) * u_grain;

    /* vignette */
    float vig = 1.0 - smoothstep(.35, 1.15, length((uv-.5)*1.38));
    col *= mix(1.0, vig, u_vignette);

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

/* ─── Component ──────────────────────────────────────────────── */
export function SilkAurora({
  baseColor = "#0f0d0e",
  midColor = "#1a1314",
  sheenColor = "#df1c24",
  accentColor = "#0238a2",
  speed = 1,
  intensity = 1,
  grain = 0.32,
  vignette = 0.5,
  mouseInfluence = 0.25,
  interactive = true,
  className,
}: SilkAuroraProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);
  const mouseRef  = useRef({ x: 0.5, y: 0.5 });
  const t0Ref     = useRef(performance.now());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      powerPreference: "low-power",
    }) as WebGLRenderingContext | null;
    if (!gl) return;

    /* compile program */
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compileShader(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compileShader(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    /* full-screen quad */
    const buf = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    /* uniforms */
    const uloc = (n: string) => gl.getUniformLocation(prog, n)!;
    const uTime    = uloc("u_time");
    const uRes     = uloc("u_res");
    const uMouse   = uloc("u_mouse");
    const uBase    = uloc("u_base");
    const uMid     = uloc("u_mid");
    const uSheen   = uloc("u_sheen");
    const uAccent  = uloc("u_accent");
    const uInt     = uloc("u_intensity");
    const uGrain   = uloc("u_grain");
    const uVig     = uloc("u_vignette");
    const uMouseI  = uloc("u_mouseInf");

    gl.uniform3fv(uBase,   hexToRgb(baseColor));
    gl.uniform3fv(uMid,    hexToRgb(midColor));
    gl.uniform3fv(uSheen,  hexToRgb(sheenColor));
    gl.uniform3fv(uAccent, hexToRgb(accentColor));
    gl.uniform1f(uInt,    intensity);
    gl.uniform1f(uGrain,  grain);
    gl.uniform1f(uVig,    vignette);
    gl.uniform1f(uMouseI, mouseInfluence);

    /* resize handler */
    const ro = new ResizeObserver(() => {
      const dpr = Math.min(devicePixelRatio, 1.5);
      canvas.width  = canvas.offsetWidth  * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    });
    ro.observe(canvas);
    // trigger once
    const dpr = Math.min(devicePixelRatio, 1.5);
    canvas.width  = canvas.offsetWidth  * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);

    /* render loop */
    const render = () => {
      const elapsed = (performance.now() - t0Ref.current) * 0.001 * speed;
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouseRef.current.x, mouseRef.current.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafRef.current = requestAnimationFrame(render);
    };
    rafRef.current = requestAnimationFrame(render);

    /* mouse tracking */
    const onMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: 1 - (e.clientY - rect.top) / rect.height,
      };
    };
    if (interactive) window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      window.removeEventListener("mousemove", onMove);
      gl.deleteProgram(prog);
    };
  }, [baseColor, midColor, sheenColor, accentColor, speed, intensity, grain, vignette, mouseInfluence, interactive]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("absolute inset-0 h-full w-full", className)}
      aria-hidden
    />
  );
}
