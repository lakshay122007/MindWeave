"use client";

import { useEffect, useRef, useState } from "react";
import { classify, partGroups, parts, tours } from "@/lib/atlas";

type Side = "both" | "left" | "right";
type Look = { lit: string[]; side: Side; inside: boolean; extra: Record<string, boolean> };
type Api = { apply: (look: Look) => void; view: (name: string) => void; zoom: (by: number) => void; reset: () => void };

// [name, direction term, camera direction]
const views: [string, string, [number, number, number]][] = [
  ["Left side", "lateral", [1, 0.06, 0]],
  ["Front", "anterior", [0, 0.06, 1]],
  ["Back", "posterior", [0, 0.06, -1]],
  ["Top", "dorsal", [0, 1, 0.001]],
  ["Underneath", "ventral", [0, -1, 0.001]],
];
const extras: [string, string][] = [
  ["tracts", "Wiring"],
  ["vessels", "Blood vessels"],
  ["nerves", "Cranial nerves"],
];

export default function BrainAtlas() {
  const box = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"waiting" | "loading" | "ready" | "failed">("waiting");
  const [percent, setPercent] = useState(0);
  const [picked, setPicked] = useState("");
  const [structure, setStructure] = useState("");
  const [side, setSide] = useState<Side>("both");
  const [inside, setInside] = useState(false);
  const [extra, setExtra] = useState<Record<string, boolean>>({});
  const [tour, setTour] = useState({ id: "", step: 0 });

  const walk = tours.find((t) => t.id === tour.id);
  const current = walk ? walk.steps[tour.step][0] : picked;

  const choose = (key: string, name = "") => {
    setTour({ id: "", step: 0 });
    setPicked(key);
    setStructure(name);
    // These two areas are only on the left, which a cut view hides.
    if (key === "production" || key === "comprehension") setSide("both");
  };

  const reset = () => {
    choose("");
    setSide("both");
    setInside(false);
    setExtra({});
    api.current?.reset();
  };

  // Nothing 3D is downloaded until the atlas is close to the screen.
  useEffect(() => {
    const el = box.current!;
    let stop = () => {};
    let gone = false;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        setState("loading");
        build(el, bubble.current!, setPercent, (key, name) => {
          setTour({ id: "", step: 0 });
          setPicked(key);
          setStructure(name);
        })
          .then(({ dispose, ...rest }) => {
            if (gone) return dispose();
            stop = dispose;
            api.current = rest;
            setState("ready");
          })
          .catch(() => !gone && setState("failed"));
      },
      { rootMargin: "600px" },
    );
    near.observe(el);
    return () => {
      gone = true;
      near.disconnect();
      stop();
      api.current = null;
    };
  }, []);

  useEffect(() => {
    if (state === "ready") api.current!.apply({ lit: current ? [current] : [], side, inside, extra });
  }, [state, current, side, inside, extra]);

  const look = (name: string) => api.current?.view(name);
  // Picking from the list below brings the model back into view.
  const show = () => {
    const el = box.current!.parentElement!;
    if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const cut = side === "right";
  const part = parts[current];

  return (
    <div className="atlas">
      <div className="tours" role="group" aria-label="Guided walks">
        <span>Follow a moment:</span>
        {tours.map((t) => (
          <button
            key={t.id}
            aria-pressed={tour.id === t.id}
            onClick={() => {
              setPicked("");
              setStructure("");
              setSide("both");
              setTour(tour.id === t.id ? { id: "", step: 0 } : { id: t.id, step: 0 });
              look("Left side");
            }}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div className="stage">
        <div className="view3d">
          <div ref={box} className="canvas" />
          <div ref={bubble} className="bubble" aria-hidden="true" hidden>
            <span>{part?.name}</span>
          </div>
          {state !== "ready" && (
            <p className="loading" role="status">
              {state === "failed" ? "The 3D model could not start on this device. The list of parts below still explains each one." : state === "loading" ? `Loading the 3D brain… ${percent ? `${percent}%` : ""}` : "3D brain"}
            </p>
          )}
          <button className="reset" onClick={reset}>
            Reset
          </button>
          <div className="zoom">
            <button aria-label="Zoom in" onClick={() => api.current?.zoom(0.82)}>
              +
            </button>
            <button aria-label="Zoom out" onClick={() => api.current?.zoom(1.22)}>
              −
            </button>
          </div>
        </div>
        <div className="info" aria-live="polite">
          {part ? (
            <>
              <div className="head">
                <h3>
                  <i style={{ background: part.color }} />
                  {part.name}
                </h3>
                <button aria-label="Close and show the whole brain" onClick={() => choose("")}>
                  ×
                </button>
              </div>
              {walk ? (
                <>
                  <p>{walk.steps[tour.step][1]}</p>
                  <div className="stepper">
                    <button disabled={tour.step === 0} onClick={() => setTour({ ...tour, step: tour.step - 1 })}>
                      Back
                    </button>
                    <span>
                      {tour.step + 1} of {walk.steps.length}
                    </span>
                    <button onClick={() => (tour.step + 1 < walk.steps.length ? setTour({ ...tour, step: tour.step + 1 }) : choose(""))}>{tour.step + 1 < walk.steps.length ? "Next" : "Finish"}</button>
                    <span className="note3d">Simplified: real areas work together at once.</span>
                  </div>
                </>
              ) : (
                <>
                  <p>{part.does}</p>
                  {structure && structure !== part.name && <p className="tapped">You tapped: {structure}</p>}
                </>
              )}
            </>
          ) : (
            <p className="tapped">Drag to turn. Tap a part to name it. Tap empty space to clear.</p>
          )}
        </div>
      </div>

      <div className="controls">
        <div role="group" aria-label="View from">
          {views.map(([name, term]) => (
            <button key={name} onClick={() => look(name)}>
              {name} <small>{term}</small>
            </button>
          ))}
        </div>
        <div role="group" aria-label="What to show">
          <button aria-pressed={inside} onClick={() => setInside(!inside)}>
            See through the cortex
          </button>
          <button
            aria-pressed={cut}
            onClick={() => {
              setSide(cut ? "both" : "right");
              look("Left side");
            }}
          >
            Cut in half <small>medial</small>
          </button>
          {extras.map(([key, label]) => (
            <button
              key={key}
              aria-pressed={!!extra[key]}
              onClick={() => {
                if (extra[key] && picked === key) choose("");
                setExtra({ ...extra, [key]: !extra[key] });
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="index">
        {partGroups.map(([title, keys]) => (
          <div key={title}>
            <h4>{title}</h4>
            {keys.map((key) => (
              <button key={key} aria-pressed={current === key} onClick={() => {
                  choose(current === key ? "" : key);
                  show();
                }}
              >
                <i style={{ background: parts[key].color }} />
                {parts[key].name}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

async function build(el: HTMLDivElement, tag: HTMLDivElement, progress: (n: number) => void, pick: (key: string, name: string) => void): Promise<Api & { dispose: () => void }> {
  const THREE = await import("three");
  const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
  const { DRACOLoader } = await import("three/examples/jsm/loaders/DRACOLoader.js");
  const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const draco = new DRACOLoader().setDecoderPath("/draco/");
  const gltf = await new GLTFLoader()
    .setDRACOLoader(draco)
    .loadAsync("/models/brain/brain.glb", (e) => e.total && progress(Math.min(99, Math.round((e.loaded / e.total) * 100))))
    .catch((error) => {
      renderer.dispose();
      throw error;
    })
    .finally(() => draco.dispose());

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 100);
  scene.add(new THREE.HemisphereLight("#ffffff", "#30403c", 1.7));
  const lamp = new THREE.DirectionalLight("#ffffff", 1.5);
  lamp.position.set(0.6, 0.8, 1);
  camera.add(lamp);
  scene.add(camera);

  type Item = { on?: boolean; centre?: InstanceType<typeof THREE.Vector3>; mesh: InstanceType<typeof THREE.Mesh>; material: InstanceType<typeof THREE.MeshStandardMaterial>; group: string; area?: string; side: string; label: string; cortex: boolean };
  const items: Item[] = [];
  gltf.scene.traverse((node) => {
    const mesh = node as Item["mesh"];
    if (!mesh.isMesh) return;
    // Facts about a mesh sit on it, or on its parent when it has several pieces.
    const data = mesh.userData.bx_cat ? mesh.userData : (mesh.parent?.userData ?? {});
    const found = classify({ category: data.bx_cat, region: data.bx_region, label: data.bx_label ?? "", side: data.bx_side });
    if (!found) {
      mesh.visible = false;
      return;
    }
    const material = new THREE.MeshStandardMaterial({ roughness: 0.75, metalness: 0 });
    mesh.material = material;
    items.push({ mesh, material, ...found, side: data.bx_side, label: data.bx_label, cortex: data.bx_cat === "cortex" && found.group !== "hippocampus" });
  });
  scene.add(gltf.scene);

  // Frame the brain itself, not the long nerves hanging below it.
  const bounds = new THREE.Box3();
  items.filter((i) => i.cortex || i.group === "cerebellum").forEach((i) => bounds.expandByObject(i.mesh));
  const centre = bounds.getCenter(new THREE.Vector3());
  const radius = bounds.getSize(new THREE.Vector3()).length() / 2;

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(centre);
  controls.enablePan = false;
  controls.enableZoom = false;
  el.append(renderer.domElement);
  // Sideways drags turn the brain; up and down still scrolls the page.
  renderer.domElement.style.touchAction = "pan-y";
  renderer.domElement.setAttribute("role", "img");
  renderer.domElement.setAttribute("aria-label", "3D model of a human brain");

  // The name floats beside the chosen part and follows it as the brain turns.
  const float = () => {
    let lit = items.filter((i) => i.on && i.mesh.visible);
    // A paired structure is labelled on the side you are looking at.
    const near = camera.position.x >= centre.x ? "left" : "right";
    if (lit.some((i) => i.side === near)) lit = lit.filter((i) => i.side !== (near === "left" ? "right" : "left"));
    tag.hidden = !lit.length;
    if (!lit.length) return;
    const at = new THREE.Vector3();
    lit.forEach((i) => at.add((i.centre ??= new THREE.Box3().setFromObject(i.mesh).getCenter(new THREE.Vector3()))));
    at.divideScalar(lit.length).project(camera);
    const w = el.clientWidth;
    const h = el.clientHeight;
    tag.style.left = `${Math.min(w - 90, Math.max(90, ((at.x + 1) / 2) * w))}px`;
    tag.style.top = `${Math.min(h - 10, Math.max(52, ((1 - at.y) / 2) * h))}px`;
  };
  const draw = () => {
    renderer.render(scene, camera);
    float();
  };
  controls.addEventListener("change", draw);

  let distance = 0;
  let zoomed = 1;
  const place = (direction: InstanceType<typeof THREE.Vector3>) => {
    camera.position.copy(centre).addScaledVector(direction.normalize(), distance * zoomed);
    controls.update();
    draw();
  };
  const size = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = el;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // Far enough back to fit the brain in the narrower direction.
    distance = (radius * 0.92) / Math.sin((camera.fov * Math.PI) / 360) / Math.min(1, camera.aspect * 0.95);
    const from = camera.position.lengthSq() ? camera.position.clone().sub(centre) : new THREE.Vector3(1, 0.06, 0);
    place(from);
  });
  size.observe(el);

  const apply = ({ lit, side, inside, extra }: Look) => {
    const deep = lit.some((key) => parts[key]?.deep || key === "insula");
    for (const item of items) {
      const { mesh, material, group, area, cortex } = item;
      const optional = group === "tracts" || group === "vessels" || group === "nerves";
      mesh.visible = (!optional || !!extra[group]) && (side === "both" || item.side === side || item.side === "median");
      const on = lit.includes(group) || (!!area && lit.includes(area));
      item.on = on;
      const colour = parts[on && area && lit.includes(area) ? area : area && !lit.length ? area : group].color;
      material.color.set(colour);
      // Grooves are a shade darker than folds, so the surface reads.
      if (cortex && /sulcus|fis/i.test(item.label)) material.color.multiplyScalar(0.72);
      material.emissive.set(on ? colour : "#000000");
      material.emissiveIntensity = on ? 0.22 : 0;
      let opacity = 1;
      if (lit.length && !on) {
        material.color.lerp(new THREE.Color("#7d8a86"), 0.75);
        opacity = deep ? (cortex ? 0.06 : 0.16) : cortex || group === "cerebellum" ? 1 : 0.5;
      }
      if (inside && cortex && !on) opacity = Math.min(opacity, 0.1);
      if (material.transparent !== opacity < 1) material.needsUpdate = true;
      material.transparent = opacity < 1;
      material.depthWrite = opacity === 1;
      material.opacity = opacity;
    }
    draw();
  };

  // A tap names what is under the finger; a drag only turns the model.
  const ray = new THREE.Raycaster();
  let down = [0, 0];
  renderer.domElement.addEventListener("pointerdown", (e) => (down = [e.clientX, e.clientY]));
  renderer.domElement.addEventListener("pointerup", (e) => {
    if (e.button || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const r = renderer.domElement.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, (-(e.clientY - r.top) / r.height) * 2 + 1), camera);
    const shown = items.filter((i) => i.mesh.visible);
    const hits = ray.intersectObjects(shown.map((i) => i.mesh), false).map((h) => shown.find((i) => i.mesh === h.object)!);
    // Solid parts win. Behind a see-through shell, an inner part wins over the shell, and the shell can still be tapped.
    const item = hits.find((i) => i.on || i.material.opacity === 1) ?? hits.find((i) => !i.cortex) ?? hits[0];
    if (item) pick(item.area ?? item.group, item.label);
    else pick("", "");
  });

  const zoom = (by: number) => {
    zoomed = Math.min(1.5, Math.max(0.45, zoomed * by));
    place(camera.position.clone().sub(centre));
  };
  // Pinch on a trackpad, or Ctrl and scroll, zooms. Plain scrolling moves the page.
  const wheel = (e: WheelEvent) => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    zoom(Math.exp(e.deltaY * 0.005));
  };
  renderer.domElement.addEventListener("wheel", wheel, { passive: false });

  return {
    apply,
    zoom,
    reset: () => {
      zoomed = 1;
      place(new THREE.Vector3(...views[0][2]));
    },
    view: (name) => place(new THREE.Vector3(...views.find((v) => v[0] === name)![2])),
    dispose: () => {
      size.disconnect();
      controls.dispose();
      items.forEach((i) => {
        i.mesh.geometry.dispose();
        i.material.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
