/**
 * Modal Component (Atom)
 * Reusable modal with backdrop, responsive design
 */

import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  StyledModalOverlay,
  StyledModalContainer,
  StyledModalHeader,
  StyledModalBody,
  StyledModalFooter,
  StyledCloseButton,
} from './Modal.styles';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'full';
  className?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'md',
  className,
}) => {
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Render modal in portal (at body level)
  const modalContent = (
    <StyledModalOverlay onClick={onClose}>
      <StyledModalContainer
        size={size}
        className={className}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
        {title && (
          <StyledModalHeader>
            <h2>{title}</h2>
            <StyledCloseButton onClick={onClose} aria-label="Close modal">
              ✕
            </StyledCloseButton>
          </StyledModalHeader>
        )}

        <StyledModalBody>{children}</StyledModalBody>

        {footer && <StyledModalFooter>{footer}</StyledModalFooter>}
      </StyledModalContainer>
    </StyledModalOverlay>
  );

  // Use portal to render at body level
  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null;
};
