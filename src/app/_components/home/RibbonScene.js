"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const VERTEX = /* glsl */ `
uniform float uTime;
uniform vec2 uSize;
uniform float uMobile;

varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNormalW;
varying vec3 vTangentW;

vec3 centerline(float s, float t) {
  float W = uSize.x;
  float H = uSize.y;

  // Main flowing silhouette
  float curve = 1.0 + 0.30 * sin(t * 0.10);

  float x = (s - 0.41) * W * 1.45;

  // Reduce vertical movement on mobile
  float mobileCurve = mix(1.0, 0.45, uMobile);

  float y = (s - 0.5) * H * 0.85 + H * 0.05
          + H * 0.13 * curve * mobileCurve * sin(s * 5.4 - t * 0.30)
          + H * 0.04 * mobileCurve * sin(s * 11.0 - t * 0.55 + 1.7);

  // Depth movement
  float z = 0.90 * sin(s * 3.3 - t * 0.21 + 0.8)
          + 0.45 * sin(s * 7.1 - t * 0.37 + 2.4)
          + 0.35 * sin(s * 2.0 + t * 0.17);

  return vec3(x, y, z);
}

void main() {
  float s = uv.x;
  float v = uv.y;
  float t = uTime;
  float H = uSize.y;

  // Gentle breathing
  float breathe = 1.0 + 0.018 * sin(t * 0.33);

  vec3 P = centerline(s, t);

  float e = 0.0015;

  vec3 T = normalize(
    centerline(s + e, t) - centerline(s - e, t)
  );

  vec3 B0 = normalize(cross(vec3(0.0, 0.0, 1.0), T));
  vec3 N0 = cross(T, B0);

  // Surface twisting
  float theta = 1.45 * sin(s * 3.6 - t * 0.22 + 0.5)
              + 0.80 * sin(s * 7.3 - t * 0.38)
              + 0.90 * s;

  vec3 B = B0 * cos(theta) + N0 * sin(theta);

  // Original ribbon width
  float width = H * (
    0.34 + 0.10 * sin(s * 3.0 + 0.6 - t * 0.2)
  ) * (
    1.0 + 0.025 * sin(t * 0.33 + 0.8)
  );

  // Narrower ribbon on mobile only
  width *= mix(1.0, 0.48, uMobile);

  vec3 pos = P + B * (v - 0.5) * width;

  pos.xy *= breathe;

  vUv = uv;
  vWorld = pos;
  vTangentW = T;
  vNormalW = normalize(cross(T, B));

  gl_Position = projectionMatrix * viewMatrix * vec4(pos, 1.0);
}
`;

const FRAGMENT = /* glsl */ `
uniform float uTime;
uniform float uIntensity;

varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNormalW;
varying vec3 vTangentW;

