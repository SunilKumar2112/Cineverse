import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { BiSearch, BiMenu, BiX } from 'react-icons/bi';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './PrimaryNavigation.module.css';
import { GlobalSearchBar as QuickSearch } from './GlobalSearchBar';

export const PrimaryNavigation: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [searchKey, setSearchKey] = useState(0);
    const [highlightStyle, setHighlightStyle] = useState({ left: 0, width: 0, opacity: 0 });
    const navRef = useRef<HTMLDivElement>(null);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMobileMenuOpen]);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location.pathname]);

    // Calculate the position of the active sliding pill
    useEffect(() => {
        // A tiny timeout ensures fonts/layout have rendered before calculation
        setTimeout(() => {
            if (navRef.current) {
                const activeLink = navRef.current.querySelector(`.${styles.activeLink}`) as HTMLElement;
                if (activeLink) {
                    setHighlightStyle({
                        left: activeLink.offsetLeft,
                        width: activeLink.offsetWidth,
                        opacity: 1,
                    });
                }
            }
        }, 50);
    }, [location.pathname]);

    // Utility to add the active class specifically for our CSS modules
    const getLinkClass = ({ isActive }: { isActive: boolean }) =>
        `${styles.link} ${isActive ? styles.activeLink : ''}`;

    return (
        <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''} relative`}>
            <div className={styles.brand}>
                <span className={styles.logo}>CINEVERSE</span>
            </div>

            {/* The ref is here to measure child elements */}
            <div className={styles.linksContainer} ref={navRef}>
                {/* The sliding animated box */}
                <div
                    className={styles.highlightPill}
                    style={{
                        transform: `translateX(${highlightStyle.left}px)`,
                        width: `${highlightStyle.width}px`,
                        opacity: highlightStyle.opacity
                    }}
                />

                <NavLink to="/" className={getLinkClass}>
                    Home
                </NavLink>
                <NavLink to="/movies" className={getLinkClass}>
                    Cinema
                </NavLink>
                <NavLink to="/tv" className={getLinkClass}>
                    Series
                </NavLink>
                <NavLink to="/kids" className={getLinkClass}>
                    Family
                </NavLink>
            </div>

            <div className={styles.actions}>
                <button
                    className={styles.iconButton}
                    aria-label="Search"
                    onClick={() => {
                        setSearchKey(prev => prev + 1);
                        setIsSearchOpen(true);
                    }}
                >
                    <BiSearch />
                </button>
                <button
                    className={styles.menuButton}
                    aria-label="Menu"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <BiX /> : <BiMenu />}
                </button>
            </div>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className={styles.mobileMenu}
                    >
                        <NavLink to="/" className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}>
                            Home
                        </NavLink>
                        <NavLink to="/movies" className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}>
                            Cinema
                        </NavLink>
                        <NavLink to="/tv" className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}>
                            Series
                        </NavLink>
                        <NavLink to="/kids" className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}>
                            Family
                        </NavLink>
                    </motion.div>
                )}
            </AnimatePresence>

            <QuickSearch
                key={searchKey}
                isOpen={isSearchOpen}
                onClose={() => setIsSearchOpen(false)}
            />
        </nav>
    );
};
