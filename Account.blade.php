<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
    <title>Login Page</title>
</head>

<style>
    body, html {
        height: 100%;
        margin: 0;
        font-family: Arial, sans-serif;
        background-image: url('{{ asset("images/Bg-login.jpeg") }}');
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
    }

    .login-card {
        background-color: rgba(95, 81, 81, 0.58);
        padding: 40px;
        border-radius: 20px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
    }

    h1 {
        font-size: 3rem;
        font-family: 'Times New Roman', serif;
        font-weight: bold;
    }

    .form-control {
        border-radius: 40px;
        height: 45px;
    }

    .back-button {
        width: 30px;
        height: 30px;
        background-image: url('https://cdn-icons-png.flaticon.com/512/271/271220.png');
        background-size: contain;
        background-repeat: no-repeat;
        border: none;
        background-color: transparent;
        position: absolute;
        top: 20px;
        left: 20px;
    }

    .Sign-in-btn {
        border-radius: 40px;
        width: 120px;
        height: 45px;
        border: none;
        font-weight: 600;
        color: white;
        background-color: #4caf50;
        margin: auto; 
        display: block;
        box-shadow: 2px 2px 5px #59f8c8ff;
        
    }  
    .Sign-in-btn:hover { 
        animation: spread 0.7s forwards;
        background: radial-gradient(circle ,#1f71dbab 10%, #59f8c8ff 90% );
         background-size: 1000% 1000%;
    
        }
        @keyframes spread {
            0% {
                
                background-position: 50% 50%;
            }
            100% {
                background-position: 0% 0%;
            }
        }
        @media (max-width: 1400px){
         
            .Pass2 {
                font-size: 0.7em;
            }
        }
       @media (max-width: 600px) {
         .Pass2 {
            font-size: 1.0em;
         }
       }
</style>

<body>

<a href="{{ route('baybayon') }}">
    <button class="back-button"></button>
</a>

<div class="container h-100 d-flex justify-content-center align-items-center">
    <div class="row w-100 justify-content-center">
        <div class="col-lg-4 col-md-6 col-sm-10">

            <div class="login-card text-light">

                <div class="row">
                    <div class="col text-center">
                        <h1>Login</h1>
                    </div>
                </div>

                
                <div class="row mt-4">
                    <div class="col-12">
                        <label class="mb-1">Username</label>
                        <input id="User" type="email" class="form-control" placeholder="gab@gmail.com">
                    </div>
                </div>

               
                <div class="row mt-3">
                    <div class="col-12">
                        <label class="mb-1">Password</label>
                        <input  type="password" id="Pass" class="form-control" placeholder="**********">
                    </div>
                </div>

                
                <div class="Pass2 row mt-2 d-flex">
                    <div class="col-12 col-md-8 col-lg-6 d-flex align-items-center text-light text-nowrap gap-2">
                        <input type="checkbox" onclick="togglePasswordVisibility()" class="me=2">
                        <span>Show Password</span>
                          <p class="Forget ms-5 mt-2 text-nowrap"><a class="text-light" href="https://design.digital.gov.my/en/docs/develop/forgot-password"> Forgot Password?</a></p>
                    </div>
                  
                </div>
                        <button class="Sign-in-btn mt-3" onclick="ValidateInput()">Sign In</button>
                     <p class="mt-5">Create Account?<a href="https://accounts.google.com/v3/signin/identifier?authuser=0&continue=https%3A%2F%2Fmyaccount.google.com%2Fsecurity&ec=GAlAwAE&hl=en&service=accountsettings&flowName=GlifWebSignIn&flowEntry=AddSession&dsh=S-1190286603%3A1765524288569812"> Register</a></p>
                </div>

  

        </div>
    </div>
</div>

<script>
function togglePasswordVisibility() {
    let pass = document.getElementById("Pass");
    pass.type = pass.type === "password" ? "text" : "password";
}

function generateRandomPassword() {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@$!%*#?";
    let password = "";
    for (let i = 0; i < 10; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    document.getElementById("Password").value = password;
}

function ValidateInput() {
    let user = document.getElementById("User").value.trim();
    let pass = document.getElementById("Pass").value.trim();

    if (!user.endsWith("@gmail.com")) {
        alert("Username must be a Gmail address (example@gmail.com)");
        return;
    }

    if (user === "" || pass === "") {
        alert("Fill out the fields correctly");
        return;
    }

    
    window.location.href = "{{ route('Next1') }}";
}

window.onload = generateRandomPassword;
</script>


</body>
</html>
