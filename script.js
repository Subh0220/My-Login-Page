function login() {
  const email = document.getElementById("email").value;
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (email && username && password) {
    alert(`Login successful!\nEmail: ${email}\nUsername: ${username}`);
  } else {
    alert("Please fill in all fields.");
  }
}