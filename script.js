document.getElementById("formulario").addEventListener("submit", function(e) {

e.preventDefault()

let email = document.getElementById("email").value
let senha = document.getElementById("senha").value

if (!email.includes('@')) return alert("Email inválido")
if (email !== "67@gmail.com") return alert("Email ou senha incorretos")
if (senha !== "1234") return alert("Email ou senha incorretos")
return window.location.href = "voce_conseguiu.html"
})