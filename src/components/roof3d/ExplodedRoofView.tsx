"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Layers, RotateCcw } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import type { BilingualText } from "@/lib/business";
import { cn } from "@/lib/utils";

export interface RoofLayerSpec {
  id: string;
  index: string;
  name: BilingualText;
  role: BilingualText;
  description: BilingualText;
  color: number;
  swatch: string;
  assembledY: number;
  explodedY: number;
}

export const ROOF_LAYERS: RoofLayerSpec[] = [
  {
    id: "tiles",
    index: "01",
    name: { de: "Dachziegel / Eindeckung", en: "Clay Roof Tiles" },
    role: { de: "Äußere Wetterschutzschicht", en: "Primary Weather Shield" },
    description: {
      de: "Gebrannte Tonziegel oder Betondachsteine leiten Regen, Schnee und Wind sicher ab und prägen die Architektur des Gebäudes.",
      en: "Kiln-fired clay or concrete tiles shed rain, snow, and wind while defining the building's architectural character.",
    },
    color: 0xb84a2c,
    swatch: "#B84A2C",
    assembledY: 0.72,
    explodedY: 2.35,
  },
  {
    id: "battens",
    index: "02",
    name: { de: "Dachlatten (Traglattung)", en: "Horizontal Tile Battens" },
    role: { de: "Tragkonstruktion der Ziegel", en: "Tile Support Grid" },
    description: {
      de: "Waagerecht ausgerichtete Holzlatten nehmen das Gewicht der Eindeckung auf und definieren das exakte Deckmaß der Ziegelreihen.",
      en: "Precision-spaced horizontal timber battens carry tile loads and establish exact row spacing.",
    },
    color: 0xc59b6d,
    swatch: "#C59B6D",
    assembledY: 0.56,
    explodedY: 1.72,
  },
  {
    id: "counter-battens",
    index: "03",
    name: { de: "Konterlattung", en: "Counter Battens" },
    role: { de: "Hinterlüftungsebene", en: "Ventilation Cavity" },
    description: {
      de: "Verläuft längs der Sparren und schafft eine durchgehende Luftschicht, damit Feuchtigkeit unter den Ziegeln sicher abtrocknet.",
      en: "Runs parallel to the rafters to form a continuous ventilation channel so moisture beneath tiles dries cleanly.",
    },
    color: 0xa67c52,
    swatch: "#A67C52",
    assembledY: 0.42,
    explodedY: 1.15,
  },
  {
    id: "membrane",
    index: "04",
    name: { de: "Unterspannbahn", en: "Breathable Roofing Membrane" },
    role: { de: "Zweite wasserführende Ebene", en: "Secondary Water Barrier" },
    description: {
      de: "Diffusionsoffene Schutzbahn: hält Flugschnee und Schlagregen von der Dämmung fern, lässt aber Raumfeuchte nach außen entweichen.",
      en: "Vapour-permeable membrane keeping wind-driven rain and snow out of the insulation while allowing indoor vapour to escape.",
    },
    color: 0x323942,
    swatch: "#323942",
    assembledY: 0.3,
    explodedY: 0.58,
  },
  {
    id: "insulation",
    index: "05",
    name: { de: "Zwischensparrendämmung", en: "Thermal Insulation" },
    role: { de: "Wärme- & Hitzeschutz", en: "Thermal & Acoustic Core" },
    description: {
      de: "Hochwertige Mineralwolle oder Holzfaserdämmung zwischen den Sparren reduziert Heizwärmeverluste und schützt im Sommer vor Hitze.",
      en: "High-performance mineral wool or wood-fibre insulation between rafters cuts winter heat loss and summer overheating.",
    },
    color: 0xd9ba6c,
    swatch: "#D9BA6C",
    assembledY: 0.08,
    explodedY: -0.05,
  },
  {
    id: "rafters",
    index: "06",
    name: { de: "Dachsparren (Tragwerk)", en: "Structural Timber Rafters" },
    role: { de: "Statisches Dachgerüst", en: "Load-Bearing Structure" },
    description: {
      de: "Konstruktionsvollholz trägt Eigengewicht, Wind- und Schneelasten zuverlässig in die tragenden Außenwände ab.",
      en: "Engineered structural spruce rafters transfer roof weight, wind, and snow loads safely into the supporting walls.",
    },
    color: 0x8a623c,
    swatch: "#8A623C",
    assembledY: -0.06,
    explodedY: -0.72,
  },
  {
    id: "interior",
    index: "07",
    name: { de: "Innenbekleidung & Dampfbremse", en: "Interior Ceiling & Vapour Control" },
    role: { de: "Luftdichter Raumabschluss", en: "Airtight Interior Finish" },
    description: {
      de: "Luftdichte Dampfbremse und sauber verspachtelte Trockenbauplatten bilden die fertige, behagliche Dachschräge im Wohnraum.",
      en: "Airtight vapour control layer and smooth drywall panels form the finished, comfortable attic ceiling.",
    },
    color: 0xe6e3dc,
    swatch: "#E6E3DC",
    assembledY: -0.28,
    explodedY: -1.38,
  },
];

