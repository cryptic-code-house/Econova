import React from 'react';

interface EyebrowLabelProps {
  children: React.ReactNode;
  dotColor?: string;
  className?: string;
}

export const EyebrowLabel: React.FC<EyebrowLabelProps> = ({
  children,
  dotColor,
  className = '',
}) => {
  return (
    <span
      className={`eyebrow-label ${className}`}
      style={dotColor ? ({ '--dot-color': dotColor } as React.CSSProperties) : undefined}
    >
      {children}
    </span>
  );
};
