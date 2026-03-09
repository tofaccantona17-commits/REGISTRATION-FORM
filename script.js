document.getElementById("registerForm").addEventListener("submit", function(e){

e.preventDefault();

let fullName = document.getElementById("fullname").value;
let email = document.getElementById("email").value;
let phone = document.getElementById("phone").value;
let country = document.getElementById("country").value;
let gender = document.getElementById("gender").value;
let username = document.getElementById("username").value;

let newPage = window.open("", "_blank");

newPage.document.write(`
<h1>Registration Successful</h1>

<h3>User Information</h3>

<p><b>Full Name:</b> ${fullName}</p>
<p><b>Email:</b> ${email}</p>
<p><b>Phone Number:</b> ${phone}</p>
<p><b>Country:</b> ${country}</p>
<p><b>Gender:</b> ${gender}</p>
<p><b>Username:</b> ${username}</p>
`);
});