import { perfil, sobre, habilidades, textos } from '../data/content.js';

export default function About({ idioma }) {
  const t = textos[idioma];
  const s = sobre[idioma];

  return (
    <section id="sobre" className="secao">
      <div className="container sobre">
        <img className="foto" src={perfil.foto} alt={`Foto de ${perfil.nome}`} />

        <div>
          <p className="cidade">{perfil.cidade}</p>
          <h1>{perfil.nome}</h1>
          <h2 className="subtitulo">{s.titulo}</h2>

          {s.texto.map((paragrafo) => (
            <p key={paragrafo}>{paragrafo}</p>
          ))}

          <h3>{t.habilidades}</h3>
          <ul className="tags">
            {habilidades.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          <a className="botao" href={perfil.curriculo} download>
            {t.baixarCv}
          </a>
        </div>
      </div>
    </section>
  );
}
