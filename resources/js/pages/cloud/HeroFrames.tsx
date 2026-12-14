import type { ComponentType } from 'react';

import { DEPLOY_FRAMES } from './hero-frames/DeployFrames';

export type FrameSetKey = 'deploy' | 'run' | 'scale';

export const HERO_FRAME_TIMES: Record<FrameSetKey, number[]> = {
  deploy: [0, 1750, 3400, 4550, 6000, 9400, 12150],
  run: [0, 2750, 3150],
  scale: [0, 7750, 9400, 10400, 11600, 13600],
};

export async function loadFrameSet(
  key: FrameSetKey,
): Promise<Array<ComponentType>> {
  switch (key) {
    case 'run':
      return (await import('./hero-frames/RunFrames')).default;
    case 'scale':
      return (await import('./hero-frames/ScaleFrames')).default;
    default:
      return DEPLOY_FRAMES;
  }
}

export { DEPLOY_FRAMES };
