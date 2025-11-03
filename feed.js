// Checar login
const userLogged = JSON.parse(localStorage.getItem("userLogged"));
if(!userLogged){ window.location.href="index.html"; }

// Navegação
const pages = ["feedPage","explorePage","messagesPage","notificationsPage","profilePage"];
pages.forEach(page => { document.getElementById(page).style.display = "none"; });
document.getElementById("feedPage").style.display="block";

document.getElementById("navFeed").addEventListener("click", ()=>switchPage("feedPage"));
document.getElementById("navExplore").addEventListener("click", ()=>switchPage("explorePage"));
document.getElementById("navMessages").addEventListener("click", ()=>switchPage("messagesPage"));
document.getElementById("navNotifications").addEventListener("click", ()=>switchPage("notificationsPage"));
document.getElementById("navProfile").addEventListener("click", ()=>switchPage("profilePage"));
document.getElementById("logoutBtn").addEventListener("click", ()=>{
  localStorage.removeItem("userLogged");
  window.location.href="index.html";
});

function switchPage(pageId){
  pages.forEach(p => document.getElementById(p).style.display="none");
  document.getElementById(pageId).style.display="block";
}

// Usuários simulados
let users = JSON.parse(localStorage.getItem("users") || "[]");
if(users.length===0){
  users = [
    {name:"Alice",username:"alice123",avatar:"https://i.pravatar.cc/100?u=alice",posts:["https://picsum.photos/200/300?random=1"]},
    {name:"Bob",username:"bob456",avatar:"https://i.pravatar.cc/100?u=bob",posts:["https://picsum.photos/200/300?random=2"]},
  ];
  localStorage.setItem("users", JSON.stringify(users));
}

// Feed
const feedPage = document.getElementById("feedPage");
function loadFeed(){
  feedPage.innerHTML="";
  users.forEach(u=>{
    u.posts.forEach(post=>{
      const div = document.createElement("div");
      div.className="post";
      div.innerHTML=`
        <div style="display:flex;align-items:center;">
          <img src="${u.avatar}" alt="avatar">
          <strong style="margin-left:10px">${u.username}</strong>
        </div>
        <img src="${post}" style="width:100%;margin-top:10px;">
      `;
      feedPage.appendChild(div);
    });
  });
}
loadFeed();

// Explorar
const explorePage = document.getElementById("explorePage");
function loadExplore(){
  explorePage.innerHTML="";
  users.forEach(u=>{
    const div = document.createElement("div");
    div.className="userCard";
    div.innerHTML=`<img src="${u.avatar}" alt="avatar"> <strong>${u.username}</strong>`;
    explorePage.appendChild(div);
  });
}
loadExplore();

// Mensagens (simples)
const messagesPage = document.getElementById("messagesPage");
messagesPage.innerHTML="<p>Área de mensagens</p>";

// Notificações (simples)
const notificationsPage = document.getElementById("notificationsPage");
notificationsPage.innerHTML="<p>Você não tem notificações</p>";

// Perfil do usuário logado
const profilePage = document.getElementById("profilePage");
function loadProfile(){
  profilePage.innerHTML=`
    <div class="profile-info">
      <img src="${userLogged.avatar}" class="profile-avatar"><br>
      <label>Nome:</label>
      <input type="text" id="profileName" value="${userLogged.name}">
      <label>Username:</label>
      <input type="text" id="profileUsername" value="${userLogged.username}">
      <label>Email:</label>
      <input type="text" id="profileEmail" value="${userLogged.email}" disabled>
      <button id="saveProfile">Salvar</button>
    </div>
  `;
  document.getElementById("saveProfile").addEventListener("click", ()=>{
    const name = document.getElementById("profileName").value.trim();
    const username = document.getElementById("profileUsername").value.trim();
    if(name && username){
      userLogged.name = name;
      userLogged.username = username;
      localStorage.setItem("userLogged", JSON.stringify(userLogged));
      // Atualizar usuários
      let allUsers = JSON.parse(localStorage.getItem("users") || "[]");
      allUsers = allUsers.map(u=>u.email===userLogged.email ? userLogged : u);
      localStorage.setItem("users", JSON.stringify(allUsers));
      alert("Perfil atualizado!");
    } else { alert("Preencha todos os campos"); }
  });
}
loadProfile();
