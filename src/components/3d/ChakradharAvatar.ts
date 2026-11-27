import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export type AvatarAnimationState = 'entrance' | 'idle' | 'walk' | 'present' | 'turning';

export interface AvatarOptions {
  enableCustomModel?: boolean;
  customModelUrl?: string;
  onLoaded?: () => void;
}

/**
 * ChakradharAvatar
 * A stylized-realistic 3D male avatar for Beesabattini Chakradhar,
 * built directly from reference photographs (Photo 1: black collared jacket,
 * dark crewneck, short neat hair, warm brown skin tone, crimson rim lighting).
 *
 * Fully rigged with hierarchical joints for:
 * - Natural idle breathing & hip sway
 * - Bipedal walking locomotion with arm & leg swing
 * - Head tracking / look-at cursor
 * - Turning toward camera
 * - Project presentation gesture
 * - Fallback / custom GLTF model loader support
 */
export class ChakradharAvatar {
  public group: THREE.Group;
  public animationState: AvatarAnimationState = 'idle';

  // Hierarchical Body Transform Nodes (Skeleton Rig)
  public rootNode: THREE.Group;
  public hipsNode: THREE.Group;
  public spineNode: THREE.Group;
  public chestNode: THREE.Group;
  public neckNode: THREE.Group;
  public headNode: THREE.Group;

  public leftShoulderNode: THREE.Group;
  public leftUpperArmNode: THREE.Group;
  public leftForearmNode: THREE.Group;
  public leftHandNode: THREE.Group;

  public rightShoulderNode: THREE.Group;
  public rightUpperArmNode: THREE.Group;
  public rightForearmNode: THREE.Group;
  public rightHandNode: THREE.Group;

  public leftThighNode: THREE.Group;
  public leftShinNode: THREE.Group;
  public leftFootNode: THREE.Group;

  public rightThighNode: THREE.Group;
  public rightShinNode: THREE.Group;
  public rightFootNode: THREE.Group;

  // External GLTF Loaded Model
  private customModel: THREE.Object3D | null = null;
  private mixer: THREE.AnimationMixer | null = null;
  private isCustomModelActive = false;

  // Geometries & Materials Tracking for Clean Disposal
  private disposables: (THREE.BufferGeometry | THREE.Material)[] = [];

  // Internal Animation Clock & Transitions
  private animTime = 0;
  private stateTime = 0;
  private targetFacingAngle = 0;
  private currentFacingAngle = 0;

  // Look-at Target (normalized -1 to 1)
  private lookTarget = new THREE.Vector2(0, 0);
  private currentLookTarget = new THREE.Vector2(0, 0);

  // Presentation Target Coordinate
  private presentationTarget = new THREE.Vector3(0, 0, 0);

  constructor(options?: AvatarOptions) {
    this.group = new THREE.Group();
    this.group.name = 'ChakradharAvatarRoot';

    // Initialize Rig Hierarchy
    this.rootNode = new THREE.Group();
    this.hipsNode = new THREE.Group();
    this.spineNode = new THREE.Group();
    this.chestNode = new THREE.Group();
    this.neckNode = new THREE.Group();
    this.headNode = new THREE.Group();

    this.leftShoulderNode = new THREE.Group();
    this.leftUpperArmNode = new THREE.Group();
    this.leftForearmNode = new THREE.Group();
    this.leftHandNode = new THREE.Group();

    this.rightShoulderNode = new THREE.Group();
    this.rightUpperArmNode = new THREE.Group();
    this.rightForearmNode = new THREE.Group();
    this.rightHandNode = new THREE.Group();

    this.leftThighNode = new THREE.Group();
    this.leftShinNode = new THREE.Group();
    this.leftFootNode = new THREE.Group();

    this.rightThighNode = new THREE.Group();
    this.rightShinNode = new THREE.Group();
    this.rightFootNode = new THREE.Group();

    this.buildRigHierarchy();
    this.buildProceduralModel();

    // Check for optional custom GLTF model at customModelUrl
    if (options?.enableCustomModel !== false) {
      this.tryLoadCustomModel(options?.customModelUrl || '/assets/models/chakradhar_avatar.glb', options?.onLoaded);
    }
  }

