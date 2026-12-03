import React from 'react';
import { Interactive } from 'remotion';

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
          backgroundColor: '#F1F5F9',
          borderBottom: '1px solid #E2E8F0',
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
            color: '#475569',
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
