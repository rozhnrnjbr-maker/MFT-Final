$(document).ready(function () {
  $("#signupForm").submit(function (e) {
    e.preventDefault();

    const username = $("#username").val().trim();
    const email = $("#email").val().trim();

    const usernameRegex = /^[A-Za-z]+$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (!usernameRegex.test(username)) {
      alert("Username must contain only letters!");
      return;
    }

    if (!emailRegex.test(email)) {
      alert("Email must be like example@gmail.com");
      return;
    }

    const user = {
      username: username,
      email: email,
      password: $("#password").val(),
    };

    $.ajax({
      url: "http://localhost:3000/users",
      type: "POST",
      contentType: "application/json",
      data: JSON.stringify(user),

      success: function () {
        alert("Account Created!");
        $("#signupForm")[0].reset();
      },

      error: function () {
        alert("Error Saving User");
      },
    });
  });
});
