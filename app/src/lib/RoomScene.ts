import * as THREE from 'three';
import gsap from 'gsap';

interface FurnitureItem {
  id: string;
  path: string;
  size: [number, number];
  position: [number, number, number];
  rotation: [number, number, number];
  camPos?: [number, number, number];
  name?: string;
  price?: string;
  description?: string;
}

interface HotspotData {
  id: number;
  position: [number, number, number];
}

interface SceneConfig {
  bgColor: string;
  cameraPosition: [number, number, number];
  activeElement: FurnitureItem | null;
  cameraLookAt: { x: number; y: number; z: number };
  cameraLookAtOffset: { x: number; y: number; z: number };
}

const roomPaths = [
  'floor', 'ceiling', 'back', 'left', 'right',
  'wallBottom', 'wallTop', 'wallLeft', 'wallRight', 'wallOpening'
];

export default class RoomScene {
  config: SceneConfig;
  width: number;
  height: number;
  aspect: number;
  fov: number;
  scene!: THREE.Scene;
  camera!: THREE.PerspectiveCamera;
  renderer!: THREE.WebGLRenderer;
  group!: THREE.Group;
  groupRoom!: THREE.Group;
  bgColor: { r: number; g: number; b: number };
  canvasHolder: HTMLElement | null;
  raycastMesh!: THREE.Mesh;
  ambientLight!: THREE.AmbientLight;
  light!: THREE.HemisphereLight;
  light2!: THREE.DirectionalLight;
  light3!: THREE.DirectionalLight;
  target: THREE.Vector3;
  isCameraAnimating: boolean;
  clock: THREE.Clock;
  walls: { mesh: THREE.Mesh; pos: number[]; rot: number[] }[];
  textures: Record<string, THREE.Texture>;
  hotspotsContainer: HTMLElement | null;
  bgColorTimeline: gsap.core.Tween | null;
  detailTimeline: gsap.core.Timeline | null;
  onDetailChange: ((item: FurnitureItem | null) => void) | null;

  constructor() {
    this.config = {
      bgColor: '0xF4F1EA',
      cameraPosition: [0, 20, 150],
      activeElement: null,
      cameraLookAt: { x: 0, y: 0, z: 0 },
      cameraLookAtOffset: { x: -10, y: 0, z: 0 },
    };
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.aspect = this.width / this.height;
    this.fov = window.innerWidth < 968 ? 55 : 45;
    this.bgColor = { r: 244, g: 241, b: 234 };
    this.canvasHolder = null;
    this.target = new THREE.Vector3();
    this.isCameraAnimating = false;
    this.clock = new THREE.Clock();
    this.walls = [];
    this.textures = {};
    this.hotspotsContainer = null;
    this.bgColorTimeline = null;
    this.detailTimeline = null;
    this.onDetailChange = null;
  }

  init(config?: Partial<SceneConfig>) {
    if (config) {
      this.config = { ...this.config, ...config };
    }

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xF4F1EA);

    this.camera = new THREE.PerspectiveCamera(this.fov, this.aspect, 1, 10000);
    this.camera.position.set(...this.config.cameraPosition);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(this.width, this.height);

    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.groupRoom = new THREE.Group();
    this.groupRoom.position.y = -50;
    this.group.add(this.groupRoom);

    this.canvasHolder = document.querySelector('.hero-canvas-holder');
    if (this.canvasHolder) {
      this.canvasHolder.appendChild(this.renderer.domElement);
      this.renderer.domElement.classList.add('webgl');
      this.renderer.domElement.style.width = '100%';
      this.renderer.domElement.style.height = '100%';
      this.renderer.domElement.style.display = 'block';
    }

    // Lighting
    this.ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    this.scene.add(this.ambientLight);

    this.light = new THREE.HemisphereLight(0xffffff, 0xffffff, 0.5);
    this.light.position.set(0, 200, 50);
    this.scene.add(this.light);

    this.light2 = new THREE.DirectionalLight(0xffffff, 0.7);
    this.light2.position.set(50, 100, 75);
    this.scene.add(this.light2);

    this.light3 = new THREE.DirectionalLight(0xffffff, 0.4);
    this.light3.position.set(-50, 50, -50);
    this.scene.add(this.light3);

    // Resize listener
    window.addEventListener('resize', this.onResize.bind(this));

