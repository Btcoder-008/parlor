'use client';

import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const PageWrapper = styled.main`
  min-height: 100vh;
  padding-top: 80px;
`;

const HeroSection = styled.section`
  padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.lg};
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.primaryLight}20 0%,
    ${({ theme }) => theme.colors.background} 100%
  );
  text-align: center;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 80px ${({ theme }) => theme.spacing.xl};
  }
`;

const HeroSubtitle = styled.span`
  display: inline-block;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 3px;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const HeroTitle = styled.h1`
  font-size: 2.5rem;
  margin-bottom: ${({ theme }) => theme.spacing.md};

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: 3rem;
  }
`;

const HeroDescription = styled.p`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 600px;
  margin: 0 auto;
`;

const GallerySection = styled.section`
  padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.lg};
  max-width: 1400px;
  margin: 0 auto;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 60px ${({ theme }) => theme.spacing.xl};
  }
`;

const FilterContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
`;

const FilterButton = styled.button<{ $isActive: boolean }>`
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.lg};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  font-size: 0.9rem;
  font-weight: 500;
  transition: all ${({ theme }) => theme.transitions.fast};
  background-color: ${({ theme, $isActive }) =>
    $isActive ? theme.colors.primary : theme.colors.surface};
  color: ${({ theme, $isActive }) =>
    $isActive ? 'white' : theme.colors.text};
  border: 1px solid ${({ theme, $isActive }) =>
    $isActive ? theme.colors.primary : theme.colors.border};

  &:hover {
    background-color: ${({ theme, $isActive }) =>
      $isActive ? theme.colors.primaryDark : theme.colors.backgroundAlt};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }
`;

const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${({ theme }) => theme.spacing.md};

  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const GalleryItem = styled.article<{ $aspectRatio?: string }>`
  position: relative;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  overflow: hidden;
  cursor: pointer;
  animation: ${fadeIn} 0.5s ease-out;
  aspect-ratio: ${({ $aspectRatio }) => $aspectRatio || '1'};

  &:nth-child(5n + 1) {
    @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
      grid-column: span 2;
      grid-row: span 2;
    }
  }
`;

const GalleryImage = styled.div<{ $bgColor: string }>`
  width: 100%;
  height: 100%;
  background: ${({ $bgColor }) => $bgColor};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  transition: transform ${({ theme }) => theme.transitions.normal};

  ${GalleryItem}:hover & {
    transform: scale(1.05);
  }
`;

const GalleryOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.7) 0%,
    transparent 60%
  );
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: ${({ theme }) => theme.spacing.lg};
  opacity: 0;
  transition: opacity ${({ theme }) => theme.transitions.normal};

  ${GalleryItem}:hover & {
    opacity: 1;
  }
`;

const GalleryTitle = styled.h3`
  color: white;
  font-size: 1.1rem;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const GalleryCategory = styled.span`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.875rem;
`;

const Modal = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: ${({ $isOpen }) => ($isOpen ? 'flex' : 'none')};
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.lg};
`;

const ModalBackdrop = styled.div`
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.9);
  cursor: pointer;
`;

const ModalContent = styled.div`
  position: relative;
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  overflow: hidden;
  animation: ${fadeIn} 0.3s ease-out;
`;

const ModalImage = styled.div<{ $bgColor: string }>`
  width: 100%;
  aspect-ratio: 4/3;
  background: ${({ $bgColor }) => $bgColor};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 6rem;
`;

const ModalInfo = styled.div`
  padding: ${({ theme }) => theme.spacing.xl};
`;

const ModalTitle = styled.h2`
  font-size: 1.5rem;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const ModalDescription = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.7;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const ModalMeta = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.lg};
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textLight};
`;

const CloseButton = styled.button`
  position: absolute;
  top: ${({ theme }) => theme.spacing.md};
  right: ${({ theme }) => theme.spacing.md};
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.5);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  transition: background-color ${({ theme }) => theme.transitions.fast};
  z-index: 10;

  &:hover {
    background-color: rgba(0, 0, 0, 0.7);
  }
