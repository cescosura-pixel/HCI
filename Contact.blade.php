<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
     <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
    <title>Contact Me</title>
</head>
<style>
body {
    padding: 10px;
   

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
.Container {
    border: 2px solid;
    background-color: skyblue;
    border-radius: 30px;
    box-shadow: 15px 15px 10px wheat;
    margin-top: 10em;
    height: 30em

}
.Input {
   border-radius: 30px;
   height: 5.5em;
   display: block;
   width: 90%;
   margin: auto;
   
}
.Button {
    background-color: green;
    width: 6.0em;
    height: 3.0em;
    border-radius: 12px;
    display: block;
    margin: auto;
    box-shadow: 2px 2px 1px black;
    
}
.p {
    font-weight: 0.5em;
    text-align: center;
}



</style>
<body>
    <nav class="nav">
        <ul>
            <li><a href="{{ route('baybayon')}}">Home</a></li>
            <li><a href="{{ route('AboutUs')}}">About</a></li>
        </ul>
    </nav>
    <div class="Container">
        <h1 class="text-center">Contact Me!</h1>
        <p class="p">Report here All your Concerns & Suggestions</p>
        <input type="text" class="Input" alt="Message Input" placeholder="Input Here Your Concerns">

        <input type="submit"  class="Button mt-5">
    </div>

 

    
</body>
</html>