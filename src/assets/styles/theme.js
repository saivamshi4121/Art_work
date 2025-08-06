import { theme } from 'antd';

export const customTheme = {
  algorithm: theme.defaultAlgorithm,
  token: {
    // Color palette based on new specifications
    colorPrimary: '#BFA16F', // Muted Gold
    colorPrimaryHover: '#F4C2C2', // Soft Peach
    colorPrimaryActive: '#F4C2C2',
    colorSuccess: '#BFA16F', // Muted Gold
    colorWarning: '#F4C2C2', // Soft Peach
    colorError: '#F4C2C2', // Soft Peach
    colorInfo: '#0A1128', // Deep Sapphire Blue
    
    // Background colors
    colorBgContainer: '#F0F0D8', // Creamy Off-White
    colorBgElevated: '#FFFFFF',
    colorBgLayout: '#F0F0D8',
    colorBgSpotlight: '#F0F0D8',
    
    // Text colors
    colorText: '#0A1128', // Deep Sapphire Blue
    colorTextSecondary: '#0A1128', // Deep Sapphire Blue
    colorTextTertiary: '#0A1128',
    colorTextQuaternary: '#0A1128',
    
    // Border colors
    colorBorder: '#BFA16F', // Muted Gold
    colorBorderSecondary: '#F4C2C2', // Soft Peach
    
    // Component specific
    borderRadius: 8,
    borderRadiusLG: 12,
    borderRadiusSM: 6,
    
    // Spacing
    padding: 16,
    paddingLG: 24,
    paddingSM: 12,
    margin: 16,
    marginLG: 24,
    marginSM: 12,
    
    // Typography
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    fontFamilyHeading: '"Playfair Display", serif',
    fontSize: 14,
    fontSizeLG: 16,
    fontSizeSM: 12,
    fontSizeHeading1: 48,
    fontSizeHeading2: 36,
    fontSizeHeading3: 24,
    fontSizeHeading4: 20,
    fontSizeHeading5: 16,
    
    // Shadows
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    boxShadowSecondary: '0 4px 12px rgba(0, 0, 0, 0.15)',
    boxShadowTertiary: '0 1px 4px rgba(0, 0, 0, 0.08)',
  },
  components: {
    Button: {
      borderRadius: 8,
      controlHeight: 40,
      controlHeightLG: 48,
      controlHeightSM: 32,
    },
    Card: {
      borderRadius: 12,
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      boxShadowTertiary: '0 1px 4px rgba(0, 0, 0, 0.08)',
    },
    Input: {
      borderRadius: 8,
      controlHeight: 40,
    },
    Select: {
      borderRadius: 8,
      controlHeight: 40,
    },
    Modal: {
      borderRadius: 12,
    },
  },
};

// Color constants for easy access
export const colors = {
  deepSapphireBlue: '#0A1128',
  mutedGold: '#BFA16F',
  softPeach: '#F4C2C2',
  creamyOffWhite: '#F0F0D8',
  white: '#FFFFFF',
  black: '#000000',
}; 