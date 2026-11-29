/**
 * Scene Coordinate System & Positioning Utilities
 * Canonical coordinates for hand-drawn illustrated scene backgrounds:
 * - landing-room.png (1672 × 941)
 * - hallway-floor.png (1672 × 941)
 * - balcony.png (1672 × 941)
 *
 * Provides responsive coordinate mapping, percentage anchoring,
 * and aspect-ratio preserved bounding box calculations.
 */

import type {
  BoundingBox,
  Dimensions2D,
  Point2D,
  SceneAnchor,
  SceneCanvasConfig,
  ViewportBreakpoint,
} from "../types/portfolio";

// =============================================================================
// CANONICAL CANVAS DIMENSIONS
// =============================================================================

export const SCENE_CANVAS_WIDTH = 1672;
export const SCENE_CANVAS_HEIGHT = 941;
export const SCENE_ASPECT_RATIO = SCENE_CANVAS_WIDTH / SCENE_CANVAS_HEIGHT; // ~1.7768 (~16:9)

export const DEFAULT_CANVAS_CONFIG: SceneCanvasConfig = {
  naturalWidth: SCENE_CANVAS_WIDTH,
  naturalHeight: SCENE_CANVAS_HEIGHT,
  aspectRatio: SCENE_ASPECT_RATIO,
};

// =============================================================================
// PERCENTAGE CONVERSIONS
// =============================================================================

/**
 * Convert pixel horizontal coordinate to percentage of canvas width.
 */
export function pxToPercentX(
  px: number,
  canvasWidth: number = SCENE_CANVAS_WIDTH
): string {
  const pct = (px / canvasWidth) * 100;
  return `${Number(pct.toFixed(3))}%`;
}

/**
 * Convert pixel vertical coordinate to percentage of canvas height.
 */
export function pxToPercentY(
  py: number,
  canvasHeight: number = SCENE_CANVAS_HEIGHT
): string {
  const pct = (py / canvasHeight) * 100;
  return `${Number(pct.toFixed(3))}%`;
}

/**
 * Convert a 2D bounding box (pixels on 1672x941 canvas) to CSS SceneAnchor (percentages).
 */
export function bboxToSceneAnchor(
  box: BoundingBox,
  canvasWidth: number = SCENE_CANVAS_WIDTH,
  canvasHeight: number = SCENE_CANVAS_HEIGHT,
  transform?: string
): SceneAnchor {
  return {
    left: pxToPercentX(box.x, canvasWidth),
    top: pxToPercentY(box.y, canvasHeight),
    width: pxToPercentX(box.width, canvasWidth),
    height: pxToPercentY(box.height, canvasHeight),
    ...(transform ? { transform } : {}),
  };
}

/**
 * Convert a single 2D point to CSS top/left percentages.
 */
export function pointToPercentAnchor(
  point: Point2D,
  canvasWidth: number = SCENE_CANVAS_WIDTH,
  canvasHeight: number = SCENE_CANVAS_HEIGHT
): { top: string; left: string } {
  return {
    left: pxToPercentX(point.x, canvasWidth),
    top: pxToPercentY(point.y, canvasHeight),
  };
}

// =============================================================================
// CANONICAL SCENE ANCHORS (PIXEL COORDINATES ON 1672 × 941 ARTWORK)
// =============================================================================

