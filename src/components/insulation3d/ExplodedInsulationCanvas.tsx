"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Layers, RotateCcw, Minimize2, Maximize2, Info } from "lucide-react";
import { pick, type BilingualText, type Locale } from "@/lib/i18n/config";

type AssemblyMode = "wall" | "roof";

interface LayerSpec {
  id: string;
  name: BilingualText;
  spec: string;
  description: BilingualText;
  color: number;
  swatch: string;
  size: [number, number, number];
  assembledPos: [number, number, number];
  explodedPos: [number, number, number];
  wireframeOverlay?: boolean;
}

const WALL_LAYERS: LayerSpec[] = [
  {
    id: "clinker",
    name: { de: "Äußere Klinkerschale (Vormauerschale)", en: "Outer Clinker Brick Leaf" },
    spec: "115 mm · Bohrlöcher 18–24 mm in Fugen",
    description: {
      de: "Die bestehende Klinker- oder Verblendfassade bleibt optisch unverändert. Einblasöffnungen werden ausschließlich in den Mauerfugen gesetzt und farblich passend wieder vermörtelt.",
      en: "The existing clinker facade remains visually untouched. Blowing ports (18–24 mm) are drilled strictly into mortar joints and re-pointed to match.",
    },
    color: 0xa34e2e,
    swatch: "#A34E2E",
    size: [3.6, 2.5, 0.34],
    assembledPos: [0, 0, 0.62],
    explodedPos: [0, 0, 1.55],
  },
  {
    id: "insulation-core",
    name: { de: "Einblasdämmung im Hohlraum (DeikeTHERM)", en: "Blow-In Cavity Core (DeikeTHERM)" },
    spec: "ab 30 mm · ab WLG 0,033",
    description: {
      de: "Graphitveredeltes EPS-Granulat oder hydrophobierte Mineralwolle füllt die Luftschicht fugenlos und setzungssicher aus — Luftkonvektion und Wärmeverlust werden gestoppt.",
      en: "Graphite EPS beads or water-repellent mineral wool fill the air cavity seamlessly without settling — eliminating convective heat loss.",
    },
    color: 0x4e733b,
    swatch: "#4E733B",
    size: [3.54, 2.44, 0.36],
    assembledPos: [0, 0, 0.22],
    explodedPos: [0, 0, 0.45],
  },
  {
    id: "inner-masonry",
    name: { de: "Tragendes Hintermauerwerk", en: "Load-Bearing Inner Masonry" },
    spec: "175–240 mm · Kalksandstein / Ziegel",
    description: {
      de: "Die tragende Innenwand speichert nun die Raumwärme statt sie an die kalte Luftschicht abzugeben. Die innere Oberflächentemperatur steigt spürbar an.",
      en: "The load-bearing inner leaf now retains indoor warmth instead of losing it to a cold air gap, noticeably raising interior wall temperatures.",
    },
    color: 0xc5bca8,
    swatch: "#C5BCA8",
    size: [3.6, 2.5, 0.46],
    assembledPos: [0, 0, -0.24],
    explodedPos: [0, 0, -0.68],
  },
  {
    id: "interior-plaster",
    name: { de: "Innenputz & Wohnraumklima", en: "Interior Plaster & Living Comfort" },
    spec: "15 mm · Kalk- / Gipsputz",
    description: {
      de: "Wärmere Innenwände reduzieren Zugluftempfinden und beugen Tauwasser- sowie Schimmelbildung vor — in Kombination mit regelmäßigem Stoßlüften.",
      en: "Warmer interior walls reduce draft sensations and help prevent condensation and mold when paired with regular shock ventilation.",
    },
    color: 0xf2eee5,
    swatch: "#F2EEE5",
    size: [3.6, 2.5, 0.14],
    assembledPos: [0, 0, -0.58],
    explodedPos: [0, 0, -1.55],
  },
];

