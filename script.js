$(document).ready(function() {

    $("#loginBtn").click(function() {

        let user = $("#username").val();
        let pass = $("#password").val();

        const correctUser = "admin";
        const correctPass = "1234";

        if (user === correctUser && pass === correctPass) {
            $("#message").text("Doğru").css("color", "green");
        } else {
            $("#message").text("Yanlış girdiniz").css("color", "red");
        }

    });

});
