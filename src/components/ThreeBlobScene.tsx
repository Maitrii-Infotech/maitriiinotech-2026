"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
import CustomShaderMaterial from "three-custom-shader-material/vanilla";
import gsap from "gsap";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Text } from "troika-three-text";

// Inline shaders to avoid GLSL loader issues

const simplexNoise4d = `
vec4 permute(vec4 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}
float permute(float x) {
  return floor(mod(((x * 34.0) + 1.0) * x, 289.0));
}
vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}
float taylorInvSqrt(float r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec4 grad4(float j, vec4 ip) {
  const vec4 ones = vec4(1.0, 1.0, 1.0, -1.0);
  vec4 p, s;
  p.xyz = floor(fract(vec3(j) * ip.xyz) * 7.0) * ip.z - 1.0;
  p.w = 1.5 - dot(abs(p.xyz), ones.xyz);
  s = vec4(lessThan(p, vec4(0.0)));
  p.xyz = p.xyz + (s.xyz * 2.0 - 1.0) * s.www;
  return p;
}

float simplexNoise4d(vec4 v) {
  const vec2 C = vec2(0.138196601125010504, 0.309016994374947451);
  vec4 i = floor(v + dot(v, C.yyyy));
  vec4 x0 = v - i + dot(i, C.xxxx);

  vec4 i0;

  vec3 isX = step(x0.yzw, x0.xxx);
  vec3 isYZ = step(x0.zww, x0.yyz);
  i0.x = isX.x + isX.y + isX.z;
  i0.yzw = 1.0 - isX;

  i0.y += isYZ.x + isYZ.y;
  i0.zw += 1.0 - isYZ.xy;

  i0.z += isYZ.z;
  i0.w += 1.0 - isYZ.z;

  vec4 i3 = clamp(i0, 0.0, 1.0);
  vec4 i2 = clamp(i0 - 1.0, 0.0, 1.0);
  vec4 i1 = clamp(i0 - 2.0, 0.0, 1.0);

  vec4 x1 = x0 - i1 + 1.0 * C.xxxx;
  vec4 x2 = x0 - i2 + 2.0 * C.xxxx;
  vec4 x3 = x0 - i3 + 3.0 * C.xxxx;
  vec4 x4 = x0 - 1.0 + 4.0 * C.xxxx;

  i = mod(i, 289.0);
  float j0 = permute(permute(permute(permute(i.w) + i.z) + i.y) + i.x);
  vec4 j1 = permute(permute(permute(permute(i.w + vec4(i1.w, i2.w, i3.w, 1.0)) + i.z + vec4(i1.z, i2.z, i3.z, 1.0)) + i.y + vec4(i1.y, i2.y, i3.y, 1.0)) + i.x + vec4(i1.x, i2.x, i3.x, 1.0));

  vec4 ip = vec4(1.0 / 294.0, 1.0 / 49.0, 1.0 / 7.0, 0.0);

  vec4 p0 = grad4(j0, ip);
  vec4 p1 = grad4(j1.x, ip);
  vec4 p2 = grad4(j1.y, ip);
  vec4 p3 = grad4(j1.z, ip);
  vec4 p4 = grad4(j1.w, ip);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  p4 *= taylorInvSqrt(dot(p4, p4));

  vec3 m0 = max(0.6 - vec3(dot(x0, x0), dot(x1, x1), dot(x2, x2)), 0.0);
  vec2 m1 = max(0.6 - vec2(dot(x3, x3), dot(x4, x4)), 0.0);
  m0 = m0 * m0;
  m1 = m1 * m1;
  return 49.0 * (dot(m0 * m0, vec3(dot(p0, x0), dot(p1, x1), dot(p2, x2))) + dot(m1 * m1, vec2(dot(p3, x3), dot(p4, x4))));
}
`;

const vertexShader = `
${simplexNoise4d}

attribute vec3 tangent;

uniform float uTime;
uniform float uPositionFrequency;
uniform float uPositionStrength;
uniform float uTimeFrequency;

uniform float uSmallWavePositionFrequency;
uniform float uSmallWavePositionStrength;
uniform float uSmallWaveTimeFrequency;

float getBlob(vec3 position){
    vec3 wrappedPosition = position;
    wrappedPosition += simplexNoise4d(vec4(position * uPositionFrequency , uTime * uTimeFrequency))*uPositionStrength;
    return simplexNoise4d(vec4(wrappedPosition * uSmallWavePositionFrequency, uTime* uSmallWaveTimeFrequency))* uSmallWavePositionStrength;
}

void main(){
    vec3 bitangent = cross(tangent.xyz, normal);
    float shift = 0.07;
    vec3 A = csm_Position + shift * tangent.xyz;
    vec3 B = csm_Position + shift * bitangent;

    float blob = getBlob(csm_Position);
    csm_Position += blob*normal;

    A += getBlob(A)*normal;
    B += getBlob(B)*normal;

    vec3 shadowA = normalize(A - csm_Position);
    vec3 shadowB = normalize(B - csm_Position);

    csm_Normal = -cross(shadowA , shadowB);
}
`;

