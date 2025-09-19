document.getElementById('welcome-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    if (name) {
        localStorage.setItem('userName', name); // Store user's name
        localStorage.setItem('userEmail', email); // Store user's email (optional)
        window.location.href = 'index.html'; // Redirect to the main page
    } else {
        alert('Please enter your name to proceed!');
    }
});