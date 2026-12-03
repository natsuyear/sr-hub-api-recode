import "./Sobre.css";
import { Brain, Heart, PenTool, CodeXml, Quote } from "lucide-react";
import meninas from "../assets/meninas.png";
import mae from "../assets/mae2.png";
import gema from "../assets/logo-gema.png";

function Sobre() {
  const trajetoria = [
    { icone: <Brain size={32} />, titulo: "Psicologia", texto: "Uninove" },
    { icone: <Heart size={32} />, titulo: "Maternidade", texto: "Safira e Ruby" },
    { icone: <PenTool size={32} />, titulo: "UX Design", texto: "Alura e Coursera" },
    { icone: <CodeXml size={32} />, titulo: "Full-Stack", texto: "Recode" },
  ];

  return (
    <div className="sobre">
      <section className="sobre-faixa sobre-creme">
        <div className="sobre-container sobre-hero">
          <div>
            <span className="sobre-selo">SOBRE</span>
            <h1 className="sobre-titulo">Por que SR?</h1>
            <p className="sobre-texto">
              SR é de Safira e Ruby, minhas filhas. Foi por elas que eu comecei a buscar trabalho e estudo que coubessem na rotina de mãe.
            </p>
          </div>
          <div className="sobre-meninas">
            <img src={meninas} alt="Safira segurando uma safira e Ruby segurando um rubi" />
            <div className="nomes">
              <span>Safira</span>
              <span>Ruby</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sobre-faixa sobre-branca">
        <div className="sobre-container">
          <h2 className="sobre-subtitulo">Minha trajetória</h2>
          <div className="trajetoria">
            <div className="etapas">
              {trajetoria.map((etapa) => (
                <div className="etapa" key={etapa.titulo}>
                  <span className="etapa-icone">{etapa.icone}</span>
                  <strong>{etapa.titulo}</strong>
                  <small>{etapa.texto}</small>
                </div>
              ))}
            </div>
            <div className="sobre-mae">
              <img src={mae} alt="Nathália trabalhando no notebook" />
            </div>
          </div>
        </div>
      </section>

      <section className="sobre-faixa sobre-creme">
        <div className="sobre-container">
          <div className="missao">
            <Quote className="aspas aspas-abre" size={56} fill="currentColor" />
            <h2>Minha missão</h2>
            <p className="missao-texto">
              Quero unir tecnologia, psicologia e arte para abrir caminhos para outras mães.
            </p>
            <p className="missao-autora">
              — <strong>Nathália</strong>, criadora do SR Hub
            </p>
            <Quote className="aspas aspas-fecha" size={56} fill="currentColor" />
            <img src={gema} alt="" className="missao-gema gema-topo" />
            <img src={gema} alt="" className="missao-gema gema-baixo" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Sobre;