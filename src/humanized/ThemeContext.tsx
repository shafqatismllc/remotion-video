import React, { createContext, useContext } from 'react';
import { CardStyle, FrameStyle } from '../types/video-schema';

interface VideoThemeContextValue {
  cardStyle: CardStyle;
  frameStyle: FrameStyle;
  accentColor: string;
}

const VideoThemeContext = createContext<VideoThemeContextValue>({
  cardStyle: 'cleanWhite',
  frameStyle: 'macWindow',
  accentColor: '#52A631',
});

export const VideoThemeProvider: React.FC<{
  value: VideoThemeContextValue;
  children: React.ReactNode;
}> = ({ value, children }) => {
  return <VideoThemeContext.Provider value={value}>{children}</VideoThemeContext.Provider>;
};

export function useVideoTheme(): VideoThemeContextValue {
  return useContext(VideoThemeContext);
}