`;

type Category = 'all' | 'hair' | 'makeup' | 'nails' | 'spa';

interface GalleryItemData {
  id: number;
  title: string;
  category: Category;
  description: string;
  emoji: string;
  bgColor: string;
  artist: string;
}

const categories: { value: Category; label: string }[] = [
  { value: 'all', label: 'All Work' },
  { value: 'hair', label: 'Hair Styling' },
  { value: 'makeup', label: 'Makeup' },
  { value: 'nails', label: 'Nail Art' },
  { value: 'spa', label: 'Spa & Wellness' },
];

const galleryItems: GalleryItemData[] = [
  {
    id: 1,
    title: 'Elegant Updo',
    category: 'hair',
    description: 'A sophisticated updo perfect for weddings and formal events. Features intricate braiding and delicate pins.',
    emoji: '👰',
    bgColor: 'linear-gradient(135deg, #f5d0c5, #d4a574)',
    artist: 'Sarah M.',
  },
  {
    id: 2,
    title: 'Bridal Makeup',
    category: 'makeup',
    description: 'Flawless bridal makeup with soft smokey eyes and a natural glow that photographs beautifully.',
    emoji: '💄',
    bgColor: 'linear-gradient(135deg, #ffecd2, #fcb69f)',
    artist: 'Emily K.',
  },
  {
    id: 3,
    title: 'Floral Nail Art',
    category: 'nails',
    description: 'Delicate hand-painted floral designs on a soft pink base. Perfect for spring celebrations.',
    emoji: '🌸',
    bgColor: 'linear-gradient(135deg, #fbc2eb, #a6c1ee)',
    artist: 'Lisa T.',
  },
  {
    id: 4,
    title: 'Relaxing Facial',
    category: 'spa',
    description: 'Deep cleansing facial treatment with organic products. Includes massage and mask for ultimate relaxation.',
    emoji: '🧖‍♀️',
    bgColor: 'linear-gradient(135deg, #a8edea, #fed6e3)',
    artist: 'Maria R.',
  },
  {
    id: 5,
    title: 'Balayage Highlights',
    category: 'hair',
    description: 'Sun-kissed balayage highlights creating a natural, dimensional look with seamless blending.',
    emoji: '✨',
    bgColor: 'linear-gradient(135deg, #ffeaa7, #dfe6e9)',
    artist: 'Sarah M.',
  },
  {
    id: 6,
    title: 'Glamour Evening Look',
    category: 'makeup',
    description: 'Bold and dramatic evening makeup with winged liner and statement lips.',
    emoji: '🌟',
    bgColor: 'linear-gradient(135deg, #667eea, #764ba2)',
    artist: 'Emily K.',
  },
  {
    id: 7,
    title: 'Chrome Nails',
    category: 'nails',
    description: 'Stunning chrome mirror finish that catches the light beautifully.',
    emoji: '💅',
    bgColor: 'linear-gradient(135deg, #c9d6ff, #e2e2e2)',
    artist: 'Lisa T.',
  },
  {
    id: 8,
    title: 'Hot Stone Massage',
    category: 'spa',
    description: 'Therapeutic hot stone massage to release tension and promote deep relaxation.',
    emoji: '🪨',
    bgColor: 'linear-gradient(135deg, #d299c2, #fef9d7)',
    artist: 'Maria R.',
  },
  {
    id: 9,
    title: 'Pixie Cut',
    category: 'hair',
    description: 'Edgy pixie cut with textured layers for a modern, confident look.',
    emoji: '💇‍♀️',
    bgColor: 'linear-gradient(135deg, #ff9a9e, #fecfef)',
    artist: 'Sarah M.',
  },
  {
    id: 10,
    title: 'Natural Glow',
    category: 'makeup',
    description: 'Effortless no-makeup makeup look that enhances your natural beauty.',
    emoji: '🌺',
    bgColor: 'linear-gradient(135deg, #ffecd2, #fcb69f)',
    artist: 'Emily K.',
  },
  {
    id: 11,
    title: 'Geometric Nails',
    category: 'nails',
    description: 'Modern geometric patterns in bold colors for the artistic soul.',
    emoji: '🔷',
    bgColor: 'linear-gradient(135deg, #4facfe, #00f2fe)',
    artist: 'Lisa T.',
  },
  {
    id: 12,
    title: 'Aromatherapy Session',
    category: 'spa',
    description: 'Full aromatherapy experience with essential oils tailored to your needs.',
    emoji: '🕯️',
    bgColor: 'linear-gradient(135deg, #667eea, #764ba2)',
    artist: 'Maria R.',
  },
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<Category>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItemData | null>(null);

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeFilter);

  const handleCloseModal = () => {
    setSelectedItem(null);
  };

  return (
    <PageWrapper>
      <HeroSection>
        <HeroSubtitle>Our Portfolio</HeroSubtitle>
        <HeroTitle>Gallery</HeroTitle>
        <HeroDescription>
          Explore our collection of beautiful transformations. Each piece showcases our
          dedication to artistry and attention to detail.
        </HeroDescription>
      </HeroSection>

      <GallerySection>
        <FilterContainer role="tablist" aria-label="Gallery filters">
          {categories.map((category) => (
            <FilterButton
              key={category.value}
              $isActive={activeFilter === category.value}
              onClick={() => setActiveFilter(category.value)}
              role="tab"
              aria-selected={activeFilter === category.value}
              aria-controls="gallery-grid"
            >
              {category.label}
            </FilterButton>
          ))}
        </FilterContainer>

        <GalleryGrid id="gallery-grid" role="tabpanel">
          {filteredItems.map((item) => (
            <GalleryItem
              key={item.id}
              onClick={() => setSelectedItem(item)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedItem(item);
                }
              }}
              role="button"
              aria-label={`View ${item.title}`}
            >
              <GalleryImage $bgColor={item.bgColor}>{item.emoji}</GalleryImage>
              <GalleryOverlay>
                <GalleryTitle>{item.title}</GalleryTitle>
                <GalleryCategory>
                  {categories.find((c) => c.value === item.category)?.label}
                </GalleryCategory>
              </GalleryOverlay>
            </GalleryItem>
          ))}
        </GalleryGrid>
      </GallerySection>

      <Modal $isOpen={!!selectedItem} role="dialog" aria-modal="true">
        <ModalBackdrop onClick={handleCloseModal} />
        {selectedItem && (
          <ModalContent>
            <CloseButton
              onClick={handleCloseModal}
              aria-label="Close modal"
            >
              &times;
            </CloseButton>
            <ModalImage $bgColor={selectedItem.bgColor}>
              {selectedItem.emoji}
            </ModalImage>
            <ModalInfo>
              <ModalTitle>{selectedItem.title}</ModalTitle>
              <ModalDescription>{selectedItem.description}</ModalDescription>
              <ModalMeta>
                <span>
                  Category:{' '}
                  {categories.find((c) => c.value === selectedItem.category)?.label}
                </span>
                <span>Artist: {selectedItem.artist}</span>
              </ModalMeta>
            </ModalInfo>
          </ModalContent>
        )}
      </Modal>
    </PageWrapper>
  );
}