  /**
   * Constructs the parent-child skeletal transformation tree.
   */
  private buildRigHierarchy(): void {
    this.group.add(this.rootNode);
    this.rootNode.add(this.hipsNode);

    // Spine & Head chain
    this.hipsNode.add(this.spineNode);
    this.spineNode.add(this.chestNode);
    this.chestNode.add(this.neckNode);
    this.neckNode.add(this.headNode);

    // Left Arm chain
    this.chestNode.add(this.leftShoulderNode);
    this.leftShoulderNode.add(this.leftUpperArmNode);
    this.leftUpperArmNode.add(this.leftForearmNode);
    this.leftForearmNode.add(this.leftHandNode);

    // Right Arm chain
    this.chestNode.add(this.rightShoulderNode);
    this.rightShoulderNode.add(this.rightUpperArmNode);
    this.rightUpperArmNode.add(this.rightForearmNode);
    this.rightForearmNode.add(this.rightHandNode);

    // Left Leg chain
    this.hipsNode.add(this.leftThighNode);
    this.leftThighNode.add(this.leftShinNode);
    this.leftShinNode.add(this.leftFootNode);

    // Right Leg chain
    this.hipsNode.add(this.rightThighNode);
    this.rightThighNode.add(this.rightShinNode);
    this.rightShinNode.add(this.rightFootNode);

    // Standard Human Anthropometric Resting Offsets (1.8m height scale)
    this.hipsNode.position.set(0, 0.98, 0);
    this.spineNode.position.set(0, 0.16, 0);
    this.chestNode.position.set(0, 0.22, 0);
    this.neckNode.position.set(0, 0.24, 0);
    this.headNode.position.set(0, 0.12, 0);

    // Shoulders & Arms
    this.leftShoulderNode.position.set(0.19, 0.18, 0);
    this.leftUpperArmNode.position.set(0.08, -0.06, 0);
    this.leftForearmNode.position.set(0, -0.28, 0);
    this.leftHandNode.position.set(0, -0.25, 0);

    this.rightShoulderNode.position.set(-0.19, 0.18, 0);
    this.rightUpperArmNode.position.set(-0.08, -0.06, 0);
    this.rightForearmNode.position.set(0, -0.28, 0);
    this.rightHandNode.position.set(0, -0.25, 0);

    // Hips to Legs
    this.leftThighNode.position.set(0.12, -0.08, 0);
    this.leftShinNode.position.set(0, -0.42, 0);
    this.leftFootNode.position.set(0, -0.42, 0.04);

    this.rightThighNode.position.set(-0.12, -0.08, 0);
    this.rightShinNode.position.set(0, -0.42, 0);
    this.rightFootNode.position.set(0, -0.42, 0.04);
  }

