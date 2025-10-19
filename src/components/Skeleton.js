import React from 'react';

const Skeleton = ({ height = 16, width = '100%', style }) => (
  <div style={{
    background: 'linear-gradient(90deg, rgba(0,0,0,0.06), rgba(0,0,0,0.12), rgba(0,0,0,0.06))',
    backgroundSize: '200% 100%',
    animation: 'skeleton 1.2s ease-in-out infinite',
    borderRadius: 8,
    height,
    width,
    ...style
  }} />
);

export default Skeleton;





