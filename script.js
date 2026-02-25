function handleInput(){
    let input = document.getElementById("pass");
    let password = "qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM1234567890!@#$%^&*_-/(){}[]:?";
    let passlength = 15;
    let result ="";
    for (let i=0; i<passlength;i++){
        let random = Math.floor(Math.random()*password.length);
        let char = password[random];
        result +=char;
    }
    input.value = result;
}
function copyPassword(){
    let input = document.getElementById("pass").value;
    if(!input) return;
    navigator.clipboard.writeText(input);
    let para = document.getElementsByClassName("para")[0];
    para.style.display = "block";
    setTimeout(()=>{
        para.style.display = "none";
    },1000);

}