const textVertexShader = `
uniform float progress;
uniform float direction;

#define PI 3.1415926538

vec3 rotateAxis(vec3 p, vec3 axis, float angle) {
    return mix(dot(axis, p) * axis, p, cos(angle)) + cross(axis, p) * sin(angle);
}

void main() {
    vec3 pos = position;

    float twirlPeriod = sin(progress * PI * 2.);

    float rotateAngle = -direction * pow(sin(progress * PI), 1.5) * PI * 2.;

    float twirlAngle = -sin(uv.x - .5) * pow(twirlPeriod, 2.0) * -4.;

    float twirlRotate = rotateAngle + twirlAngle;

    pos = rotateAxis(pos, vec3(1., 0., 0.), twirlRotate);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

/** Full-screen scroll-driven 3D blob scene (WebGL) — ported from maitriiinfotech.com/do-i-need-ai. */
export default function ThreeBlobScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!canvasRef.current) return;

    const loadingManager = new THREE.LoadingManager();

    // Set loading to false when all assets are loaded
    loadingManager.onLoad = () => {
      setIsLoading(false);
    };

    const textureLoader = new THREE.TextureLoader(loadingManager);

    let isAnimating = false;
    let currentIndex = 0;
    let allBlobsViewed = false;

    const blobs = [
      {
        name: "RAG Search",
        background: "#9D73F7",
        config: {
          uPositionFrequency: 1,
          uPositionStrength: 0.3,
          uSmallWavePositionFrequency: 0.5,
          uSmallWavePositionStrength: 0.7,
          roughness: 1,
          metalness: 0,
          envMapIntensity: 0.5,
          clearcoat: 0,
          clearcoatRoughness: 0,
          transmission: 0,
          flatShading: false,
          wireframe: false,
          map: "cosmic-fusion",
        },
      },
      {
        name: "Fine-Tuning",
        background: "#5300B1",
        config: {
          uPositionFrequency: 0.584,
          uPositionStrength: 0.276,
          uSmallWavePositionFrequency: 0.899,
          uSmallWavePositionStrength: 1.266,
          roughness: 0,
          metalness: 1,
          envMapIntensity: 2,
          clearcoat: 0,
          clearcoatRoughness: 0,
          transmission: 0,
          flatShading: false,
          wireframe: false,
          map: "purple-rain",
        },
      },
      {
        name: "Custom Training",
        background: "#45ACD8",
        config: {
          uPositionFrequency: 1.022,
          uPositionStrength: 0.99,
          uSmallWavePositionFrequency: 0.378,
          uSmallWavePositionStrength: 0.341,
          roughness: 0.292,
          metalness: 0.73,
          envMapIntensity: 0.86,
          clearcoat: 1,
          clearcoatRoughness: 0,
          transmission: 0,
          flatShading: false,
          wireframe: false,
          map: "lucky-day",
        },
      },
      {
        name: "VisualAI",
        background: "#FF6B35",
        config: {
          uPositionFrequency: 0.8,
          uPositionStrength: 0.5,
          uSmallWavePositionFrequency: 1.2,
          uSmallWavePositionStrength: 0.8,
          roughness: 0.5,
          metalness: 0.6,
          envMapIntensity: 1.5,
          clearcoat: 0.5,
          clearcoatRoughness: 0.2,
          transmission: 0.1,
          flatShading: false,
          wireframe: false,
          map: "cosmic-fusion",
        },
      },
    ];

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#333");
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    // Load HDRI
    const rgbeLoader = new RGBELoader(loadingManager);
    rgbeLoader.load(
      "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/studio_small_08_1k.hdr",
      function (texture: THREE.DataTexture) {
        texture.mapping = THREE.EquirectangularReflectionMapping;
        scene.environment = texture;

        const uniforms = {
          uTime: { value: 0 },
          uPositionFrequency: {
            value: blobs[currentIndex].config.uPositionFrequency,
          },
          uPositionStrength: {
            value: blobs[currentIndex].config.uPositionStrength,
          },
          uTimeFrequency: { value: 0.3 },
          uSmallWavePositionFrequency: {
            value: blobs[currentIndex].config.uSmallWavePositionFrequency,
          },
          uSmallWavePositionStrength: {
            value: blobs[currentIndex].config.uSmallWavePositionStrength,
          },
          uSmallWaveTimeFrequency: { value: 0.3 },
        };

        const material = new CustomShaderMaterial({
          baseMaterial: THREE.MeshPhysicalMaterial,
          vertexShader,
          map: textureLoader.load(
            `/maitriiinfotechmedia/gradients/${blobs[currentIndex].config.map}.png`
          ),
          metalness: blobs[currentIndex].config.metalness,
          roughness: blobs[currentIndex].config.roughness,
          envMapIntensity: blobs[currentIndex].config.envMapIntensity,
          clearcoat: blobs[currentIndex].config.clearcoat,
          clearcoatRoughness: blobs[currentIndex].config.clearcoatRoughness,
          transmission: blobs[currentIndex].config.transmission,
          flatShading: blobs[currentIndex].config.flatShading,
          wireframe: blobs[currentIndex].config.wireframe,
          uniforms,
        });

        const mergedGeometry = mergeVertices(new THREE.IcosahedronGeometry(1, 70));
        mergedGeometry.computeTangents();
        const sphere = new THREE.Mesh(mergedGeometry, material);
        scene.add(sphere);

        camera.position.z = 3;

        const clock = new THREE.Clock();

        const textMaterial = new THREE.ShaderMaterial({
          vertexShader: textVertexShader,
          fragmentShader: `void main(){ gl_FragColor = vec4(1.0); }`,
          side: THREE.DoubleSide,
          uniforms: {
            progress: { value: 0 },
            direction: { value: 1 },
          },
        });

        const texts = blobs.map((blob, index) => {
          const myText = new Text();
          myText.text = blob.name;
          myText.font = "/maitriiinfotechmedia/aften_screen.woff";
          myText.anchorX = "center";
          myText.anchorY = "middle";
          myText.material = textMaterial;
          myText.position.set(0, 0, 2);
          if (index !== 0) myText.scale.set(0, 0, 0);
          myText.letterSpacing = -0.08;
          myText.fontSize = window.innerWidth / 4000;
          myText.glyphGeometryDetail = 20;
          myText.sync();
          scene.add(myText);
          return myText;
        });

        const updateBlob = (config: Record<string, unknown>) => {
          if (config.uPositionFrequency !== undefined)
            gsap.to(material.uniforms.uPositionFrequency, {
              value: config.uPositionFrequency,
              duration: 1,
              ease: "power2.inOut",
            });
          if (config.uPositionStrength !== undefined)
            gsap.to(material.uniforms.uPositionStrength, {
              value: config.uPositionStrength,
              duration: 1,
              ease: "power2.inOut",
            });
          if (config.uSmallWavePositionFrequency !== undefined)
            gsap.to(material.uniforms.uSmallWavePositionFrequency, {
              value: config.uSmallWavePositionFrequency,
              duration: 1,
              ease: "power2.inOut",
            });
          if (config.uSmallWavePositionStrength !== undefined)
            gsap.to(material.uniforms.uSmallWavePositionStrength, {
              value: config.uSmallWavePositionStrength,
              duration: 1,
              ease: "power2.inOut",
            });
          if (config.uSmallWaveTimefrequency !== undefined)
            gsap.to(material.uniforms.uSmallWaveTimefrequency, {
              value: config.uSmallWaveTimefrequency,
              duration: 1,
              ease: "power2.inOut",
            });
          if (config.roughness !== undefined)
            gsap.to(material, {
              roughness: config.roughness,
              duration: 1,
              ease: "power2.inOut",
            });
          if (config.metalness !== undefined)
            gsap.to(material, {
              metalness: config.metalness,
              duration: 1,
              ease: "power2.inOut",
            });
          if (config.envMapIntensity !== undefined)
            gsap.to(material, {
              envMapIntensity: config.envMapIntensity,
              duration: 1,
              ease: "power2.inOut",
            });
          if (config.clearcoat !== undefined)
            gsap.to(material, {
              clearcoat: config.clearcoat,
              duration: 1,
              ease: "power2.inOut",
            });
          if (config.clearcoatRoughness !== undefined)
            gsap.to(material, {
              clearcoatRoughness: config.clearcoatRoughness,
              duration: 1,
              ease: "power2.inOut",
            });
          if (config.transmission !== undefined)
            gsap.to(material, {
              transmission: config.transmission,
              duration: 1,
              ease: "power2.inOut",
            });
          if (config.flatShading !== undefined)
            gsap.to(material, {
              flatShading: config.flatShading,
              duration: 1,
              ease: "power2.inOut",
            });
          if (config.wireframe !== undefined)
            gsap.to(material, {
              wireframe: config.wireframe,
              duration: 1,
              ease: "power2.inOut",
            });
          if (config.map !== undefined) {
            setTimeout(() => {
              (material as unknown as { map: THREE.Texture }).map = textureLoader.load(
                `/maitriiinfotechmedia/gradients/${config.map}.png`
              );
            }, 400);
          }
        };

        const handleWheel = (e: WheelEvent) => {
          const direction = Math.sign(e.deltaY);
          const rect = canvasRef.current?.getBoundingClientRect();
          if (!rect) return;

          const isLeavingBottom = allBlobsViewed && direction > 0;

          const isLeavingTop = currentIndex === 0 && direction < 0 && !allBlobsViewed;

          if (isLeavingBottom || isLeavingTop) {
            return;
          }

          const offset = rect.top;
          const snapZone = 100;
          const tolerance = 2;

          if (Math.abs(offset) <= tolerance) {
            e.preventDefault();
          } else if (Math.abs(offset) < snapZone) {
            e.preventDefault();
            window.scrollTo({
              top: window.scrollY + offset,
              behavior: "instant",
            });
            return;
          } else {
            return;
          }

          if (allBlobsViewed && direction < 0) {
            allBlobsViewed = false;
            currentIndex = blobs.length - 1;
          }

          if (isAnimating) return;

          const next = currentIndex + direction;

          if (next >= blobs.length) {
            allBlobsViewed = true;
            return;
          }

          if (next < 0) {
            return;
          }

          isAnimating = true;

          texts[next].scale.set(1, 1, 1);
          texts[next].position.x = direction * 3.5;

          gsap.to(textMaterial.uniforms.progress, {
            value: 0.5,
            duration: 1,
            ease: "linear",
            onComplete: () => {
              currentIndex = next;
              isAnimating = false;
              textMaterial.uniforms.progress.value = 0;
            },
          });

          gsap.to(texts[currentIndex].position, {
            x: -direction * 3,
            duration: 1,
            ease: "power2.inOut",
          });

          gsap.to(texts[next].position, {
            x: 0,
            duration: 1,
            ease: "power2.inOut",
          });

          gsap.to(sphere.rotation, {
            y: sphere.rotation.y + Math.PI * 4 * -direction,
            duration: 1,
            ease: "power2.inOut",
          });

          const bg = new THREE.Color(blobs[next].background);
          gsap.to(scene.background, {
            r: bg.r,
            g: bg.g,
            b: bg.b,
            duration: 1,
            ease: "linear",
          });
          updateBlob(blobs[next].config);
        };

        window.addEventListener("wheel", handleWheel, { passive: false });

        // Mobile touch support
        let touchStartY = 0;
        let touchStartX = 0;
        const minSwipeDistance = 50;

        const handleTouchStart = (e: TouchEvent) => {
          touchStartY = e.touches[0].clientY;
          touchStartX = e.touches[0].clientX;
        };

        const handleTouchEnd = (e: TouchEvent) => {
          const touchEndY = e.changedTouches[0].clientY;
          const touchEndX = e.changedTouches[0].clientX;
          const deltaY = touchStartY - touchEndY;
          const deltaX = touchStartX - touchEndX;

          if (Math.abs(deltaY) < minSwipeDistance || Math.abs(deltaX) > Math.abs(deltaY)) {
            return;
          }

          const rect = canvasRef.current?.getBoundingClientRect();
          const isInView = rect && rect.top < window.innerHeight && rect.bottom > 0;

          if (!isInView) return;

          const direction = deltaY > 0 ? 1 : -1;

          if (allBlobsViewed && direction < 0) {
            allBlobsViewed = false;
            currentIndex = blobs.length - 1;
          }

          if (allBlobsViewed && direction > 0) {
            return;
          }

          if (isAnimating) {
            e.preventDefault();
            return;
          }

          const next = currentIndex + direction;

          if (next >= blobs.length) {
            allBlobsViewed = true;
            return;
          }

          if (next < 0) {
            return;
          }

          e.preventDefault();
          isAnimating = true;

          texts[next].scale.set(1, 1, 1);
          texts[next].position.x = direction * 3.5;

          gsap.to(textMaterial.uniforms.progress, {
            value: 0.5,
            duration: 1,
            ease: "linear",
            onComplete: () => {
              currentIndex = next;
              isAnimating = false;
              textMaterial.uniforms.progress.value = 0;
            },
          });

          gsap.to(texts[currentIndex].position, {
            x: -direction * 3,
            duration: 1,
            ease: "power2.inOut",
          });

          gsap.to(texts[next].position, {
            x: 0,
            duration: 1,
            ease: "power2.inOut",
          });

          gsap.to(sphere.rotation, {
            y: sphere.rotation.y + Math.PI * 4 * -direction,
            duration: 1,
            ease: "power2.inOut",
          });

          const bg = new THREE.Color(blobs[next].background);
          gsap.to(scene.background, {
            r: bg.r,
            g: bg.g,
            b: bg.b,
            duration: 1,
            ease: "linear",
          });
          updateBlob(blobs[next].config);
        };

        const handleTouchMove = (e: TouchEvent) => {
          const rect = canvasRef.current?.getBoundingClientRect();
          const isInView = rect && rect.top < window.innerHeight && rect.bottom > 0;

          if (isInView && !allBlobsViewed) {
            e.preventDefault();
          }
        };

        window.addEventListener("touchstart", handleTouchStart, { passive: true });
        window.addEventListener("touchend", handleTouchEnd, { passive: false });
        window.addEventListener("touchmove", handleTouchMove, { passive: false });

        let requestID: number;
        function animate() {
          requestID = requestAnimationFrame(animate);
          uniforms.uTime.value = clock.getElapsedTime();
          renderer.render(scene, camera);
        }

        const bg = new THREE.Color(blobs[currentIndex].background);
        gsap.to(scene.background, {
          r: bg.r,
          g: bg.g,
          b: bg.b,
          duration: 1,
          ease: "linear",
        });

        animate();

        // Responsive font size for mobile
        const getFontSize = () => {
          const width = window.innerWidth;
          if (width < 640) return width / 3000;
          if (width < 1024) return width / 3000;
          return width / 4000;
        };

        const handleResize = () => {
          camera.aspect = window.innerWidth / window.innerHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(window.innerWidth, window.innerHeight);
          const fontSize = getFontSize();
          texts.forEach((t) => (t.fontSize = fontSize));
          texts.forEach((t) => t.sync());
        };
        window.addEventListener("resize", handleResize);

        // Apply initial font size
        const initialFontSize = getFontSize();
        texts.forEach((t) => (t.fontSize = initialFontSize));
        texts.forEach((t) => t.sync());

        return () => {
          window.removeEventListener("wheel", handleWheel);
          window.removeEventListener("touchstart", handleTouchStart);
          window.removeEventListener("touchend", handleTouchEnd);
          window.removeEventListener("touchmove", handleTouchMove);
          window.removeEventListener("resize", handleResize);
          cancelAnimationFrame(requestID);
          renderer.dispose();
        };
      }
    );
  }, []);

  return (
    <div ref={containerRef} className="w-full h-screen relative">
      {isLoading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-gradient-navy">
          <div className="flex flex-col items-center gap-4 sm:gap-6">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24">
              <div
                className="absolute inset-0 rounded-full bg-gradient-coral animate-spin"
                style={{ animationDuration: "3s" }}
              />
              <div className="absolute inset-1.5 sm:inset-2 rounded-full bg-gradient-navy" />
              <div className="absolute inset-3 sm:inset-4 rounded-full bg-maitrii-red animate-pulse" />
            </div>
            <div className="mn text-bg/80">Loading Experience...</div>
            <div className="flex gap-1">
              <div
                className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-maitrii-red animate-bounce"
                style={{ animationDelay: "0ms" }}
              />
              <div
                className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-maitrii-red animate-bounce"
                style={{ animationDelay: "150ms" }}
              />
              <div
                className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-maitrii-red animate-bounce"
                style={{ animationDelay: "300ms" }}
              />
            </div>
          </div>
        </div>
      )}

      <canvas ref={canvasRef} className="w-full h-full block" />

      {!isLoading && (
        <div className="absolute bottom-8 left-0 right-0 flex justify-center pointer-events-none z-10">
          <div className="flex flex-col items-center gap-2">
            <span className="mn text-white/60">Scroll to navigate</span>
            <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center p-2">
              <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