const ROOF_LAYERS: LayerSpec[] = [
  {
    id: "roof-tiles",
    name: { de: "Dacheindeckung (Dachpfannen)", en: "Clay Roof Tiles" },
    spec: "Bestandsdach · ohne Abdecken",
    description: {
      de: "Die vorhandene Dacheindeckung bleibt während der nachträglichen Einblasdämmung oder Verstrichsanierung vollständig erhalten.",
      en: "Your existing clay or concrete roof tiles stay untouched during retrofitted blow-in insulation or interior joint restoration.",
    },
    color: 0x9b4528,
    swatch: "#9B4528",
    size: [3.7, 0.24, 2.5],
    assembledPos: [0, 0.85, 0],
    explodedPos: [0, 1.55, 0],
  },
  {
    id: "deikeflexx",
    name: { de: "Dachpfannenverstrich (DeikeFLEXX-7)", en: "Elastic Tile Joint Seal (DeikeFLEXX-7)" },
    spec: "Dauerelastisch · Hochdruckspritzverfahren",
    description: {
      de: "Optional bei bröckelndem Mörtelverstrich: dauerelastische Abdichtung der Quer- und Längsfugen von innen gegen Wind, Flugschnee und Staub.",
      en: "Optional for crumbling mortar joints: permanently elastic interior seal along tile joints shielding against wind, drifting snow, and dust.",
    },
    color: 0x333c39,
    swatch: "#333C39",
    size: [3.55, 0.12, 2.38],
    assembledPos: [0, 0.62, 0],
    explodedPos: [0, 0.88, 0],
  },
  {
    id: "rafters-vent",
    name: { de: "Sparrenlage & Hinterlüftung", en: "Timber Rafters & Ventilation Layer" },
    spec: "Bestandssparren · Hinterlüftungsebene",
    description: {
      de: "Vor dem Ausblasen ausgebauter Dachschrägen wird bei Bedarf vom Spitzboden aus eine fachgerechte Hinterlüftung zwischen den Sparren hergestellt.",
      en: "Where required before blowing finished roof slopes, a controlled ventilation gap is installed between rafters from the attic.",
    },
    color: 0xb58958,
    swatch: "#B58958",
    size: [3.65, 0.22, 2.45],
    assembledPos: [0, 0.38, 0],
    explodedPos: [0, 0.22, 0],
  },
  {
    id: "roof-insulation",
    name: { de: "Einblasdämmung (Zellulose / Mineralwolle)", en: "Blow-In Insulation (Cellulose / Mineral Wool)" },
    spec: "ab WLG 0,039 · fugenlos & setzungssicher",
    description: {
      de: "Lose Dämmflocken umschließen unebene Sparren und Nägel lückenlos — für hohen sommerlichen Hitzeschutz und wohlige Winterwärme im Dachgeschoss.",
      en: "Loose flakes wrap seamlessly around uneven rafters and nails — delivering strong summer heat protection and winter warmth.",
    },
    color: 0x5c7748,
    swatch: "#5C7748",
    size: [3.6, 0.42, 2.42],
    assembledPos: [0, 0.0, 0],
    explodedPos: [0, -0.52, 0],
  },
  {
    id: "interior-cladding",
    name: { de: "Innenverkleidung (Heraklit / Gipskarton)", en: "Interior Cladding (Heraklit / Drywall)" },
    spec: "Bestandsverkleidung · kein Abriss nötig",
    description: {
      de: "Die bestehende tapezierte oder verputzte Dachschrägen-Verkleidung bleibt unversehrt — kein Schmutz und kein Trockenbau-Abriss im Wohnraum.",
      en: "Existing plastered or drywall slope cladding stays intact — no dust or interior demolition in occupied attic rooms.",
    },
    color: 0xeee9df,
    swatch: "#EEE9DF",
    size: [3.65, 0.16, 2.46],
    assembledPos: [0, -0.34, 0],
    explodedPos: [0, -1.28, 0],
  },
];

