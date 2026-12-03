import "./Home.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  GraduationCap,
  Heart,
  CircleUserRound,
  Search,
  ClipboardList,
  SquareArrowOutUpRight,
  Building2,
  ShieldCheck,
} from "lucide-react";
import api from "../services/api";
import heroImg from "../assets/mae_meninas.png";
import gema from "../assets/logo-gema.png";

function Home() {
  const [vagas, setVagas] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [busca, setBusca] = useState("");
  const [filtros, setFiltros] = useState([]);
  const [favoritos, setFavoritos] = useState([]);

  useEffect(() => {
    api.get("/vagas").then((response) => setVagas(response.data));
    api.get("/cursos").then((response) => setCursos(response.data));
  }, []);

  function alternarFiltro(filtro) {
    if (filtros.includes(filtro)) {
      setFiltros(filtros.filter((f) => f !== filtro));
    } else {
      setFiltros([...filtros, filtro]);
    }
  }

  function alternarFavorito(id) {
    if (favoritos.includes(id)) {
      setFavoritos(favoritos.filter((f) => f !== id));
    } else {
      setFavoritos([...favoritos, id]);
    }
  }

  function primeiraMaiuscula(texto) {
    if (!texto) return null;
    return texto.charAt(0).toUpperCase() + texto.slice(1);
  }

  const itens = [
    ...vagas.map((vaga) => ({
      id: "vaga-" + vaga.id,
      titulo: vaga.titulo,
      subtitulo: vaga.empresa,
      link: "/vagas",
      remoto: (vaga.modalidade || "").toLowerCase() === "remoto",
      flexivel: vaga.horarioFlexivel,
      gratuito: false,
      tags: [
        primeiraMaiuscula(vaga.modalidade),
        vaga.cargaHorariaSemanal ? vaga.cargaHorariaSemanal + "h/semana" : null,
        vaga.horarioFlexivel ? "Horário flexível" : null,
      ],
    })),
    ...cursos.map((curso) => ({
      id: "curso-" + curso.id,
      titulo: curso.titulo,
      subtitulo: curso.area,
      link: "/cursos",
      remoto: true,
      flexivel: curso.noProprioRitmo,
      gratuito: curso.gratuito,
      tags: [
        "Remoto",
        curso.cargaHoraria ? curso.cargaHoraria + "h" : null,
        curso.noProprioRitmo ? "No seu ritmo" : null,
      ],
    })),
  ];

  const selecionados = itens
    .filter((item) => (item.titulo || "").toLowerCase().includes(busca.toLowerCase()))
    .filter((item) => !filtros.includes("remoto") || item.remoto)
    .filter((item) => !filtros.includes("flexivel") || item.flexivel)
    .filter((item) => !filtros.includes("gratuito") || item.gratuito)
    .slice(0, 3);

  const vagasFlexiveis = vagas.filter((vaga) => vaga.horarioFlexivel).length;
  const cursosNoRitmo = cursos.filter((curso) => curso.noProprioRitmo).length;

  return (
    <div className="home">
      <section className="hero-faixa">
        <div className="container hero">
          <div>
            <h1 className="hero-titulo">Seu talento é uma joia.</h1>
            <p className="hero-texto">
              Vagas remotas e cursos no seu ritmo, pensados para quem cuida de crianças.
            </p>

            <form className="busca" onSubmit={(e) => e.preventDefault()}>
              <input
                placeholder="Buscar vaga ou curso..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
              />
              <button type="submit">Buscar</button>
            </form>

            <div className="chips">
              <button type="button" className={filtros.includes("remoto") ? "chip ativo" : "chip"} onClick={() => alternarFiltro("remoto")}>Remoto</button>
              <button type="button" className={filtros.includes("flexivel") ? "chip ativo" : "chip"} onClick={() => alternarFiltro("flexivel")}>Horário flexível</button>
              <button type="button" className={filtros.includes("gratuito") ? "chip ativo" : "chip"} onClick={() => alternarFiltro("gratuito")}>Gratuito</button>
            </div>

            <div className="atalhos">
              <Link to="/vagas" className="atalho atalho-safira">
                <Briefcase size={40} />
                <span>
                  <strong>Vagas</strong>
                  <small>{vagasFlexiveis} {vagasFlexiveis === 1 ? "vaga flexível" : "vagas flexíveis"}</small>
                </span>
              </Link>
              <Link to="/cursos" className="atalho atalho-rubi">
                <GraduationCap size={40} />
                <span>
                  <strong>Cursos</strong>
                  <small>{cursosNoRitmo} {cursosNoRitmo === 1 ? "curso" : "cursos"} no seu ritmo</small>
                </span>
              </Link>
            </div>
          </div>

          <img src={heroImg} alt="Mãe trabalhando no notebook ao lado das duas filhas desenhando" className="hero-imagem" />
        </div>
      </section>

      <section className="faixa-branca">
        <div className="container">
          <h2 className="secao-titulo">Selecionadas para você</h2>
          <div className="selecionadas">
            {selecionados.map((item) => (
              <div className="card-selecionada" key={item.id}>
                <button
                  type="button"
                  className="coracao"
                  onClick={() => alternarFavorito(item.id)}
                  aria-label="Salvar"
                >
                  <Heart size={22} fill={favoritos.includes(item.id) ? "currentColor" : "none"} />
                </button>
                <Link to={item.link} className="card-link">
                  <h3>{item.titulo}</h3>
                  <p>{item.subtitulo}</p>
                </Link>
                <div className="tags">
                  {item.tags.filter((tag) => tag).map((tag) => (
                    <span className="tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
            {selecionados.length === 0 && <p>Nada encontrado com esses filtros.</p>}
          </div>
        </div>
      </section>

      <section className="faixa-areia">
        <div className="container passos-linha">
          <Link to="/usuarios"><CircleUserRound size={34} /> 1. Crie seu perfil</Link>
          <Link to="/vagas"><Search size={34} /> 2. Encontre oportunidades</Link>
          <Link to="/candidaturas"><ClipboardList size={34} /> 3. Acompanhe suas candidaturas</Link>
        </div>
      </section>

      <section className="faixa faixa-creme">
        <div className="container centro">
          <span className="selo">COMO FUNCIONA</span>
          <h2 className="secao-titulo-grande">Uma curadoria feita para a sua rotina</h2>
          <p className="secao-texto">
            A gente seleciona cursos e vagas que cabem na vida de quem cuida de crianças.
          </p>
          <div className="beneficios">
            <div className="beneficio">
              <span className="beneficio-icone icone-safira"><Search size={40} /></span>
              <h3>Nós selecionamos</h3>
              <p>Cada curso e vaga é revisado antes de aparecer aqui.</p>
            </div>
            <div className="beneficio">
              <span className="beneficio-icone icone-rubi"><Heart size={40} fill="white" /></span>
              <h3>Pensado para mães</h3>
              <p>Remoto, flexível ou no seu ritmo.</p>
            </div>
            <div className="beneficio">
              <span className="beneficio-icone icone-safira"><SquareArrowOutUpRight size={38} /></span>
              <h3>Direto na fonte</h3>
              <p>Você se inscreve no site oficial do programa.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="faixa faixa-branca" id="parceiros">
        <div className="container parceiros">
          <div>
            <h2 className="secao-titulo-grande esquerda">Nossos parceiros</h2>
            <p className="parceiros-texto">
              Instituições parceiras levam você direto para o programa de curso ou para a vaga, sem intermediários.
            </p>
            <button type="button" className="botao-contorno" onClick={() => alert("Em breve: lista de parceiros.")}>
              Ver parceiros
            </button>
          </div>
          <div className="parceiros-grade">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((numero) => (
              <div className="parceiro" key={numero}>
                {(numero === 5 || numero === 7 || numero === 8) && (
                  <span className="verificado"><ShieldCheck size={12} /> Parceiro verificado</span>
                )}
                <Building2 size={34} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="faixa faixa-creme" id="contato">
        <div className="container">
          <div className="seja-parceira">
            <h2>Sua organização tem cursos ou vagas para mães?</h2>
            <button type="button" className="botao-branco" onClick={() => alert("Em breve: área de parceiras.")}>Seja parceira</button>
            <img src={gema} alt="" className="seja-parceira-gema" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;