float hash(vec2 p) {
  return fract(
    sin(dot(p, vec2(127.1, 311.7))) * 43758.5453
  );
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

void main() {
  float s = vUv.x;
  float v = vUv.y;
  float t = uTime;

  vec3 V = normalize(cameraPosition - vWorld);

  vec3 N = normalize(vNormalW);

  if (!gl_FrontFacing) {
    N = -N;
  }

  // Soft moving light
  vec3 L = normalize(
    vec3(
      0.8 * cos(t * 0.12),
      0.7,
      0.9 + 0.3 * sin(t * 0.09)
    )
  );

  float diff = abs(dot(N, L));

  float fres = pow(
    1.0 - abs(dot(N, V)),
    2.0
  );

  // Satin sheen
  vec3 Tn = normalize(vTangentW);
  vec3 Hv = normalize(L + V);

  float th = dot(Tn, Hv);

  float sheen = pow(
    sqrt(max(0.0, 1.0 - th * th)),
    22.0
  );

  // Fine surface texture
  float strands = 0.55 + 0.45 * noise(
    vec2(v * 70.0, s * 3.0 + t * 0.02)
  );

  float fw = clamp(fwidth(v) * 140.0, 0.0, 1.0);

  float fine = mix(
    noise(vec2(v * 140.0, s * 9.0)),
    0.5,
    fw
  );

  strands *= 0.88 + 0.24 * fine;

  // Travelling highlight
  float pos = mod(t * 0.045, 1.5) - 0.25;

  float d = (s - pos) / 0.11;

  float band = exp(-d * d);

  // Soft outer glow around both ribbon edges
  float topDistance = v - 0.965;
  float bottomDistance = v - 0.035;

  float topGlow = exp(-pow(topDistance / 0.065, 2.0));
  float bottomGlow = exp(-pow(bottomDistance / 0.065, 2.0));

  // Narrower, brighter edge highlight
  float topCore = exp(-pow(topDistance / 0.012, 2.0));
  float bottomCore = exp(-pow(bottomDistance / 0.012, 2.0));

  float edgeGlow = topGlow + bottomGlow * 0.75;
  float edgeCore = topCore + bottomCore * 0.75;

  // Base surface lighting
  float body =
    0.20 +
    0.40 * diff * diff +
    0.55 * fres +
    0.50 * sheen;

  // Surface highlights
  float light =
    body * strands * 0.65 +
    band * (0.12 + 0.45 * fres + 0.25 * sheen);

  light *= uIntensity;

  float l = clamp(light, 0.0, 1.0);

  // Copper material
  vec3 deep = vec3(0.30, 0.105, 0.045);
  vec3 copper = vec3(0.72, 0.32, 0.13);
  vec3 hot = vec3(0.96, 0.66, 0.43);

  vec3 col = mix(
    deep,
    copper,
    clamp(l * 1.2, 0.0, 1.0)
  );

  col = mix(
    col,
    hot,
    clamp(
      band * (0.4 + fres) + sheen * 0.5,
      0.0,
      1.0
    )
  );

  // Glowing copper edges
  vec3 edgeColor = vec3(1.0, 0.52, 0.25);
  vec3 edgeHighlight = vec3(1.0, 0.78, 0.56);

  col = mix(
    col,
    edgeColor,
    clamp(edgeGlow * 0.55, 0.0, 0.75)
  );

  col = mix(
    col,
    edgeHighlight,
    clamp(edgeCore * 0.85, 0.0, 0.9)
  );

  // Fade edges and ends
  float edge =
    smoothstep(0.0, 0.05, v) *
    (1.0 - smoothstep(0.95, 1.0, v));

  float ends =
    smoothstep(0.0, 0.22, s) *
    (1.0 - smoothstep(0.78, 1.0, s));

  // Translucent material
  float surfaceOpacity = 0.12 + 0.42 * l;

  float glowOpacity = edgeGlow * 0.22;
  float coreOpacity = edgeCore * 0.20;

  float opacity = edge * ends * (
    surfaceOpacity + glowOpacity + coreOpacity
  );

  gl_FragColor = vec4(col, clamp(opacity, 0.0, 0.85));
}
`;

export default function RibbonScene({
  className = "",
  speed = 1,
  intensity = 1,
}) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;

    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;

    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";

    mount.appendChild(canvas);

    const scene = new THREE.Scene();

    const DISTANCE = 10;

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);

    camera.position.set(0, 0, DISTANCE);

    const mobileQuery = window.matchMedia("(max-width: 767px)");

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,

      uniforms: {
        uTime: { value: 0 },
        uSize: { value: new THREE.Vector2(1, 1) },
        uIntensity: { value: intensity },
        uMobile: { value: mobileQuery.matches ? 1 : 0 },
      },

      transparent: true,
      depthWrite: false,
      depthTest: false,
      side: THREE.DoubleSide,

      blending: THREE.NormalBlending,
    });

    const geometry = new THREE.PlaneGeometry(1, 1, 360, 28);

    const mesh = new THREE.Mesh(geometry, material);

    mesh.frustumCulled = false;

    scene.add(mesh);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let time = reduceMotion ? 14 : 0;
    let frame = 0;
    let last = performance.now();
    let visible = true;

    // Update mobile-specific shader behaviour
    const updateMobile = () => {
      material.uniforms.uMobile.value = mobileQuery.matches ? 1 : 0;
      resize();
      render();
    };

    mobileQuery.addEventListener("change", updateMobile);

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;

      renderer.setSize(w, h, false);

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      const visibleH =
        2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * DISTANCE;

      material.uniforms.uSize.value.set(visibleH * camera.aspect, visibleH);
    };

    const render = () => {
      material.uniforms.uTime.value = time;

      camera.position.x = Math.sin(time * 0.07) * 0.35;
      camera.position.y = Math.cos(time * 0.05) * 0.2;

      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);

      last = now;

      if (visible && !document.hidden) {
        time += dt * speed;
        render();
      }

      frame = requestAnimationFrame(tick);
    };

    resize();
    render();

    if (!reduceMotion) {
      frame = requestAnimationFrame(tick);
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      render();
    });

    resizeObserver.observe(mount);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });

    intersectionObserver.observe(mount);

    return () => {
      cancelAnimationFrame(frame);

      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      mobileQuery.removeEventListener("change", updateMobile);

      if (canvas.parentNode === mount) {
        mount.removeChild(canvas);
      }

      geometry.dispose();
      material.dispose();

      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, [speed, intensity]);

  return <div ref={mountRef} className={className} />;
}
