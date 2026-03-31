document.addEventListener("DOMContentLoaded", function() {
    // 1. Create the navigation HTML
    const navHTML = `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark px-4 mb-4 shadow-sm">
        <div class="container-fluid">
            <a class="navbar-brand fw-bold" href="dashboard.html">StudentPortal</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <div class="navbar-nav ms-auto d-flex align-items-center gap-3">
                    <a class="nav-link" href="dashboard.html">Home</a>
                    <a class="nav-link" href="input.html">Input Course</a>
                    <a class="nav-link" href="view.html">View Table</a>
                    <button onclick="logout()" class="btn btn-outline-danger btn-sm ms-lg-3">Logout</button>
                </div>
            </div>
        </div>
    </nav>`;

    // 2. Insert it at the top
    document.body.insertAdjacentHTML('afterbegin', navHTML);
});

// 3. Updated Logout function for Experimental Mode
function logout() {
    if (confirm("Are you sure you want to log out?")) {
        // This clears the "session" we created in localStorage
        localStorage.removeItem("userName");
        
        // Take them back to the login page
        window.location.href = "index.html";
    }
}