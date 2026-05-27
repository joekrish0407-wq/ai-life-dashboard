// FIREBASE IMPORT

import { initializeApp }

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {

getAuth,

createUserWithEmailAndPassword,

signInWithEmailAndPassword

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// FIREBASE CONFIG

const firebaseConfig = {

apiKey: "AIzaSyBRFqCEIdSCEekR0ae9xR2Q08Zc5_WfI6s",

authDomain: "life-realisation.firebaseapp.com",

projectId: "life-realisation",

storageBucket: "life-realisation.firebasestorage.app",

messagingSenderId: "618968930467",

appId: "1:618968930467:web:f0cc4c1dfe5dc30f770716",

measurementId: "G-NNWN82RZSG"

};

// INITIALIZE

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

// SIGN UP

window.signUp = function(){

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

// VALIDATION

if(email == "" || password == ""){

alert("Fill all details");

return;

}

// CREATE ACCOUNT

createUserWithEmailAndPassword(

auth,
email,
password

)

.then((userCredential)=>{

alert("Account Created Successfully 😎🔥");

window.location.href =
"index.html";

})

.catch((error)=>{

alert(error.message);

});

}

// LOGIN

window.login = function(){

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

// VALIDATION

if(email == "" || password == ""){

alert("Enter email & password");

return;

}

// LOGIN USER

signInWithEmailAndPassword(

auth,
email,
password

)

.then((userCredential)=>{

alert("Login Success 🚀");

window.location.href =
"details.html";

})

.catch((error)=>{

alert(error.message);

});

}