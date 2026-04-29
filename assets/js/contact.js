(function () {
    emailjs.init("hx8OBengDjbUbg007");
})();

const form = document.getElementById("contact-form");


const statusMsg = document.getElementById("form-status");
function showStatus(message, type) {
    statusMsg.textContent = message;
    statusMsg.className = `form-status show ${type}`;

    setTimeout(() => {
        statusMsg.classList.remove("show");
    }, 3000);
}



form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs
        .send("service_el0eide", "template_f0qxgx2", {
            name: document.getElementById("contact-name").value,
            email: document.getElementById("contact-email").value,
            subject: document.getElementById("contact-subject").value,
            message: document.getElementById("contact-message").value,
            time: new Date().toLocaleString(),
        })
        .then(function () {
            showStatus("Message sent successfully ✅", "success");
            form.reset();
        })
        .catch(function (error) {
            showStatus("Something went wrong ❌", "error");
            console.log(error);
        });
});
