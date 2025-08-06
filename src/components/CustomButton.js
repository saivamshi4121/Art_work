import React from 'react';
import { Button } from 'antd';
import { colors } from '../assets/styles/theme';

const CustomButton = ({ 
  children, 
  type = 'primary', 
  size = 'middle', 
  variant = 'default',
  ...props 
}) => {
  const getButtonStyle = () => {
    const baseStyle = {
      borderRadius: 8,
      fontWeight: 500,
      transition: 'all 0.3s ease',
      border: 'none',
    };

    switch (variant) {
      case 'gold':
        return {
          ...baseStyle,
          backgroundColor: colors.burnishedGold,
          color: colors.white,
          '&:hover': {
            backgroundColor: colors.imperialRed,
            transform: 'translateY(-2px)',
            boxShadow: '0 4px 12px rgba(155, 27, 48, 0.3)',
          },
        };
      case 'outline':
        return {
          ...baseStyle,
          backgroundColor: 'transparent',
          color: colors.imperialRed,
          border: `2px solid ${colors.imperialRed}`,
          '&:hover': {
            backgroundColor: colors.imperialRed,
            color: colors.white,
            transform: 'translateY(-2px)',
          },
        };
      case 'ghost':
        return {
          ...baseStyle,
          backgroundColor: 'transparent',
          color: colors.midnightBlue,
          '&:hover': {
            backgroundColor: colors.midnightBlue,
            color: colors.white,
          },
        };
      default:
        return baseStyle;
    }
  };

  return (
    <Button
      type={type}
      size={size}
      style={getButtonStyle()}
      {...props}
    >
      {children}
    </Button>
  );
};

export default CustomButton; 