export function ExplodedInsulationCanvas({ locale }: { locale: Locale }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<AssemblyMode>("wall");
  const [exploded, setExploded] = useState(true);
  const [selectedId, setSelectedId] = useState<string>("insulation-core");
  const [webglFailed, setWebglFailed] = useState(false);

  const layers = mode === "wall" ? WALL_LAYERS : ROOF_LAYERS;
  const activeLayer = layers.find((l) => l.id === selectedId) || layers[1] || layers[0];

  const explodedRef = useRef(exploded);
  explodedRef.current = exploded;
  const selectedRef = useRef(selectedId);
  selectedRef.current = selectedId;

  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);

  const handleModeChange = (nextMode: AssemblyMode) => {
    setMode(nextMode);
    setSelectedId(nextMode === "wall" ? "insulation-core" : "roof-insulation");
  };

  const resetCamera = useCallback(() => {
    if (!cameraRef.current || !controlsRef.current) return;
    if (mode === "wall") {
      cameraRef.current.position.set(4.5, 2.2, 4.8);
    } else {
      cameraRef.current.position.set(4.6, 3.0, 4.4);
    }
    controlsRef.current.target.set(0, 0, 0);
    controlsRef.current.update();
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setWebglFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 460;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    if (mode === "wall") {
      camera.position.set(4.5, 2.2, 4.8);
    } else {
      camera.position.set(4.6, 3.0, 4.4);
    }
    cameraRef.current = camera;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 3.6;
    controls.maxDistance = 10.5;
    controls.maxPolarAngle = Math.PI * 0.85;
    controls.enablePan = false;
    controlsRef.current = controls;

    // Architectural studio lighting
    const ambient = new THREE.AmbientLight(0xf5f3ee, 1.05);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff6e5, 1.5);
    keyLight.position.set(6, 9, 7);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x9bc48c, 0.55);
    rimLight.position.set(-6, 3, -5);
    scene.add(rimLight);

    const group = new THREE.Group();
    if (mode === "roof") {
      group.rotation.z = -0.22;
    }
    scene.add(group);

    const activeSpecs = mode === "wall" ? WALL_LAYERS : ROOF_LAYERS;
    const meshes: { spec: LayerSpec; mesh: THREE.Mesh; edges: THREE.LineSegments }[] = [];

    activeSpecs.forEach((spec) => {
      const geo = new THREE.BoxGeometry(spec.size[0], spec.size[1], spec.size[2]);
      const mat = new THREE.MeshStandardMaterial({
        color: spec.color,
        roughness: spec.id.includes("insulation") ? 0.92 : 0.72,
        metalness: 0.05,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData = { layerId: spec.id };
      const startPos = explodedRef.current ? spec.explodedPos : spec.assembledPos;
      mesh.position.set(startPos[0], startPos[1], startPos[2]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      const edgeGeo = new THREE.EdgesGeometry(geo);
      const edgeMat = new THREE.LineBasicMaterial({
        color: 0xf5f3ee,
        transparent: true,
        opacity: 0.25,
      });
      const edges = new THREE.LineSegments(edgeGeo, edgeMat);
      mesh.add(edges);

      // Subtle architectural detail: mortar drill points on outer clinker wall
      if (spec.id === "clinker") {
        const portGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.06, 16);
        portGeo.rotateX(Math.PI / 2);
        const portMat = new THREE.MeshStandardMaterial({ color: 0x4e733b, roughness: 0.4 });
        const coords: [number, number][] = [
          [-1.0, 0.55],
          [0, 0.55],
          [1.0, 0.55],
          [-1.0, -0.55],
          [0, -0.55],
          [1.0, -0.55],
        ];
        coords.forEach(([x, y]) => {
          const port = new THREE.Mesh(portGeo, portMat);
          port.position.set(x, y, spec.size[2] / 2 + 0.01);
          mesh.add(port);
        });
      }

      group.add(mesh);
      meshes.push({ spec, mesh, edges });
    });

    // Raycaster for direct 3D layer picking
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownX = 0;
    let pointerDownY = 0;

    const onPointerDown = (e: PointerEvent) => {
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
      if (dist > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(
        meshes.map((m) => m.mesh),
        false
      );
      if (hits.length > 0) {
        const hitId = hits[0].object.userData?.layerId;
        if (typeof hitId === "string") {
          setSelectedId(hitId);
        }
      }
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const isExp = explodedRef.current;
      const currentSelected = selectedRef.current;

      meshes.forEach(({ spec, mesh, edges }) => {
        const target = isExp ? spec.explodedPos : spec.assembledPos;
        mesh.position.x += (target[0] - mesh.position.x) * 0.1;
        mesh.position.y += (target[1] - mesh.position.y) * 0.1;
        mesh.position.z += (target[2] - mesh.position.z) * 0.1;

        const isSel = spec.id === currentSelected;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissive.setHex(isSel ? 0x243b2a : 0x000000);
        mat.emissiveIntensity = isSel ? 0.45 : 0;

        const edgeMat = edges.material as THREE.LineBasicMaterial;
        edgeMat.opacity = isSel ? 0.95 : 0.22;
      });

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      controls.dispose();
      renderer.dispose();
      meshes.forEach(({ mesh, edges }) => {
        mesh.geometry.dispose();
        (mesh.material as THREE.Material).dispose();
        edges.geometry.dispose();
        (edges.material as THREE.Material).dispose();
      });
    };
  }, [mode]);

  return (
    <div className="border border-plaster/15 bg-pine-deep">
      {/* Top Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-plaster/15 px-4 py-3.5 sm:px-6">
        <div
          role="tablist"
          aria-label={locale === "de" ? "Bauteil wählen" : "Select building assembly"}
          className="inline-flex border border-plaster/20"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "wall"}
            onClick={() => handleModeChange("wall")}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
              mode === "wall"
                ? "bg-plaster text-pine"
                : "text-plaster/80 hover:text-plaster"
            }`}
          >
            {locale === "de" ? "Zweischaliges Mauerwerk" : "Two-Leaf Cavity Wall"}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "roof"}
            onClick={() => handleModeChange("roof")}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
              mode === "roof"
                ? "bg-plaster text-pine"
                : "text-plaster/80 hover:text-plaster"
            }`}
          >
            {locale === "de" ? "Dachschräge & Verstrich" : "Pitched Roof & Seal"}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setExploded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 border border-plaster/25 bg-pine px-3 py-2 text-xs font-medium text-plaster transition-colors hover:bg-moss hover:border-moss"
          >
            {exploded ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                {locale === "de" ? "Zusammensetzen" : "Assemble"}
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                {locale === "de" ? "Explosionsansicht" : "Exploded View"}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={resetCamera}
            className="inline-flex items-center gap-1.5 border border-plaster/20 px-3 py-2 text-xs font-medium text-plaster/85 transition-colors hover:border-plaster/50 hover:text-plaster"
            aria-label={locale === "de" ? "Kamera zurücksetzen" : "Reset camera"}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{locale === "de" ? "Ansicht zurücksetzen" : "Reset"}</span>
          </button>
        </div>
      </div>

      {/* Main Split: 3D Viewport + Synchronized Layer Legend */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative lg:col-span-7 min-h-[360px] sm:min-h-[440px] lg:min-h-[500px] border-b lg:border-b-0 lg:border-r border-plaster/15">
          {webglFailed ? (
            /* Accessible Static Architectural Fallback when WebGL is unavailable */
            <div className="flex h-full flex-col justify-center gap-3 p-6 sm:p-10">
              <p className="text-xs text-plaster/70">
                {locale === "de"
                  ? "Interaktive Schichtenansicht (2D-Fallback)"
                  : "Interactive Layer View (2D Fallback)"}
              </p>
              <div className="space-y-2.5">
                {layers.map((layer) => (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setSelectedId(layer.id)}
                    className={`w-full flex items-center justify-between border px-4 py-3 text-left transition-colors ${
                      layer.id === activeLayer.id
                        ? "border-moss-light bg-pine text-plaster"
                        : "border-plaster/15 bg-pine-deep text-plaster/75 hover:border-plaster/35"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className="h-4 w-4 shrink-0 border border-plaster/30"
                        style={{ backgroundColor: layer.swatch }}
                      />
                      <span className="text-sm font-medium">{pick(layer.name, locale)}</span>
                    </span>
                    <span className="font-mono text-[11px] text-plaster/65">{layer.spec}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div
                ref={containerRef}
                className="h-[360px] sm:h-[440px] lg:h-[500px] w-full cursor-grab active:cursor-grabbing touch-none"
                aria-label={
                  locale === "de"
                    ? "Interaktives 3D-Schnittmodell der Einblasdämmung"
                    : "Interactive 3D building cutaway model of blow-in insulation"
                }
              />
              <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-plaster/65">
                <span>
                  {locale === "de"
                    ? "Ziehen zum Drehen · Scrollen zum Zoomen · Schicht anklicken"
                    : "Drag to rotate · Scroll to zoom · Click any layer"}
                </span>
                <span className="hidden sm:inline font-mono">
                  {exploded
                    ? locale === "de"
                      ? "EXPLOSION"
                      : "EXPLODED"
                    : locale === "de"
                      ? "MONTIERT"
                      : "ASSEMBLED"}
                </span>
              </div>
            </>
          )}
        </div>

        {/* Layer Inspector Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between p-5 sm:p-7">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-moss-light mb-4">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>
                {locale === "de" ? "Schichten einzeln auswählen" : "Inspect individual layers"}
              </span>
            </div>

            <div className="space-y-1.5">
              {layers.map((layer) => {
                const isActive = layer.id === activeLayer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setSelectedId(layer.id)}
                    className={`w-full flex items-center justify-between gap-3 border px-3.5 py-2.5 text-left transition-colors ${
                      isActive
                        ? "border-moss-light bg-pine text-plaster"
                        : "border-plaster/12 bg-transparent text-plaster/75 hover:border-plaster/30 hover:text-plaster"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="h-3.5 w-3.5 shrink-0 border border-plaster/30"
                        style={{ backgroundColor: layer.swatch }}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium truncate">
                        {pick(layer.name, locale)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Layer Detail Box */}
            <div className="mt-5 border border-plaster/15 bg-pine/75 p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-lg font-medium text-plaster">
                  {pick(activeLayer.name, locale)}
                </h3>
              </div>
              <p className="mt-1 font-mono text-xs text-moss-light">{activeLayer.spec}</p>
              <p className="mt-3 text-sm leading-relaxed text-plaster/85">
                {pick(activeLayer.description, locale)}
              </p>
            </div>
          </div>

          {/* Mandatory Technical Suitability Disclaimer */}
          <div className="mt-5 flex items-start gap-2.5 border-t border-plaster/15 pt-4 text-xs leading-relaxed text-plaster/70">
            <Info className="h-4 w-4 mt-0.5 shrink-0 text-moss-light" aria-hidden="true" />
            <p>
              {locale === "de"
                ? "Schematische Darstellung: Der tatsächliche Wand- und Dachaufbau sowie die bauphysikalische Eignung Ihres Gebäudes werden stets individuell beim kostenlosen Vor-Ort-Termin geprüft."
                : "Schematic cutaway: Actual wall or roof construction and building-physics suitability are always verified individually during your free on-site inspection."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
