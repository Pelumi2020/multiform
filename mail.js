/*
const firebaseConfig = {
    apiKey: "AIzaSyCImhDUEpw729LCxe6EHXaqZ14kkVIykUc",
    authDomain: "multiform-pelumi.firebaseapp.com",
    databaseURL: "https://multiform-pelumi-default-rtdb.firebaseio.com",
    projectId: "multiform-pelumi",
    storageBucket: "multiform-pelumi.firebasestorage.app",
    messagingSenderId: "1072548248253",
    appId: "1:1072548248253:web:c44c30ad5b47259b4695d4"
};

// initialize firebase
firebase.initializeApp(firebaseConfig);

// reference your database
var myformDB = firebase.database().ref("my-form");

document.getElementById("my-form").addEventListener("submit", submitForm);

function submitForm(e) {
    e.preventDefault();

    var firstname = getElementVal("firstname");
    var lastname = getElementVal("lastname");
    var email = getElementVal("email");
    var phonenumber = getElementVal("number");
    var dateofbirth = getElementVal("date");
    var gender = getElementVal("gender");
    var username = getElementVal("username");
    var password = getElementVal("password");


   // console.log(firstname, lastname, email, number, date, gender, username, password);


    saveMessages(firstname, lastname, email, phonenumber, dateofbirth, gender, username, password);

    // enable alert
    document.querySelector(".alert").style.display = "block";

    // remove alert
    setTimeout(() => {
        document.querySelector(".alert").style.display = "none";
    }, 3000);

    // reset form
    document.getElementById("my-form").reset();


}

const saveMessages = (firstname, lastname, email, number, date, gender, username, password) => {
    var newMyform = myformDB.push();

    newMyform.set({
        firstname: firstname,
        lastname: lastname,
        email: email,
        phonenumber: number,
        dateofbirth: date,
        gender: gender,
        username: username,
        password: password,

    });
}




const getElementVal = (id) => {
    return document.getElementById(id).value;
};