function buildRoofLayerGroup(layer: RoofLayerSpec): THREE.Group {
  const group = new THREE.Group();
  group.userData = { layerId: layer.id };

  const mat = new THREE.MeshStandardMaterial({
    color: layer.color,
    roughness: layer.id === "tiles" ? 0.55 : layer.id === "membrane" ? 0.72 : 0.78,
    metalness: layer.id === "membrane" ? 0.08 : 0.03,
  });

  if (layer.id === "tiles") {
    // 6 rows x 7 overlapping clay tiles for authentic architectural roof texture
    const tileGeo = new THREE.BoxGeometry(0.42, 0.055, 0.44);
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 7; col++) {
        const tile = new THREE.Mesh(tileGeo, mat.clone());
        tile.position.set(-1.35 + col * 0.45, 0, -1.1 + row * 0.44);
        tile.rotation.x = 0.07;
        tile.castShadow = true;
        tile.receiveShadow = true;
        tile.userData = { layerId: layer.id };
        group.add(tile);
      }
    }
    // Titanium-zinc ridge bar along top edge
    const ridgeGeo = new THREE.BoxGeometry(3.2, 0.09, 0.14);
    const ridgeMat = new THREE.MeshStandardMaterial({
      color: 0x69727b,
      roughness: 0.38,
      metalness: 0.45,
    });
    const ridge = new THREE.Mesh(ridgeGeo, ridgeMat);
    ridge.position.set(0, 0.05, -1.35);
    ridge.userData = { layerId: layer.id };
    group.add(ridge);
  } else if (layer.id === "battens") {
    const geo = new THREE.BoxGeometry(3.15, 0.05, 0.08);
    for (let r = 0; r < 6; r++) {
      const bar = new THREE.Mesh(geo, mat.clone());
      bar.position.set(0, 0, -1.1 + r * 0.44);
      bar.userData = { layerId: layer.id };
      group.add(bar);
    }
  } else if (layer.id === "counter-battens") {
    const geo = new THREE.BoxGeometry(0.08, 0.055, 2.7);
    for (let c = 0; c < 5; c++) {
      const bar = new THREE.Mesh(geo, mat.clone());
      bar.position.set(-1.3 + c * 0.65, 0, 0);
      bar.userData = { layerId: layer.id };
      group.add(bar);
    }
  } else if (layer.id === "membrane") {
    const geo = new THREE.BoxGeometry(3.18, 0.025, 2.74);
    const sheet = new THREE.Mesh(geo, mat);
    sheet.userData = { layerId: layer.id };
    group.add(sheet);
  } else if (layer.id === "insulation") {
    const geo = new THREE.BoxGeometry(0.55, 0.16, 2.66);
    for (let c = 0; c < 4; c++) {
      const slab = new THREE.Mesh(geo, mat.clone());
      slab.position.set(-0.975 + c * 0.65, 0, 0);
      slab.userData = { layerId: layer.id };
      group.add(slab);
    }
  } else if (layer.id === "rafters") {
    const geo = new THREE.BoxGeometry(0.1, 0.2, 2.76);
    for (let c = 0; c < 5; c++) {
      const beam = new THREE.Mesh(geo, mat.clone());
      beam.position.set(-1.3 + c * 0.65, 0, 0);
      beam.userData = { layerId: layer.id };
      group.add(beam);
    }
  } else {
    const geo = new THREE.BoxGeometry(3.16, 0.045, 2.72);
    const board = new THREE.Mesh(geo, mat);
    board.userData = { layerId: layer.id };
    group.add(board);
  }

  return group;
}