export const SCENE_COORDINATES = {
  // ---------------------------------------------------------------------------
  // Floor 00 — Landing Room (landing-room.png)
  // ---------------------------------------------------------------------------
  landingRoom: {
    // Horizon / baseboard dividing textured wall and floorboards
    floorboardHorizonY: 705, // px (~74.92%)

    // Left: Reserved dashed mascot area
    mascotSpace: {
      x: 65,
      y: 330,
      width: 200,
      height: 430,
    } as BoundingBox,

    // Center: Pinned About Me Parchment Note
    aboutParchment: {
      x: 310,
      y: 110,
      width: 730,
      height: 640,
    } as BoundingBox,

    // Right: Framed portrait photograph / sketch
    portraitFrame: {
      x: 1110,
      y: 110,
      width: 440,
      height: 580,
    } as BoundingBox,

    // Bottom center: Carved wooden "SCROLL DOWN TO EXPLORE" sign
    scrollSign: {
      x: 836,
      y: 815,
      width: 320,
      height: 65,
    } as BoundingBox,
  },

  // ---------------------------------------------------------------------------
  // Corridor Floors — 2-Door & 1-Door Layouts (hallway-floor.png)
  // ---------------------------------------------------------------------------
  hallwayCorridor: {
    // Wall / floorboard intersection horizon
    floorboardHorizonY: 660, // px (~70.14%)

    // Two-Door Floor: Left Door (Education, Projects, Core Skills)
    twoDoorLeft: {
      x: 350,
      y: 155,
      width: 380,
      height: 590,
    } as BoundingBox,

    // Two-Door Floor: Right Door (Certifications, Internships, AI Skills)
    twoDoorRight: {
      x: 940,
      y: 155,
      width: 380,
      height: 590,
    } as BoundingBox,

    // Single Centered Door (Floor 06 — IEEE)
    singleDoorCenter: {
      x: 646,
      y: 155,
      width: 380,
      height: 590,
    } as BoundingBox,
  },

  // ---------------------------------------------------------------------------
  // Balcony Scene — Panoramic Projects View (balcony.png)
  // ---------------------------------------------------------------------------
  balconyScene: {
    // Balustrade stone railing top edge
    balustradeTopY: 565, // px (~60.04%)

    // Distant city skyline baseline
    skylineBaseY: 480, // px (~51.01%)

    // Main clothesline wire anchoring endpoints (sag curve)
    clotheslineLeftAnchor: { x: 40, y: 210 } as Point2D,
    clotheslineRightAnchor: { x: 1632, y: 210 } as Point2D,
    clotheslineSagCenter: { x: 836, y: 265 } as Point2D,

    // Project Details Modal centered overlay
    projectModal: {
      x: 436,
      y: 90,
      width: 800,
      height: 760,
    } as BoundingBox,
  },

  // ---------------------------------------------------------------------------
  // Floor 07 — Contact Floor & Footer
  // ---------------------------------------------------------------------------
  contactFloor: {
    // Hanging wooden "CONTACT ME" plaque
    contactSign: {
      x: 666,
      y: 95,
      width: 340,
      height: 70,
    } as BoundingBox,

    // Hanging wire endpoints
    wireLeft: { x: 100, y: 250 } as Point2D,
    wireRight: { x: 1572, y: 250 } as Point2D,

    // Footer carved plaque
    footerPlaque: {
      x: 386,
      y: 810,
      width: 900,
      height: 60,
    } as BoundingBox,
  },
};

// =============================================================================
// PRE-CALCULATED PERCENTAGE ANCHORS
// =============================================================================

export const PERCENTAGE_ANCHORS = {
  landingRoom: {
    mascotSpace: bboxToSceneAnchor(SCENE_COORDINATES.landingRoom.mascotSpace),
    aboutParchment: bboxToSceneAnchor(SCENE_COORDINATES.landingRoom.aboutParchment),
    portraitFrame: bboxToSceneAnchor(SCENE_COORDINATES.landingRoom.portraitFrame),
    scrollSign: bboxToSceneAnchor(
      SCENE_COORDINATES.landingRoom.scrollSign,
      SCENE_CANVAS_WIDTH,
      SCENE_CANVAS_HEIGHT,
      "translateX(-50%)"
    ),
    floorHorizonPercent: pxToPercentY(SCENE_COORDINATES.landingRoom.floorboardHorizonY),
  },
  hallwayCorridor: {
    twoDoorLeft: bboxToSceneAnchor(SCENE_COORDINATES.hallwayCorridor.twoDoorLeft),
    twoDoorRight: bboxToSceneAnchor(SCENE_COORDINATES.hallwayCorridor.twoDoorRight),
    singleDoorCenter: bboxToSceneAnchor(SCENE_COORDINATES.hallwayCorridor.singleDoorCenter),
    floorHorizonPercent: pxToPercentY(SCENE_COORDINATES.hallwayCorridor.floorboardHorizonY),
  },
  balconyScene: {
    balustradeTopPercent: pxToPercentY(SCENE_COORDINATES.balconyScene.balustradeTopY),
    skylineBasePercent: pxToPercentY(SCENE_COORDINATES.balconyScene.skylineBaseY),
    projectModal: bboxToSceneAnchor(SCENE_COORDINATES.balconyScene.projectModal),
  },
  contactFloor: {
    contactSign: bboxToSceneAnchor(
      SCENE_COORDINATES.contactFloor.contactSign,
      SCENE_CANVAS_WIDTH,
      SCENE_CANVAS_HEIGHT,
      "translateX(-50%)"
    ),
    footerPlaque: bboxToSceneAnchor(
      SCENE_COORDINATES.contactFloor.footerPlaque,
      SCENE_CANVAS_WIDTH,
      SCENE_CANVAS_HEIGHT,
      "translateX(-50%)"
    ),
  },
};

// =============================================================================
// RESPONSIVE VIEWPORT BREAKPOINTS
// =============================================================================

export const BREAKPOINT_WIDTHS: Record<ViewportBreakpoint, number> = {
  "mobile-sm": 360,
  "mobile-md": 390,
  "mobile-lg": 430,
  tablet: 768,
  "desktop-sm": 1024,
  "desktop-lg": 1440,
};

/**
 * Returns CSS properties for maintaining the illustrated background aspect ratio
 * without distorting or clipping interactive elements.
 */
export function getSceneContainerStyle(
  backgroundImageUrl: string,
  minHeight: string = "760px"
): React.CSSProperties {
  return {
    position: "relative",
    width: "100%",
    minHeight,
    backgroundImage: `url(${backgroundImageUrl})`,
    backgroundSize: "cover",
    backgroundPosition: "center bottom",
    backgroundRepeat: "no-repeat",
  };
}

