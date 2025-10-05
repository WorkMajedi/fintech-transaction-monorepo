'use client';

/**
 * Demo Page - Emotion Styled Components Showcase
 * Demonstrates the new atomic component structure with separated styles
 */

import React, { useState } from 'react';
import { Button } from '@/components/atoms/Button';
import { Card } from '@/components/atoms/Card';
import { Input } from '@/components/atoms/Input';
import styled from '@emotion/styled';
import { theme } from '@/styles/theme';

const PageContainer = styled.div`
  min-height: 100vh;
  background: ${theme.colors.background.secondary};
  padding: ${theme.spacing.xl};

  ${theme.media.mobile} {
    padding: ${theme.spacing.md};
  }
`;

const Title = styled.h1`
  font-size: ${theme.typography.fontSize['3xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xl};
  text-align: center;

  ${theme.media.mobile} {
    font-size: ${theme.typography.fontSize['2xl']};
  }
`;

const Section = styled.section`
  margin-bottom: ${theme.spacing['2xl']};
`;

const SectionTitle = styled.h2`
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.lg};
`;

const Grid = styled.div<{ columns?: number }>`
  display: grid;
  grid-template-columns: repeat(${({ columns = 1 }) => columns}, 1fr);
  gap: ${theme.spacing.lg};

  ${theme.media.mobile} {
    grid-template-columns: 1fr;
  }

  ${theme.media.tablet} {
    grid-template-columns: repeat(${({ columns = 2 }) => Math.min(columns, 2)}, 1fr);
  }

  ${theme.media.desktop} {
    grid-template-columns: repeat(${({ columns = 3 }) => columns}, 1fr);
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.md};
  align-items: center;
`;

const ColorSwatch = styled.div<{ color: string }>`
  width: 100%;
  height: 60px;
  background: ${({ color }) => color};
  border-radius: ${theme.borderRadius.md};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.text.inverse};
  font-weight: ${theme.typography.fontWeight.medium};
  box-shadow: ${theme.shadows.sm};
`;

export default function DemoPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [inputError, setInputError] = useState('');

  const handleLoadingClick = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (e.target.value.length < 3) {
      setInputError('Enter at least 3 characters');
    } else {
      setInputError('');
    }
  };

  return (
    <PageContainer>
      <Title>🎨 Component Showcase - Emotion Styled</Title>

      {/* Color Palette */}
      <Section>
        <Card padding="lg">
          <SectionTitle>Color Palette</SectionTitle>
          <Grid columns={4}>
            <div>
              <p style={{ marginBottom: theme.spacing.sm, fontWeight: 500 }}>Primary</p>
              <ColorSwatch color={theme.colors.primary[600]}>#6200EE</ColorSwatch>
            </div>
            <div>
              <p style={{ marginBottom: theme.spacing.sm, fontWeight: 500 }}>Success</p>
              <ColorSwatch color={theme.colors.success[500]}>#4CAF50</ColorSwatch>
            </div>
            <div>
              <p style={{ marginBottom: theme.spacing.sm, fontWeight: 500 }}>Error</p>
              <ColorSwatch color={theme.colors.error[600]}>#E53935</ColorSwatch>
            </div>
            <div>
              <p style={{ marginBottom: theme.spacing.sm, fontWeight: 500 }}>Warning</p>
              <ColorSwatch color={theme.colors.warning[600]}>#FFB300</ColorSwatch>
            </div>
          </Grid>
        </Card>
      </Section>

      {/* Buttons */}
      <Section>
        <Card padding="lg">
          <SectionTitle>Buttons</SectionTitle>

          <div style={{ marginBottom: theme.spacing.xl }}>
            <h3 style={{ marginBottom: theme.spacing.md }}>Variants:</h3>
            <ButtonGroup>
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
            </ButtonGroup>
          </div>

          <div style={{ marginBottom: theme.spacing.xl }}>
            <h3 style={{ marginBottom: theme.spacing.md }}>Sizes:</h3>
            <ButtonGroup>
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </ButtonGroup>
          </div>

          <div style={{ marginBottom: theme.spacing.xl }}>
            <h3 style={{ marginBottom: theme.spacing.md }}>States:</h3>
            <ButtonGroup>
              <Button isLoading={isLoading} onClick={handleLoadingClick}>
                {isLoading ? 'Loading...' : 'Click Me'}
              </Button>
              <Button disabled>Disabled</Button>
            </ButtonGroup>
          </div>

          <div>
            <h3 style={{ marginBottom: theme.spacing.md }}>Full Width:</h3>
            <Button fullWidth variant="primary">
              Full Width Button
            </Button>
          </div>
        </Card>
      </Section>

      {/* Cards */}
      <Section>
        <SectionTitle>Cards</SectionTitle>
        <Grid columns={3}>
          <Card elevation="sm" hover>
            <h3 style={{ marginBottom: theme.spacing.sm, fontSize: theme.typography.fontSize.lg }}>
              Elevation Small
            </h3>
            <p style={{ color: theme.colors.text.secondary }}>
              This card has small shadow and hover effect
            </p>
          </Card>

          <Card elevation="md" hover>
            <h3 style={{ marginBottom: theme.spacing.sm, fontSize: theme.typography.fontSize.lg }}>
              Elevation Medium
            </h3>
            <p style={{ color: theme.colors.text.secondary }}>This card has medium shadow</p>
          </Card>

          <Card elevation="lg" hover>
            <h3 style={{ marginBottom: theme.spacing.sm, fontSize: theme.typography.fontSize.lg }}>
              Elevation Large
            </h3>
            <p style={{ color: theme.colors.text.secondary }}>This card has large shadow</p>
          </Card>
        </Grid>
      </Section>

      {/* Inputs */}
      <Section>
        <Card padding="lg">
          <SectionTitle>Input Fields</SectionTitle>
          <Grid columns={2}>
            <Input label="Username" placeholder="Enter your username" fullWidth />

            <Input
              label="Email"
              type="email"
              placeholder="email@example.com"
              helperText="Enter a valid email"
              fullWidth
            />

            <Input label="Password" type="password" placeholder="Password" fullWidth />

            <Input
              label="Field with Error"
              value={inputValue}
              onChange={handleInputChange}
              error={inputError}
              placeholder="At least 3 characters"
              fullWidth
            />
          </Grid>

          <div style={{ marginTop: theme.spacing.lg }}>
            <Input
              label="Full Width Field"
              placeholder="This field takes the full width of the page"
              fullWidth
            />
          </div>
        </Card>
      </Section>

      {/* Responsive Demo */}
      <Section>
        <Card padding="lg">
          <SectionTitle>Responsive Example</SectionTitle>
          <p style={{ color: theme.colors.text.secondary, marginBottom: theme.spacing.lg }}>
            Resize the page to see responsive changes
          </p>
          <Grid columns={4}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <Card key={num} elevation="sm" padding="md">
                <h4 style={{ textAlign: 'center' }}>Item {num}</h4>
              </Card>
            ))}
          </Grid>
        </Card>
      </Section>
    </PageContainer>
  );
}