export function ExplodedRoofView() {
  const { t, locale } = useLanguage();
  const mountRef = useRef<HTMLDivElement>(null);

  const [exploded, setExploded] = useState(true);
  const [selectedId, setSelectedId] = useState<string>("tiles");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const stateRef = useRef({
    exploded: true,
    selectedId: "tiles",
    hoveredId: null as string | null,
    rotY: -0.58,
    rotX: 0.42,
  });

  useEffect(() => {
    stateRef.current.exploded = exploded;
  }, [exploded]);

  useEffect(() => {
    stateRef.current.selectedId = selectedId;
  }, [selectedId]);

  useEffect(() => {
    stateRef.current.hoveredId = hoveredId;
  }, [hoveredId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / container.clientHeight,
      0.1,
      50
    );
    camera.position.set(0, 1.35, 7.2);
    camera.lookAt(0, 0.45, 0);

    // Architectural studio lighting
    const ambient = new THREE.AmbientLight(0xf6f3ee, 1.25);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff5e8, 1.85);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x9fb2c7, 0.75);
    rimLight.position.set(-6, 3, -4);
    scene.add(rimLight);

    const roofRoot = new THREE.Group();
    roofRoot.position.y = 0.25;
    scene.add(roofRoot);

    const layerGroups = new Map<string, { group: THREE.Group; spec: RoofLayerSpec }>();
    for (const spec of ROOF_LAYERS) {
      const grp = buildRoofLayerGroup(spec);
      grp.position.y = spec.explodedY;
      roofRoot.add(grp);
      layerGroups.set(spec.id, { group: grp, spec });
    }

    // Subtle drag rotation & raycast click/hover
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;

    const getHitLayer = (clientX: number, clientY: number): string | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(roofRoot.children, true);
      if (hits.length > 0) {
        const lid = hits[0].object.userData?.layerId;
        if (typeof lid === "string") return lid;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      moved = false;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;
        stateRef.current.rotY += dx * 0.006;
        stateRef.current.rotX = Math.max(0.18, Math.min(0.88, stateRef.current.rotX + dy * 0.005));
        lastX = e.clientX;
        lastY = e.clientY;
        renderer.domElement.style.cursor = "grabbing";
      } else {
        const hit = getHitLayer(e.clientX, e.clientY);
        setHoveredId(hit);
        renderer.domElement.style.cursor = hit ? "pointer" : "grab";
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (dragging && !moved) {
        const hit = getHitLayer(e.clientX, e.clientY);
        if (hit) setSelectedId(hit);
      }
      dragging = false;
      renderer.domElement.style.cursor = "grab";
    };

    const domEl = renderer.domElement;
    domEl.style.cursor = "grab";
    domEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const { exploded: isExp, selectedId: sel, hoveredId: hov } = stateRef.current;

      if (!dragging && !reducedMotion) {
        stateRef.current.rotY += 0.0012;
      }

      roofRoot.rotation.y += (stateRef.current.rotY - roofRoot.rotation.y) * 0.1;
      roofRoot.rotation.x += (stateRef.current.rotX - roofRoot.rotation.x) * 0.1;

      layerGroups.forEach(({ group, spec }) => {
        const isActive = spec.id === sel || spec.id === hov;
        const baseY = isExp ? spec.explodedY : spec.assembledY;
        const targetY = baseY + (isActive && isExp ? 0.16 : 0);
        const targetZ = isActive ? 0.22 : 0;

        group.position.y += (targetY - group.position.y) * 0.12;
        group.position.z += (targetZ - group.position.z) * 0.12;

        group.traverse((obj) => {
          if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
            const targetEmissive = spec.id === sel ? 0x3b180e : spec.id === hov ? 0x22100a : 0x000000;
            obj.material.emissive.setHex(targetEmissive);
          }
        });
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      domEl.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, []);

  const activeLayer =
    ROOF_LAYERS.find((l) => l.id === selectedId) ?? ROOF_LAYERS[0];

  const handleReset = () => {
    setExploded(true);
    setSelectedId("tiles");
    stateRef.current.rotY = -0.58;
    stateRef.current.rotX = 0.42;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
      {/* Left: Interactive 3D Viewport */}
      <div className="lg:col-span-7 flex flex-col justify-between bg-charcoal-deep border border-ivory/12 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-ivory/10">
          <div className="flex items-center gap-2 text-xs text-ivory/70">
            <Layers className="h-4 w-4 text-oak" aria-hidden="true" />
            <span>
              {t({
                de: "Ziehen zum Drehen · Schicht anklicken zum Prüfen",
                en: "Drag to rotate · Click any layer to inspect",
              })}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              className="px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.08em] border border-ivory/25 text-ivory hover:border-oak hover:text-oak transition-colors cursor-pointer"
            >
              {exploded
                ? t({ de: "Zusammenbauen", en: "Assemble" })
                : t({ de: "Explosionsansicht", en: "Explode Layers" })}
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label={locale === "de" ? "Ansicht zurücksetzen" : "Reset view"}
              className="h-8 w-8 inline-flex items-center justify-center border border-ivory/25 text-ivory/75 hover:border-oak hover:text-oak transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {webglFailed ? (
          <div className="h-[360px] sm:h-[440px] flex flex-col items-center justify-center text-center px-6 text-ivory/75">
            <p className="font-serif text-2xl text-ivory">
              {t({
                de: "Interaktiver Schichtaufbau rechts auswählbar",
                en: "Select any roof layer from the architectural index",
              })}
            </p>
            <p className="mt-2 text-xs text-ivory/55 max-w-md">
              {t({
                de: "3D-WebGL wird auf diesem Gerät nicht unterstützt — alle 7 Schichten sind über die Liste vollständig erkundbar.",
                en: "WebGL 3D is unavailable on this device — all 7 layers remain fully inspectable via the layer list.",
              })}
            </p>
          </div>
        ) : (
          <div
            ref={mountRef}
            className="h-[340px] sm:h-[430px] w-full touch-none"
            aria-label={t({
              de: "Interaktive 3D-Explosionsansicht eines Steildachaufbaus",
              en: "Interactive 3D exploded view of a pitched roof construction",
            })}
          />
        )}

        {/* Active Layer Technical Readout */}
        <div className="pt-4 border-t border-ivory/10 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-3">
              <span
                className="h-3 w-3 shrink-0 border border-ivory/30"
                style={{ backgroundColor: activeLayer.swatch }}
                aria-hidden="true"
              />
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-oak tabular-nums">
                {activeLayer.index} · {t(activeLayer.role)}
              </span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ivory">
              {t(activeLayer.name)}
            </h3>
            <p className="text-sm leading-relaxed text-ivory/75 max-w-[60ch]">
              {t(activeLayer.description)}
            </p>
          </div>
        </div>
      </div>

      {/* Right: Accessible 7-Layer Architectural Index */}
      <div className="lg:col-span-5 flex flex-col justify-between bg-charcoal border border-ivory/12 p-6 sm:p-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-oak mb-5">
            {t({
              de: "7 Schichten eines modernen Steildachs",
              en: "7 Layers of a Modern Pitched Roof",
            })}
          </p>
          <div className="divide-y divide-ivory/10 border-y border-ivory/10">
            {ROOF_LAYERS.map((layer) => {
              const active = layer.id === selectedId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedId(layer.id)}
                  onMouseEnter={() => setHoveredId(layer.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  aria-pressed={active}
                  className={cn(
                    "w-full py-3.5 px-3 -mx-3 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer",
                    active ? "bg-ivory/8 text-ivory" : "text-ivory/70 hover:text-ivory hover:bg-ivory/4"
                  )}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="font-serif text-lg tabular-nums text-oak shrink-0">
                      {layer.index}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{t(layer.name)}</p>
                      <p className="text-xs text-ivory/50 truncate">{t(layer.role)}</p>
                    </div>
                  </div>
                  <span
                    className="h-2.5 w-2.5 shrink-0 border border-ivory/25"
                    style={{ backgroundColor: layer.swatch }}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-[11px] leading-relaxed text-ivory/50">
          {t({
            de: "Schematische Darstellung eines Steildachaufbaus — illustratives Konstruktionsbeispiel, kein dokumentiertes Einzelprojekt von Dagal Dachdeckerei.",
            en: "Illustrative pitched roof assembly — architectural construction diagram, not a verified individual Dagal Dachdeckerei project.",
          })}
        </p>
      </div>
    </div>
  );
}
