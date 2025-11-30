'use client';

import React, { useState, useEffect } from 'react';
import styled, { css } from 'styled-components';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';

const Nav = styled.nav<{ $scrolled: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  transition: all ${({ theme }) => theme.transitions.normal};
  background-color: ${({ theme, $scrolled }) =>
    $scrolled ? theme.colors.surface : 'transparent'};
  box-shadow: ${({ theme, $scrolled }) =>
    $scrolled ? `0 2px 20px ${theme.colors.shadow}` : 'none'};
  backdrop-filter: ${({ $scrolled }) => ($scrolled ? 'blur(10px)' : 'none')};
`;

const NavContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.xl};
  }
`;

const Logo = styled(Link)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  letter-spacing: 1px;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: 1.75rem;
  }
`;

const NavLinks = styled.ul<{ $isOpen: boolean }>`
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  width: 280px;
  background-color: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.xl};
  gap: ${({ theme }) => theme.spacing.lg};
  transform: translateX(${({ $isOpen }) => ($isOpen ? '0' : '100%')});
  transition: transform ${({ theme }) => theme.transitions.normal};
  box-shadow: ${({ theme }) => `-4px 0 20px ${theme.colors.shadow}`};
  z-index: 1001;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    position: static;
    flex-direction: row;
    height: auto;
    width: auto;
    background-color: transparent;
    padding: 0;
    transform: none;
    box-shadow: none;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.xl};
  }
`;

const NavLinkItem = styled.li``;

interface NavLinkProps {
  $isActive: boolean;
}

const NavLink = styled(Link)<NavLinkProps>`
  font-size: 1rem;
  font-weight: 500;
  color: ${({ theme, $isActive }) =>
    $isActive ? theme.colors.primary : theme.colors.text};
  position: relative;
  padding: ${({ theme }) => theme.spacing.sm} 0;
  display: block;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: ${({ $isActive }) => ($isActive ? '100%' : '0')};
    height: 2px;
    background-color: ${({ theme }) => theme.colors.primary};
    transition: width ${({ theme }) => theme.transitions.normal};
  }

  &:hover {
    color: ${({ theme }) => theme.colors.primary};

    &::after {
      width: 100%;
    }
  }
`;

const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
`;

const MobileMenuButton = styled.button`
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  width: 28px;
  height: 24px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 1002;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    display: none;
  }
`;

const MenuBar = styled.span<{ $isOpen: boolean; $position: 'top' | 'middle' | 'bottom' }>`
  width: 100%;
  height: 3px;
  background-color: ${({ theme }) => theme.colors.text};
  border-radius: 2px;
  transition: all ${({ theme }) => theme.transitions.normal};

  ${({ $isOpen, $position }) => {
    if ($isOpen) {
      switch ($position) {
        case 'top':
          return css`
            transform: rotate(45deg) translate(6px, 6px);
          `;
        case 'middle':
          return css`
            opacity: 0;
          `;
        case 'bottom':
          return css`
            transform: rotate(-45deg) translate(6px, -6px);
          `;
      }
    }
    return '';
  }}
`;

const Overlay = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  visibility: ${({ $isOpen }) => ($isOpen ? 'visible' : 'hidden')};
  transition: all ${({ theme }) => theme.transitions.normal};
  z-index: 1000;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    display: none;
  }
`;

const ThemeToggleWrapper = styled.div`
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    margin-top: ${({ theme }) => theme.spacing.lg};
    padding-top: ${({ theme }) => theme.spacing.lg};
    border-top: 1px solid ${({ theme }) => theme.colors.border};
  }
`;

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <Nav $scrolled={scrolled}>
      <NavContainer>
        <Logo href="/">Glow Studio</Logo>

        <Overlay $isOpen={isOpen} onClick={() => setIsOpen(false)} />

        <NavLinks $isOpen={isOpen}>
          {navItems.map((item) => (
            <NavLinkItem key={item.href}>
              <NavLink href={item.href} $isActive={pathname === item.href}>
                {item.label}
              </NavLink>
            </NavLinkItem>
          ))}
          <ThemeToggleWrapper className="mobile-only">
            <ThemeToggle />
          </ThemeToggleWrapper>
        </NavLinks>

        <NavActions>
          <div className="desktop-only">
            <ThemeToggle />
          </div>
          <MobileMenuButton
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            <MenuBar $isOpen={isOpen} $position="top" />
            <MenuBar $isOpen={isOpen} $position="middle" />
            <MenuBar $isOpen={isOpen} $position="bottom" />
          </MobileMenuButton>
        </NavActions>
      </NavContainer>
    </Nav>
  );
}
