import React, { useEffect, useState } from 'react';
import './App.css';


function App() {
  // Estado para armazenar os valores dos campos
  const [formData, setFormData] = useState({
    nome: '',
    idade: '',
    telefone: '',
    instagram: '',
    github: '',
    pensamento: '',
    probleminha: '',
    ultimaSerie: '',
    ultimoJogo: '',
    musica: '',
    genero: '',
    habilidade: '',
    poder: '',
    time: ''
  });

  // Função para atualizar os dados do formulário
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value
    }));
  };

  // Função de manipulação ao enviar o formulário POST
  const handleSubmit = (e) => {
    e.preventDefault()
    // enviar os dados para a API 
    fetch('api.alanleiser.com/',{
        method: 'POST',
        body:JSON.stringify()
    })
    
    console.log(formData);
    alert('Formulário enviado com sucesso!');
  };
  // Faz um GET na APi quando o app inicia 
useEffect (() => {
  fetch('api.alanleiser.com/')
  .then(response => response.json)
  .then(data => console.log(data))
})
  return (
    <div className="App">
      <h1>Formulário de Cadastro</h1>

      {/* Evia os dados para a api POST */}

      <form onSubmit={handleSubmit}>  
        <label htmlFor="nome">Nome:</label>
        <input
          type="text"
          id="nome"
          name="nome"
          placeholder="Digite seu nome"
          value={formData.nome}
          onChange={handleChange}
          required
        />
        <br /><br />

        <label htmlFor="idade">Idade:</label>
        <input
          type="number"
          id="idade"
          name="idade"
          placeholder="Digite sua idade"
          value={formData.idade}
          onChange={handleChange}
          required
        />
        <br /><br />

        <label htmlFor="telefone">Telefone:</label>
        <input
          type="tel"
          id="telefone"
          name="telefone"
          placeholder="Digite seu telefone"
          value={formData.telefone}
          onChange={handleChange}
        
        />
        <br /><br />

        <label htmlFor="instagram">Instagram:</label>
        <input
          type="text"
          id="instagram"
          name="instagram"
          placeholder="Digite seu Instagram"
          value={formData.instagram}
          onChange={handleChange}
        />
        <br /><br />

        <label htmlFor="github">GitHub:</label>
        <input
          type="text"
          id="github"
          name="github"
          placeholder="Digite seu GitHub"
          value={formData.github}
          onChange={handleChange}
        />
        <br /><br />

        <label htmlFor="pensamento">Pensamento:</label>
        <textarea
          id="pensamento"
          name="pensamento"
          placeholder="Digite seu pensamento"
          value={formData.pensamento}
          onChange={handleChange}
        />
        <br /><br />

        <label htmlFor="probleminha">Probleminha:</label>
        <textarea
          id="probleminha"
          name="probleminha"
          placeholder="Digite um probleminha"
          value={formData.probleminha}
          onChange={handleChange}
        />
        <br /><br />

        <label htmlFor="ultimaSerie">Última Série:</label>
        <input
          type="text"
          id="ultimaSerie"
          name="ultimaSerie"
          placeholder="Digite sua última série"
          value={formData.ultimaSerie}
          onChange={handleChange}
          
        />
        <br /><br />

        <label htmlFor="ultimoJogo">Último Jogo:</label>
        <input
          type="text"
          id="ultimoJogo"
          name="ultimoJogo"
          placeholder="Digite seu último jogo"
          value={formData.ultimoJogo}
          onChange={handleChange}
          
        />
        <br /><br />

        <label htmlFor="musica">Música:</label>
        <input
          type="text"
          id="musica"
          name="musica"
          placeholder="Qual sua música?"
          value={formData.musica}
          onChange={handleChange}
         
        />
        <br /><br />

        <label htmlFor="genero">Gênero:</label>
        <input
          type="text"
          id="genero"
          name="genero"
          placeholder="Qual seu gênero?"
          value={formData.genero}
          onChange={handleChange}
          
        />
        <br /><br />

        <label htmlFor="habilidade">Habilidade Especial:</label>
        <input
          type="text"
          id="habilidade"
          name="habilidade"
          placeholder="Qual sua habilidade especial?"
          value={formData.habilidade}
          onChange={handleChange}
          
        />
        <br /><br />

        <label htmlFor="poder">Poder Especial:</label>
        <input
          type="text"
          id="poder"
          name="poder"
          placeholder="Qual seu poder especial?"
          value={formData.poder}
          onChange={handleChange}
        
        />
        <br /><br />

        <label htmlFor="time">Time que Torce:</label>
        <input
          type="text"
          id="time"
          name="time"
          placeholder="Qual time você torce?"
          value={formData.time}
          onChange={handleChange}
    
        />
        <br /><br />

        <button type="submit">Enviar Informações</button>
      </form>
    </div>
  );
}

export default App;
