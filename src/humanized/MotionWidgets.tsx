import React from 'react';
import { icons } from 'lucide-react';
import { Interactive, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export type WidgetIconName = string;

const ICON_ALIASES: Record<string, keyof typeof icons> = {
  sparkles: 'Sparkles',
  smartphone: 'Smartphone',
  dollar: 'DollarSign',
  laptop: 'Laptop',
  users: 'Users',
  award: 'Award',
  mappin: 'MapPin',
  rocket: 'Rocket',
  check: 'Check',
  clock: 'Clock',
  briefcase: 'Briefcase',
  wallet: 'Wallet',
  chart: 'TrendingUp',
};

function toPascalCase(input: string): string {
  return input
    .trim()
    .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ''))
    .replace(/^(.)/, (c) => c.toUpperCase());
}

/**
 * Renders any of the 1,500+ Lucide icons by name (PascalCase, camelCase, kebab-case,
 * or legacy alias), falling back to Sparkles if an unknown name is typed.
 */
export const WidgetIcon: React.FC<{ name: WidgetIconName; color?: string; size?: number }> = ({
  name,
  color = '#16A34A',
  size = 26,
}) => {
  const normalized = (name || 'sparkles').trim();
  const aliasKey = ICON_ALIASES[normalized.toLowerCase()];
  const pascalKey = toPascalCase(normalized) as keyof typeof icons;
  const IconComp =
    (aliasKey && icons[aliasKey]) ||
    icons[normalized as keyof typeof icons] ||
    icons[pascalKey] ||
    icons.Sparkles;

  return (
    <Interactive.Div
      name={`Icon: ${normalized}`}
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <IconComp color={color} size={size} strokeWidth={2.2} />
    </Interactive.Div>
  );
};

export const MotionCard: React.FC<{
  icon: WidgetIconName;
  title: string;
  subtitle?: string;
  delay?: number;
  accent?: string;
}> = ({
  icon,
  title,
  subtitle,
  delay = 0,
  accent = '#16A34A',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 13, stiffness: 135 },
  });

  return (
    <Interactive.Div
      name={`Card: ${title}`}
      style={{
        opacity: interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' }),
        translate: `0px ${interpolate(p, [0, 1], [22, 0])}px`,
        scale: interpolate(p, [0, 1], [0.94, 1]),
        backgroundColor: '#FFFFFF',
        border: '1.5px solid #E2E8F0',
        borderLeft: `6px solid ${accent}`,
        borderRadius: 20,
        padding: '14px 22px',
        boxShadow: '0 14px 35px rgba(0, 0, 0, 0.25)',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 16,
          backgroundColor: '#ECFDF5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <WidgetIcon name={icon} color={accent} size={36} />
      </div>
      <div>
        <Interactive.Div
          name={`Card Title: ${title}`}
          style={{
            color: '#0F172A',
            fontSize: 25,
            fontWeight: 800,
            lineHeight: 1.2,
          }}
        >
          {title}
        </Interactive.Div>
        {subtitle && (
          <Interactive.Div
            name={`Card Subtitle: ${title}`}
            style={{
              color: '#475569',
              fontSize: 16,
              fontWeight: 600,
              marginTop: 2,
              fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
            }}
          >
            {subtitle}
          </Interactive.Div>
        )}
      </div>
    </Interactive.Div>
  );
};

export const MotionPill: React.FC<{
  icon: WidgetIconName;
  label: string;
  delay?: number;
}> = ({ icon, label, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <Interactive.Div
      name={`Pill: ${label}`}
      style={{
        opacity: interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' }),
        scale: interpolate(p, [0, 1], [0.85, 1]),
        backgroundColor: '#FFFFFF',
        border: '1.5px solid #BBF7D0',
        borderRadius: 999,
        padding: '12px 24px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <WidgetIcon name={icon} color="#16A34A" size={26} />
      <Interactive.Span
        name={`Pill Text: ${label}`}
        style={{
          color: '#0F172A',
          fontSize: 21,
          fontWeight: 800,
        }}
      >
        {label}
      </Interactive.Span>
    </Interactive.Div>
  );
};

export const MotionTag: React.FC<{
  label: string;
  icon?: WidgetIconName;
  delay?: number;
  bgColor?: string;
  textColor?: string;
}> = ({
  label,
  icon = 'Tag',
  delay = 0,
  bgColor = '#16A34A',
  textColor = '#FFFFFF',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 12, stiffness: 160 },
  });

  return (
    <Interactive.Div
      name={`Tag: ${label}`}
      style={{
        opacity: interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' }),
        scale: interpolate(p, [0, 1], [0.8, 1]),
        backgroundColor: bgColor,
        color: textColor,
        borderRadius: 999,
        padding: '7px 16px',
        fontSize: 14,
        fontWeight: 800,
        letterSpacing: 0.8,
        textTransform: 'uppercase',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        boxShadow: '0 6px 16px rgba(0, 0, 0, 0.22)',
      }}
    >
      <WidgetIcon name={icon} color={textColor} size={15} />
      <span>{label}</span>
    </Interactive.Div>
  );
};
