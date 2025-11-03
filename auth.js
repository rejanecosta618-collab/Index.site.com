// Alternar telas login/cadastro
const loginDiv = document.getElementById("loginDiv");
const signupDiv = document.getElementById("signupDiv");
document.getElementById("toSignup").addEventListener("click", ()=>{
  loginDiv.style.display="none";
  signupDiv.style.display="block";
});
document.getElementById("toLogin").addEventListener("click", ()=>{
  signupDiv.style.display="none";
  loginDiv.style.display="block";
});

// Gerar username anônimo
document.getElementById("generateAnonUsername").addEventListener("click", ()=>{
  const username = `username${Math.floor(1000 + Math.random()*9000)}`;
  document.getElementById("signupUsername").value = username;
});

// Cadastro funcional
document.getElementById("signupBtn").addEventListener("click", ()=>{
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();
  const username = document.getElementById("signupUsername").value.trim();

  if(!name || !email || !password || !username){ alert("Preencha todos os campos!"); return; }

  let users = JSON.parse(localStorage.getItem("users") || "[]");
  if(users.some(u=>u.email===email)){
    alert("Email já cadastrado!"); 
    return; 
  }

  const newUser = {name,email,password,username,avatar:"https://i.pravatar.cc/100?u="+username,posts:[]};
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
  
  alert("Cadastro realizado! Faça login agora.");
  signupDiv.style.display="none";
  loginDiv.style.display="block";

  // Limpar campos
  document.getElementById("signupName").value = "";
  document.getElementById("signupEmail").value = "";
  document.getElementById("signupPassword").value = "";
  document.getElementById("signupUsername").value = "";
});

// Login funcional
document.getElementById("loginBtn").addEventListener("click", ()=>{
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if(!email || !password){ alert("Preencha todos os campos!"); return; }

  let users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find(u=>u.email===email && u.password===password);

  if(user){
    localStorage.setItem("userLogged", JSON.stringify(user));
    window.location.href="feed.html"; // Redireciona para feed
  } else {
    alert("Email ou senha incorretos!");
  }
});
