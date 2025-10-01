const sliderPage = document.querySelector(".slidepage");
const firstNextBtn = document.querySelector(".nextBtn");
const prevBtnSec = document.querySelector(".prev-1");
const nextBtnSec = document.querySelector(".next-1");
const prevBtnThird = document.querySelector(".prev-2");
const nextBtnThird = document.querySelector(".next-2");
const prevBtnFourth = document.querySelector(".prev-3");
const nextBtnFourth = document.querySelector(".next-3");
const submitBtn = document.querySelector(".submit");
const progressText = document.querySelectorAll(".step p");
const progressCheck = document.querySelectorAll(".step .check");
const bullet = document.querySelectorAll(".step .bullet");
const myForm = document.querySelector('#my-form');
const msg = document.querySelector('.msg');
const msg1 = document.querySelector('.msg1');
const msg2 = document.querySelector('.msg2');
const msg3 = document.querySelector('.msg3');
const msg4 = document.querySelector('.msg4');
const firstnameInput = document.querySelector('#firstname');
const lastnameInput = document.querySelector('#lastname');
const emailInput = document.querySelector("#email");
const numberInput = document.querySelector("#number");
const dateInput = document.querySelector("#date");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const firstnameError = document.querySelector("#firstnameError");
const lastnameError = document.querySelector("#lastnameError");
const emailError = document.querySelector("#emailError");
const numberError = document.querySelector("#numberError");
const dateError = document.querySelector("#dateError");
const genderError = document.querySelector("#genderError");
const usernameError = document.querySelector("#usernameError");
const passwordError = document.querySelector("#passwordError");
const emailSuccess = document.querySelector("#emailSuccess");
const usernameSuccess = document.querySelector("#usernameSuccess");
const passwordSuccess = document.querySelector("#passwordSuccess");


let max = 4;
let current = 1;



let emailPattern = /^[A-Za-z]+@/;

let phoneNumberPattern = /^(?:\+234|234|0)(70|80|81|90|91|701|702|703|704|705|706|707|708|709|810|811|812|813|814|815|816|817|818|819|901|902|903|904|905|906|907|908|909|915|916|917|918|919)\d{7}$/;

let passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

let dobRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

let usernamePattern = /^[a-zA-Z0-9]{3,16}$/;








firstNextBtn.addEventListener("click", function () {
    if (firstnameInput.value == '' || lastnameInput.value == '') {
        msg.classList.add('error')
        msg.innerHTML = 'Please enter the field';
        return;
    }
    sliderPage.style.marginLeft = "-25%";
    bullet[current - 1].classList.add("active");
    progressText[current - 1].classList.add("active");
    progressCheck[current - 1].classList.add("active");
    current += 1;
});

nextBtnSec.addEventListener("click", function () {
    if (emailInput.value == '' && numberInput.value == '') {
        msg.innerHTML = 'Please enter the field';
        return;
    }
    /*  if (emailInput.value.match(emailPattern)) {
          msg.innerHTML = "Your email was accepted";
          emailInput.value = "";
          nextBtnSec.value = "Match";
          nextBtnSec.classList.add("green");
      } else {
          msg.innerHTML = "Please input correct email details";
          nextBtnSec.classList.remove("green");
          nextBtnSec.classList.add("red");
          return;
      }
          */
    /* if (!emailInput.value.match(emailPattern)) {
         emailError.style.display = "flex";
         emailError.querySelector("span").textContent = "Please enter a valid email.";
         return;
     } else {
         emailError.style.display = "none";
     }*/
    if (!emailInput.value.match(emailPattern)) {
        emailError.style.display = "flex";
        emailError.querySelector("span").textContent = "Please enter a valid email.";
        emailSuccess.style.display = "none";
        return;
    } else {
        emailError.style.display = "none";
        emailSuccess.style.display = "flex";
    }

    if (!numberInput.value.match(phoneNumberPattern)) {
        numberError.style.display = "flex";
        numberError.querySelector("span").textContent = "phone number is invalid";
        numberSuccess.style.display = "none";
        return;
    } else {
        numberError.style.display = "none";
        numberSuccess.style.display = "flex";
    }

    /* if (!numberInput.value.match(phoneNumberPattern)) {
         numberError.style.display = "flex";
         numberError.querySelector("span").textContent = "Please enter a valid phone number.";
         return;
     } else {
         numberError.style.display = "none";
     }
 */
    /* if (numberInput.value.match(phoneNumberPattern)) {
         msg1.innerHTML = "Your number was accepted";
         numberInput.value = "";
         nextBtnSec.value = "Match";
         nextBtnSec.classList.add("green");
 
     } else {
         msg1.innerHTML = "Please input correct phone number details";
         nextBtnSec.classList.remove("green");
         nextBtnSec.classList.add("red");
         return;
     }*/


    sliderPage.style.marginLeft = "-50%";
    bullet[current - 1].classList.add("active");
    progressText[current - 1].classList.add("active");
    progressCheck[current - 1].classList.add("active");
    current += 1;

    msg.innerHTML = '';
    msg1.innerHTML = '';

});

nextBtnThird.addEventListener("click", function () {
    if (dateInput.value == '') {
        msg2.innerHTML = 'Please enter the field';
        return;
    }
    if (dateInput.value.match(dobRegex)) {
        msg2.innerHTML = "Your  was DOB accepted";
        dateInput.value = "";
        nextBtnSec.value = "Match";
        nextBtnSec.classList.add("green");
    } else {
        msg2.innerHTML = "Please input correct DOB details";
        nextBtnSec.classList.remove("green");
        nextBtnSec.classList.add("red");
        return;
    }

    sliderPage.style.marginLeft = "-75%";
    bullet[current - 1].classList.add("active");
    progressText[current - 1].classList.add("active");
    progressCheck[current - 1].classList.add("active");
    current += 1;

});

