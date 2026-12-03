import React from 'react';
import { Interactive } from 'remotion';

interface DeviceMockupProps {
  deviceType: 'iphone' | 'macbook';
  children: React.ReactNode;
  label?: string;
}

export const DeviceMockup: React.FC<DeviceMockupProps> = ({
  deviceType,
  children,
  label = 'Device Preview',
}) => {
  if (deviceType === 'macbook') {
    return (
      <Interactive.Div
        name={`MacBook: ${label}`}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: 560,
            height: 360,
            backgroundColor: '#0F172A',
            borderRadius: '20px 20px 6px 6px',
            border: '4px solid #334155',
            padding: 12,
            boxShadow: '0 24px 55px rgba(0,0,0,0.45)',
            position: 'relative',
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#475569',
              margin: '0 auto 6px auto',
            }}
          />
          <div
            style={{
              width: '100%',
              height: 'calc(100% - 14px)',
              borderRadius: 8,
              overflow: 'hidden',
              backgroundColor: '#000',
            }}
          >
            {children}
          </div>
        </div>
        <div
          style={{
            width: 640,
            height: 18,
            background: 'linear-gradient(180deg, #94A3B8 0%, #475569 100%)',
            borderRadius: '0 0 14px 14px',
          }}
        />
      </Interactive.Div>
    );
  }

  return (
    <Interactive.Div
      name={`iPhone: ${label}`}
      style={{
        width: 310,
        height: 600,
        backgroundColor: '#0F172A',
        borderRadius: 46,
        border: '6px solid #334155',
        padding: 12,
        boxShadow: '0 28px 65px rgba(0,0,0,0.5)',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {/* Dynamic Island */}
      <div
        style={{
          width: 96,
          height: 24,
          borderRadius: 999,
          backgroundColor: '#020617',
          position: 'absolute',
          top: 20,
          left: '50%',
          translate: '-50% 0',
          zIndex: 5,
        }}
      />
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 34,
          overflow: 'hidden',
          backgroundColor: '#000',
        }}
      >
        {children}
      </div>
    </Interactive.Div>
  );
};
