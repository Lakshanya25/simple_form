const form = document.querySelector('#form')
const username = document.querySelector('#username')
const email = document.querySelector('#email')
const pwd = document.querySelector('#pwd')
const cpwd = document.querySelector('#cpwd')
let success = true;

form.addEventListener('submit', (e)=>{
    
   if(!validateinputs()){
    e.preventDefault()
   }
})

function validateinputs(){
    const unameval = username.value.trim();
    const emailval = email.value.trim();
    const pwdval = pwd.value.trim();
    const cpwdval = cpwd.value.trim();

    if(unameval === ''){
        success = false;
        seterror(username, 'Username is required')
    }else{
        setsuccess(username)
    }


    if(emailval=== ''){
        success = false;
        seterror(email, 'e-mail is required')
    }else if(!validateEmail(emailval)){
        success = false;
        seterror(email, 'Please enter valid e-mail')
    }else{
        setsuccess(email)
    }

    if(pwdval=== ''){
        success = false;
        seterror(pwd, 'Password is required')
    }else if(pwdval.length<8){
        success = false;
        seterror(pwd, 'Password must be atleast 8 character length')
    }else{
        setsuccess(pwd)
    }

    if(cpwdval=== ''){
        success = false;
        seterror(cpwd, 'Password is required')
    }else if(cpwdval !== pwdval){
        success = false;
        seterror(cpwd, 'Passwords donot match')
    }else{
        setsuccess(cpwd)
    }

    return success


}

function seterror(element,message){
    const ipgp = element.parentElement;
    const errorElement = ipgp.querySelector('.error')
    errorElement.innerText = message;
    ipgp.classList.add('error')
    ipgp.classList.remove('success')
}

function setsuccess(element){
    const ipgp = element.parentElement;
    const errorElement = ipgp.querySelector('.error')
    errorElement.innerText = '';
    ipgp.classList.add('success')
    ipgp.classList.remove('error')
}

const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };