console.log("Login processing...")



 document.getElementById("sign_btn").addEventListener("click" , (e) =>
{
    //username 
     const username = document.getElementById("userInput");
     const userValue =  username.value;
     console.log(userValue)

     //password

       const password = document.getElementById("password");
     const passwordValue =  password.value;
     console.log(passwordValue)

     if(userValue === 'admin' && passwordValue === 'admin123')
     {
        console.log("Login Successfull!!!")
        window.location.assign("./home.html")
     }
     else
     {
        alert("Login Failed ! Try Again");
        return;
     }


    userValue.value = "";
    passwordValue.value = "";
     
})