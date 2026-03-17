import React from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

const testimonialsData = [
    {
        name: 'Ana Cláudia Mendes',
        text: 'Amei o resultado do meu cabelo! Profissionais atenciosos e um ambiente super relaxante. Recomendo de olhos fechados.',
        service: 'Mechas & Corte'
    },
    {
        name: 'Juliana Costa',
        text: 'Fiz limpeza de pele e massagem, saí de lá me sentindo nas nuvens. O atendimento é impecável e o espaço é maravilhoso.',
        service: 'Spa & Estética'
    },
    {
        name: 'Marina Silva',
        text: 'Melhor design de sobrancelhas e unhas de gel que já fiz na vida. A durabilidade é incrível e o acabamento perfeito.',
        service: 'Unhas & Sobrancelhas'
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="section testimonials">
            <div className="container text-center">
                <h2 className="section-title">O Que Dizem Nossas Clientes</h2>
                <p className="section-subtitle">
                    A satisfação e o sorriso de quem confia em nosso trabalho é a nossa maior recompensa.
                </p>

                <div className="testimonials-grid">
                    {testimonialsData.map((review, index) => (
                        <div
                            key={index}
                            className={`testimonial-card animate-fade-up`}
                            style={{ animationDelay: `${(index + 1) * 200}ms` }}
                        >
                            <div className="stars">
                                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                            </div>
                            <p className="testimonial-text">"{review.text}"</p>
                            <div className="testimonial-author">
                                <h4>{review.name}</h4>
                                <span>{review.service}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
