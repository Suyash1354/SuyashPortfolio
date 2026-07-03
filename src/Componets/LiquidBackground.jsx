import React, { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle, Texture } from "ogl";

/**
 * LiquidBackground
 * -----------------
 * Renders a background image with a subtle, smooth water-ripple distortion
 * that follows the cursor. It stays mounted at all times, but the ripples
 * decay quickly, so it's only visibly "wet" where/when the pointer is
 * actually moving over it.
 *
 * Uses OGL (npm install ogl) — a tiny WebGL micro-library, chosen for the
 * smallest footprint / best perf for a single full-screen shader pass.
 *
 * Usage:
 *   <LiquidBackground
 *     imageSrc="Images/Bg1.png"
 *     className="lg:w-full lg:h-screen w-full h-screen"
 *   />
 *
 * Drop this in exactly where your <img> currently is. It only affects the
 * image itself — anything you stack on top in normal DOM (your CONTENT div)
 * is completely untouched by the effect.
 */

const vertex = `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragment = `
  precision highp float;

  #define MAX_RIPPLES 24

  uniform sampler2D uTexture;
  uniform vec2 uResolution;
  uniform vec2 uImageResolution;
  uniform float uTime;
  uniform vec4 uRipples[MAX_RIPPLES]; // xy = pointer pos (0-1), z = birthTime, w = strength
  uniform int uRippleCount;

  varying vec2 vUv;

  void main() {
    vec2 s = uResolution;
    vec2 i = uImageResolution;
    float sAspect = s.x / max(s.y, 1.0);
    float iAspect = i.x / max(i.y, 1.0);

    // background-size: cover fit
    vec2 scale = vec2(1.0);
    if (sAspect > iAspect) {
      scale.y = iAspect / sAspect;
    } else {    
      scale.x = sAspect / iAspect;
    }

    vec2 screenUv = vUv;
    vec2 aspectUv = vec2(screenUv.x * sAspect, screenUv.y);

    vec2 displacement = vec2(0.0);

    for (int idx = 0; idx < MAX_RIPPLES; idx++) {
      if (idx >= uRippleCount) break;

      vec4 ripple = uRipples[idx];
      vec2 rp = vec2(ripple.x * sAspect, ripple.y);
      float birth = ripple.z;
      float strength = ripple.w;

      float age = uTime - birth;
      float maxAge = 1.2;
      if (age < 0.0 || age > maxAge) continue;

      float dist = length(aspectUv - rp);
      float fadeTime = 1.0 - age / maxAge;
      float wave = sin(dist * 45.0 - age * 9.0) * exp(-dist * 7.0) * fadeTime * fadeTime;

      vec2 dir = normalize(aspectUv - rp + 0.0001);
      displacement += dir * wave * strength * 0.008;
    }

    vec2 coverUv = (screenUv - 0.5) * scale + 0.5;
    vec2 finalUv = clamp(coverUv + displacement, 0.0, 1.0);

    gl_FragColor = texture2D(uTexture, finalUv);
  }
`;

const MAX_RIPPLES = 24;

const LiquidBackground = ({ imageSrc, className = "", alt = "" }) => {
  const containerRef = useRef(null);
  const mountRef = useRef(null);
  const rippleBuffer = useRef(new Float32Array(MAX_RIPPLES * 4));
  const rippleWrite = useRef(0);
  const lastPointer = useRef({ x: 0.5, y: 0.5, has: false });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new Renderer({
      alpha: true,
      antialias: true,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
    });
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    mountRef.current.appendChild(gl.canvas);
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.display = "block";

    const texture = new Texture(gl, { generateMipmaps: false });
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.src = imageSrc;

    const geometry = new Triangle(gl);

    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTexture: { value: texture },
        uResolution: { value: [1, 1] },
        uImageResolution: { value: [1, 1] },
        uTime: { value: 0 },
        uRipples: { value: Array.from(rippleBuffer.current) },
        uRippleCount: { value: 0 },
      },
      transparent: true,
    });

    image.onload = () => {
      texture.image = image;
      program.uniforms.uImageResolution.value = [image.naturalWidth, image.naturalHeight];
    };

    const mesh = new Mesh(gl, { geometry, program });

    function resize() {
      const { clientWidth, clientHeight } = container;
      renderer.setSize(clientWidth, clientHeight);
      program.uniforms.uResolution.value = [clientWidth, clientHeight];
    }
    resize();
    window.addEventListener("resize", resize);

    function addRipple(x, y, strength = 1) {
      const idx = rippleWrite.current % MAX_RIPPLES;
      const base = idx * 4;
      const buf = rippleBuffer.current;
      buf[base] = x;
      buf[base + 1] = 1 - y;
      buf[base + 2] = performance.now() / 1000;
      buf[base + 3] = strength;
      rippleWrite.current += 1;
      program.uniforms.uRippleCount.value = Math.min(rippleWrite.current, MAX_RIPPLES);
      // IMPORTANT: OGL's uniform resolver checks Array.isArray(value) to detect
      // flat array uniforms. Float32Array fails that check (it's a typed array,
      // not a real Array), which silently breaks the uniform lookup. Convert to
      // a plain Array every update so OGL recognizes and uploads it correctly.
      program.uniforms.uRipples.value = Array.from(buf);
    }

    function handlePointerMove(e) {
      const rect = container.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (!inside) {
        lastPointer.current.has = false;
        return;
      }

      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      if (lastPointer.current.has) {
        const dx = x - lastPointer.current.x;
        const dy = y - lastPointer.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 0.006) {
          const speed = Math.min(dist * 15, 0.8);
          addRipple(x, y, 0.25 + speed);
          lastPointer.current.x = x;
          lastPointer.current.y = y;
        }
      } else {
        lastPointer.current.x = x;
        lastPointer.current.y = y;
        lastPointer.current.has = true;
        addRipple(x, y, 0.25);
      }
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let rafId;
    function loop() {
      program.uniforms.uTime.value = performance.now() / 1000;
      renderer.render({ scene: mesh });
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      if (gl.canvas.parentNode) gl.canvas.parentNode.removeChild(gl.canvas);
      const ext = gl.getExtension("WEBGL_lose_context");
      if (ext) ext.loseContext();
    };
  }, [imageSrc]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      role="img"
      aria-label={alt}
    >
      <div ref={mountRef} className="absolute inset-0" />
    </div>
  );
};

export default LiquidBackground;