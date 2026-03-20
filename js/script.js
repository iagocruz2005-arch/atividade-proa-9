"use strict";

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const email = document.getElementById("email").value;
  
  // Feedback moderno de sucesso
  console.log(`Tentativa de login: ${email}`);
  alert("Login realizado com sucesso! Redirecionando...");
});