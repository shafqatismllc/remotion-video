import React from 'react';
import { icons } from 'lucide-react';
import { Interactive, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { useVideoTheme } from './ThemeContext';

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
}> = ({ icon, title, subtitle, delay = 0, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useVideoTheme();
  const activeAccent = accent ?? theme.accentColor ?? '#16A34A';

  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 13, stiffness: 135 },
  });

  const isDark =
    theme.cardStyle === 'glassDark' ||
    theme.cardStyle === 'neonBorder' ||
    theme.cardStyle === 'gradientCard';

  const containerStyle: React.CSSProperties = {
    opacity: interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' }),
    translate: `0px ${interpolate(p, [0, 1], [22, 0])}px`,
    scale: interpolate(p, [0, 1], [0.94, 1]),
    borderRadius: theme.cardStyle === 'brutalBold' ? 14 : 20,
    padding: '14px 22px',
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    backgroundColor: '#FFFFFF',
    border: '1.5px solid #E2E8F0',
    borderLeft: `6px solid ${activeAccent}`,
    boxShadow: '0 14px 35px rgba(0, 0, 0, 0.25)',
  };

  if (theme.cardStyle === 'glassDark') {
    containerStyle.backgroundColor = 'rgba(15, 23, 42, 0.72)';
    containerStyle.border = '1.5px solid rgba(255, 255, 255, 0.18)';
    containerStyle.borderLeft = `6px solid ${activeAccent}`;
    containerStyle.backdropFilter = 'blur(14px)';
  } else if (theme.cardStyle === 'neonBorder') {
    containerStyle.backgroundColor = '#070D17';
    containerStyle.border = `2px solid ${activeAccent}`;
    containerStyle.boxShadow = `0 0 26px ${activeAccent}55`;
  } else if (theme.cardStyle === 'gradientCard') {
    containerStyle.background = `linear-gradient(135deg, #0F172A 0%, ${activeAccent}CC 100%)`;
    containerStyle.border = '1.5px solid rgba(255,255,255,0.22)';
  } else if (theme.cardStyle === 'minimalFlat') {
    containerStyle.backgroundColor = '#F8FAFC';
    containerStyle.border = '1px solid #CBD5E1';
    containerStyle.boxShadow = 'none';
  } else if (theme.cardStyle === 'brutalBold') {
    containerStyle.backgroundColor = '#FFFFFF';
    containerStyle.border = '3px solid #0F172A';
    containerStyle.boxShadow = `8px 8px 0px ${activeAccent}`;
  }

  return (
    <Interactive.Div name={`Card: ${title}`} style={containerStyle}>
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 16,
          backgroundColor: isDark ? `${activeAccent}26` : '#ECFDF5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <WidgetIcon name={icon} color={isDark ? '#FFFFFF' : activeAccent} size={36} />
      </div>
      <div>
        <Interactive.Div
          name={`Card Title: ${title}`}
          style={{
            color: isDark ? '#FFFFFF' : '#0F172A',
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
              color: isDark ? '#CBD5E1' : '#475569',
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
  const theme = useVideoTheme();
  const isDark =
    theme.cardStyle === 'glassDark' ||
    theme.cardStyle === 'neonBorder' ||
    theme.cardStyle === 'gradientCard';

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
        backgroundColor: isDark ? 'rgba(15, 23, 42, 0.78)' : '#FFFFFF',
        border: isDark ? `1.5px solid ${theme.accentColor}` : '1.5px solid #BBF7D0',
        borderRadius: 999,
        padding: '12px 24px',
        boxShadow:
          theme.cardStyle === 'neonBorder'
            ? `0 0 22px ${theme.accentColor}55`
            : '0 10px 25px rgba(0, 0, 0, 0.2)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        backdropFilter: isDark ? 'blur(12px)' : undefined,
      }}
    >
      <WidgetIcon name={icon} color={isDark ? '#86EFAC' : '#16A34A'} size={26} />
      <Interactive.Span
        name={`Pill Text: ${label}`}
        style={{
          color: isDark ? '#FFFFFF' : '#0F172A',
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
  bgColor,
  textColor = '#FFFFFF',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useVideoTheme();
  const activeBg = bgColor ?? theme.accentColor ?? '#16A34A';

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
        backgroundColor: activeBg,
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
