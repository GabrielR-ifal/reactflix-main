import React from "react";
import "./CadastroNetflix.css"; 
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebaseConfig';

const CadastroNetflix = () => {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [repetirSenha, setRepetirSenha] = useState('');
    const navigate = useNavigate();

    const validarSenha = (senha1, senha2) => {
      var validada = false;
      if(senha1 !== senha2){
          window.alert('Senhas divergentes', 'As duas senhas estão com conteúdos diferentes. Para realizar o cadastro, é preciso que elas sejam iguais.');
      } else if(senha1.length < 6) {
          window.alert('Senha fraca', 'A senha deve ter no mínimo 6 caracteres.');
      } else {
          validada = true;
      }
      return validada;
    }
    const handleCadastrar = async (e) => {
      e.preventDefault();

      try {
        const validada = validarSenha(senha, repetirSenha);
          if(validada) {
              const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
              const user = userCredential.user;
              await updateProfile(user, { displayName: nome });

              console.log("Usuário criado com nome:", user.displayName);
              navigate('/');
          }
          else{}
      } catch (error) {
          console.error(error.code);
          console.error(error.message);
      }
    }
  return (
    <div className="cadastro-container">
      <div className="overlay">
        <div className="cadastro-form">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
            alt="Netflix Logo"
            className="logo"
          />

          <h2>Criar sua conta</h2>

          <form>
            <input type="text" placeholder="Nome completo"  value={nome} onChange={(e) => setNome(e.target.value)} required />
            <input type="email" placeholder="Email" value={email}  onChange={(e) => setEmail(e.target.value)}  required />
            <input type="password" placeholder="Senha" value={senha}  onChange={(e) => setSenha(e.target.value)} required />
            <input type="password" placeholder="RepetirSenha" value={repetirSenha} onChange={(e) => setRepetirSenha(e.target.value)} required />

            <button onClick={handleCadastrar} type="submit">Cadastrar</button>
          </form>

          <p className="login-link">
            Já tem uma conta? <Link to="/Entrar">Entrar</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default CadastroNetflix;
