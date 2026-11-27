import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export type AvatarAnimationState = 'entrance' | 'idle' | 'walk' | 'present' | 'turning' | 'wave';

export interface AvatarOptions {
  enableCustomModel?: boolean;
  customModelUrl?: string;
  onLoaded?: () => void;
}

/**
 * ChakradharAvatar
 * Temporary stylized-human 3D rig for Beesabattini Chakradhar:
 * - Tailored dark blazer over crisp white dress shirt & dark trousers
 * - Sculpted facial features with blinking eyelids & pointer-following eyes
 * - Smoothly blended idle, walk, wave, turning, and presentation animations
 * - Automatically swaps to an optimized GLB if placed at /assets/models/chakradhar_avatar.glb
 */
export class ChakradharAvatar {
  public group: THREE.Group;
  public animationState: AvatarAnimationState = 'idle';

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

  private leftEyelid: THREE.Mesh | null = null;
  private rightEyelid: THREE.Mesh | null = null;
  private leftPupilGroup: THREE.Group | null = null;
  private rightPupilGroup: THREE.Group | null = null;

  private customModel: THREE.Object3D | null = null;
  private mixer: THREE.AnimationMixer | null = null;
  private isCustomModelActive = false;

  private disposables: (THREE.BufferGeometry | THREE.Material)[] = [];

  private animTime = 0;
  private stateTime = 0;
  private nextBlinkAt = 2.8;
  private blinkProgress = 0;
  private isBlinking = false;

  private targetFacingAngle = 0;
  private currentFacingAngle = 0;

  private lookTarget = new THREE.Vector2(0, 0);
  private currentLookTarget = new THREE.Vector2(0, 0);

  constructor(options?: AvatarOptions) {
    this.group = new THREE.Group();
    this.group.name = 'ChakradharAvatarRoot';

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

    if (options?.enableCustomModel !== false) {
      this.tryLoadCustomModel(options?.customModelUrl || '/assets/models/chakradhar_avatar.glb', options?.onLoaded);
    }
  }

  private buildRigHierarchy(): void {
    this.group.add(this.rootNode);
    this.rootNode.add(this.hipsNode);

    this.hipsNode.add(this.spineNode);
    this.spineNode.add(this.chestNode);
    this.chestNode.add(this.neckNode);
    this.neckNode.add(this.headNode);

    this.chestNode.add(this.leftShoulderNode);
    this.leftShoulderNode.add(this.leftUpperArmNode);
    this.leftUpperArmNode.add(this.leftForearmNode);
    this.leftForearmNode.add(this.leftHandNode);

    this.chestNode.add(this.rightShoulderNode);
    this.rightShoulderNode.add(this.rightUpperArmNode);
    this.rightUpperArmNode.add(this.rightForearmNode);
    this.rightForearmNode.add(this.rightHandNode);

    this.hipsNode.add(this.leftThighNode);
    this.leftThighNode.add(this.leftShinNode);
    this.leftShinNode.add(this.leftFootNode);

    this.hipsNode.add(this.rightThighNode);
    this.rightThighNode.add(this.rightShinNode);
    this.rightShinNode.add(this.rightFootNode);

    this.hipsNode.position.set(0, 0.98, 0);
    this.spineNode.position.set(0, 0.16, 0);
    this.chestNode.position.set(0, 0.22, 0);
    this.neckNode.position.set(0, 0.23, 0);
    this.headNode.position.set(0, 0.11, 0);

    this.leftShoulderNode.position.set(0.185, 0.175, 0);
    this.leftUpperArmNode.position.set(0.06, -0.04, 0);
    this.leftForearmNode.position.set(0, -0.27, 0);
    this.leftHandNode.position.set(0, -0.24, 0);

    this.rightShoulderNode.position.set(-0.185, 0.175, 0);
    this.rightUpperArmNode.position.set(-0.06, -0.04, 0);
    this.rightForearmNode.position.set(0, -0.27, 0);
    this.rightHandNode.position.set(0, -0.24, 0);

    this.leftThighNode.position.set(0.105, -0.06, 0);
    this.leftShinNode.position.set(0, -0.43, 0);
    this.leftFootNode.position.set(0, -0.43, 0.03);

    this.rightThighNode.position.set(-0.105, -0.06, 0);
    this.rightShinNode.position.set(0, -0.43, 0);
    this.rightFootNode.position.set(0, -0.43, 0.03);
  }

