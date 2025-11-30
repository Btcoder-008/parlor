'use client';

import React from 'react';
import styled, { keyframes, css } from 'styled-components';
import Link from 'next/link';

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
`;

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
  padding: 100px ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.xxl};

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 0 ${({ theme }) => theme.spacing.xl};
  }
`;

const HeroBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.primaryLight}20 0%,
    ${({ theme }) => theme.colors.background} 50%,
    ${({ theme }) => theme.colors.accent}10 100%
  );
  z-index: -1;
`;

const HeroDecoration = styled.div`
  position: absolute;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.primary}20,
    ${({ theme }) => theme.colors.primaryLight}30
  );
  filter: blur(80px);
  animation: ${float} 6s ease-in-out infinite;

  &:nth-child(1) {
    top: -100px;
    right: -100px;
  }

  &:nth-child(2) {
    bottom: -150px;
    left: -150px;
    animation-delay: -3s;
  }
`;

const HeroContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.spacing.xxl};
  align-items: center;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr 1fr;
  }
`;

const HeroContent = styled.div`
  animation: ${fadeInUp} 0.8s ease-out;
`;

const HeroSubtitle = styled.span`
  display: inline-block;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 3px;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const HeroTitle = styled.h1`
  font-size: 2.5rem;
  line-height: 1.2;
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: 3.5rem;
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    font-size: 4rem;
  }
`;

const HeroHighlight = styled.span`
  color: ${({ theme }) => theme.colors.primary};
`;

const HeroDescription = styled.p`
  font-size: 1.125rem;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  max-width: 500px;
  line-height: 1.8;
`;

const HeroButtons = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};

  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    flex-direction: row;
  }
`;

const ButtonLink = styled(Link)<{ $variant?: 'primary' | 'outline' }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.xl};
  font-size: 1.125rem;
  font-weight: 500;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  transition: all ${({ theme }) => theme.transitions.fast};
  text-decoration: none;

  ${({ $variant, theme }) =>
    $variant === 'outline'
      ? css`
          background-color: transparent;
          color: ${theme.colors.primary};
          border: 2px solid ${theme.colors.primary};

          &:hover {
            background-color: ${theme.colors.primary};
            color: white;
          }
        `
      : css`
          background-color: ${theme.colors.primary};
          color: white;
          border: 2px solid ${theme.colors.primary};

          &:hover {
            background-color: ${theme.colors.primaryDark};
            border-color: ${theme.colors.primaryDark};
          }
        `}
`;

const HeroImageWrapper = styled.div`
  position: relative;
  display: none;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    display: block;
  }
`;

const HeroImagePlaceholder = styled.div`
  width: 100%;
  aspect-ratio: 4/5;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.primary}30,
    ${({ theme }) => theme.colors.primaryLight}50
  );
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  animation: ${fadeInUp} 0.8s ease-out 0.2s backwards;
`;

const ServicesSection = styled.section`
  padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.lg};
  background-color: ${({ theme }) => theme.colors.backgroundAlt};

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 80px ${({ theme }) => theme.spacing.xl};
  }
`;

const SectionContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
`;

const SectionSubtitle = styled.span`
  display: inline-block;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 3px;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: ${({ theme }) => theme.spacing.md};

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: 2.5rem;
  }
`;

const SectionDescription = styled.p`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 600px;
  margin: 0 auto;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.spacing.lg};

  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const ServiceCard = styled.article`
  background-color: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.xl};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  text-align: center;
  transition: all ${({ theme }) => theme.transitions.normal};
  border: 1px solid ${({ theme }) => theme.colors.border};

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 40px ${({ theme }) => theme.colors.shadow};
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const ServiceIcon = styled.div`
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.primary},
    ${({ theme }) => theme.colors.primaryLight}
  );
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto ${({ theme }) => theme.spacing.lg};
  font-size: 1.75rem;
`;

const ServiceTitle = styled.h3`
  font-size: 1.25rem;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const ServiceDescription = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.9rem;
  line-height: 1.6;
`;

const ServicePrice = styled.p`
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 600;
  margin-top: ${({ theme }) => theme.spacing.md};
  font-size: 1.1rem;
`;

const TestimonialsSection = styled.section`
  padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.lg};

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 80px ${({ theme }) => theme.spacing.xl};
  }
`;

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.spacing.lg};

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const TestimonialCard = styled.article`
  background-color: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.xl};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  position: relative;
`;

const QuoteMark = styled.span`
  position: absolute;
  top: ${({ theme }) => theme.spacing.md};
  left: ${({ theme }) => theme.spacing.lg};
  font-size: 4rem;
  font-family: Georgia, serif;
  color: ${({ theme }) => theme.colors.primary}30;
  line-height: 1;
`;

const TestimonialText = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 1rem;
  line-height: 1.8;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  position: relative;
  z-index: 1;
`;

const TestimonialAuthor = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
`;

const AuthorAvatar = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.primary},
    ${({ theme }) => theme.colors.primaryLight}
  );
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: white;
`;

const AuthorInfo = styled.div``;

const AuthorName = styled.h4`
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 2px;
`;

const AuthorRole = styled.p`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Stars = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  font-size: 1rem;
`;

const CTASection = styled.section`
  padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.lg};
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.primary},
    ${({ theme }) => theme.colors.primaryDark}
  );
  text-align: center;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 80px ${({ theme }) => theme.spacing.xl};
  }
