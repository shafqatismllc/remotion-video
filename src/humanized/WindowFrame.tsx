import React from 'react';
import { Interactive } from 'remotion';
import { useVideoTheme } from './ThemeContext';

interface WindowFrameProps {
  label: string;
  children: React.ReactNode;
  width?: number | string;
  height?: number;
}

export const WindowFrame: React.FC<WindowFrameProps> = ({
  label,
  children,
  width = '100%',
  height = 540,
}) => {
  const { frameStyle, accentColor } = useVideoTheme();

  if (frameStyle === 'roundedClean') {
    return (
      <Interactive.Div
        name={`Window: ${label}`}
        style={{
          width,
          height,
          borderRadius: 28,
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.38)',
          flexShrink: 0,
        }}
      >
        {children}
      </Interactive.Div>
    );
  }

  if (frameStyle === 'polaroid') {
    return (
      <Interactive.Div
        name={`Polaroid: ${label}`}
        style={{
          width,
          backgroundColor: '#FFFFFF',
          borderRadius: 14,
          padding: '18px 18px 54px 18px',
          boxShadow: '0 24px 55px rgba(0, 0, 0, 0.42)',
          flexShrink: 0,
        }}
      >
        <div style={{ width: '100%', height, borderRadius: 6, overflow: 'hidden' }}>{children}</div>
        <Interactive.Div
          name={`Polaroid Label: ${label}`}
          style={{
            marginTop: 14,
            textAlign: 'center',
            color: '#0F172A',
            fontSize: 18,
            fontWeight: 800,
          }}
        >
          {label}
        </Interactive.Div>
      </Interactive.Div>
    );
  }

  if (frameStyle === 'neonGlow') {
    return (
      <Interactive.Div
        name={`Neon Frame: ${label}`}
        style={{
          width,
          height,
          borderRadius: 24,
          border: `3px solid ${accentColor}`,
          boxShadow: `0 0 36px ${accentColor}77`,
          overflow: 'hidden',
          backgroundColor: '#000',
          flexShrink: 0,
        }}
      >
        {children}
      </Interactive.Div>
    );
  }

  if (frameStyle === 'glassFrame') {
    return (
      <Interactive.Div
        name={`Glass Frame: ${label}`}
        style={{
          width,
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          border: '1.5px solid rgba(255, 255, 255, 0.25)',
          backdropFilter: 'blur(16px)',
          borderRadius: 26,
          padding: 12,
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.38)',
          flexShrink: 0,
        }}
      >
        <div style={{ width: '100%', height, borderRadius: 18, overflow: 'hidden' }}>{children}</div>
      </Interactive.Div>
    );
  }

  if (frameStyle === 'minimalBorder') {
    return (
      <Interactive.Div
        name={`Border Frame: ${label}`}
        style={{
          width,
          height,
          borderRadius: 16,
          border: '3px solid rgba(255, 255, 255, 0.85)',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        {children}
      </Interactive.Div>
    );
  }

  // 'macWindow' & 'browserBar'
  return (
    <Interactive.Div
      name={`Window: ${label}`}
      style={{
        width,
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        border: '1.5px solid #E2E8F0',
        boxShadow: '0 22px 55px rgba(0, 0, 0, 0.32)',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          height: 44,
          backgroundColor: frameStyle === 'browserBar' ? '#0F172A' : '#F1F5F9',
          borderBottom: frameStyle === 'browserBar' ? '1px solid #334155' : '1px solid #E2E8F0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#EF4444' }} />
          <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
          <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#22C55E' }} />
        </div>
        <Interactive.Span
          name={`Window Label: ${label}`}
          style={{
            color: frameStyle === 'browserBar' ? '#E2E8F0' : '#475569',
            fontSize: 14,
            fontWeight: 700,
            fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
          }}
        >
          {label}
        </Interactive.Span>
        <div style={{ width: 42 }} />
      </div>
      <div style={{ width: '100%', height, position: 'relative', overflow: 'hidden' }}>
        {children}
      </div>
    </Interactive.Div>
  );
};