  private buildProceduralModel(): void {
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xa66e4e,
      roughness: 0.48,
      metalness: 0.03,
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x151417,
      roughness: 0.82,
      metalness: 0.08,
    });
    const blazerMat = new THREE.MeshStandardMaterial({
      color: 0x16181f,
      roughness: 0.58,
      metalness: 0.12,
    });
    const lapelMat = new THREE.MeshStandardMaterial({
      color: 0x1d2029,
      roughness: 0.48,
      metalness: 0.18,
    });
    const whiteShirtMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      roughness: 0.65,
      metalness: 0.04,
    });
    const pantsMat = new THREE.MeshStandardMaterial({
      color: 0x121318,
      roughness: 0.72,
      metalness: 0.08,
    });
    const shoeMat = new THREE.MeshStandardMaterial({
      color: 0x1b1c22,
      roughness: 0.35,
      metalness: 0.25,
    });
    const scleraMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    const irisMat = new THREE.MeshBasicMaterial({ color: 0x261810 });
    const lipMat = new THREE.MeshStandardMaterial({ color: 0x7c4a3a, roughness: 0.6 });

    this.disposables.push(
      skinMat,
      hairMat,
      blazerMat,
      lapelMat,
      whiteShirtMat,
      pantsMat,
      shoeMat,
      scleraMat,
      irisMat,
      lipMat
    );

    // ------------------- HEAD & SCULPTED FEATURES -------------------
    const headGeom = new THREE.SphereGeometry(0.115, 32, 32);
    headGeom.scale(0.95, 1.15, 1.02);
    const headMesh = new THREE.Mesh(headGeom, skinMat);
    headMesh.castShadow = true;
    this.headNode.add(headMesh);
    this.disposables.push(headGeom);

    // Tapered Jaw & Chin
    const jawGeom = new THREE.CylinderGeometry(0.082, 0.052, 0.085, 24);
    jawGeom.scale(0.95, 1.0, 0.92);
    const jawMesh = new THREE.Mesh(jawGeom, skinMat);
    jawMesh.position.set(0, -0.075, 0.022);
    jawMesh.rotation.x = 0.14;
    this.headNode.add(jawMesh);
    this.disposables.push(jawGeom);

    // Ears
    const earGeom = new THREE.SphereGeometry(0.022, 14, 14);
    earGeom.scale(0.45, 1.25, 0.75);
    this.disposables.push(earGeom);
    const leftEar = new THREE.Mesh(earGeom, skinMat);
    leftEar.position.set(0.106, -0.005, -0.005);
    this.headNode.add(leftEar);
    const rightEar = new THREE.Mesh(earGeom, skinMat);
    rightEar.position.set(-0.106, -0.005, -0.005);
    this.headNode.add(rightEar);

    // Nose Bridge + Tip
    const noseBridgeGeom = new THREE.BoxGeometry(0.018, 0.042, 0.024);
    const noseBridge = new THREE.Mesh(noseBridgeGeom, skinMat);
    noseBridge.position.set(0, -0.004, 0.112);
    noseBridge.rotation.x = -0.18;
    this.headNode.add(noseBridge);
    const noseTipGeom = new THREE.SphereGeometry(0.015, 14, 14);
    noseTipGeom.scale(1.15, 0.85, 1.0);
    const noseTip = new THREE.Mesh(noseTipGeom, skinMat);
    noseTip.position.set(0, -0.024, 0.12);
    this.headNode.add(noseTip);
    this.disposables.push(noseBridgeGeom, noseTipGeom);

    // Eyes (Sclera + Tracking Iris + Blinking Eyelids)
    const scleraGeom = new THREE.SphereGeometry(0.014, 16, 16);
    scleraGeom.scale(1.25, 0.78, 0.6);
    const irisGeom = new THREE.SphereGeometry(0.008, 14, 14);
    irisGeom.scale(1.0, 1.0, 0.5);
    const lidGeom = new THREE.SphereGeometry(0.0155, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.52);
    lidGeom.scale(1.25, 0.85, 0.7);
    this.disposables.push(scleraGeom, irisGeom, lidGeom);

    const buildEye = (xPos: number) => {
      const eyeSocket = new THREE.Group();
      eyeSocket.position.set(xPos, 0.018, 0.102);

      const sclera = new THREE.Mesh(scleraGeom, scleraMat);
      eyeSocket.add(sclera);

      const pupilGroup = new THREE.Group();
      const iris = new THREE.Mesh(irisGeom, irisMat);
      iris.position.z = 0.007;
      pupilGroup.add(iris);
      eyeSocket.add(pupilGroup);

      const eyelid = new THREE.Mesh(lidGeom, skinMat);
      eyelid.rotation.x = -0.55; // Open resting position
      eyeSocket.add(eyelid);

      this.headNode.add(eyeSocket);
      return { pupilGroup, eyelid };
    };

    const leftEyeObj = buildEye(0.038);
    const rightEyeObj = buildEye(-0.038);
    this.leftPupilGroup = leftEyeObj.pupilGroup;
    this.rightPupilGroup = rightEyeObj.pupilGroup;
    this.leftEyelid = leftEyeObj.eyelid;
    this.rightEyelid = rightEyeObj.eyelid;

    // Eyebrows (arched matching portrait)
    const browGeom = new THREE.BoxGeometry(0.036, 0.007, 0.012);
    this.disposables.push(browGeom);
    const leftBrow = new THREE.Mesh(browGeom, hairMat);
    leftBrow.position.set(0.038, 0.04, 0.106);
    leftBrow.rotation.z = -0.08;
    this.headNode.add(leftBrow);
    const rightBrow = new THREE.Mesh(browGeom, hairMat);
    rightBrow.position.set(-0.038, 0.04, 0.106);
    rightBrow.rotation.z = 0.08;
    this.headNode.add(rightBrow);

    // Mustache & Lips
    const stacheGeom = new THREE.BoxGeometry(0.042, 0.0065, 0.012);
    const stacheMesh = new THREE.Mesh(stacheGeom, hairMat);
    stacheMesh.position.set(0, -0.045, 0.111);
    this.headNode.add(stacheMesh);

    const lipGeom = new THREE.SphereGeometry(0.019, 14, 10);
    lipGeom.scale(1.35, 0.35, 0.55);
    const lipMesh = new THREE.Mesh(lipGeom, lipMat);
    lipMesh.position.set(0, -0.061, 0.106);
    this.headNode.add(lipMesh);
    this.disposables.push(stacheGeom, lipGeom);

    // Layered Wavy Dark Hair (matching reference photos)
    const hairCrownGeom = new THREE.SphereGeometry(0.121, 24, 20);
    hairCrownGeom.scale(1.0, 0.96, 1.08);
    const hairCrown = new THREE.Mesh(hairCrownGeom, hairMat);
    hairCrown.position.set(0, 0.042, -0.012);
    this.headNode.add(hairCrown);

    const hairWaveGeom = new THREE.SphereGeometry(0.055, 16, 14);
    hairWaveGeom.scale(1.5, 0.65, 1.0);
    const hairWave1 = new THREE.Mesh(hairWaveGeom, hairMat);
    hairWave1.position.set(0.015, 0.115, 0.045);
    hairWave1.rotation.set(-0.2, 0.25, -0.1);
    this.headNode.add(hairWave1);
    const hairWave2 = new THREE.Mesh(hairWaveGeom, hairMat);
    hairWave2.position.set(-0.03, 0.108, 0.035);
    hairWave2.rotation.set(-0.15, -0.25, 0.12);
    this.headNode.add(hairWave2);
    this.disposables.push(hairCrownGeom, hairWaveGeom);

    // Neck
    const neckGeom = new THREE.CylinderGeometry(0.056, 0.068, 0.12, 20);
    const neckMesh = new THREE.Mesh(neckGeom, skinMat);
    neckMesh.position.set(0, 0.04, 0);
    this.neckNode.add(neckMesh);
    this.disposables.push(neckGeom);

    // ------------------- TAILORED BLAZER & WHITE SHIRT -------------------
    const chestGeom = new THREE.CylinderGeometry(0.185, 0.16, 0.29, 24);
    chestGeom.scale(1.14, 1.0, 0.74);
    const chestMesh = new THREE.Mesh(chestGeom, blazerMat);
    chestMesh.castShadow = true;
    this.chestNode.add(chestMesh);

    // White Shirt V-Front
    const shirtFrontGeom = new THREE.CylinderGeometry(0.078, 0.048, 0.24, 16);
    shirtFrontGeom.scale(1.0, 1.0, 0.55);
    const shirtFront = new THREE.Mesh(shirtFrontGeom, whiteShirtMat);
    shirtFront.position.set(0, 0.04, 0.092);
    this.chestNode.add(shirtFront);

    // White Shirt Collar
    const shirtCollarGeom = new THREE.TorusGeometry(0.068, 0.012, 10, 24);
    const shirtCollar = new THREE.Mesh(shirtCollarGeom, whiteShirtMat);
    shirtCollar.rotation.x = Math.PI * 0.48;
    shirtCollar.position.set(0, 0.165, 0.01);
    this.chestNode.add(shirtCollar);

    // Blazer Lapels (Left & Right)
    const lapelGeom = new THREE.BoxGeometry(0.052, 0.24, 0.018);
    const leftLapel = new THREE.Mesh(lapelGeom, lapelMat);
    leftLapel.position.set(0.056, 0.04, 0.124);
    leftLapel.rotation.set(-0.08, 0.18, -0.22);
    this.chestNode.add(leftLapel);

    const rightLapel = new THREE.Mesh(lapelGeom, lapelMat);
    rightLapel.position.set(-0.056, 0.04, 0.124);
    rightLapel.rotation.set(-0.08, -0.18, 0.22);
    this.chestNode.add(rightLapel);

    // Spine / Lower Blazer
    const spineGeom = new THREE.CylinderGeometry(0.16, 0.155, 0.21, 22);
    spineGeom.scale(1.1, 1.0, 0.72);
    const spineMesh = new THREE.Mesh(spineGeom, blazerMat);
    spineMesh.castShadow = true;
    this.spineNode.add(spineMesh);

    // Hips / Trousers
    const hipsGeom = new THREE.CylinderGeometry(0.158, 0.152, 0.16, 20);
    hipsGeom.scale(1.08, 1.0, 0.72);
    const hipsMesh = new THREE.Mesh(hipsGeom, pantsMat);
    this.hipsNode.add(hipsMesh);

    this.disposables.push(chestGeom, shirtFrontGeom, shirtCollarGeom, lapelGeom, spineGeom, hipsGeom);

    // ------------------- ARMS & HANDS -------------------
    const upperArmGeom = new THREE.CylinderGeometry(0.058, 0.049, 0.27, 16);
    const forearmGeom = new THREE.CylinderGeometry(0.048, 0.041, 0.25, 16);
    const cuffGeom = new THREE.CylinderGeometry(0.042, 0.042, 0.02, 16);
    const handGeom = new THREE.SphereGeometry(0.036, 14, 14);
    handGeom.scale(0.85, 1.3, 0.65);
    this.disposables.push(upperArmGeom, forearmGeom, cuffGeom, handGeom);

    const buildArm = (upperNode: THREE.Group, foreNode: THREE.Group, handNode: THREE.Group) => {
      const upper = new THREE.Mesh(upperArmGeom, blazerMat);
      upper.position.set(0, -0.135, 0);
      upper.castShadow = true;
      upperNode.add(upper);

      const fore = new THREE.Mesh(forearmGeom, blazerMat);
      fore.position.set(0, -0.125, 0);
      fore.castShadow = true;
      foreNode.add(fore);

      const cuff = new THREE.Mesh(cuffGeom, whiteShirtMat);
      cuff.position.set(0, -0.245, 0);
      foreNode.add(cuff);

      const hand = new THREE.Mesh(handGeom, skinMat);
      hand.position.set(0, -0.035, 0);
      handNode.add(hand);
    };

    buildArm(this.leftUpperArmNode, this.leftForearmNode, this.leftHandNode);
    buildArm(this.rightUpperArmNode, this.rightForearmNode, this.rightHandNode);

    // ------------------- LEGS & DRESS SHOES -------------------
    const thighGeom = new THREE.CylinderGeometry(0.076, 0.062, 0.44, 18);
    const shinGeom = new THREE.CylinderGeometry(0.06, 0.048, 0.43, 18);
    const footGeom = new THREE.BoxGeometry(0.084, 0.06, 0.21);
    this.disposables.push(thighGeom, shinGeom, footGeom);

    const buildLeg = (thighNode: THREE.Group, shinNode: THREE.Group, footNode: THREE.Group) => {
      const thigh = new THREE.Mesh(thighGeom, pantsMat);
      thigh.position.set(0, -0.22, 0);
      thigh.castShadow = true;
      thighNode.add(thigh);

      const shin = new THREE.Mesh(shinGeom, pantsMat);
      shin.position.set(0, -0.215, 0);
      shin.castShadow = true;
      shinNode.add(shin);

      const foot = new THREE.Mesh(footGeom, shoeMat);
      foot.position.set(0, -0.03, 0.045);
      foot.castShadow = true;
      footNode.add(foot);
    };

    buildLeg(this.leftThighNode, this.leftShinNode, this.leftFootNode);
    buildLeg(this.rightThighNode, this.rightShinNode, this.rightFootNode);
  }

  private tryLoadCustomModel(url: string, onLoaded?: () => void): void {
    const loader = new GLTFLoader();
    loader.load(
      url,
      (gltf) => {
        this.customModel = gltf.scene;
        this.customModel.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
        this.rootNode.visible = false;
        this.group.add(this.customModel);
        this.isCustomModelActive = true;
        if (gltf.animations && gltf.animations.length > 0) {
          this.mixer = new THREE.AnimationMixer(this.customModel);
          this.mixer.clipAction(gltf.animations[0]).play();
        }
        onLoaded?.();
      },
      undefined,
      () => {
        this.isCustomModelActive = false;
      }
    );
  }

  public setAnimation(state: AvatarAnimationState): void {
    if (this.animationState === state) return;
    this.animationState = state;
    this.stateTime = 0;
  }

  public setLookAt(normalizedX: number, normalizedY: number): void {
    this.lookTarget.set(
      THREE.MathUtils.clamp(normalizedX, -1, 1),
      THREE.MathUtils.clamp(normalizedY, -1, 1)
    );
  }

  public setFacingAngle(targetRad: number): void {
    this.targetFacingAngle = targetRad;
  }

  public update(delta: number, reducedMotion = false): void {
    const dt = Math.min(delta, 0.05);
    this.animTime += dt;
    this.stateTime += dt;

    if (this.mixer && this.isCustomModelActive) {
      this.mixer.update(dt);
      return;
    }

    // Smooth body turn
    const turnAlpha = Math.min(dt * 5.5, 1);
    this.currentFacingAngle = THREE.MathUtils.lerp(this.currentFacingAngle, this.targetFacingAngle, turnAlpha);
    this.rootNode.rotation.y = this.currentFacingAngle;

    // Head & eye pointer tracking
    if (!reducedMotion) {
      this.currentLookTarget.lerp(this.lookTarget, Math.min(dt * 6.0, 1));
      this.headNode.rotation.y = this.currentLookTarget.x * 0.36;
      this.headNode.rotation.x = -this.currentLookTarget.y * 0.24;

      if (this.leftPupilGroup && this.rightPupilGroup) {
        this.leftPupilGroup.position.x = this.currentLookTarget.x * 0.004;
        this.leftPupilGroup.position.y = this.currentLookTarget.y * 0.0025;
        this.rightPupilGroup.position.x = this.currentLookTarget.x * 0.004;
        this.rightPupilGroup.position.y = this.currentLookTarget.y * 0.0025;
      }
    }

    // Natural blinking
    if (!reducedMotion && this.leftEyelid && this.rightEyelid) {
      if (!this.isBlinking && this.animTime >= this.nextBlinkAt) {
        this.isBlinking = true;
        this.blinkProgress = 0;
      }
      if (this.isBlinking) {
        this.blinkProgress += dt * 7.5;
        const closedAmt = Math.sin(Math.min(this.blinkProgress, 1) * Math.PI);
        const lidAngle = THREE.MathUtils.lerp(-0.55, 0.35, closedAmt);
        this.leftEyelid.rotation.x = lidAngle;
        this.rightEyelid.rotation.x = lidAngle;
        if (this.blinkProgress >= 1) {
          this.isBlinking = false;
          this.nextBlinkAt = this.animTime + 3.2 + Math.random() * 2.5;
        }
      }
    }

    // Breathing
    const breathe = reducedMotion ? 0 : Math.sin(this.animTime * 1.55) * 0.016;
    this.chestNode.scale.set(1 + breathe * 0.4, 1 + breathe * 0.15, 1 + breathe);

    const blend = Math.min(dt * 8.0, 1);

    switch (this.animationState) {
      case 'entrance':
      case 'walk': {
        const cycle = this.animTime * 4.6;
        const legSwing = Math.sin(cycle) * 0.48;
        const armSwing = Math.sin(cycle) * 0.36;

        this.leftThighNode.rotation.x = THREE.MathUtils.lerp(this.leftThighNode.rotation.x, legSwing, blend);
        this.rightThighNode.rotation.x = THREE.MathUtils.lerp(this.rightThighNode.rotation.x, -legSwing, blend);
        this.leftShinNode.rotation.x = THREE.MathUtils.lerp(this.leftShinNode.rotation.x, Math.max(0, -legSwing * 0.78), blend);
        this.rightShinNode.rotation.x = THREE.MathUtils.lerp(this.rightShinNode.rotation.x, Math.max(0, legSwing * 0.78), blend);

        this.leftUpperArmNode.rotation.x = THREE.MathUtils.lerp(this.leftUpperArmNode.rotation.x, -armSwing, blend);
        this.rightUpperArmNode.rotation.x = THREE.MathUtils.lerp(this.rightUpperArmNode.rotation.x, armSwing, blend);
        this.leftUpperArmNode.rotation.z = THREE.MathUtils.lerp(this.leftUpperArmNode.rotation.z, 0.07, blend);
        this.rightUpperArmNode.rotation.z = THREE.MathUtils.lerp(this.rightUpperArmNode.rotation.z, -0.07, blend);
        this.leftForearmNode.rotation.x = THREE.MathUtils.lerp(this.leftForearmNode.rotation.x, -0.22 - Math.abs(armSwing) * 0.15, blend);
        this.rightForearmNode.rotation.x = THREE.MathUtils.lerp(this.rightForearmNode.rotation.x, -0.22 - Math.abs(armSwing) * 0.15, blend);

        this.hipsNode.position.y = 0.98 + Math.abs(Math.sin(cycle)) * 0.025;
        this.hipsNode.rotation.y = Math.sin(cycle) * 0.05;
        this.hipsNode.rotation.z = Math.cos(cycle) * 0.02;
        break;
      }

      case 'wave': {
        const waveOsc = Math.sin(this.stateTime * 6.5) * 0.25;
        this.rightUpperArmNode.rotation.x = THREE.MathUtils.lerp(this.rightUpperArmNode.rotation.x, -0.45, blend);
        this.rightUpperArmNode.rotation.z = THREE.MathUtils.lerp(this.rightUpperArmNode.rotation.z, -2.1, blend);
        this.rightForearmNode.rotation.x = THREE.MathUtils.lerp(this.rightForearmNode.rotation.x, -0.35, blend);
        this.rightForearmNode.rotation.z = THREE.MathUtils.lerp(this.rightForearmNode.rotation.z, waveOsc, blend);

        this.leftUpperArmNode.rotation.x = THREE.MathUtils.lerp(this.leftUpperArmNode.rotation.x, 0.06, blend);
        this.leftUpperArmNode.rotation.z = THREE.MathUtils.lerp(this.leftUpperArmNode.rotation.z, 0.1, blend);
        this.leftForearmNode.rotation.x = THREE.MathUtils.lerp(this.leftForearmNode.rotation.x, -0.18, blend);

        this.leftThighNode.rotation.x = THREE.MathUtils.lerp(this.leftThighNode.rotation.x, 0.02, blend);
        this.rightThighNode.rotation.x = THREE.MathUtils.lerp(this.rightThighNode.rotation.x, -0.02, blend);
        this.leftShinNode.rotation.x = THREE.MathUtils.lerp(this.leftShinNode.rotation.x, 0, blend);
        this.rightShinNode.rotation.x = THREE.MathUtils.lerp(this.rightShinNode.rotation.x, 0, blend);
        break;
      }

      case 'present': {
        this.rightUpperArmNode.rotation.x = THREE.MathUtils.lerp(this.rightUpperArmNode.rotation.x, -0.78, blend);
        this.rightUpperArmNode.rotation.z = THREE.MathUtils.lerp(this.rightUpperArmNode.rotation.z, -0.55, blend);
        this.rightForearmNode.rotation.x = THREE.MathUtils.lerp(this.rightForearmNode.rotation.x, -0.35, blend);
        this.rightForearmNode.rotation.z = THREE.MathUtils.lerp(this.rightForearmNode.rotation.z, 0, blend);

        this.leftUpperArmNode.rotation.x = THREE.MathUtils.lerp(this.leftUpperArmNode.rotation.x, 0.06, blend);
        this.leftUpperArmNode.rotation.z = THREE.MathUtils.lerp(this.leftUpperArmNode.rotation.z, 0.1, blend);
        this.leftForearmNode.rotation.x = THREE.MathUtils.lerp(this.leftForearmNode.rotation.x, -0.2, blend);

        this.leftThighNode.rotation.x = THREE.MathUtils.lerp(this.leftThighNode.rotation.x, 0.03, blend);
        this.rightThighNode.rotation.x = THREE.MathUtils.lerp(this.rightThighNode.rotation.x, -0.03, blend);
        this.leftShinNode.rotation.x = THREE.MathUtils.lerp(this.leftShinNode.rotation.x, 0, blend);
        this.rightShinNode.rotation.x = THREE.MathUtils.lerp(this.rightShinNode.rotation.x, 0, blend);
        this.hipsNode.position.y = THREE.MathUtils.lerp(this.hipsNode.position.y, 0.98, blend);
        this.hipsNode.rotation.z = THREE.MathUtils.lerp(this.hipsNode.rotation.z, 0, blend);
        break;
      }

      case 'idle':
      default: {
        const idleSway = reducedMotion ? 0 : Math.sin(this.animTime * 0.85) * 0.015;
        const idleBreathe = reducedMotion ? 0 : Math.sin(this.animTime * 1.55) * 0.01;

        this.hipsNode.rotation.z = THREE.MathUtils.lerp(this.hipsNode.rotation.z, idleSway, blend);
        this.hipsNode.rotation.y = THREE.MathUtils.lerp(this.hipsNode.rotation.y, 0, blend);
        this.hipsNode.position.y = THREE.MathUtils.lerp(this.hipsNode.position.y, 0.98 + idleBreathe, blend);

        this.leftUpperArmNode.rotation.x = THREE.MathUtils.lerp(this.leftUpperArmNode.rotation.x, 0.06, blend);
        this.leftUpperArmNode.rotation.z = THREE.MathUtils.lerp(this.leftUpperArmNode.rotation.z, 0.1, blend);
        this.leftForearmNode.rotation.x = THREE.MathUtils.lerp(this.leftForearmNode.rotation.x, -0.22, blend);

        this.rightUpperArmNode.rotation.x = THREE.MathUtils.lerp(this.rightUpperArmNode.rotation.x, 0.06, blend);
        this.rightUpperArmNode.rotation.z = THREE.MathUtils.lerp(this.rightUpperArmNode.rotation.z, -0.1, blend);
        this.rightForearmNode.rotation.x = THREE.MathUtils.lerp(this.rightForearmNode.rotation.x, -0.22, blend);
        this.rightForearmNode.rotation.z = THREE.MathUtils.lerp(this.rightForearmNode.rotation.z, 0, blend);

        this.leftThighNode.rotation.x = THREE.MathUtils.lerp(this.leftThighNode.rotation.x, 0.02, blend);
        this.rightThighNode.rotation.x = THREE.MathUtils.lerp(this.rightThighNode.rotation.x, -0.02, blend);
        this.leftShinNode.rotation.x = THREE.MathUtils.lerp(this.leftShinNode.rotation.x, 0, blend);
        this.rightShinNode.rotation.x = THREE.MathUtils.lerp(this.rightShinNode.rotation.x, 0, blend);
        break;
      }
    }
  }

  public dispose(): void {
    this.disposables.forEach((item) => item.dispose());
    this.disposables = [];
  }
}
