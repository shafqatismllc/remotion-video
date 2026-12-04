import { useVideoConfig } from 'remotion';

export interface ResponsiveLayout {
  width: number;
  height: number;
  isPortrait: boolean;
  isLandscape: boolean;
  isSquare: boolean;
  maxContentWidth: number;
  squareMediaSize: number;
  wideMediaWidth: number;
  wideMediaHeight: number;
  stagePadding: string;
}

export function useResponsiveLayout(): ResponsiveLayout {
  const { width, height } = useVideoConfig();
  const isPortrait = height > width * 1.15;
  const isLandscape = width > height * 1.15;
  const isSquare = !isPortrait && !isLandscape;

  return {
    width,
    height,
    isPortrait,
    isLandscape,
    isSquare,
    maxContentWidth: isLandscape ? 1560 : 960,
    squareMediaSize: isPortrait ? 680 : isLandscape ? 460 : 580,
    wideMediaWidth: isPortrait ? 940 : isLandscape ? 820 : 900,
    wideMediaHeight: isPortrait ? 529 : isLandscape ? 461 : 506,
    stagePadding: isPortrait
      ? '120px 52px 96px 52px'
      : isLandscape
        ? '86px 96px 40px 96px'
        : '90px 48px 40px 48px',
  };
}