`;

const CTAContainer = styled.div`
  max-width: 700px;
  margin: 0 auto;
`;

const CTATitle = styled.h2`
  font-size: 2rem;
  color: white;
  margin-bottom: ${({ theme }) => theme.spacing.md};

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: 2.5rem;
  }
`;

const CTADescription = styled.p`
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const CTAButton = styled(Link)`
  display: inline-block;
  background-color: white;
  color: ${({ theme }) => theme.colors.primary};
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.xl};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-weight: 600;
  font-size: 1rem;
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  }
`;

const services = [
  {
    icon: '✂️',
    title: 'Hair Styling',
    description: 'Expert cuts, coloring, and styling for all hair types.',
    price: 'From $45',
  },
  {
    icon: '💄',
    title: 'Makeup',
    description: 'Professional makeup for any occasion, from natural to glam.',
    price: 'From $65',
  },
  {
    icon: '💅',
    title: 'Nail Art',
    description: 'Manicures, pedicures, and artistic nail designs.',
    price: 'From $35',
  },
  {
    icon: '🧖',
    title: 'Spa & Wellness',
    description: 'Relaxing facials, massages, and body treatments.',
    price: 'From $80',
  },
];

const testimonials = [
  {
    text: "Absolutely love Glow Studio! The team is incredibly talented and always makes me feel pampered. My hair has never looked better!",
    name: 'Sarah Johnson',
    role: 'Regular Client',
    initials: 'SJ',
    rating: 5,
  },
  {
    text: "The best beauty experience I've ever had. Professional, friendly, and the results speak for themselves. Highly recommend!",
    name: 'Emily Chen',
    role: 'Bride',
    initials: 'EC',
    rating: 5,
  },
  {
    text: 'Found my go-to place for all beauty needs. The spa treatments are divine and the nail art is always on point!',
    name: 'Michelle Davis',
    role: 'VIP Member',
    initials: 'MD',
    rating: 5,
  },
];

export default function Home() {
  return (
    <main>
      <HeroSection>
        <HeroBackground>
          <HeroDecoration />
          <HeroDecoration />
        </HeroBackground>
        <HeroContainer>
          <HeroContent>
            <HeroSubtitle>Welcome to Glow Studio</HeroSubtitle>
            <HeroTitle>
              Discover Your <HeroHighlight>Natural Beauty</HeroHighlight>
            </HeroTitle>
            <HeroDescription>
              Experience premium beauty services tailored just for you. Our expert team
              combines artistry with care to help you look and feel your absolute best.
            </HeroDescription>
            <HeroButtons>
              <ButtonLink href="/contact">
                Book Appointment
              </ButtonLink>
              <ButtonLink href="/gallery" $variant="outline">
                View Gallery
              </ButtonLink>
            </HeroButtons>
          </HeroContent>
          <HeroImageWrapper>
            <HeroImagePlaceholder>💇‍♀️</HeroImagePlaceholder>
          </HeroImageWrapper>
        </HeroContainer>
      </HeroSection>

      <ServicesSection>
        <SectionContainer>
          <SectionHeader>
            <SectionSubtitle>Our Services</SectionSubtitle>
            <SectionTitle>What We Offer</SectionTitle>
            <SectionDescription>
              Discover our range of premium beauty services designed to enhance your
              natural beauty and leave you feeling refreshed.
            </SectionDescription>
          </SectionHeader>
          <ServicesGrid>
            {services.map((service, index) => (
              <ServiceCard key={index}>
                <ServiceIcon>{service.icon}</ServiceIcon>
                <ServiceTitle>{service.title}</ServiceTitle>
                <ServiceDescription>{service.description}</ServiceDescription>
                <ServicePrice>{service.price}</ServicePrice>
              </ServiceCard>
            ))}
          </ServicesGrid>
        </SectionContainer>
      </ServicesSection>

      <TestimonialsSection>
        <SectionContainer>
          <SectionHeader>
            <SectionSubtitle>Testimonials</SectionSubtitle>
            <SectionTitle>What Our Clients Say</SectionTitle>
            <SectionDescription>
              Don&apos;t just take our word for it - hear from our satisfied clients.
            </SectionDescription>
          </SectionHeader>
          <TestimonialsGrid>
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index}>
                <QuoteMark>&ldquo;</QuoteMark>
                <Stars>{'★'.repeat(testimonial.rating)}</Stars>
                <TestimonialText>{testimonial.text}</TestimonialText>
                <TestimonialAuthor>
                  <AuthorAvatar>{testimonial.initials}</AuthorAvatar>
                  <AuthorInfo>
                    <AuthorName>{testimonial.name}</AuthorName>
                    <AuthorRole>{testimonial.role}</AuthorRole>
                  </AuthorInfo>
                </TestimonialAuthor>
              </TestimonialCard>
            ))}
          </TestimonialsGrid>
        </SectionContainer>
      </TestimonialsSection>

      <CTASection>
        <CTAContainer>
          <CTATitle>Ready to Glow?</CTATitle>
          <CTADescription>
            Book your appointment today and let us help you discover your most beautiful
            self. First-time clients receive 20% off their first service!
          </CTADescription>
          <CTAButton href="/contact">Get Started</CTAButton>
        </CTAContainer>
      </CTASection>
    </main>
  );
}
