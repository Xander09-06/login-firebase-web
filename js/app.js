// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDr_U_qlRbZHyKkBof7v12QgXBJJ9PPk-o",
  authDomain: "login-web-ba1e2.firebaseapp.com",
  projectId: "login-web-ba1e2",
  storageBucket: "login-web-ba1e2.firebasestorage.app",
  messagingSenderId: "1019407289740",
  appId: "1:1019407289740:web:6a9b06f0021800bb175aa9"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth(); 

// Manejador del formulario
document.getElementById("loginForm").addEventListener("submit", (e) => { 
  e.preventDefault(); 
  const email = document.getElementById("email").value; 
  const password = document.getElementById("password").value; 
  
  auth.signInWithEmailAndPassword(email, password) 
    .then(() => { 
      window.location.href = "home.html"; 
    }) 
    .catch((error) => { 
  let mensajeError = "";
  
  switch(error.code) {
    case 'auth/invalid-email':
      mensajeError = "El correo electrónico no es válido.";
      break;
    case 'auth/user-not-found':
      mensajeError = "No existe una cuenta con este correo.";
      break;
    case 'auth/wrong-password':
      mensajeError = "Contraseña incorrecta.";
      break;
    case 'auth/invalid-credential':
      mensajeError = "Credenciales inválidas. Verifica tu correo y contraseña.";
      break;
    default:
      mensajeError = "Error al iniciar sesión. Intenta nuevamente.";
  }
  
  mensaje.innerText = mensajeError;
  mensaje.style.color = "red";
});

});