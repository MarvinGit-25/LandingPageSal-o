import React from 'react';
import { Instagram, Facebook, MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer id="contact" className="footer">
            <div className="container footer-container">
                <div className="footer-brand">
                    <h3 className="footer-logo">Belle<span>Salon</span></h3>
                    <p className="footer-description">
                        O seu refúgio de beleza e bem-estar na cidade. Agende seu horário e descubra a nossa excelência em cada detalhe.
                    </p>
                    <div className="social-links">
                        <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                        <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                    </div>
                </div>

                <div className="footer-contact">
                    <h4 className="footer-heading">Contato</h4>
                    <ul className="contact-info">
                        <li><MapPin size={18} /> Rua da Beleza, 123 - Centro, SP</li>
                        <li><Phone size={18} /> (11) 3456-7890</li>
                        <li><Mail size={18} /> contato@bellesalon.com.br</li>
                    </ul>
                </div>

                <div className="footer-hours">
                    <h4 className="footer-heading">Horário de Funcionamento</h4>
                    <ul className="hours-info">
                        <li><span>Terça a Sexta:</span> 09:00 - 19:00</li>
                        <li><span>Sábado:</span> 08:00 - 18:00</li>
                        <li><span>Domingo e Segunda:</span> Fechado</li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container text-center">
                    <p>&copy; {new Date().getFullYear()} BelleSalon. Todos os direitos reservados.</p>
                </div>
            </div>

            {/* Floating WhatsApp Button */}
            <a href="https://wa.me/5511999999999" className="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Contato via WhatsApp">
                <MessageCircle size={30} color="#fff" />
            </a>
        </footer>
    );
};

export default Footer;
