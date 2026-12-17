const { isValidElement } = require("form");
const form = document.getElementById("form");
const nm = document.getElementById("name") .value;
let vaild =true;
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    for (let i = 0; i < nm.length; i++) {
        if ( nm.charAt(i) >= "A" &&nm.charAt<='Z'||nm.charAt(i) >= "a" &&nm.charAt<='z'||nm.charAt(" ") ) {
            vaild = true;
        }
        else{
            vaild = false;
            break;
        }
    }

    console.log(vaild ? "Valid" : "Invalid");
});