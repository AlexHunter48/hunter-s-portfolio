"use client";

import { useEffect, useRef } from "react";

const VERT = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;

void main() {
  v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform sampler2D u_tex;
uniform float u_time;
uniform float u_aspect;
uniform float u_motion;

void main() {
  vec2 p = vec2(v_uv.x * u_aspect, v_uv.y);
  float t = u_time;

  // 1. Main flowing movement
  // A broad wave travelling slowly across the artwork.
  float phase = p.x * 1.5 - t * 0.32;

  float primaryWave = sin(
    phase + sin(p.x * 0.7 - t * 0.12) * 0.65
  );

  // 2. Secondary movement
  // Adds depth without creating competing vibrations.
  float secondaryWave = sin(
    p.x * 0.85 - t * 0.20 + p.y * 1.5
  );

  // 3. Gentle horizontal flow
  float horizontalWave = sin(
    p.x * 1.1 - t * 0.24 + p.y * 2.0
  );

  // 4. Combine the movements
  float verticalFlow =
    primaryWave * 0.018 +
    secondaryWave * 0.006;

  float horizontalFlow =
    horizontalWave * 0.004;

  vec2 offset = vec2(
    horizontalFlow,
    verticalFlow
  );

  offset *= u_motion;

  // Correct for image aspect ratio
  vec2 distortedUV = v_uv + vec2(
    offset.x / u_aspect,
    offset.y
  );

  vec3 col = texture(u_tex, distortedUV).rgb;

  outColor = vec4(col, 1.0);
}`;

export default function RibbonArt({ src, className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });

    if (!gl) {
      console.warn("WebGL2 is not supported by this browser.");
      return;
    }

    let cancelled = false;
    let frame = 0;
    let loaded = false;
    let onScreen = true;

    let program = null;
    let buffer = null;
    let texture = null;
    let vs = null;
    let fs = null;

    let imageAspect = 1;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const startedAt = performance.now();

    // --------------------------------
    // Shader compilation
    // --------------------------------
    const compileShader = (type, source) => {
      const shader = gl.createShader(type);

      if (!shader) {
        console.error("Could not create shader.");
        return null;
      }

      gl.shaderSource(shader, source);
      gl.compileShader(shader);

      const status = gl.getShaderParameter(shader, gl.COMPILE_STATUS);

      const infoLog = gl.getShaderInfoLog(shader);
      const glError = gl.getError();

      // console.log("SHADER DEBUG:", {
      //   shaderType: type === gl.VERTEX_SHADER ? "VERTEX" : "FRAGMENT",
      //   compileStatus: status,
      //   infoLog: infoLog,
      //   glError: glError,
      //   source: gl.getShaderSource(shader),
      // });

      if (!status) {
        gl.deleteShader(shader);
        return null;
      }

      return shader;
    };
    vs = compileShader(gl.VERTEX_SHADER, VERT);
    fs = compileShader(gl.FRAGMENT_SHADER, FRAG);

    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);

      return;
    }

    // --------------------------------
    // Create program
    // --------------------------------

    program = gl.createProgram();

    if (!program) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);

      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Program linking error:", gl.getProgramInfoLog(program));

      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);

      return;
    }

    gl.useProgram(program);

    // --------------------------------
    // Fullscreen geometry
    // --------------------------------

    buffer = gl.createBuffer();

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, "a_pos");

    gl.enableVertexAttribArray(posLoc);

    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    // --------------------------------
    // Uniform locations
    // --------------------------------

    const uTime = gl.getUniformLocation(program, "u_time");
    const uAspect = gl.getUniformLocation(program, "u_aspect");
    const uTex = gl.getUniformLocation(program, "u_tex");
    const uMotion = gl.getUniformLocation(program, "u_motion");

    // --------------------------------
    // Resize canvas
    // --------------------------------

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      const width = Math.max(1, Math.round(canvas.clientWidth * dpr));

      const height = Math.max(1, Math.round(canvas.clientHeight * dpr));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      gl.viewport(0, 0, width, height);
    };

    // --------------------------------
    // Render
    // --------------------------------

    const draw = (now) => {
      const elapsed = (now - startedAt) / 1000;

      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uAspect, imageAspect);

      gl.uniform1f(uMotion, reduceMotion ? 0.0 : 1.0);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    // --------------------------------
    // Animation loop
    // --------------------------------

    const tick = () => {
      if (cancelled) return;

      if (onScreen && !document.hidden) {
        draw(performance.now());
      }

      frame = requestAnimationFrame(tick);
    };

    // --------------------------------
    // Load artwork texture
    // --------------------------------

    const image = new Image();

    image.onload = () => {
      if (cancelled) return;

      imageAspect = image.naturalWidth / image.naturalHeight;

      texture = gl.createTexture();

      if (!texture) {
        console.error("Unable to create WebGL texture.");
        return;
      }

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);

      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        image,
      );

      gl.generateMipmap(gl.TEXTURE_2D);

      gl.texParameteri(
        gl.TEXTURE_2D,
        gl.TEXTURE_MIN_FILTER,
        gl.LINEAR_MIPMAP_LINEAR,
      );

      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);

      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

      gl.uniform1i(uTex, 0);

      loaded = true;

      resize();
      draw(performance.now());

      canvas.style.opacity = "1";

      if (!reduceMotion) {
        tick();
      }
    };

    image.onerror = () => {
      console.error("Unable to load ribbon artwork:", src);
    };

    image.src = src;

    // --------------------------------
    // Resize observer
    // --------------------------------

    const resizeObserver = new ResizeObserver(() => {
      if (!loaded) return;

      resize();
      draw(performance.now());
    });

    resizeObserver.observe(canvas);

    // --------------------------------
    // Visibility observer
    // --------------------------------

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
    });

    intersectionObserver.observe(canvas);

    // --------------------------------
    // Cleanup
    // --------------------------------

    return () => {
      cancelled = true;

      cancelAnimationFrame(frame);

      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      if (texture) gl.deleteTexture(texture);
      if (buffer) gl.deleteBuffer(buffer);
      if (program) gl.deleteProgram(program);

      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
    };
  }, [src]);

  return (
    <div className={`relative ${className}`}>
      {/* Static fallback */}
      <img src={src} alt="" draggable="false" className="block h-auto w-full" />

      {/* Animated artwork */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000"
      />
    </div>
  );
}
