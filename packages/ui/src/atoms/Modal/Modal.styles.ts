/**
 * Modal Styles (Emotion)
 */

import styled from '@emotion/styled';

// Inline theme for UI package
const theme = {
  colors: {
    surface: '#FFFFFF',
    textPrimary: '#212121',
    textSecondary: '#757575',
    border: '#E0E0E0',
    hover: '#F5F5F5',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
  },
  fontSize: {
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
  },
  fontWeight: {
    semibold: 600,
  },
  borderRadius: {
    sm: '4px',
    lg: '12px',
  },
  shadows: {
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  },
  media: {
    mobile: '@media (max-width: 480px)',
  },
};

export const StyledModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: ${theme.spacing.md};
  overflow-y: auto;

  /* Animation */
  animation: fadeIn 0.2s ease-out;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  /* Mobile: full screen */
  ${theme.media.mobile} {
    padding: 0;
    align-items: flex-end;
  }
`;

export const StyledModalContainer = styled.div<{ size: 'sm' | 'md' | 'lg' | 'full' }>`
  background: ${theme.colors.surface};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.xl};
  max-width: ${(props) => {
    switch (props.size) {
      case 'sm':
        return '400px';
      case 'md':
        return '600px';
      case 'lg':
        return '800px';
      case 'full':
        return '95vw';
      default:
        return '600px';
    }
  }};
  width: 100%;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  position: relative;

  /* Animation */
  animation: slideUp 0.3s ease-out;

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Mobile: full screen bottom sheet */
  ${theme.media.mobile} {
    max-width: 100%;
    max-height: 92vh;
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
    animation: slideUpMobile 0.3s ease-out;

    @keyframes slideUpMobile {
      from {
        transform: translateY(100%);
      }
      to {
        transform: translateY(0);
      }
    }
  }
`;

export const StyledModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing.lg};
  border-bottom: 1px solid ${theme.colors.border};

  h2 {
    font-size: ${theme.fontSize.xl};
    font-weight: ${theme.fontWeight.semibold};
    color: ${theme.colors.textPrimary};
    margin: 0;
  }

  ${theme.media.mobile} {
    padding: ${theme.spacing.md};

    h2 {
      font-size: ${theme.fontSize.lg};
    }
  }
`;

export const StyledModalBody = styled.div`
  padding: ${theme.spacing.lg};
  overflow-y: auto;
  flex: 1;

  ${theme.media.mobile} {
    padding: ${theme.spacing.md};
  }
`;

export const StyledModalFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.lg};
  border-top: 1px solid ${theme.colors.border};

  ${theme.media.mobile} {
    padding: ${theme.spacing.md};
    flex-direction: column-reverse;

    button {
      width: 100%;
    }
  }
`;

export const StyledCloseButton = styled.button`
  background: none;
  border: none;
  font-size: ${theme.fontSize['2xl']};
  color: ${theme.colors.textSecondary};
  cursor: pointer;
  padding: ${theme.spacing.xs};
  border-radius: ${theme.borderRadius.sm};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;

  &:hover {
    background-color: ${theme.colors.hover};
    color: ${theme.colors.textPrimary};
  }

  &:active {
    transform: scale(0.95);
  }
`;
