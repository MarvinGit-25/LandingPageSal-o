import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container nav-container">
                <a href="#" className="nav-logo" onClick={closeMobileMenu}>
                    Belle<span>Salon</span>
                </a>

                <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
                    <a href="#home" onClick={closeMobileMenu}>Início</a>
                    <a href="#services" onClick={closeMobileMenu}>Serviços</a>
                    <a href="#about" onClick={closeMobileMenu}>Sobre Nós</a>
                    <a href="#testimonials" onClick={closeMobileMenu}>Depoimentos</a>
                    <a href="#contact" className="btn btn-primary nav-btn" onClick={closeMobileMenu}>Agendar Agora</a>
                </div>

                <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
