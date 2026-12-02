
async function showUser() {

    const { data, error } = await window.db.auth.getUser();

    const message = document.getElementById("userEmail");

    if (error) {

        message.textContent = "Unable to load account information.";

    } else if (data.user) {

        message.textContent = "Logged in as: " + data.user.email;

    }

}
const logoutBtn = document.getElementById("Logout");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", async function () {
        const { error } = await window.db.auth.signOut();

        if (error) {
            alert("Logout failed: " + error.message);
        } else {
            window.location.replace("login.html");
        }
    });
}
showUser();
