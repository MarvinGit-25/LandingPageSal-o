import React from 'react';
import { Scissors, Sparkles, Brush, Flower2 } from 'lucide-react';
import './Services.css';

const servicesData = [
    {
        icon: <Scissors size={32} />,
        title: 'Cabelos',
        description: 'Cortes modernos, colorimetria, mechas e tratamentos reconstrutores para fios perfeitamente saudáveis.'
    },
    {
        icon: <Sparkles size={32} />,
        title: 'Unhas',
        description: 'Manicure e pedicure tradicional, unhas em gel, blindagem e nail art sofisticada.'
    },
    {
        icon: <Brush size={32} />,
        title: 'Maquiagem',
        description: 'Maquiagem social, para noivas e eventos especiais, realçando seus traços naturais com produtos de luxo.'
    },
    {
        icon: <Flower2 size={32} />,
        title: 'Spa & Estética',
        description: 'Limpeza de pele, massagens relaxantes, drenagem linfática e design de sobrancelhas personalizado.'
    }
];

const Services = () => {
    return (
        <section id="services" className="section section-bg-alt services">
            <div className="container text-center">
                <h2 className="section-title">Nossos Serviços</h2>
                <p className="section-subtitle">
                    Descubra uma gama completa de tratamentos estéticos e capilares desenvolvidos para ressaltar a sua melhor versão.
                </p>

                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <div
                            key={index}
                            className={`service-card animate-fade-up`}
                            style={{ animationDelay: `${(index + 1) * 150}ms` }}
                        >
                            <div className="service-icon">
                                {service.icon}
                            </div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-description">{service.description}</p>
                            <a href="#contact" className="service-link">Saber mais &rarr;</a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
