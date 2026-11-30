import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { FaEnvelope, FaWhatsapp, FaLinkedin, FaGithub } from 'react-icons/fa';
import { perfil, textos } from '../data/content.js';

// Chaves do EmailJS, lidas do arquivo .env.local (ou do painel da Vercel)
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const formularioVazio = { nome: '', email: '', mensagem: '' };

export default function Contact({ idioma }) {
  const t = textos[idioma];
  const [form, setForm] = useState(formularioVazio);
  const [erros, setErros] = useState({});
  const [aviso, setAviso] = useState('');
  const [enviando, setEnviando] = useState(false);

  function atualizarCampo(evento) {
    setForm({ ...form, [evento.target.name]: evento.target.value });
  }

  function validar() {
    const novosErros = {};
    if (form.nome.trim() === '') novosErros.nome = t.erroNome;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) novosErros.email = t.erroEmail;
    if (form.mensagem.trim().length < 10) novosErros.mensagem = t.erroMensagem;
    return novosErros;
  }

  async function enviar(evento) {
    evento.preventDefault(); // impede a página de recarregar

    const novosErros = validar();
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setAviso(t.naoConfigurado);
      return;
    }

    setEnviando(true);
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { from_name: form.nome, from_email: form.email, reply_to: form.email, message: form.mensagem },
        { publicKey: PUBLIC_KEY }
      );
      setAviso(t.sucesso);
      setForm(formularioVazio);
    } catch {
      setAviso(t.falha);
    }
    setEnviando(false);
  }

  return (
    <section id="contato" className="secao secao-cinza">
      <div className="container">
        <h2>{t.menu.contato}</h2>
        <p className="descricao-secao">{t.contatoSub}</p>

        <div className="contato">
          <div>
            <div className="icones">
              <a href={`mailto:${perfil.email}`} aria-label="E-mail">
                <FaEnvelope />
              </a>
              <a href={perfil.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <FaWhatsapp />
              </a>
              <a href={perfil.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href={perfil.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <FaGithub />
              </a>
            </div>
            <p>{perfil.email}</p>
            <p>{perfil.telefone}</p>
          </div>

          <form className="card formulario" onSubmit={enviar} noValidate>
            <label htmlFor="nome">{t.nome}</label>
            <input id="nome" name="nome" value={form.nome} onChange={atualizarCampo} />
            {erros.nome && <span className="erro">{erros.nome}</span>}

            <label htmlFor="email">{t.email}</label>
            <input id="email" name="email" type="email" value={form.email} onChange={atualizarCampo} />
            {erros.email && <span className="erro">{erros.email}</span>}

            <label htmlFor="mensagem">{t.mensagem}</label>
            <textarea id="mensagem" name="mensagem" rows="5" value={form.mensagem} onChange={atualizarCampo} />
            {erros.mensagem && <span className="erro">{erros.mensagem}</span>}

            <button className="botao" type="submit" disabled={enviando}>
              {enviando ? t.enviando : t.enviar}
            </button>

            {aviso && <p className="aviso">{aviso}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