/*
submitBtn.addEventListener("click", function (e) {
    e.preventDefault();
    usernameError.textContent = "";
    passwordError.textContent = "";


    if (!usernameInput.value.match(usernamePattern)) {
        emailError.style.display = "flex";
        usernameError.textContent = "Username must be 3–16 characters (letters/numbers).";
        usernameSuccess.style.display = "none";
        return;
    } else {
        //usernameError.style.display = "none";
        //usernameSuccess.style.display = "flex";
        //usernameSuccess.querySelector("span").textContent = "Looks good!";
        //return true;
        usernameError.style.display = "none";
        usernameSuccess.style.display = "flex";
        
    }
      if (!passwordInput.value.match(passwordPattern)) {
        passwordError.style.display = "flex";
        passwordError.querySelector("span").textContent = "Password must have 8+ chars, uppercase, number & symbol.";
        passwordSuccess.style.display = "none";
        return;
    } else {
        passwordError.style.display = "none";
        passwordSuccess.style.display = "flex";
    }


    bullet[current - 1].classList.add("active");
    progressText[current - 1].classList.add("active");
    progressCheck[current - 1].classList.add("active");
    current += 1;

    setTimeout(function () {
        alert("You're successfully signed up!");
        location.reload();
    }, 300);
});*/

submitBtn.addEventListener("click", function (e) {
    e.preventDefault();

    // Reset messages
    usernameError.style.display = "none";
    passwordError.style.display = "none";
    usernameSuccess.style.display = "none";
    passwordSuccess.style.display = "none";

    // ✅ Username validation
    if (!usernameInput.value.match(usernamePattern)) {
        usernameError.style.display = "flex";
        usernameError.querySelector("span").textContent =
            "Username must be 3–16 characters (letters/numbers).";
        usernameSuccess.style.display = "none";
        return;
    } else {
        usernameError.style.display = "none";
        usernameSuccess.style.display = "flex";
        usernameSuccess.querySelector("span").textContent = "Looks good!";
    }

    // ✅ Password validation
    if (!passwordInput.value.match(passwordPattern)) {
        passwordError.style.display = "flex";
        passwordError.querySelector("span").textContent =
            "Password must have 8+ chars, uppercase, number & symbol.";
        passwordSuccess.style.display = "none";
        return;
    } else {
        passwordError.style.display = "none";
        passwordSuccess.style.display = "flex";
        passwordSuccess.querySelector("span").textContent = "Strong password!";
    }

    // Progress indicator
    bullet[current - 1].classList.add("active");
    progressText[current - 1].classList.add("active");
    progressCheck[current - 1].classList.add("active");
    current += 1;

    // Success
    setTimeout(function () {
        alert("You're successfully signed up!");
        location.reload();
    }, 300);
});



/*(function validateUsername() {
    if (!usernameInput.value.match(usernamePattern)) {
        // ❌ Show error
        usernameError.style.display = "flex";
        usernameError.querySelector("span").textContent = "Username must be 3–16 letters/numbers.";
        usernameSuccess.style.display = "none";
        return false;
    } else {
        // ✅ Show success
        usernameError.style.display = "none";
        usernameSuccess.style.display = "flex";
        usernameSuccess.querySelector("span").textContent = "Looks good!";
        return true;
    }
}*/

// Validate on blur or when typing
//usernameInput.addEventListener("blur", validateUsername);
//usernameInput.addEventListener("input", validateUsername);


/*if (!passwordInput.value.match(passwordPattern)) {
    passwordError.textContent = "Password must be 8+ chars, include uppercase, number & symbol.";
    return;
}*/




/*submitBtn.addEventListener("click", function () {
    if (usernameInput.value == '' || passwordInput.value == '') {
        msg3.innerHTML = 'Please enter the field';
        return;
    }
    if (usernameInput.value.match(usernamePattern)) {
        msg3.innerHTML = "correct username";
        usernameInput.value = "";
        nextBtnSec.value = "Match";
        nextBtnSec.classList.add("green");

    } else {
        msg3.innerHTML = "Please input correct username details";
        nextBtnSec.classList.remove("green");
        nextBtnSec.classList.add("red");
        return;

    }

    if (passwordInput.value.match(passwordPattern)) {
        msg4.innerHTML = "correct password";
        passwordInput.value = "";
        passwordInput.length > 8;
        nextBtnSec.value = "Match";
        nextBtnSec.classList.add("green");

    } else {
        msg.innerHTML = "Please input correct password details";
        nextBtnSec.classList.remove("green");
        nextBtnSec.classList.add("red");
        return;

    }
    bullet[current - 1].classList.add("active");
    progressText[current - 1].classList.add("active");
    progressCheck[current - 1].classList.add("active");
    current += 1;
    setTimeout(function () {
        alert("You're successfully Signed up");
        location.reload();

    }, 300);

});*/


prevBtnSec.addEventListener("click", function () {
    sliderPage.style.marginLeft = "0%";
    bullet[current - 2].classList.remove("active");
    progressText[current - 2].classList.remove("active");
    progressCheck[current - 2].classList.remove("active");
    current -= 1;

});

prevBtnThird.addEventListener("click", function () {
    sliderPage.style.marginLeft = "-25%";
    bullet[current - 2].classList.remove("active");
    progressText[current - 2].classList.remove("active");
    progressCheck[current - 2].classList.remove("active");
    current -= 1;

});

prevBtnFourth.addEventListener("click", function () {
    sliderPage.style.marginLeft = "-50%";
    bullet[current - 2].classList.remove("active");
    progressText[current - 2].classList.remove("active");
    progressCheck[current - 2].classList.remove("active");
    current -= 1;

});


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
}


