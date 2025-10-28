import React from "react";
import "./Entrar.css"; 
import { useState } from 'react';
// import { StyleSheet, View } from 'react-native';
// import { Button, TextInput } from 'react-native-paper';
import { auth } from '../firebaseConfig';
import { signInWithEmailAndPassword } from "firebase/auth";

const Entrar = () => {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')

  const handleLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, senha);
      // Signed up 
      const user = userCredential.user;
      console.log(user);
    } catch (error) {
      const errorCode = error.code;
      const errorMessage = error.message;
      console.error(errorCode);
      console.error(errorMessage);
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

          <h2>Login</h2>

          <form>
            <input type="email" placeholder="Email" valor={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" placeholder="Senha" valor={senha} onChange={(e) => setSenha(e.target.value)} required />

            <button  onClick={handleLogin} type="submit">Entrar</button>
          </form>

          <p className="login-link">
           <a href="#"> Esqueçeu a senha? </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Entrar;
