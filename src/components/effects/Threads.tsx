import { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle, Color } from "ogl";

const vertexShader = `
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position,0.,1.); }
`;

const fragmentShader = `
precision highp float;
uniform float iTime;
uniform vec3 iResolution;
uniform vec3 uColor;
uniform float uAmplitude;
uniform float uDistance;
uniform vec2 uMouse;
#define PI 3.1415926538
const int u_line_count = 40;
const float u_line_width = 7.0;
const float u_line_blur = 10.0;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){
  vec2 i=floor(p); vec2 f=fract(p);
  float a=hash(i); float b=hash(i+vec2(1,0));
  float c=hash(i+vec2(0,1)); float d=hash(i+vec2(1,1));
  vec2 u=f*f*(3.-2.*f);
  return mix(a,b,u.x)+ (c-a)*u.y*(1.-u.x)+ (d-b)*u.x*u.y;
}

float lineFn(vec2 st, float w, float p, float ph, float a, vec2 mouse){
  float md = distance(st, mouse);
  float infl = smoothstep(0.4, 0.0, md) * 0.5;
  float y = sin(st.x * 6.0 + p + ph) * 0.05 * a;
  y += noise(vec2(st.x * 3.0 + iTime * 0.4, ph)) * 0.08 * a;
  y += infl * sin(st.x * 10.0 + iTime);
  float d = abs(st.y - 0.5 - y);
  return smoothstep(w + u_line_blur/iResolution.y, w, d);
}

void main(){
  vec2 uv = gl_FragCoord.xy / iResolution.xy;
  float intensity = 0.0;
  for(int i=0; i<u_line_count; i++){
    float fi = float(i);
    float offset = (fi - float(u_line_count)/2.0) * (0.012 + uDistance*0.002);
    vec2 st = vec2(uv.x, uv.y + offset);
    intensity += lineFn(st, u_line_width/iResolution.y, iTime*0.5, fi*0.3, uAmplitude, uMouse) * 0.15;
  }
  vec3 col = uColor * intensity;
  gl_FragColor = vec4(col, intensity);
}
`;

interface ThreadsProps {
  color?: [number, number, number];
  amplitude?: number;
  distance?: number;
  enableMouseInteraction?: boolean;
  className?: string;
}

export default function Threads({
  color = [0.4, 0.3, 0.9],
  amplitude = 1,
  distance = 0,
  enableMouseInteraction = false,
  className,
}: ThreadsProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const renderer = new Renderer({ alpha: true });
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    container.appendChild(gl.canvas);

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: vertexShader,
      fragment: fragmentShader,
      uniforms: {
        iTime: { value: 0 },
        iResolution: { value: new Color(1, 1, 1) },
        uColor: { value: new Color(...color) },
        uAmplitude: { value: amplitude },
        uDistance: { value: distance },
        uMouse: { value: new Float32Array([0.5, 0.5]) },
      },
    });
    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
      program.uniforms.iResolution.value.r = w;
      program.uniforms.iResolution.value.g = h;
      program.uniforms.iResolution.value.b = w / h;
    };
    window.addEventListener("resize", resize);
    resize();

    const target = [0.5, 0.5];
    const current = [0.5, 0.5];
    const onMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      target[0] = (e.clientX - rect.left) / rect.width;
      target[1] = 1 - (e.clientY - rect.top) / rect.height;
    };
    if (enableMouseInteraction) window.addEventListener("mousemove", onMove);

    let raf = 0;
    const loop = (t: number) => {
      program.uniforms.iTime.value = t * 0.001;
      if (enableMouseInteraction) {
        current[0] += (target[0] - current[0]) * 0.05;
        current[1] += (target[1] - current[1]) * 0.05;
        (program.uniforms.uMouse.value as Float32Array)[0] = current[0];
        (program.uniforms.uMouse.value as Float32Array)[1] = current[1];
      }
      renderer.render({ scene: mesh });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      if (gl.canvas.parentNode) gl.canvas.parentNode.removeChild(gl.canvas);
    };
  }, [color, amplitude, distance, enableMouseInteraction]);

  return <div ref={ref} className={className} style={{ width: "100%", height: "100%" }} />;
}
