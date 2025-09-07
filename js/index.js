let userNameInput = document.getElementById("userName");
let userEmailInput = document.getElementById("userEmail");
let userPasswordInput = document.getElementById("userPassword");
let signUpBtn = document.getElementById("signUp");
let signUpForm = document.querySelector("form");
let exists = document.getElementById("exists");
let msgRuleName = document.querySelector(".msgRuleName");
let msgRuleEmail = document.querySelector(".msgRuleEmail");
let msgRulePassword = document.querySelector(".msgRulePassword");
let loginForm = document.getElementById("login");
let logOut = document.getElementById("logOut");

let welcomeHome = document.getElementById("welcome");

let usersList = [];

// Check Data IN local Storage
if (localStorage.getItem("usersArray")) {
    usersList = JSON.parse(localStorage.getItem("usersArray"));
}

// Sign UP
if (
    userNameInput !== null &&
    userEmailInput !== null &&
    userPasswordInput !== null
) {
    signUpForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (
            !(
                validationName(userNameInput.value) &&
                validationEmail(userEmailInput.value) &&
                validationPassword(userPasswordInput.value)
            )
        ) {
            exists.innerHTML = `"Invalid Data"`;
            showElementHtml(exists);
            signUpBtn.style.cursor = "not-allowed";
            return;
        }

        hideElementHtml(exists);

        createUser();
        clearForm();
        location.href = "index.html";
    });

    // Event Validate Name
    userNameInput.addEventListener("blur", function () {
        validationName(userNameInput.value);
    });

    // Event Validate Email
    userEmailInput.addEventListener("blur", function () {
        validationEmail(userEmailInput.value);
    });

    //Event Validate Password
    userPasswordInput.addEventListener("blur", function () {
        validationPassword(userPasswordInput.value);
    });

    // Create User
    function createUser() {
        if (isEmailExist(userEmailInput.value)) {
            exists.innerHTML = "email already exists";
            showElementHtml(exists);
            return;
        }

        let newUser = {
            name: userNameInput.value,
            email: userEmailInput.value,
            password: userPasswordInput.value,
        };
        usersList.push(newUser);
        localStorage.setItem("usersArray", JSON.stringify(usersList));
    }
}

//Login
if (loginForm !== null) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let userEmail = userEmailInput.value;
        let password = userPasswordInput.value;

        let searchUser = userFound(userEmail);

        if (
            searchUser !== null &&
            searchUser.email === userEmail &&
            searchUser.password === password
        ) {
            sessionStorage.setItem("sessionUser", JSON.stringify(searchUser));
            window.location.href = "home.html";

            hideElementHtml(exists);
        } else {
            showElementHtml(exists);
        }
    });
}

// Log out
if (logOut !== null) {
    logOut.addEventListener("click", function () {
        window.location.replace("index.html");
    });
}

if (welcomeHome !== null) {
    sayHello();
}

function sayHello() {
    let user = JSON.parse(sessionStorage.getItem("sessionUser"));

    if (user !== null) {
        welcomeHome.append("Welcome ", user.name);
    } else {
        window.location.href = "index.html";
    }
}

// Clear input from Text
function clearForm() {
    userNameInput.value = null;
    userEmailInput.value = null;
    userPasswordInput.value = null;
}

// Validation Name
function validationName(userName) {
    let regexName = /^[\w]{4,20}\s?([\w]{4,20}\s?)*$/;

    if (regexName.test(userName)) {
        hideElementHtml(msgRuleName);
        return true;
    } else {
        showElementHtml(msgRuleName);
        return false;
    }
}

// Validation Email
function validationEmail(userEmail) {
    let regexEmail = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

    if (regexEmail.test(userEmail)) {
        hideElementHtml(msgRuleEmail);
        return true;
    } else {
        showElementHtml(msgRuleEmail);
        return false;
    }
}

//Validation Password
function validationPassword(userPassword) {
    let regexPassword = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/;

    if (regexPassword.test(userPassword)) {
        hideElementHtml(msgRulePassword);
        return true;
    } else {
        showElementHtml(msgRulePassword);
        return false;
    }
}

// Check Email
function isEmailExist(userEmail) {
    let user = userFound(userEmail);
    return user !== null && user.email === userEmail ? true : false;
}

// Search User
function userFound(userEmail) {
    for (let i = 0; i < usersList.length; i++) {
        if (userEmail === usersList[i].email) {
            return usersList[i];
        }
    }

    return null;
}

// Show Element HTML
function showElementHtml(element) {
    element.classList.remove("d-none");
}

// Hide Element HTML
function hideElementHtml(element) {
    element.classList.add("d-none");
}
