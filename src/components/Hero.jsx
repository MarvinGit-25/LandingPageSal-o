import React from 'react';
import { Calendar } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-overlay"></div>
            <div className="container hero-container">
                <div className="hero-content animate-fade-up">
                    <h1 className="hero-title">
                        Realce sua <span>Beleza Única</span>
                    </h1>
                    <p className="hero-subtitle">
                        Experimente um atendimento premium em nosso salão de beleza. Oferecemos serviços exclusivos para cabelos, unhas e estética.
                    </p>
                    <div className="hero-buttons">
                        <a href="#contact" className="btn btn-primary">
                            <Calendar size={20} />
                            Agendar Horário
                        </a>
                        <a href="#services" className="btn btn-outline hero-btn-outline">
                            Ver Serviços
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