    this.hotspotsContainer = document.querySelector('.js-hotspots');
  }

  onResize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.aspect = this.width / this.height;
    this.camera.aspect = this.aspect;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(this.width, this.height);
  }

  loadTextures(texturePath: string, paths: Record<string, string>): Promise<void> {
    return new Promise((resolve) => {
      const loader = new THREE.TextureLoader();
      loader.crossOrigin = 'anonymous';

      const keys = Object.keys(paths);
      let loaded = 0;

      keys.forEach((key) => {
        const texture = loader.load(texturePath + paths[key], () => {
          loaded++;
          if (loaded === keys.length) resolve();
        });
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        this.textures[key] = texture;
      });
    });
  }

  createWalls() {
    const size = 2000;
    const arr = size / 2;
    this.walls = [];

    roomPaths.forEach((path, i) => {
      const geo = new THREE.PlaneGeometry(2000, 2000);
      const texture = path === 'wallOpening' ? this.textures['wall'] : this.textures[path];
      const mat = new THREE.MeshBasicMaterial({ side: THREE.BackSide, map: texture });
      const mesh = new THREE.Mesh(geo, mat);

      let pos: [number, number, number];
      let rot: [number, number, number];

      if (i === 0) {
        mesh.name = 'floor';
        pos = [0, -arr, 0];
        rot = [Math.PI / 2, 0, Math.PI / 2];
      } else if (i === 1) {
        mesh.name = 'ceiling';
        pos = [0, arr, 0];
        rot = [-Math.PI / 2, 0, Math.PI / 2];
      } else if (i === 2) {
        mesh.name = 'back';
        pos = [0, 0, -arr];
        rot = [0, Math.PI, 0];
      } else if (i === 3) {
        mesh.name = 'left';
        pos = [-arr, 0, 0];
        rot = [0, -Math.PI / 2, 0];
      } else if (i === 4) {
        mesh.name = 'right';
        pos = [arr, 0, 0];
        rot = [0, Math.PI / 2, 0];
      } else if (i === 5) {
        mesh.name = 'wallBottom';
        pos = [0, -700, arr];
        rot = [0, 0, 0];
      } else if (i === 6) {
        mesh.name = 'wallTop';
        pos = [0, 800, arr];
        rot = [0, 0, 0];
      } else if (i === 7) {
        mesh.name = 'wallLeft';
        pos = [-500, 50, arr];
        rot = [0, 0, 0];
      } else if (i === 8) {
        mesh.name = 'wallRight';
        pos = [500, 50, arr];
        rot = [0, 0, 0];
      } else {
        mesh.name = 'wallOpening';
        pos = [0, 50, arr];
        rot = [0, 0, 0];
      }

      this.walls.push({ mesh, pos, rot });
      mesh.position.set(...pos);
      mesh.rotation.set(...rot);
      this.groupRoom.add(mesh);
    });
  }

  createFurniture(furniture: FurnitureItem[]) {
    furniture.forEach((item) => {
      if (!item.position) item.position = [0, 0, 0];
      if (!item.rotation) item.rotation = [0, 0, 0];
      this.createItem(item);
    });
  }

  createItem(item: FurnitureItem) {
    const [w, h] = item.size;
    const geo = new THREE.PlaneGeometry(w, h);
    const tex = this.textures[item.path];
    const mat = new THREE.MeshBasicMaterial({
      transparent: true,
      map: tex,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = item.id;
    mesh.position.set(...item.position);
    mesh.rotation.set(...item.rotation);
    this.groupRoom.add(mesh);
  }

  createHotspots(hotspots: HotspotData[]) {
    hotspots.forEach((hotspot) => {
      const button = document.createElement('button');
      button.classList.add('js-hotspot');
      button.innerHTML = `<svg width="36" height="36" viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="8" stroke="#C4944A" stroke-width="1.5" fill="none"/><circle cx="18" cy="18" r="3" fill="#C4944A"/></svg>`;

      if (this.hotspotsContainer) {
        this.hotspotsContainer.appendChild(button);
      }

      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(20, 20),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      mesh.name = 'hotspot_' + hotspot.id;
      mesh.position.set(...hotspot.position);
      this.groupRoom.add(mesh);
    });
  }

  updateHotspots() {
    const width = this.width;
    const height = this.height;
    const camera = this.camera;
    const v = new THREE.Vector3();
    const buttons = document.querySelectorAll('.js-hotspot');

    buttons.forEach((hotspot, i) => {
      const meshes = this.groupRoom.children.filter(
        (c: THREE.Object3D) => c.name === 'hotspot_' + (i + 1)
      );
      const mesh = meshes[0];
      if (mesh) {
        mesh.getWorldPosition(v);
        v.project(camera);
        const x = (v.x * 0.5 + 0.5) * width;
        const y = (v.y * -0.5 + 0.5) * height;
        (hotspot as HTMLElement).style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
      }
    });
  }

  createRaycastingMesh() {
    const geo = new THREE.PlaneGeometry(2000, 2000);
    const mat = new THREE.MeshBasicMaterial({
      opacity: 0,
      transparent: true,
      side: THREE.BackSide,
    });
    this.raycastMesh = new THREE.Mesh(geo, mat);
    this.groupRoom.add(this.raycastMesh);
  }

  raycast(raycaster: THREE.Raycaster): string | THREE.Vector3 {
    const intersections = raycaster.intersectObject(this.raycastMesh);
    if (intersections.length > 0) {
      const intersection = intersections[0];
      const v = new THREE.Vector3();
      v.copy(intersection.face!.normal);
      v.transformDirection(this.raycastMesh.matrixWorld);
      if (v.z > 0.5) {
        return 'wall';
      }
      return intersection.point;
    }
    return 'wall';
  }

  updateCamera(activeItem: FurnitureItem) {
    const mesh = this.scene.getObjectByName(activeItem.id);
    if (mesh) {
      mesh.getWorldPosition(this.target);
      this.isCameraAnimating = true;

      gsap.killTweensOf(this.camera.position);
      gsap.to(this.camera.position, {
        x: this.target.x + (activeItem.camPos?.[0] || -100),
        y: this.target.y + (activeItem.camPos?.[1] || 0),
        z: this.target.z + (activeItem.camPos?.[2] || 400),
        duration: 2,
        ease: 'expo.out',
        onComplete: () => {
          this.isCameraAnimating = false;
        },
      });

      gsap.killTweensOf(this.config.cameraLookAt);
      gsap.to(this.config.cameraLookAt, {
        x: this.target.x + this.config.cameraLookAtOffset.x,
        y: this.target.y + this.config.cameraLookAtOffset.y,
        z: this.target.z + this.config.cameraLookAtOffset.z,
        duration: 2,
        ease: 'expo.out',
      });
    }
  }

  resetCamera() {
    this.isCameraAnimating = true;

    gsap.killTweensOf(this.camera.position);
    gsap.to(this.camera.position, {
      x: this.config.cameraPosition[0],
      y: this.config.cameraPosition[1],
      z: this.config.cameraPosition[2],
      duration: 2,
      ease: 'expo.out',
      onComplete: () => {
        this.isCameraAnimating = false;
      },
    });

    gsap.killTweensOf(this.config.cameraLookAt);
    gsap.to(this.config.cameraLookAt, {
      x: 0,
      y: 0,
      z: 0,
      duration: 2,
      ease: 'expo.out',
    });
  }

  render(time: number) {
    this.clock.getDelta();

    // Background color transition
    const targetRGB = this.config.activeElement && this.config.activeElement.name
      ? { r: 230, g: 230, b: 230 }
      : { r: 244, g: 241, b: 234 };

    if (!this.bgColorTimeline) {
      this.bgColorTimeline = gsap.to(this.bgColor, {
        ...targetRGB,
        duration: 1,
      });
    } else {
      this.bgColorTimeline.vars = { ...targetRGB, duration: 1 };
      this.bgColorTimeline.invalidate().restart();
    }

    const c = new THREE.Color(
      this.bgColor.r / 255,
      this.bgColor.g / 255,
      this.bgColor.b / 255
    );
    this.scene.background = c;

    // Breathing animation
    if (!this.config.activeElement && !this.isCameraAnimating) {
      this.group.rotation.y = Math.sin(time * 0.0002) * 0.02;
    }

    this.updateHotspots();
    this.camera.lookAt(
      this.config.cameraLookAt.x,
      this.config.cameraLookAt.y,
      this.config.cameraLookAt.z
    );
    this.renderer.render(this.scene, this.camera);
  }

  destroy() {
    window.removeEventListener('resize', this.onResize.bind(this));
    if (this.renderer) {
      this.renderer.dispose();
    }
    if (this.canvasHolder && this.renderer.domElement) {
      this.canvasHolder.removeChild(this.renderer.domElement);
    }
  }
}

export type { FurnitureItem, HotspotData, SceneConfig };
