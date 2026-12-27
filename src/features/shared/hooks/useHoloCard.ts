"use client";

import { useEffect, useRef, useState } from "react";
import { VERTEX, FRAGMENT } from "../components/HoloCard.shaders.js";
import { getReducedMotionQuery, prefersReducedMotion } from "../utils/reducedMotion";

const PRESETS = ["bursts", "stars", "shards", "cosmos", "rainbow", "swirl", "glitter", "gold"] as const;
const PERSPECTIVE = 1100;
const CARD_RATIO = 1;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function parseColor(value: string): [number, number, number] {
  const fallback: [number, number, number] = [0.78, 0.8, 0.84];
  if (typeof document === "undefined") return fallback;
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return fallback;
  ctx.fillStyle = "#000000";
  ctx.fillStyle = value;
  const resolved = ctx.fillStyle;
  if (!resolved.startsWith("#") || resolved.length !== 7) return fallback;
  return [1, 3, 5].map((i) => Math.pow(parseInt(resolved.slice(i, i + 2), 16) / 255, 2.2)) as [
    number,
    number,
    number,
  ];
}

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

export type UseHoloCardParams = {
  image?: string;
  backImage?: string;
  preset: string;
  intensity: number;
  scale: number;
  edgeSparkle: number;
  frame: number;
  glare: number;
  foilColor: string;
  radius: number;
  tiltMax: number;
  hoverScale: number;
  idle: boolean;
};

export function useHoloCard({
  image,
  backImage,
  preset,
  intensity,
  scale,
  edgeSparkle,
  frame,
  glare,
  foilColor,
  radius,
  tiltMax,
  hoverScale,
  idle,
}: UseHoloCardParams) {
  const rootRef = useRef<HTMLDivElement>(null);
  const rotorRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const foilRef = useRef<[number, number, number]>([0.78, 0.8, 0.84]);
  const settingsRef = useRef({
    preset: 0,
    intensity: 0.85,
    scale: 1,
    edgeSparkle: 0.8,
    frame: 0.04,
    glare: 0.5,
    foil: [0.78, 0.8, 0.84] as [number, number, number],
    radius: 14,
    tiltMax: 14,
    hoverScale: 1.04,
    idle: true,
  });
  const pointerRef = useRef({ x: 0.5, y: 0.5, inside: false });
  const wakeRef = useRef<(() => void) | null>(null);
  const loadRef = useRef<(() => void) | null>(null);
  const flipRef = useRef(false);
  const [ratio, setRatio] = useState(CARD_RATIO);
  const [ready, setReady] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [canInitialize, setCanInitialize] = useState(false);
  const flippable = Boolean(backImage);

  useEffect(() => {
    foilRef.current = parseColor(foilColor);
  }, [foilColor]);

  useEffect(() => {
    settingsRef.current = {
      preset: Math.max(0, PRESETS.indexOf(preset as (typeof PRESETS)[number])),
      intensity: clamp(intensity, 0, 1),
      scale: clamp(scale, 0.25, 4),
      edgeSparkle: clamp(edgeSparkle, 0, 1),
      frame: clamp(frame, 0, 20) / 100,
      glare: clamp(glare, 0, 1),
      foil: foilRef.current,
      radius: Math.max(0, radius),
      tiltMax: clamp(tiltMax, 0, 45),
      hoverScale: clamp(hoverScale, 0.8, 1.3),
      idle,
    };
    flipRef.current = flippable && flipped;
    wakeRef.current?.();
  }, [
    preset,
    intensity,
    scale,
    edgeSparkle,
    frame,
    glare,
    foilColor,
    radius,
    tiltMax,
    hoverScale,
    idle,
    flippable,
    flipped,
  ]);

  useEffect(() => {
    loadRef.current?.();
  }, [image]);

  useEffect(() => {
    const img = imageRef.current;
    let frameId = 0;
    const schedule = () => {
      frameId = requestAnimationFrame(() => {
        if (img?.naturalWidth && img.naturalHeight) setRatio(img.naturalWidth / img.naturalHeight);
        frameId = requestAnimationFrame(() => setCanInitialize(true));
      });
    };
    if (!img || img.complete) schedule();
    else {
      img.addEventListener("load", schedule, { once: true });
      img.addEventListener("error", schedule, { once: true });
    }
    return () => {
      img?.removeEventListener("load", schedule);
      img?.removeEventListener("error", schedule);
      cancelAnimationFrame(frameId);
    };
  }, [image]);

  useEffect(() => {
    if (!canInitialize) return undefined;
    const root = rootRef.current;
    const rotor = rotorRef.current;
    const canvas = canvasRef.current;
    if (!root || !rotor || !canvas) return undefined;

    const motionQuery = getReducedMotionQuery();
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
    });
    let program: WebGLProgram | null = null;
    let texture: WebGLTexture | null = null;
    let buffer: WebGLBuffer | null = null;
    const uniforms: Record<string, WebGLUniformLocation | null> = {};
    let textureReady = false;
    let contextLost = false;

    const initPipeline = () => {
      if (!gl || contextLost) return;
      const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
      const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
      if (vertex && fragment) {
        program = gl.createProgram();
        if (program) {
          gl.attachShader(program, vertex);
          gl.attachShader(program, fragment);
          gl.bindAttribLocation(program, 0, "position");
          gl.linkProgram(program);
          gl.deleteShader(vertex);
          gl.deleteShader(fragment);
          if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            gl.deleteProgram(program);
            program = null;
          }
        }
      }
      if (!program) return;
      buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([0, 0, 0, 0]),
      );
      for (const name of [
        "uArt",
        "uSize",
        "uAspect",
        "uTilt",
        "uLight",
        "uDistance",
        "uPreset",
        "uIntensity",
        "uScale",
        "uEdge",
        "uFrame",
        "uRadius",
        "uGlare",
        "uFoil",
        "uReady",
      ]) {
        uniforms[name] = gl.getUniformLocation(program, name);
      }
    };

    initPipeline();

    const state = {
      tiltX: 0,
      tiltY: 0,
      tiltVX: 0,
      tiltVY: 0,
      lightX: 0.36,
      lightY: 0.26,
      lightVX: 0,
      lightVY: 0,
      lift: 1,
      liftV: 0,
      turn: 0,
      turnV: 0,
      clock: Math.random() * 40,
    };
    let raf = 0;
    let last = 0;
    let visible = true;
    let alive = true;
    let calm = 0;

    const draw = () => {
      if (!gl || !program || contextLost) return;
      const s = settingsRef.current;
      const w = canvas.width;
      const h = canvas.height;
      if (!w || !h) return;
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(uniforms.uArt, 0);
      gl.uniform2f(uniforms.uSize, w, h);
      gl.uniform1f(uniforms.uAspect, h / w);
      gl.uniform2f(
        uniforms.uTilt,
        (state.tiltX * Math.PI) / 180,
        ((state.tiltY + state.turn) * Math.PI) / 180,
      );
      gl.uniform2f(uniforms.uLight, state.lightX, state.lightY);
      gl.uniform1f(uniforms.uDistance, PERSPECTIVE / Math.max(1, canvas.clientWidth));
      gl.uniform1i(uniforms.uPreset, s.preset);
      gl.uniform1f(uniforms.uIntensity, s.intensity);
      gl.uniform1f(uniforms.uScale, s.scale);
      gl.uniform1f(uniforms.uEdge, s.edgeSparkle);
      gl.uniform1f(uniforms.uFrame, s.frame);
      gl.uniform1f(uniforms.uRadius, s.radius / Math.max(1, canvas.clientWidth));
      gl.uniform1f(uniforms.uGlare, s.glare);
      gl.uniform3f(uniforms.uFoil, s.foil[0], s.foil[1], s.foil[2]);
      gl.uniform1f(uniforms.uReady, textureReady ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const springStep = (
      value: number,
      velocity: number,
      target: number,
      stiffness: number,
      damping: number,
      dt: number,
    ): [number, number] => {
      const next = velocity + ((target - value) * stiffness - velocity * damping) * dt;
      return [value + next * dt, next];
    };

    const resetTilt = () => {
      pointerRef.current.inside = false;
      delete root.dataset.interacting;
      Object.assign(state, {
        tiltX: 0,
        tiltY: 0,
        tiltVX: 0,
        tiltVY: 0,
        lightX: 0.36,
        lightY: 0.26,
        lightVX: 0,
        lightVY: 0,
        lift: 1,
        liftV: 0,
      });
    };

    const tick = (now: number) => {
      raf = 0;
      if (!alive || contextLost) return;
      const reduce = prefersReducedMotion();
      if (reduce) resetTilt();
      const dt = Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1000));
      last = now;
      const s = settingsRef.current;
      const pointer = pointerRef.current;
      let targetX = 0;
      let targetY = 0;
      let lightX = 0.36;
      let lightY = 0.26;
      let lift = 1;
      const interacting = textureReady && !reduce && pointer.inside;
      const drifting = textureReady && s.idle && !reduce && !interacting;
      if (interacting) {
        targetX = (0.5 - pointer.y) * 2 * s.tiltMax;
        targetY = (pointer.x - 0.5) * 2 * s.tiltMax;
        lightX = pointer.x;
        lightY = pointer.y;
        lift = s.hoverScale;
      } else if (drifting) {
        state.clock += dt;
        const t = state.clock;
        targetX = Math.sin(t * 0.7) * s.tiltMax * 0.28;
        targetY = Math.sin(t * 0.53 + 1.2) * s.tiltMax * 0.4;
        lightX = 0.5 + Math.sin(t * 0.41) * 0.42;
        lightY = 0.38 + Math.sin(t * 0.33 + 0.6) * 0.3;
      }
      const steps = Math.ceil(dt / (1 / 240));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        [state.tiltX, state.tiltVX] = springStep(state.tiltX, state.tiltVX, targetX, 150, 16, h);
        [state.tiltY, state.tiltVY] = springStep(state.tiltY, state.tiltVY, targetY, 150, 16, h);
        [state.lightX, state.lightVX] = springStep(state.lightX, state.lightVX, lightX, 220, 30, h);
        [state.lightY, state.lightVY] = springStep(state.lightY, state.lightVY, lightY, 220, 30, h);
        [state.lift, state.liftV] = springStep(state.lift, state.liftV, lift, 320, 30, h);
        [state.turn, state.turnV] = reduce
          ? [flipRef.current ? 180 : 0, 0]
          : springStep(state.turn, state.turnV, flipRef.current ? 180 : 0, 170, 20, h);
      }
      rotor.style.transform = `perspective(${PERSPECTIVE}px) scale(${state.lift}) rotateX(${state.tiltX}deg) rotateY(${state.tiltY + state.turn}deg)`;
      if (shadowRef.current) {
        shadowRef.current.style.transform = `translate(${-state.tiltY * 0.7}px, ${state.tiltX * 0.7}px) scale(${0.9 + (state.lift - 1) * 1.5})`;
      }
      if (Math.cos(((state.tiltY + state.turn) * Math.PI) / 180) > -0.05) draw();
      const motion =
        Math.abs(state.tiltVX) +
        Math.abs(state.tiltVY) +
        Math.abs(state.liftV) * 40 +
        Math.abs(state.turnV) +
        (Math.abs(state.lightVX) + Math.abs(state.lightVY)) * 60 +
        Math.abs(state.tiltX - targetX) +
        Math.abs(state.tiltY - targetY);
      calm = motion > 0.02 ? 0 : calm + dt;
      if (!visible || reduce || (!drifting && !interacting && calm > 0.3)) return;
      raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (raf || !alive || contextLost) return;
      calm = 0;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    wakeRef.current = wake;

    const resetMotion = () => {
      if (prefersReducedMotion()) resetTilt();
      wake();
    };
    motionQuery?.addEventListener("change", resetMotion);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      draw();
      wake();
    };

    let removeImageListener = () => {};
    loadRef.current = () => {
      removeImageListener();
      textureReady = false;
      setReady(false);
      const img = imageRef.current;
      if (!img) return;
      const upload = () => {
        if (!alive || !img.naturalWidth || !img.naturalHeight) return;
        if (!gl || !program || contextLost) return;
        try {
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          gl.generateMipmap(gl.TEXTURE_2D);
          textureReady = true;
          setReady(true);
          draw();
          wake();
        } catch {
          textureReady = false;
        }
      };
      img.addEventListener("load", upload);
      removeImageListener = () => img.removeEventListener("load", upload);
      if (img.complete) upload();
    };
    loadRef.current();

    const onContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      textureReady = false;
      cancelAnimationFrame(raf);
      raf = 0;
      setReady(false);
    };
    const onContextRestored = () => {
      contextLost = false;
      initPipeline();
      loadRef.current?.();
      resize();
    };
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver((entries) => {
      const latest = entries[entries.length - 1];
      if (!latest) return;
      visible = latest.isIntersecting;
      if (visible) wake();
    });
    visibility.observe(root);
    resize();

    return () => {
      alive = false;
      removeImageListener();
      motionQuery?.removeEventListener("change", resetMotion);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      cancelAnimationFrame(raf);
      wakeRef.current = null;
      loadRef.current = null;
      resizeObserver.disconnect();
      visibility.disconnect();
      if (gl && !contextLost) {
        gl.deleteTexture(texture);
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      }
    };
  }, [canInitialize]);

  const track = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" && e.type === "pointermove" && !e.buttons) return;
    if (prefersReducedMotion()) return;
    if (!pointerRef.current.inside) e.currentTarget.dataset.interacting = "";
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: clamp((e.clientX - rect.left) / rect.width, 0, 1),
      y: clamp((e.clientY - rect.top) / rect.height, 0, 1),
      inside: true,
    };
    wakeRef.current?.();
  };

  const leave = (e: React.PointerEvent<HTMLDivElement>) => {
    delete e.currentTarget.dataset.interacting;
    pointerRef.current = { ...pointerRef.current, inside: false };
    wakeRef.current?.();
  };

  const toggle = () => {
    if (flippable) setFlipped((value) => !value);
  };

  return {
    rootRef,
    rotorRef,
    shadowRef,
    canvasRef,
    imageRef,
    ratio,
    ready,
    flipped,
    flippable,
    track,
    leave,
    toggle,
  };
}