  /**
   * Procedural Sculpting of Chakradhar's Avatar based directly on Photo 1:
   * - Medium warm brown skin (#B47D5B / #9E6A4B)
   * - Short textured black hair with neat taper (#141315)
   * - Black collared zip jacket (#18191D) over dark crewneck tee (#0D0D10)
   * - Tailored dark trousers (#151518) & minimal sneakers (#202024 with white trim)
   */
  private buildProceduralModel(): void {
    // ------------------- MATERIALS -------------------
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xb47d5b, // Warm Indian skin tone matching Photo 1
      roughness: 0.52,
      metalness: 0.05,
    });
    this.disposables.push(skinMat);

    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x141315, // Dark charcoal / black hair
      roughness: 0.85,
      metalness: 0.1,
    });
    this.disposables.push(hairMat);

    const jacketMat = new THREE.MeshStandardMaterial({
      color: 0x191a1e, // Black collared jacket
      roughness: 0.65,
      metalness: 0.15,
    });
    this.disposables.push(jacketMat);

    const shirtMat = new THREE.MeshStandardMaterial({
      color: 0x0c0c0e, // Inner dark crewneck
      roughness: 0.85,
      metalness: 0.05,
    });
    this.disposables.push(shirtMat);

    const pantsMat = new THREE.MeshStandardMaterial({
      color: 0x151518, // Dark trousers
      roughness: 0.75,
      metalness: 0.1,
    });
    this.disposables.push(pantsMat);

    const shoeMat = new THREE.MeshStandardMaterial({
      color: 0x222226,
      roughness: 0.45,
      metalness: 0.2,
    });
    this.disposables.push(shoeMat);

    const trimMat = new THREE.MeshStandardMaterial({
      color: 0xe5e5e5,
      roughness: 0.3,
      metalness: 0.3,
    });
    this.disposables.push(trimMat);

    const metalZipMat = new THREE.MeshStandardMaterial({
      color: 0xcccccc,
      metalness: 0.85,
      roughness: 0.2,
    });
    this.disposables.push(metalZipMat);

    // ------------------- HEAD & FACE -------------------
    // Cranium
    const headGeom = new THREE.SphereGeometry(0.12, 24, 24);
    headGeom.scale(1.0, 1.18, 1.08);
    const headMesh = new THREE.Mesh(headGeom, skinMat);
    headMesh.castShadow = true;
    this.headNode.add(headMesh);
    this.disposables.push(headGeom);

    // Jawline & Chin
    const chinGeom = new THREE.CylinderGeometry(0.045, 0.075, 0.09, 16);
    chinGeom.scale(1.05, 1.0, 0.85);
    const chinMesh = new THREE.Mesh(chinGeom, skinMat);
    chinMesh.position.set(0, -0.095, 0.035);
    chinMesh.rotation.x = 0.2;
    this.headNode.add(chinMesh);
    this.disposables.push(chinGeom);

    // Nose
    const noseGeom = new THREE.ConeGeometry(0.016, 0.048, 8);
    const noseMesh = new THREE.Mesh(noseGeom, skinMat);
    noseMesh.position.set(0, -0.01, 0.13);
    noseMesh.rotation.x = -0.3;
    this.headNode.add(noseMesh);
    this.disposables.push(noseGeom);

    // Eyes
    const eyeGeom = new THREE.SphereGeometry(0.012, 12, 12);
    eyeGeom.scale(1.3, 0.8, 0.8);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111012 });
    this.disposables.push(eyeGeom, eyeMat);

    const leftEye = new THREE.Mesh(eyeGeom, eyeMat);
    leftEye.position.set(0.042, 0.018, 0.115);
    this.headNode.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeom, eyeMat);
    rightEye.position.set(-0.042, 0.018, 0.115);
    this.headNode.add(rightEye);

    // Trimmed mustache (matching Photo 1)
    const stacheGeom = new THREE.BoxGeometry(0.045, 0.008, 0.015);
    const stacheMesh = new THREE.Mesh(stacheGeom, hairMat);
    stacheMesh.position.set(0, -0.052, 0.118);
    this.headNode.add(stacheMesh);
    this.disposables.push(stacheGeom);

    // Hair: Modern crop with volume on top and neat taper
    const hairTopGeom = new THREE.SphereGeometry(0.126, 20, 16);
    hairTopGeom.scale(1.02, 0.95, 1.1);
    const hairTopMesh = new THREE.Mesh(hairTopGeom, hairMat);
    hairTopMesh.position.set(0, 0.045, -0.01);
    this.headNode.add(hairTopMesh);
    this.disposables.push(hairTopGeom);

    // Hair Fringe & Front Texture
    const fringeGeom = new THREE.BoxGeometry(0.13, 0.04, 0.045);
    const fringeMesh = new THREE.Mesh(fringeGeom, hairMat);
    fringeMesh.position.set(0, 0.11, 0.09);
    fringeMesh.rotation.x = -0.25;
    this.headNode.add(fringeMesh);
    this.disposables.push(fringeGeom);

    // Neck
    const neckGeom = new THREE.CylinderGeometry(0.062, 0.075, 0.12, 16);
    const neckMesh = new THREE.Mesh(neckGeom, skinMat);
    neckMesh.position.set(0, 0.04, 0);
    this.neckNode.add(neckMesh);
    this.disposables.push(neckGeom);

    // ------------------- TORSO & JACKET -------------------
    // Inner Crewneck Shirt collar
    const collarGeom = new THREE.TorusGeometry(0.076, 0.014, 12, 24);
    const collarMesh = new THREE.Mesh(collarGeom, shirtMat);
    collarMesh.rotation.x = Math.PI * 0.5;
    collarMesh.position.set(0, 0.18, 0);
    this.chestNode.add(collarMesh);
    this.disposables.push(collarGeom);

    // Jacket Chest / Torso
    const chestGeom = new THREE.CylinderGeometry(0.19, 0.17, 0.28, 20);
    chestGeom.scale(1.15, 1.0, 0.78);
    const chestMesh = new THREE.Mesh(chestGeom, jacketMat);
    chestMesh.castShadow = true;
    this.chestNode.add(chestMesh);
    this.disposables.push(chestGeom);

    // Jacket Standing Collar (Open zip collar from Photo 1)
    const jacketCollarGeom = new THREE.CylinderGeometry(0.095, 0.09, 0.06, 16, 1, true, 0.4, Math.PI * 1.7);
    const jacketCollarMesh = new THREE.Mesh(jacketCollarGeom, jacketMat);
    jacketCollarMesh.position.set(0, 0.16, 0);
    this.chestNode.add(jacketCollarMesh);
    this.disposables.push(jacketCollarGeom);

    // Front Zipper Runner Accent
    const zipGeom = new THREE.BoxGeometry(0.008, 0.26, 0.01);
    const zipMesh = new THREE.Mesh(zipGeom, metalZipMat);
    zipMesh.position.set(0, -0.01, 0.14);
    this.chestNode.add(zipMesh);
    this.disposables.push(zipGeom);

    // Spine / Midsection (Jacket bottom)
    const spineGeom = new THREE.CylinderGeometry(0.17, 0.16, 0.2, 18);
    spineGeom.scale(1.1, 1.0, 0.75);
    const spineMesh = new THREE.Mesh(spineGeom, jacketMat);
    this.spineNode.add(spineMesh);
    this.disposables.push(spineGeom);

    // Hips / Pelvis
    const hipsGeom = new THREE.CylinderGeometry(0.165, 0.16, 0.16, 18);
    hipsGeom.scale(1.08, 1.0, 0.75);
    const hipsMesh = new THREE.Mesh(hipsGeom, pantsMat);
    this.hipsNode.add(hipsMesh);
    this.disposables.push(hipsGeom);

    // ------------------- ARMS & HANDS -------------------
    const upperArmGeom = new THREE.CylinderGeometry(0.062, 0.054, 0.28, 14);
    const forearmGeom = new THREE.CylinderGeometry(0.052, 0.045, 0.26, 14);
    const handGeom = new THREE.BoxGeometry(0.04, 0.08, 0.07);
    this.disposables.push(upperArmGeom, forearmGeom, handGeom);

    // Left Arm
    const leftUpperArm = new THREE.Mesh(upperArmGeom, jacketMat);
    leftUpperArm.position.set(0, -0.14, 0);
    this.leftUpperArmNode.add(leftUpperArm);

    const leftForearm = new THREE.Mesh(forearmGeom, jacketMat);
    leftForearm.position.set(0, -0.13, 0);
    this.leftForearmNode.add(leftForearm);

    const leftHand = new THREE.Mesh(handGeom, skinMat);
    leftHand.position.set(0, -0.04, 0);
    this.leftHandNode.add(leftHand);

    // Right Arm
    const rightUpperArm = new THREE.Mesh(upperArmGeom, jacketMat);
    rightUpperArm.position.set(0, -0.14, 0);
    this.rightUpperArmNode.add(rightUpperArm);

    const rightForearm = new THREE.Mesh(forearmGeom, jacketMat);
    rightForearm.position.set(0, -0.13, 0);
    this.rightForearmNode.add(rightForearm);

    const rightHand = new THREE.Mesh(handGeom, skinMat);
    rightHand.position.set(0, -0.04, 0);
    this.rightHandNode.add(rightHand);

    // ------------------- LEGS & SNEAKERS -------------------
    const thighGeom = new THREE.CylinderGeometry(0.082, 0.068, 0.44, 16);
    const shinGeom = new THREE.CylinderGeometry(0.065, 0.055, 0.42, 16);
    const footGeom = new THREE.BoxGeometry(0.09, 0.07, 0.22);
    const soleGeom = new THREE.BoxGeometry(0.094, 0.02, 0.23);
    this.disposables.push(thighGeom, shinGeom, footGeom, soleGeom);

    // Left Leg
    const leftThigh = new THREE.Mesh(thighGeom, pantsMat);
    leftThigh.position.set(0, -0.22, 0);
    this.leftThighNode.add(leftThigh);

    const leftShin = new THREE.Mesh(shinGeom, pantsMat);
    leftShin.position.set(0, -0.21, 0);
    this.leftShinNode.add(leftShin);

    const leftFoot = new THREE.Mesh(footGeom, shoeMat);
    leftFoot.position.set(0, -0.035, 0.05);
    this.leftFootNode.add(leftFoot);

    const leftSole = new THREE.Mesh(soleGeom, trimMat);
    leftSole.position.set(0, -0.07, 0.05);
    this.leftFootNode.add(leftSole);

    // Right Leg
    const rightThigh = new THREE.Mesh(thighGeom, pantsMat);
    rightThigh.position.set(0, -0.22, 0);
    this.rightThighNode.add(rightThigh);

    const rightShin = new THREE.Mesh(shinGeom, pantsMat);
    rightShin.position.set(0, -0.21, 0);
    this.rightShinNode.add(rightShin);

    const rightFoot = new THREE.Mesh(footGeom, shoeMat);
    rightFoot.position.set(0, -0.035, 0.05);
    this.rightFootNode.add(rightFoot);

    const rightSole = new THREE.Mesh(soleGeom, trimMat);
    rightSole.position.set(0, -0.07, 0.05);
    this.rightFootNode.add(rightSole);
  }

  /**
   * Loads an optional external GLB/GLTF model if provided in the public folder.
   */
  private tryLoadCustomModel(url: string, onLoaded?: () => void): void {
    const loader = new GLTFLoader();
    loader.load(
      url,
      (gltf) => {
        this.customModel = gltf.scene;
        this.customModel.scale.set(1, 1, 1);
        this.customModel.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });

        // Hide procedural parts and show custom model
        this.rootNode.visible = false;
        this.group.add(this.customModel);
        this.isCustomModelActive = true;

        if (gltf.animations && gltf.animations.length > 0) {
          this.mixer = new THREE.AnimationMixer(this.customModel);
          const clip = gltf.animations[0];
          const action = this.mixer.clipAction(clip);
          action.play();
        }

        if (onLoaded) onLoaded();
      },
      undefined,
      () => {
        // Safe silent fallback: custom model not provided yet, keep procedural avatar active
        this.isCustomModelActive = false;
      }
    );
  }

  /**
   * Sets animation state with smooth transition parameters.
   */
  public setAnimation(state: AvatarAnimationState): void {
    if (this.animationState === state) return;
    this.animationState = state;
    this.stateTime = 0;
  }

  /**
   * Directs the avatar's gaze toward normalized screen coordinates (-1 to 1).
   */
  public setLookAt(normalizedX: number, normalizedY: number): void {
    this.lookTarget.set(
      THREE.MathUtils.clamp(normalizedX, -1, 1),
      THREE.MathUtils.clamp(normalizedY, -1, 1)
    );
  }

  /**
   * Sets the 3D world position to present during a presentation gesture.
   */
  public setPresentationTarget(worldPos: THREE.Vector3): void {
    this.presentationTarget.copy(worldPos);
  }

  /**
   * Directs the avatar's body facing orientation toward an angle or camera.
   */
  public setFacingAngle(targetRad: number): void {
    this.targetFacingAngle = targetRad;
  }

  /**
   * Main per-frame animation update loop.
   */
  public update(delta: number): void {
    this.animTime += delta;
    this.stateTime += delta;

    // Update GLTF animation mixer if active
    if (this.mixer && this.isCustomModelActive) {
      this.mixer.update(delta);
      return;
    }

    // Smoothly turn avatar towards target facing angle
    const turnLerp = Math.min(delta * 4.5, 1);
    this.currentFacingAngle = THREE.MathUtils.lerp(
      this.currentFacingAngle,
      this.targetFacingAngle,
      turnLerp
    );
    this.rootNode.rotation.y = this.currentFacingAngle;

    // Smoothly lerp look-at head gaze
    this.currentLookTarget.lerp(this.lookTarget, delta * 5.0);
    this.headNode.rotation.y = this.currentLookTarget.x * 0.45; // Max 26 degrees yaw
    this.headNode.rotation.x = -this.currentLookTarget.y * 0.35; // Max 20 degrees pitch

    // Natural respiratory baseline on chest
    const breathe = Math.sin(this.animTime * 1.6) * 0.02;
    this.chestNode.scale.set(1 + breathe * 0.5, 1 + breathe * 0.2, 1 + breathe);

    // -------------------------------------------------------------
    // ANIMATION STATE MACHINE
    // -------------------------------------------------------------
    switch (this.animationState) {
      case 'entrance':
      case 'walk': {
        // Bipedal locomotion walk cycle (~1.8Hz cadence)
        const walkSpeed = 4.2;
        const cycle = this.animTime * walkSpeed;

        const legSwing = Math.sin(cycle) * 0.55;
        const armSwing = Math.sin(cycle) * 0.45;

        // Legs in opposition
        this.leftThighNode.rotation.x = legSwing;
        this.rightThighNode.rotation.x = -legSwing;

        // Knee flexion on back swing
        this.leftShinNode.rotation.x = Math.max(0, -legSwing * 0.85);
        this.rightShinNode.rotation.x = Math.max(0, legSwing * 0.85);

        // Arms in counter-phase to legs
        this.leftUpperArmNode.rotation.x = -armSwing;
        this.rightUpperArmNode.rotation.x = armSwing;

        this.leftUpperArmNode.rotation.z = 0.08;
        this.rightUpperArmNode.rotation.z = -0.08;

        this.leftForearmNode.rotation.x = 0.25 + Math.abs(armSwing) * 0.2;
        this.rightForearmNode.rotation.x = 0.25 + Math.abs(armSwing) * 0.2;

        // Subtle hip bounce and lateral pelvic sway
        this.hipsNode.position.y = 0.98 + Math.abs(Math.sin(cycle)) * 0.035;
        this.hipsNode.rotation.y = Math.sin(cycle) * 0.08;
        this.hipsNode.rotation.z = Math.cos(cycle) * 0.03;
        break;
      }

      case 'present': {
        // Smoothly lift right arm to present the project monolith
        const pT = Math.min(this.stateTime * 2.5, 1);
        const ease = 1 - Math.pow(1 - pT, 3); // Cubic ease out

        this.rightUpperArmNode.rotation.x = THREE.MathUtils.lerp(0.1, -0.9, ease);
        this.rightUpperArmNode.rotation.z = THREE.MathUtils.lerp(-0.08, -0.75, ease);
        this.rightForearmNode.rotation.x = THREE.MathUtils.lerp(0.15, 0.45, ease);
        this.rightForearmNode.rotation.y = THREE.MathUtils.lerp(0, 0.6, ease);

        // Left arm relaxed at side
        this.leftUpperArmNode.rotation.x = THREE.MathUtils.lerp(this.leftUpperArmNode.rotation.x, 0.08, 0.1);
        this.leftUpperArmNode.rotation.z = THREE.MathUtils.lerp(this.leftUpperArmNode.rotation.z, 0.08, 0.1);
        this.leftForearmNode.rotation.x = THREE.MathUtils.lerp(this.leftForearmNode.rotation.x, 0.15, 0.1);

        // Legs static in balanced stance
        this.leftThighNode.rotation.x = 0.04;
        this.rightThighNode.rotation.x = -0.04;
        this.leftShinNode.rotation.x = 0;
        this.rightShinNode.rotation.x = 0;
        this.hipsNode.position.y = 0.98;
        this.hipsNode.rotation.set(0, 0, 0);
        break;
      }

      case 'idle':
      default: {
        // Natural idle stance: subtle weight shifts and resting arm curves
        const idleSway = Math.sin(this.animTime * 0.9) * 0.018;
        const idleBreathe = Math.sin(this.animTime * 1.5) * 0.015;

        this.hipsNode.rotation.z = idleSway;
        this.hipsNode.position.y = 0.98 + idleBreathe;

        // Resting arms with slight elbow bend
        this.leftUpperArmNode.rotation.x = THREE.MathUtils.lerp(this.leftUpperArmNode.rotation.x, 0.08, 0.1);
        this.leftUpperArmNode.rotation.z = THREE.MathUtils.lerp(this.leftUpperArmNode.rotation.z, 0.12, 0.1);
        this.leftForearmNode.rotation.x = THREE.MathUtils.lerp(this.leftForearmNode.rotation.x, 0.22, 0.1);

        this.rightUpperArmNode.rotation.x = THREE.MathUtils.lerp(this.rightUpperArmNode.rotation.x, 0.08, 0.1);
        this.rightUpperArmNode.rotation.z = THREE.MathUtils.lerp(this.rightUpperArmNode.rotation.z, -0.12, 0.1);
        this.rightForearmNode.rotation.x = THREE.MathUtils.lerp(this.rightForearmNode.rotation.x, 0.22, 0.1);

        // Legs resting
        this.leftThighNode.rotation.x = THREE.MathUtils.lerp(this.leftThighNode.rotation.x, 0.03, 0.1);
        this.rightThighNode.rotation.x = THREE.MathUtils.lerp(this.rightThighNode.rotation.x, -0.02, 0.1);
        this.leftShinNode.rotation.x = THREE.MathUtils.lerp(this.leftShinNode.rotation.x, 0, 0.1);
        this.rightShinNode.rotation.x = THREE.MathUtils.lerp(this.rightShinNode.rotation.x, 0, 0.1);
        break;
      }
    }
  }

  /**
   * Complete GPU resource cleanup on unmount.
   */
  public dispose(): void {
    this.disposables.forEach((item) => {
      item.dispose();
    });
    this.disposables = [];
  }
}
