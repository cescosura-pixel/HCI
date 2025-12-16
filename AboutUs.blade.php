<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
     <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
    <title>About Us</title>
</head>
<style>
body, html {
    padding: 10px;
    background-image: url("{{asset('images/Sunset.jpg')}}");
    background-repeat: no-repeat;
    background-size: cover;
}
.Profile {
    display: block;
    margin: auto;
    width: 15em;
    height: 15em;
    border-radius: 10em;

}
.h2 {
   font-family: 'Times New Roman', Times, serif;
   color: blue; 
   text-shadow: 2px 2px 2px blue;
   font-size: 3em;

}
h1 {
    text-shadow: 2px 2px 1px blue;
    font-size: 3em;
}
p {
    font-size: 2.0em;
    font-weight: bold;
    background-color: #ffffffc2;
    border-radius: 50px;
}
a {
    text-decoration: none;
    color: black;
  
}
 li {
    list-style: none;
    border: 2px solid;
    width: 4em;
    height: 2.0em;
    background-color: blue;
    text-align: center;
    border-radius: 10px;
    box-shadow: 4px 4px 3px #0f66adff;
    font-weight: bold;

}
li:hover {
    background-color: green;
    cursor: pointer;
}


.nav {
    display: flex;
   
    flex-direction: row;
     
}
.nav ul {
    display: flex;
    flex-direction: row;
    margin: 0;
    padding: 0;
    gap: 20px;
}
.container {
    background-color: #f8f8f89c;
    border-radius: 50px;
}
@media  (min-width: 1024px){
    .container {
        width: 800px;
    }
    p {
    font-size: 2.0em;
    font-weight: bold;
    background-color: #ffffffc2;
    border-radius: 50px;
    width: 600px;
    margin: auto;
    }
}


</style>
<body>
    <nav class="nav">
        <ul>
            <li><a href="{{ route('baybayon')}}">Home</a></li>
            <li><a href="{{ route('Contact')}}">Contact</a></li>
        </ul>
    </nav>
  <h1 class="text-center fw-bold">Creator</h1>
    <img src="{{ asset('images/MyProfile.jpg')}}" alt="Profile Pic" class="Profile">
    <div class="text-center">
         <div class="container">
        <h3 class="mt-5 text-light fw-bold text-dark">Hi I'm</h2>
        <h2 class="h2">Mr. Cheessy Gabriel C. Escosura</h2>
        </div>
          <p>I made this website for the Surfing Community, this website is reliable in terms of accuracy of the tide of the day. The new features also able the user to interact with nearby users.</p>

   
        
    </div>

    
</body>
</html>