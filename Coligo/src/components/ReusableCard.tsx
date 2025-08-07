import React from 'react';

interface ReusableCardProps {
  children: React.ReactNode;
  bgColor?: string;
  borderColor?: string;
}

const ReusableCard: React.FC<ReusableCardProps> = ({
  children,
  bgColor = 'white',
  borderColor = '#ccc',
}) => {
  return (
    <div
      style={{
        backgroundColor: bgColor,
        border: `1px solid ${borderColor}`,
        borderRadius: 10,
        padding: '10px',
        maxWidth: '100%',
        boxSizing: 'border-box',
      }}
    >
      {children}
    </div>
  );
};

export default ReusableCard;
