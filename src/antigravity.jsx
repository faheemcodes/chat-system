import React from 'react';

export const Box = ({ children, style, ...props }) => (
  <div style={style} {...props}>{children}</div>
);

export const Container = ({ children, style, maxWidth, ...props }) => {
  const maxW = maxWidth === 'sm' ? '600px' : maxWidth === 'md' ? '900px' : '1200px';
  return (
    <div style={{ margin: '0 auto', maxWidth: maxW, ...style }} {...props}>
      {children}
    </div>
  );
};

export const Card = ({ children, style, ...props }) => (
  <div style={{ background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', ...style }} {...props}>
    {children}
  </div>
);

export const Stack = ({ children, direction = 'column', spacing = '1rem', style, ...props }) => (
  <div style={{ display: 'flex', flexDirection: direction, gap: spacing, ...style }} {...props}>
    {children}
  </div>
);

export const Input = ({ style, ...props }) => (
  <input style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', ...style }} {...props} />
);

export const Button = ({ children, style, ...props }) => (
  <button style={{ padding: '0.5rem 1rem', borderRadius: '4px', border: 'none', cursor: 'pointer', ...style }} {...props}>
    {children}
  </button>
);
