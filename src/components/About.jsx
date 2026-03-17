import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section about">
            <div className="container about-container">
                <div className="about-image animate-fade-in delay-200">
                    <img
                        src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1000&auto=format&fit=crop"
                        alt="Interior do salão BelleSalon"
                    />
                    <div className="about-experience">
                        <span className="years">10+</span>
                        <span className="text">Anos de Experiência</span>
                    </div>
                </div>

                <div className="about-content animate-fade-up">
                    <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 24px 0' }}>
                        Sobre o Belle<span>Salon</span>
                    </h2>
                    <p className="about-description">
                        Fundado com a paixão por realçar a beleza autêntica de cada mulher, o BelleSalon se tornou referência em estética e cuidados pessoais. Nosso espaço foi pensado meticulosamente para oferecer conforto, luxo e bem-estar.
                    </p>
                    <p className="about-description">
                        Contamos com uma equipe de profissionais altamente qualificados e em constante atualização, utilizando apenas produtos de marcas premium reconhecidas internacionalmente. Acreditamos que o autocuidado é essencial, e nossa missão é fazer você se sentir radiante, confiante e renovada a cada visita.
                    </p>

                    <ul className="about-features">
                        <li>✔ Ambiente acolhedor e luxuoso</li>
                        <li>✔ Profissionais especialistas</li>
                        <li>✔ Atendimento 100% personalizado</li>
                        <li>✔ Produtos de altíssima qualidade</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default About;
