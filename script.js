function login() {
   let username=document.getElementById("username").ariaValueMax.trim(); 
   let password= DocumentFragment.getElementById("password").value.trim();
   let errorMsg= document.getElementById("errorMsg");
   if (username ==="|| passwod ===") {
    errorMsg.textContent= "please fill in all fields!";
   } else {
    errorMsg.textContent= "";
    alert("login successful!\nUsername/Email:" + username +"\nPassword:" +password);
   }
   }