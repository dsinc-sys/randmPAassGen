const btn11 = document.querySelector(".btn");

const inputE1 = document.getElementById("input");

const copyiconE1 = document.querySelector(".fa-clipboard");

const alertcontainerE1 = document.querySelector(".a-c")



copyiconE1.addEventListener("click",() => {
    copyPassword();
    if(inputE1.value){
  alertcontainerE1.classList.remove("active");
    setTimeout(()=>{
    ("active")
    alertcontainerE1.classList.add("active")
    }, 2000)
    }
  
})



btn11.addEventListener("click",()=>{
    createpassword()
});
function createpassword(){
    const chars="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&{}::;'";
    const passswordlength = 14;
    let password =""
    for (let index = 0; index < passswordlength; index++) {
       const randomNum = Math.floor (Math.random() * chars.length)
        password += chars.substring(randomNum, randomNum + 1);
    }
    inputE1.value = password;
     alertcontainerE1.innerText = password + "copied!"
}
function copyPassword(){
    inputE1.select();
    inputE1.setSelectionRange(0, 9999);
    navigator.clipboard.writeText(inputE1.value);
}