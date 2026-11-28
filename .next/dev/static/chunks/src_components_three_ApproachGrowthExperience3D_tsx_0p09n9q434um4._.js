(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/three/ApproachGrowthExperience3D.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ApproachGrowthExperience3D
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.module.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$EffectComposer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/postprocessing/EffectComposer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$RenderPass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/postprocessing/RenderPass.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$UnrealBloomPass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/postprocessing/UnrealBloomPass.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$OutputPass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/postprocessing/OutputPass.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$three$2f$nexusGeometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/three/nexusGeometry.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$qualityProfile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/qualityProfile.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
// 9 sculpted architectural bars forming a compelling exponential progression silhouette
const BAR_HEIGHTS = [
    0.24,
    0.38,
    0.54,
    0.78,
    1.0,
    1.3,
    1.66,
    2.06,
    2.54
];
function smoothstep(edge0, edge1, x) {
    const t = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].clamp((x - edge0) / Math.max(edge1 - edge0, 1e-5), 0, 1);
    return t * t * (3 - 2 * t);
}
function easeOutCubic(x) {
    const t = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].clamp(x, 0, 1);
    return 1 - Math.pow(1 - t, 3);
}
/**
 * Generates crisp 3D-space numeric beacon badge textures (01–04) anchored directly above
 * each glowing milestone node on the 3D trajectory curve.
 */ function createBeaconBadgeTexture(text, active, maxAnisotropy) {
    const canvas = document.createElement('canvas');
    canvas.width = 192;
    canvas.height = 96;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.font = '800 44px "Manrope", "DM Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = active ? 'rgba(250, 48, 2, 0.85)' : 'rgba(0, 0, 0, 0.9)';
        ctx.shadowBlur = active ? 18 : 14;
        ctx.fillStyle = active ? '#FA3002' : '#E3E3E3';
        ctx.fillText(text, canvas.width / 2, canvas.height / 2);
    }
    const tex = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](canvas);
    tex.colorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"];
    tex.anisotropy = Math.min(maxAnisotropy, 8);
    tex.needsUpdate = true;
    return tex;
}
/**
 * Custom GLSL shader for the scroll-driven 3D trajectory curve.
 * Pulse position and luminance are driven purely by scroll progress uProgress.
 */ function createScrollCurveMaterial() {
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShaderMaterial"]({
        transparent: true,
        depthWrite: false,
        blending: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdditiveBlending"],
        uniforms: {
            uProgress: {
                value: 0
            },
            uPulseCenter: {
                value: 0
            },
            uPulseBoost: {
                value: 0
            },
            uColor: {
                value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$three$2f$nexusGeometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND_COLORS"].orange)
            },
            uHotColor: {
                value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](0xff9b6a)
            }
        },
        vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
        fragmentShader: /* glsl */ `
      uniform float uProgress;
      uniform float uPulseCenter;
      uniform float uPulseBoost;
      uniform vec3 uColor;
      uniform vec3 uHotColor;
      varying vec2 vUv;

      void main() {
        float head = smoothstep(uProgress + 0.015, uProgress - 0.06, vUv.x);
        float tipGlow = smoothstep(0.08, 0.0, abs(vUv.x - uProgress)) * step(0.02, uProgress);
        float pulse = smoothstep(0.14, 0.0, abs(vUv.x - uPulseCenter)) * uPulseBoost;
        float baseGlow = 0.72 + 0.45 * vUv.x;

        vec3 col = mix(uColor, uHotColor, clamp(tipGlow * 0.9 + pulse * 0.75, 0.0, 1.0));
        float intensity = (baseGlow + tipGlow * 1.45 + pulse * 1.65) * head;

        if (intensity < 0.01) discard;
        gl_FragColor = vec4(col * intensity, clamp(intensity, 0.0, 1.0));
      }
    `
    });
}
/**
 * Translucent gradient area curtain beneath the 3D trajectory curve, revealed smoothly with scroll.
 */ function createScrollCurtainMaterial() {
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShaderMaterial"]({
        transparent: true,
        depthWrite: false,
        side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"],
        blending: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdditiveBlending"],
        uniforms: {
            uReveal: {
                value: 0
            },
            uOpacity: {
                value: 0.34
            },
            uColor: {
                value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$three$2f$nexusGeometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND_COLORS"].orange)
            }
        },
        vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
        fragmentShader: /* glsl */ `
      uniform float uReveal;
      uniform float uOpacity;
      uniform vec3 uColor;
      varying vec2 vUv;

      void main() {
        float vertical = pow(clamp(vUv.y, 0.0, 1.0), 1.85);
        float reveal = smoothstep(uReveal + 0.01, uReveal - 0.09, vUv.x);
        float edge = smoothstep(0.0, 0.05, vUv.x) * smoothstep(1.0, 0.95, vUv.x);
        float alpha = vertical * uOpacity * reveal * edge;
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(uColor * (0.68 + vertical * 0.75), alpha);
      }
    `
    });
}
/**
 * Scroll-reactive 3D architectural floor grid shader.
 */ function createScrollGridMaterial() {
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShaderMaterial"]({
        transparent: true,
        depthWrite: false,
        uniforms: {
            uProgress: {
                value: 0
            },
            uOpacity: {
                value: 0.7
            },
            uAccent: {
                value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$three$2f$nexusGeometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND_COLORS"].orange)
            },
            uLine: {
                value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$three$2f$nexusGeometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND_COLORS"].offwhite)
            }
        },
        vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
        fragmentShader: /* glsl */ `
      uniform float uProgress;
      uniform float uOpacity;
      uniform vec3 uAccent;
      uniform vec3 uLine;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float dist = length(p);
        float fade = smoothstep(0.96, 0.14, dist);

        vec2 gCoord = p * 14.0;
        vec2 grid = abs(fract(gCoord - 0.5) - 0.5) / fwidth(gCoord);
        float line = 1.0 - min(min(grid.x, grid.y), 1.0);

        float waveR = fract(uProgress * 2.2);
        float wave = smoothstep(0.06, 0.0, abs(dist - waveR)) * (1.0 - waveR);

        float ring = smoothstep(0.018, 0.0, abs(fract(dist * 3.5) - 0.5)) * smoothstep(0.88, 0.18, dist);

        vec3 col = uLine * (line * 0.14 + ring * 0.14) + uAccent * (wave * 0.6 + smoothstep(0.42, 0.0, dist) * (0.08 + uProgress * 0.14));
        float alpha = clamp((line * 0.16 + ring * 0.16 + wave * 0.42) * fade * uOpacity, 0.0, 0.78);
        gl_FragColor = vec4(col, alpha);
      }
    `
    });
}
function buildCurtainGeometry(curve, baseY, segments = 80) {
    const positions = [];
    const uvs = [];
    const indices = [];
    for(let i = 0; i <= segments; i++){
        const u = i / segments;
        const pt = curve.getPointAt(u);
        positions.push(pt.x, baseY, pt.z);
        uvs.push(u, 0);
        positions.push(pt.x, pt.y, pt.z);
        uvs.push(u, 1);
        if (i < segments) {
            const a = i * 2;
            const b = a + 1;
            const c = a + 2;
            const d = a + 3;
            indices.push(a, c, b, b, c, d);
        }
    }
    const geo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
    geo.setAttribute('position', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Float32BufferAttribute"](positions, 3));
    geo.setAttribute('uv', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Float32BufferAttribute"](uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
}
// Deterministic seeded PRNG for reproducible volumetric constellations
function mulberry32(seed) {
    let a = seed;
    return ()=>{
        a |= 0;
        a = a + 0x6d2b79f5 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}
// Keyframed camera choreography tailored for the full-width expanded OUR APPROACH 3D stage
const CAM_WAYPOINTS = [
    {
        p: 0.00,
        pos: [
            -1.45,
            1.48,
            8.8
        ],
        target: [
            -0.85,
            0.34,
            0.0
        ]
    },
    {
        p: 0.22,
        pos: [
            -1.25,
            1.88,
            7.2
        ],
        target: [
            -0.55,
            0.52,
            0.0
        ]
    },
    {
        p: 0.40,
        pos: [
            -0.45,
            2.08,
            6.4
        ],
        target: [
            -0.35,
            0.72,
            0.14
        ]
    },
    {
        p: 0.64,
        pos: [
            1.42,
            2.45,
            6.25
        ],
        target: [
            0.65,
            1.08,
            0.14
        ]
    },
    {
        p: 0.84,
        pos: [
            0.55,
            2.58,
            7.65
        ],
        target: [
            0.22,
            0.92,
            0.0
        ]
    },
    {
        p: 1.00,
        pos: [
            1.15,
            2.24,
            7.25
        ],
        target: [
            0.05,
            0.72,
            0.0
        ]
    }
];
function sampleCameraWaypoints(p, outPos, outTarget) {
    const clamped = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].clamp(p, 0, 1);
    let i = 0;
    while(i < CAM_WAYPOINTS.length - 2 && clamped > CAM_WAYPOINTS[i + 1].p){
        i++;
    }
    const a = CAM_WAYPOINTS[i];
    const b = CAM_WAYPOINTS[i + 1];
    const localT = smoothstep(a.p, b.p, clamped);
    outPos.set(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(a.pos[0], b.pos[0], localT), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(a.pos[1], b.pos[1], localT), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(a.pos[2], b.pos[2], localT));
    outTarget.set(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(a.target[0], b.target[0], localT), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(a.target[1], b.target[1], localT), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(a.target[2], b.target[2], localT));
}
function ApproachGrowthExperience3D({ progressRef, hoveredStepRef, simplified, mobileBackground = false, onStageChange, onSelectStage, onSceneReady }) {
    _s();
    const stageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasHostRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cardRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([
        null,
        null,
        null,
        null
    ]);
    const svgLinesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([
        null,
        null,
        null,
        null
    ]);
    const svgDotsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([
        null,
        null,
        null,
        null
    ]);
    const progressBarRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [hoveredStage, setHoveredStage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [sceneReady, setSceneReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const hoveredStageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const onStageChangeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onStageChange);
    const onSceneReadyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onSceneReady);
    const profile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$qualityProfile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQualityProfile"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ApproachGrowthExperience3D.useEffect": ()=>{
            hoveredStageRef.current = hoveredStage;
        }
    }["ApproachGrowthExperience3D.useEffect"], [
        hoveredStage
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ApproachGrowthExperience3D.useEffect": ()=>{
            onStageChangeRef.current = onStageChange;
        }
    }["ApproachGrowthExperience3D.useEffect"], [
        onStageChange
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ApproachGrowthExperience3D.useEffect": ()=>{
            onSceneReadyRef.current = onSceneReady;
        }
    }["ApproachGrowthExperience3D.useEffect"], [
        onSceneReady
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ApproachGrowthExperience3D.useEffect": ()=>{
            const host = canvasHostRef.current;
            const stage = stageRef.current;
            if (!host || !stage || !profile.webglSupported) return;
            const width = Math.max(host.clientWidth, 300);
            const height = Math.max(host.clientHeight, 300);
            const isLightGpu = simplified || mobileBackground;
            const scene = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Scene"]();
            scene.background = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](0x040406);
            scene.fog = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FogExp2"](0x040406, mobileBackground ? 0.03 : 0.036);
            const renderer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WebGLRenderer"]({
                antialias: !profile.enableBloom || isLightGpu,
                powerPreference: 'high-performance',
                alpha: false
            });
            renderer.setPixelRatio(Math.min(profile.dpr, isLightGpu ? 1.5 : 2));
            renderer.setSize(width, height);
            renderer.toneMapping = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACESFilmicToneMapping"];
            renderer.toneMappingExposure = mobileBackground ? 1.16 : 1.1;
            renderer.outputColorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"];
            renderer.shadowMap.enabled = !isLightGpu;
            renderer.shadowMap.type = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PCFShadowMap"];
            host.appendChild(renderer.domElement);
            const envMap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$three$2f$nexusGeometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createStudioEnvironment"])(renderer, 'dark');
            scene.environment = envMap;
            const computeFov = {
                "ApproachGrowthExperience3D.useEffect.computeFov": (w, h)=>{
                    if (mobileBackground && h > w) return 46;
                    if (w < 540) return 45;
                    if (w < 900) return 39;
                    return 34;
                }
            }["ApproachGrowthExperience3D.useEffect.computeFov"];
            const camera = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PerspectiveCamera"](computeFov(width, height), width / height, 0.1, 70);
            const camPos = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
            const camTarget = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
            const staticFinal = simplified && !mobileBackground || profile.reducedMotion;
            sampleCameraWaypoints(staticFinal ? 1 : progressRef.current, camPos, camTarget);
            camera.position.copy(camPos);
            camera.lookAt(camTarget);
            // Post-processing: multisampled HalfFloat composer + restrained bloom (desktop high-tier only)
            let composer = null;
            let bloomPass = null;
            if (profile.enableBloom && !isLightGpu) {
                const rt = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WebGLRenderTarget"](width, height, {
                    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HalfFloatType"],
                    samples: 4
                });
                composer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$EffectComposer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EffectComposer"](renderer, rt);
                composer.addPass(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$RenderPass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RenderPass"](scene, camera));
                bloomPass = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$UnrealBloomPass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UnrealBloomPass"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](width, height), 0.25, 0.45, 0.85);
                composer.addPass(bloomPass);
                composer.addPass(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$OutputPass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OutputPass"]());
            }
            // Dynamic Studio Lighting Rig
            const hemiLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HemisphereLight"](0xeef2ff, 0x160906, 0.45);
            scene.add(hemiLight);
            const keyLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DirectionalLight"](0xfff5ef, 1.45);
            keyLight.position.set(5.5, 8.5, 6.2);
            if (!isLightGpu) {
                keyLight.castShadow = true;
                keyLight.shadow.mapSize.set(1024, 1024);
                keyLight.shadow.camera.near = 1;
                keyLight.shadow.camera.far = 24;
                keyLight.shadow.camera.left = -5;
                keyLight.shadow.camera.right = 5;
                keyLight.shadow.camera.top = 5;
                keyLight.shadow.camera.bottom = -5;
                keyLight.shadow.bias = -0.0005;
            }
            scene.add(keyLight);
            const rimLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DirectionalLight"](0xc2d3f2, 1.2);
            rimLight.position.set(-6.5, 4.5, -5);
            scene.add(rimLight);
            const orangeAccentLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointLight"](__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$three$2f$nexusGeometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND_COLORS"].orange, 6.5, 16, 2);
            orangeAccentLight.position.set(0, 1.2, 1.2);
            scene.add(orangeAccentLight);
            const brushedMap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$three$2f$nexusGeometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createBrushedMetalRoughnessMap"])(256);
            // Architectural Materials (unchanged Nexus Lab material language)
            const deckMat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
                color: 0x09090d,
                metalness: 0.86,
                roughness: 0.28,
                roughnessMap: brushedMap,
                clearcoat: 0.65,
                clearcoatRoughness: 0.18,
                envMapIntensity: 1.35
            });
            const titaniumMat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
                color: 0x454752,
                metalness: 0.94,
                roughness: 0.22,
                envMapIntensity: 1.4
            });
            const barObsidianMat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
                color: 0x121217,
                metalness: 0.88,
                roughness: 0.24,
                roughnessMap: brushedMap,
                clearcoat: 0.72,
                clearcoatRoughness: 0.14,
                envMapIntensity: 1.55
            });
            const glassCapMat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
                color: 0xf4f4f6,
                transparent: true,
                opacity: 0.34,
                roughness: 0.08,
                metalness: 0.08,
                clearcoat: 1.0,
                clearcoatRoughness: 0.06,
                depthWrite: false
            });
            const orangeEmissiveMat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$three$2f$nexusGeometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND_COLORS"].orange,
                emissive: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$three$2f$nexusGeometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND_COLORS"].orange),
                emissiveIntensity: 2.2,
                roughness: 0.18,
                metalness: 0.1
            });
            const offwhiteEmissiveMat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$three$2f$nexusGeometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND_COLORS"].offwhite,
                emissive: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$three$2f$nexusGeometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND_COLORS"].offwhite),
                emissiveIntensity: 0.85,
                roughness: 0.24,
                metalness: 0.4
            });
            // Root Scene Group
            const root = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
            root.position.set(0.0, -0.68, 0);
            scene.add(root);
            // 3D Architectural Grid Floor
            const gridMat = createScrollGridMaterial();
            const gridMesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](16, 16), gridMat);
            gridMesh.rotation.x = -Math.PI / 2;
            gridMesh.position.y = -0.26;
            root.add(gridMesh);
            // Suspended Brushed-Obsidian Analytics Deck
            const deckGroup = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
            const deckW = 5.9;
            const deckD = 2.4;
            const deckH = 0.14;
            const deckMesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](deckW, deckH, deckD), deckMat);
            deckMesh.position.y = -deckH / 2;
            deckMesh.receiveShadow = !simplified;
            deckGroup.add(deckMesh);
            const deckEdges = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineSegments"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EdgesGeometry"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](deckW + 0.015, deckH + 0.015, deckD + 0.015)), new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineBasicMaterial"]({
                color: 0x5c5e66,
                transparent: true,
                opacity: 0.55
            }));
            deckEdges.position.y = -deckH / 2;
            deckGroup.add(deckEdges);
            // Smoked glass calibration backplane + horizontal reference rails
            const backGlass = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](deckW - 0.16, 3.05), new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
                color: 0x14141a,
                transparent: true,
                opacity: 0.2,
                roughness: 0.1,
                metalness: 0.1,
                clearcoat: 1.0,
                depthWrite: false,
                side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
            }));
            backGlass.position.set(0, 1.52, -0.78);
            deckGroup.add(backGlass);
            for(let r = 0; r < 4; r++){
                const rail = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](deckW - 0.34, 0.007, 0.007), r === 3 ? orangeEmissiveMat : titaniumMat);
                rail.position.set(0, 0.5 + r * 0.7, -0.76);
                deckGroup.add(rail);
            }
            root.add(deckGroup);
            // 9 Sculpted 3D Bars sweeping upward from Discover -> Define -> Create -> Improve
            const barSpacing = 0.6;
            const startX = -((BAR_HEIGHTS.length - 1) * barSpacing) / 2;
            const stageBarSet = new Set(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APPROACH_STAGES"].map({
                "ApproachGrowthExperience3D.useEffect": (s)=>s.barIndex
            }["ApproachGrowthExperience3D.useEffect"]));
            const barEntries = [];
            const curvePts = [];
            BAR_HEIGHTS.forEach({
                "ApproachGrowthExperience3D.useEffect": (h, i)=>{
                    const x = startX + i * barSpacing;
                    const g = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
                    g.position.set(x, 0, -0.18);
                    const isPeak = i >= 6;
                    const isStageBar = stageBarSet.has(i);
                    const bodyMat = barObsidianMat.clone();
                    if (isPeak) {
                        bodyMat.color.setHex(0x1b100e);
                        bodyMat.emissive.setHex(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$three$2f$nexusGeometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND_COLORS"].orange);
                        bodyMat.emissiveIntensity = 0.2;
                    }
                    const bodyGeo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.32, 1, 0.36);
                    bodyGeo.translate(0, 0.5, 0);
                    const body = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](bodyGeo, bodyMat);
                    body.castShadow = !simplified;
                    body.receiveShadow = !simplified;
                    g.add(body);
                    const cap = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.34, 0.055, 0.38), glassCapMat);
                    g.add(cap);
                    const capStrip = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.33, 0.018, 0.022), isPeak || isStageBar ? orangeEmissiveMat : offwhiteEmissiveMat);
                    g.add(capStrip);
                    const dataNode = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OctahedronGeometry"](0.048, 0), isStageBar || isPeak ? orangeEmissiveMat : offwhiteEmissiveMat);
                    g.add(dataNode);
                    root.add(g);
                    barEntries.push({
                        group: g,
                        body,
                        bodyMat,
                        cap,
                        capStrip,
                        dataNode,
                        targetH: h,
                        isPeak,
                        isStageBar
                    });
                    curvePts.push(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](x, h + 0.2, 0.24));
                }
            }["ApproachGrowthExperience3D.useEffect"]);
            // Sweeping 3D Trajectory Curve (progressive draw via drawRange + custom GLSL pulse shader)
            const growthCurve = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CatmullRomCurve3"](curvePts, false, 'catmullrom', 0.45);
            const tubeGeo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TubeGeometry"](growthCurve, 140, 0.036, 12, false);
            const totalTubeIndices = tubeGeo.index ? tubeGeo.index.count : 0;
            const tubeMat = createScrollCurveMaterial();
            const curveMesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](tubeGeo, tubeMat);
            root.add(curveMesh);
            const guidePts = curvePts.map({
                "ApproachGrowthExperience3D.useEffect.guidePts": (pt)=>pt.clone().add(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, -0.055, -0.02))
            }["ApproachGrowthExperience3D.useEffect.guidePts"]);
            const guideCurve = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CatmullRomCurve3"](guidePts, false, 'catmullrom', 0.45);
            const guideGeo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TubeGeometry"](guideCurve, 100, 0.008, 6, false);
            const totalGuideIndices = guideGeo.index ? guideGeo.index.count : 0;
            const guideMesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](guideGeo, titaniumMat);
            root.add(guideMesh);
            // Translucent area-under-curve gradient curtain
            const curtainGeo = buildCurtainGeometry(growthCurve, 0.01, 80);
            const curtainMat = createScrollCurtainMaterial();
            const curtainMesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](curtainGeo, curtainMat);
            root.add(curtainMesh);
            // 4 Process Stage Milestone Beacons on the 3D Curve (Discover, Define, Create, Improve)
            const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
            const stageNodes = [];
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APPROACH_STAGES"].forEach({
                "ApproachGrowthExperience3D.useEffect": (stageSpec)=>{
                    const pt = curvePts[stageSpec.barIndex].clone();
                    const g = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
                    g.position.copy(pt);
                    const coreMat = orangeEmissiveMat.clone();
                    const core = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OctahedronGeometry"](0.125, 0), coreMat);
                    const ring = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](0.22, 0.012, 12, 48), titaniumMat);
                    const halo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](0.29, 0.01, 10, 48), coreMat);
                    halo.rotation.x = Math.PI / 2.2;
                    const pinGeo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.006, 0.006, pt.y, 6);
                    pinGeo.translate(0, -pt.y / 2, 0);
                    const pin = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](pinGeo, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$three$2f$nexusGeometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND_COLORS"].offwhite,
                        transparent: true,
                        opacity: 0.24
                    }));
                    // Crisp 3D numeric index badge floating just above each milestone beacon
                    const idleBadgeTex = createBeaconBadgeTexture(stageSpec.number, false, maxAnisotropy);
                    const activeBadgeTex = createBeaconBadgeTexture(stageSpec.number, true, maxAnisotropy);
                    const badgeMat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SpriteMaterial"]({
                        map: idleBadgeTex,
                        transparent: true,
                        depthWrite: false,
                        depthTest: false,
                        toneMapped: false
                    });
                    const badgeSprite = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sprite"](badgeMat);
                    badgeSprite.position.set(0, 0.42, 0.06);
                    badgeSprite.scale.set(0.46, 0.23, 1);
                    badgeSprite.renderOrder = 8;
                    const worldAnchor = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Object3D"]();
                    worldAnchor.position.set(0, 0.14, 0);
                    g.add(core, ring, halo, pin, badgeSprite, worldAnchor);
                    root.add(g);
                    stageNodes.push({
                        group: g,
                        halo,
                        coreMat,
                        worldAnchor,
                        curvePt: pt,
                        badgeMat,
                        idleBadgeTex,
                        activeBadgeTex,
                        isActiveTex: false
                    });
                }
            }["ApproachGrowthExperience3D.useEffect"]);
            // Instanced Curve Flow Particles travelling along the trajectory
            const flowCount = isLightGpu ? 34 : 60;
            const flowGeo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OctahedronGeometry"](0.028, 0);
            const flowMat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: 0xff7547
            });
            const flowMesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InstancedMesh"](flowGeo, flowMat, flowCount);
            root.add(flowMesh);
            // Instanced Volumetric Particle Constellation converging as stages progress to Improve
            const particleCount = isLightGpu ? 240 : profile.tier === 'high' ? 1100 : 600;
            const kwGeo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OctahedronGeometry"](0.015, 0);
            const kwMat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: 0xffffff,
                transparent: true,
                opacity: 0.72
            });
            const constellationCloud = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InstancedMesh"](kwGeo, kwMat, particleCount);
            const rand = mulberry32(8421);
            const particleSeeds = Array.from({
                length: particleCount
            }, {
                "ApproachGrowthExperience3D.useEffect.particleSeeds": (_, i)=>{
                    const angle = rand() * Math.PI * 2;
                    const spreadR = 4.8 + rand() * 5.4;
                    const startXPos = Math.cos(angle) * spreadR;
                    const startYPos = (rand() - 0.25) * 6.4;
                    const startZPos = Math.sin(angle) * spreadR * 0.85;
                    const u = rand();
                    const curveSample = growthCurve.getPointAt(u);
                    const targetX = curveSample.x + (rand() - 0.5) * 2.3;
                    const targetY = Math.max(0.08, curveSample.y + (rand() - 0.42) * 1.45);
                    const targetZ = curveSample.z + (rand() - 0.5) * 2.15;
                    return {
                        startX: startXPos,
                        startY: startYPos,
                        startZ: startZPos,
                        targetX,
                        targetY,
                        targetZ,
                        isIntroParticle: i < (simplified ? 42 : 100),
                        scale: 0.45 + rand() * 1.15,
                        phase: rand() * Math.PI * 2
                    };
                }
            }["ApproachGrowthExperience3D.useEffect.particleSeeds"]);
            const colorScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]();
            for(let i = 0; i < particleCount; i++){
                const pick = i % 5 === 0 ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$three$2f$nexusGeometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND_COLORS"].orange : i % 5 === 1 ? 0xff7043 : 0xdadce2;
                colorScratch.setHex(pick);
                constellationCloud.setColorAt(i, colorScratch);
            }
            if (constellationCloud.instanceColor) constellationCloud.instanceColor.needsUpdate = true;
            root.add(constellationCloud);
            // Subtle Pointer Hover Parallax
            const pointer = {
                x: 0,
                y: 0
            };
            const smoothPointer = {
                x: 0,
                y: 0
            };
            const onPointerMove = {
                "ApproachGrowthExperience3D.useEffect.onPointerMove": (e)=>{
                    const rect = stage.getBoundingClientRect();
                    pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
                    pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
                }
            }["ApproachGrowthExperience3D.useEffect.onPointerMove"];
            const onPointerLeave = {
                "ApproachGrowthExperience3D.useEffect.onPointerLeave": ()=>{
                    pointer.x = 0;
                    pointer.y = 0;
                }
            }["ApproachGrowthExperience3D.useEffect.onPointerLeave"];
            stage.addEventListener('pointermove', onPointerMove, {
                passive: true
            });
            stage.addEventListener('pointerleave', onPointerLeave, {
                passive: true
            });
            // ResizeObserver
            let hostW = width;
            let hostH = height;
            const resizeObserver = new ResizeObserver({
                "ApproachGrowthExperience3D.useEffect": (entries)=>{
                    const entry = entries[0];
                    if (!entry) return;
                    hostW = Math.max(Math.round(entry.contentRect.width), 260);
                    hostH = Math.max(Math.round(entry.contentRect.height), 260);
                    camera.aspect = hostW / hostH;
                    camera.fov = computeFov(hostW, hostH);
                    camera.updateProjectionMatrix();
                    renderer.setSize(hostW, hostH);
                    composer?.setSize(hostW, hostH);
                    bloomPass?.resolution.set(hostW, hostH);
                }
            }["ApproachGrowthExperience3D.useEffect"]);
            resizeObserver.observe(host);
            const timer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Timer"]();
            timer.connect(document);
            const dummy = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Object3D"]();
            const scratchPt = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
            const desiredCamPos = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
            const desiredCamTarget = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
            const currentCamTarget = camTarget.clone();
            const projVec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
            let smoothP = staticFinal ? 1 : progressRef.current;
            let lastStageIdx = -1;
            let isVisible = true;
            const getStageIndex = {
                "ApproachGrowthExperience3D.useEffect.getStageIndex": (p)=>{
                    if (p < 0.27) return 0;
                    if (p < 0.52) return 1;
                    if (p < 0.76) return 2;
                    return 3;
                }
            }["ApproachGrowthExperience3D.useEffect.getStageIndex"];
            const updateDOMOverlays = {
                "ApproachGrowthExperience3D.useEffect.updateDOMOverlays": (p, hostRect)=>{
                    if (mobileBackground) return;
                    if (progressBarRef.current) {
                        progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
                    }
                    const explicitHover = hoveredStageRef.current ?? hoveredStepRef.current;
                    const finalReveal = smoothstep(0.86, 0.96, p);
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APPROACH_STAGES"].forEach({
                        "ApproachGrowthExperience3D.useEffect.updateDOMOverlays": (stageSpec, idx)=>{
                            const cardEl = cardRefs.current[idx];
                            const lineEl = svgLinesRef.current[idx];
                            const dotEl = svgDotsRef.current[idx];
                            const enterT = simplified ? 1 : easeOutCubic(smoothstep(stageSpec.enterStart, stageSpec.enterEnd, p));
                            const inStageWindow = p >= stageSpec.focusStart && p < stageSpec.focusEnd;
                            const isPrimaryFocus = explicitHover === idx || explicitHover === null && (inStageWindow || finalReveal > 0.45);
                            if (cardEl && !simplified) {
                                const translateY = (1 - enterT) * 22;
                                const scale = 0.9 + enterT * 0.1 + (isPrimaryFocus ? 0.02 : 0);
                                cardEl.style.opacity = enterT.toFixed(3);
                                cardEl.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
                                cardEl.style.pointerEvents = enterT > 0.3 ? 'auto' : 'none';
                                cardEl.dataset.active = isPrimaryFocus ? 'true' : 'false';
                            } else if (cardEl && simplified) {
                                cardEl.style.opacity = '1';
                                cardEl.style.transform = 'none';
                                cardEl.dataset.active = explicitHover === idx ? 'true' : 'false';
                            }
                            // Live 3D-to-2D SVG leader line connecting each glowing 3D beacon to its anchored stage card
                            if (lineEl && dotEl && cardEl && !simplified) {
                                const node = stageNodes[idx];
                                node.worldAnchor.getWorldPosition(projVec);
                                projVec.project(camera);
                                const sx = (projVec.x * 0.5 + 0.5) * hostW;
                                const sy = (-projVec.y * 0.5 + 0.5) * hostH;
                                const cRect = cardEl.getBoundingClientRect();
                                const cLeft = cRect.left - hostRect.left;
                                const cTop = cRect.top - hostRect.top;
                                const cx = cLeft + cRect.width * 0.5;
                                const cy = sy > cTop + cRect.height * 0.5 ? cTop + cRect.height : cTop;
                                lineEl.setAttribute('x1', sx.toFixed(1));
                                lineEl.setAttribute('y1', sy.toFixed(1));
                                lineEl.setAttribute('x2', cx.toFixed(1));
                                lineEl.setAttribute('y2', cy.toFixed(1));
                                lineEl.style.opacity = (enterT * (isPrimaryFocus ? 0.92 : 0.42)).toFixed(3);
                                dotEl.setAttribute('cx', sx.toFixed(1));
                                dotEl.setAttribute('cy', sy.toFixed(1));
                                dotEl.style.opacity = enterT.toFixed(3);
                            }
                        }
                    }["ApproachGrowthExperience3D.useEffect.updateDOMOverlays"]);
                }
            }["ApproachGrowthExperience3D.useEffect.updateDOMOverlays"];
            const animate = {
                "ApproachGrowthExperience3D.useEffect.animate": ()=>{
                    if (!isVisible) return;
                    timer.update();
                    const delta = Math.min(timer.getDelta(), 0.05);
                    const elapsed = profile.reducedMotion ? 0 : timer.getElapsed();
                    const targetP = staticFinal ? 1 : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].clamp(progressRef.current, 0, 1);
                    smoothP = profile.reducedMotion || staticFinal ? targetP : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(smoothP, targetP, mobileBackground ? 7.5 : 9.5, delta);
                    const p = smoothP;
                    const stageIdx = getStageIndex(p);
                    if (stageIdx !== lastStageIdx) {
                        lastStageIdx = stageIdx;
                        onStageChangeRef.current?.(stageIdx);
                    }
                    if (mobileBackground && stage) {
                        stage.dataset.progress = p.toFixed(3);
                        stage.dataset.stage = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APPROACH_STAGES"][stageIdx]?.id ?? 'discover';
                    }
                    smoothPointer.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(smoothPointer.x, pointer.x, 4.5, delta);
                    smoothPointer.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(smoothPointer.y, pointer.y, 4.5, delta);
                    sampleCameraWaypoints(p, desiredCamPos, desiredCamTarget);
                    // Portrait mobile framing: pull camera gently back so all 9 bars, curve & 4 beacons stay visible
                    if (mobileBackground) {
                        const aspect = hostW / Math.max(hostH, 1);
                        const portraitZBoost = aspect < 0.9 ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].clamp((0.92 - aspect) * 9.8, 1.2, 4.6) : 0.6;
                        desiredCamPos.z += portraitZBoost;
                        desiredCamPos.y += 0.28 + Math.sin(elapsed * 0.55) * 0.08;
                        desiredCamPos.x += Math.cos(elapsed * 0.38) * 0.14;
                        desiredCamTarget.y += 0.16;
                    }
                    const activeFocusStage = hoveredStageRef.current ?? hoveredStepRef.current;
                    if (activeFocusStage !== null && stageNodes[activeFocusStage]) {
                        const focusPt = stageNodes[activeFocusStage].curvePt;
                        desiredCamTarget.lerp(focusPt, mobileBackground ? 0.42 : 0.34);
                        desiredCamPos.z -= mobileBackground ? 0.55 : 0.35;
                    }
                    desiredCamPos.x += smoothPointer.x * 0.42;
                    desiredCamPos.y -= smoothPointer.y * 0.22;
                    if (profile.reducedMotion) {
                        camera.position.copy(desiredCamPos);
                        currentCamTarget.copy(desiredCamTarget);
                    } else {
                        camera.position.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(camera.position.x, desiredCamPos.x, 6.5, delta);
                        camera.position.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(camera.position.y, desiredCamPos.y, 6.5, delta);
                        camera.position.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(camera.position.z, desiredCamPos.z, 6.5, delta);
                        currentCamTarget.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(currentCamTarget.x, desiredCamTarget.x, 6.5, delta);
                        currentCamTarget.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(currentCamTarget.y, desiredCamTarget.y, 6.5, delta);
                        currentCamTarget.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(currentCamTarget.z, desiredCamTarget.z, 6.5, delta);
                    }
                    camera.lookAt(currentCamTarget);
                    const expandScale = 0.95 + smoothstep(0.68, 0.9, p) * 0.08;
                    root.scale.setScalar(expandScale);
                    root.rotation.y = -0.2 + (p - 0.5) * 0.26 + smoothPointer.x * 0.08 + (mobileBackground ? Math.sin(elapsed * 0.32) * 0.06 : 0);
                    // Floor grid & suspended analytics deck
                    gridMat.uniforms.uProgress.value = Math.max(0.06, p + (mobileBackground ? elapsed * 0.04 % 1 : 0));
                    gridMat.uniforms.uOpacity.value = 0.54 + smoothstep(0.0, 0.14, p) * 0.32;
                    const deckReveal = 0.3 + easeOutCubic(smoothstep(0.02, 0.2, p)) * 0.7;
                    deckGroup.scale.set(0.82 + deckReveal * 0.18, Math.max(0.12, deckReveal), 0.82 + deckReveal * 0.18);
                    // Studio lighting crescendo
                    keyLight.intensity = 1.4 + smoothstep(0.12, 0.45, p) * 1.0 + smoothstep(0.84, 1.0, p) * 0.25;
                    rimLight.intensity = 1.1 + smoothstep(0.18, 0.7, p) * 0.72;
                    hemiLight.intensity = 0.46 + smoothstep(0.15, 0.85, p) * 0.34;
                    const curveDraw = (mobileBackground ? 0.2 : 0.14) + smoothstep(0.0, 0.84, p) * (mobileBackground ? 0.8 : 0.86);
                    growthCurve.getPointAt(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].clamp(curveDraw, 0.01, 0.99), scratchPt);
                    orangeAccentLight.position.set(scratchPt.x, scratchPt.y + 0.55, scratchPt.z + 0.85);
                    orangeAccentLight.intensity = 6.8 + curveDraw * 9.5 + (activeFocusStage !== null ? 3.2 : 0);
                    // 9 3D Architectural Bars rising progressively from Discover -> Improve
                    barEntries.forEach({
                        "ApproachGrowthExperience3D.useEffect.animate": (bar, i)=>{
                            const barStart = i * 0.072;
                            const barEnd = barStart + 0.16;
                            const tRise = i <= 1 ? Math.max(0.45, easeOutCubic(smoothstep(barStart, barEnd, p))) : easeOutCubic(smoothstep(barStart, barEnd, p));
                            const stageBoost = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APPROACH_STAGES"].reduce({
                                "ApproachGrowthExperience3D.useEffect.animate.stageBoost": (acc, st, sIdx)=>{
                                    if (st.barIndex !== i) return acc;
                                    const focused = activeFocusStage === sIdx || activeFocusStage === null && p >= st.focusStart && p < st.focusEnd;
                                    return Math.max(acc, focused ? 1 : 0);
                                }
                            }["ApproachGrowthExperience3D.useEffect.animate.stageBoost"], 0);
                            const subtlePulse = mobileBackground ? Math.sin(elapsed * 1.6 + i * 0.55) * 0.025 * tRise : 0;
                            const h = Math.max(0.001, bar.targetH * tRise + stageBoost * 0.14 + subtlePulse);
                            bar.group.visible = tRise > 0.008;
                            bar.body.scale.y = h;
                            bar.cap.position.y = h + 0.045;
                            bar.capStrip.position.set(0, h + 0.015, 0.185);
                            bar.dataNode.position.set(0, h + 0.22, 0.12);
                            bar.dataNode.scale.setScalar(tRise * (0.85 + stageBoost * 0.45));
                            bar.dataNode.rotation.y = p * Math.PI * 3 + elapsed * 0.6 + i;
                            if (bar.isPeak || bar.isStageBar) {
                                bar.bodyMat.emissive.setHex(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$three$2f$nexusGeometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND_COLORS"].orange);
                                bar.bodyMat.emissiveIntensity = (bar.isPeak ? 0.18 * tRise : 0.05) + stageBoost * 0.42;
                            }
                        }
                    }["ApproachGrowthExperience3D.useEffect.animate"]);
                    // Progressive Growth Curve Draw
                    const visibleTubeCount = Math.floor(totalTubeIndices / 3 * curveDraw) * 3;
                    tubeGeo.setDrawRange(0, visibleTubeCount);
                    const visibleGuideCount = Math.floor(totalGuideIndices / 3 * curveDraw) * 3;
                    guideGeo.setDrawRange(0, visibleGuideCount);
                    const pulseWindow = smoothstep(0.18, 0.32, p) * (1 - smoothstep(0.82, 0.94, p));
                    tubeMat.uniforms.uProgress.value = curveDraw;
                    tubeMat.uniforms.uPulseCenter.value = mobileBackground ? (p * 0.7 + elapsed * 0.22) % 1 : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].clamp(p * 1.12, 0, 1);
                    tubeMat.uniforms.uPulseBoost.value = 0.45 + pulseWindow * 1.3 + (activeFocusStage !== null ? 0.7 : 0);
                    curtainMat.uniforms.uReveal.value = smoothstep(0.06, 0.85, p);
                    curtainMat.uniforms.uOpacity.value = 0.18 + smoothstep(0.2, 0.88, p) * 0.24;
                    // 4 Stage Beacons (Discover, Define, Create, Improve)
                    stageNodes.forEach({
                        "ApproachGrowthExperience3D.useEffect.animate": (node, idx)=>{
                            const st = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APPROACH_STAGES"][idx];
                            const appear = idx === 0 ? Math.max(0.75, easeOutCubic(smoothstep(st.enterStart, st.enterEnd, p))) : easeOutCubic(smoothstep(st.enterStart - 0.03, st.enterEnd, p));
                            const isFocused = activeFocusStage === idx || activeFocusStage === null && p >= st.focusStart && p < st.focusEnd;
                            node.group.visible = appear > 0.01;
                            node.group.scale.setScalar(Math.max(0.001, appear * (isFocused ? 1.36 : 1.0)));
                            node.group.rotation.y = p * Math.PI * 4.5 + elapsed * 0.8 + idx * 1.2;
                            node.halo.rotation.z = -p * Math.PI * 5.5 - elapsed * 1.1;
                            node.coreMat.emissiveIntensity = 1.85 + (isFocused ? 1.8 : 0.35);
                            if (node.isActiveTex !== isFocused) {
                                node.isActiveTex = isFocused;
                                node.badgeMat.map = isFocused ? node.activeBadgeTex : node.idleBadgeTex;
                                node.badgeMat.needsUpdate = true;
                            }
                        }
                    }["ApproachGrowthExperience3D.useEffect.animate"]);
                    // Flowing Energy Particles along the trajectory curve (scroll + gentle live flow)
                    const flowPresence = mobileBackground ? Math.max(0.55, smoothstep(0.1, 0.4, p)) : smoothstep(0.3, 0.5, p);
                    flowMesh.visible = flowPresence > 0.01;
                    if (flowMesh.visible) {
                        for(let i = 0; i < flowCount; i++){
                            const u = (i / flowCount + p * 2.4 + (mobileBackground ? elapsed * 0.16 : 0)) % 1;
                            if (u > curveDraw) {
                                dummy.scale.setScalar(0.0001);
                            } else {
                                growthCurve.getPointAt(u, scratchPt);
                                const swirl = u * Math.PI * 10 + i * 0.7 + p * 8 + elapsed * 1.2;
                                dummy.position.set(scratchPt.x + Math.cos(swirl) * 0.08, scratchPt.y + Math.sin(swirl) * 0.08, scratchPt.z + Math.cos(swirl * 0.7) * 0.08);
                                dummy.rotation.set(swirl, swirl * 0.5, 0);
                                dummy.scale.setScalar(flowPresence * (0.65 + Math.sin(u * Math.PI) * 0.65));
                            }
                            dummy.updateMatrix();
                            flowMesh.setMatrixAt(i, dummy.matrix);
                        }
                        flowMesh.instanceMatrix.needsUpdate = true;
                    }
                    // Ambient particles + volumetric convergence in Create -> Improve
                    const introPresence = 0.65 + smoothstep(0.0, 0.12, p) * 0.35;
                    const convergeT = easeOutCubic(smoothstep(0.66, 0.86, p));
                    const cloudAppear = smoothstep(0.58, 0.76, p);
                    for(let i = 0; i < particleCount; i++){
                        const s = particleSeeds[i];
                        if (s.isIntroParticle) {
                            const driftX = Math.sin(p * 6 + elapsed * 0.55 + s.phase) * 0.25;
                            const driftY = Math.cos(p * 5 + elapsed * 0.45 + s.phase) * 0.2;
                            const x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(s.startX * 0.55 + driftX, s.targetX, convergeT);
                            const y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(0.4 + Math.abs(s.startY) * 0.35 + driftY, s.targetY, convergeT);
                            const z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(s.startZ * 0.55, s.targetZ, convergeT);
                            dummy.position.set(x, y, z);
                            dummy.rotation.set(p * 4 + elapsed * 0.4 + s.phase, p * 3, 0);
                            dummy.scale.setScalar(s.scale * introPresence);
                        } else if (cloudAppear > 0.01) {
                            const x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(s.startX, s.targetX, convergeT);
                            const y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(s.startY + 1.2, s.targetY, convergeT);
                            const z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(s.startZ, s.targetZ, convergeT);
                            dummy.position.set(x, y, z);
                            dummy.rotation.set(s.phase + p * 5 + elapsed * 0.35, s.phase * 0.5, 0);
                            dummy.scale.setScalar(s.scale * cloudAppear * (0.65 + convergeT * 0.45));
                        } else {
                            dummy.scale.setScalar(0.0001);
                        }
                        dummy.updateMatrix();
                        constellationCloud.setMatrixAt(i, dummy.matrix);
                    }
                    constellationCloud.instanceMatrix.needsUpdate = true;
                    root.updateMatrixWorld(true);
                    if (composer) {
                        composer.render();
                    } else {
                        renderer.render(scene, camera);
                    }
                    updateDOMOverlays(p, host.getBoundingClientRect());
                }
            }["ApproachGrowthExperience3D.useEffect.animate"];
            const observer = new IntersectionObserver({
                "ApproachGrowthExperience3D.useEffect": ([entry])=>{
                    isVisible = Boolean(entry?.isIntersecting);
                    if (isVisible) {
                        renderer.setAnimationLoop(animate);
                    } else {
                        renderer.setAnimationLoop(null);
                    }
                }
            }["ApproachGrowthExperience3D.useEffect"], {
                threshold: 0.01
            });
            observer.observe(stage);
            animate();
            renderer.setAnimationLoop(animate);
            setSceneReady(true);
            onSceneReadyRef.current?.();
            return ({
                "ApproachGrowthExperience3D.useEffect": ()=>{
                    renderer.setAnimationLoop(null);
                    observer.disconnect();
                    resizeObserver.disconnect();
                    stage.removeEventListener('pointermove', onPointerMove);
                    stage.removeEventListener('pointerleave', onPointerLeave);
                    composer?.dispose();
                    envMap.dispose();
                    brushedMap.dispose();
                    stageNodes.forEach({
                        "ApproachGrowthExperience3D.useEffect": (n)=>{
                            n.idleBadgeTex.dispose();
                            n.activeBadgeTex.dispose();
                        }
                    }["ApproachGrowthExperience3D.useEffect"]);
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$three$2f$nexusGeometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["disposeObject3D"])(scene);
                    renderer.dispose();
                    if (renderer.domElement.parentNode === host) {
                        host.removeChild(renderer.domElement);
                    }
                }
            })["ApproachGrowthExperience3D.useEffect"];
        }
    }["ApproachGrowthExperience3D.useEffect"], [
        profile.dpr,
        profile.enableBloom,
        profile.reducedMotion,
        profile.tier,
        profile.webglSupported,
        progressRef,
        hoveredStepRef,
        simplified,
        mobileBackground
    ]);
    if (mobileBackground) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: stageRef,
            className: `approach-mobile-3d-host ${sceneReady ? 'approach-mobile-3d-host--ready' : ''}`,
            "data-progress": "0",
            "data-stage": "discover",
            "aria-hidden": "true",
            children: profile.webglSupported ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: canvasHostRef,
                className: "approach-growth-module__canvas"
            }, void 0, false, {
                fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                lineNumber: 1117,
                columnNumber: 11
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "approach-growth-module__fallback"
            }, void 0, false, {
                fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                lineNumber: 1119,
                columnNumber: 11
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
            lineNumber: 1109,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: stageRef,
        className: `approach-growth-module approach-growth-module--expanded ${sceneReady ? 'approach-growth-module--ready' : ''}`,
        "aria-label": "Scroll-driven 3D Organic Growth Trajectory visualising Nexus Lab's four process stages: Discover, Define, Create, and Improve",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "approach-growth-module__bar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "approach-growth-module__tag",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                                lineNumber: 1133,
                                columnNumber: 11
                            }, this),
                            " ORGANIC GROWTH TRAJECTORY"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                        lineNumber: 1132,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "approach-growth-module__meta",
                        children: "DISCOVER · DEFINE · CREATE · IMPROVE"
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                        lineNumber: 1135,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                lineNumber: 1131,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "approach-growth-module__viewport approach-growth-module__viewport--expanded",
                children: [
                    profile.webglSupported ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: canvasHostRef,
                        className: "approach-growth-module__canvas",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                        lineNumber: 1142,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "approach-growth-module__fallback",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                        lineNumber: 1144,
                        columnNumber: 11
                    }, this),
                    !simplified && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        className: "approach-growth-module__leaders",
                        "aria-hidden": "true",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APPROACH_STAGES"].map((stageSpec, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: `growth-leader ${hoveredStage === idx ? 'growth-leader--active' : ''}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        ref: (el)=>{
                                            svgLinesRef.current[idx] = el;
                                        },
                                        x1: "0",
                                        y1: "0",
                                        x2: "0",
                                        y2: "0"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                                        lineNumber: 1155,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        ref: (el)=>{
                                            svgDotsRef.current[idx] = el;
                                        },
                                        cx: "0",
                                        cy: "0",
                                        r: hoveredStage === idx ? 4.5 : 3.2
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                                        lineNumber: 1162,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, stageSpec.id, true, {
                                fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                                lineNumber: 1151,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                        lineNumber: 1149,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `growth-stats-layer ${simplified ? 'growth-stats-layer--simplified' : ''}`,
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APPROACH_STAGES"].map((stageSpec, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                ref: (el)=>{
                                    cardRefs.current[idx] = el;
                                },
                                type: "button",
                                className: `growth-stat growth-stage ${stageSpec.slotClass} ${hoveredStage === idx ? 'growth-stat--active' : ''}`,
                                "aria-label": `Stage ${stageSpec.number}: ${stageSpec.title} — ${stageSpec.subtitle}`,
                                onMouseEnter: ()=>setHoveredStage(idx),
                                onMouseLeave: ()=>setHoveredStage(null),
                                onFocus: ()=>setHoveredStage(idx),
                                onBlur: ()=>setHoveredStage(null),
                                onClick: ()=>{
                                    setHoveredStage(idx);
                                    onSelectStage?.(idx);
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "growth-stat__dot",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                                        lineNumber: 1191,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "growth-stat__content",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "growth-stage__index",
                                                children: [
                                                    "STAGE ",
                                                    stageSpec.number
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                                                lineNumber: 1193,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                className: "growth-stat__metric growth-stage__title",
                                                children: stageSpec.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                                                lineNumber: 1194,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "growth-stat__label",
                                                children: stageSpec.subtitle
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                                                lineNumber: 1197,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                                        lineNumber: 1192,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, stageSpec.id, true, {
                                fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                                lineNumber: 1176,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                        lineNumber: 1174,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                lineNumber: 1140,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "approach-growth-module__scrub-track",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    ref: progressBarRef,
                    className: "approach-growth-module__scrub-fill"
                }, void 0, false, {
                    fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                    lineNumber: 1206,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                lineNumber: 1205,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "approach-growth-module__footer",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "NEXUS LAB PROCESS ARCHITECTURE"
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                        lineNumber: 1210,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: simplified ? 'FOUR CONNECTED STAGES IN 3D' : 'SCROLL TO TRAVEL FROM DISCOVER TO IMPROVE'
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                        lineNumber: 1211,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
                lineNumber: 1209,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/three/ApproachGrowthExperience3D.tsx",
        lineNumber: 1126,
        columnNumber: 5
    }, this);
}
_s(ApproachGrowthExperience3D, "pvcWQmW6XW9NbdOA011cxIFkYjg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$qualityProfile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQualityProfile"]
    ];
});
_c = ApproachGrowthExperience3D;
var _c;
__turbopack_context__.k.register(_c, "ApproachGrowthExperience3D");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_three_ApproachGrowthExperience3D_tsx_0p09n9q434um4._.js.map