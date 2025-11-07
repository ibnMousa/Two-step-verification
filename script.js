let code = Math.floor(100000 + Math.random() * 900000); // توليد الكود العشوائي
let timerValue = 30;
let countdown;

document.getElementById("timer").innerText = `Code expires in: ${timerValue} seconds`;

function startCountdown() {
    countdown = setInterval(function() {
        timerValue--;
        document.getElementById("timer").innerText = `Code expires in: ${timerValue} seconds`;
        if (timerValue === 0) {
            clearInterval(countdown);
            document.getElementById("codeStatus").innerText = "Expired";
            document.getElementById("codeStatus").style.color = "red";
            document.getElementById("resultMessage").innerText = "Verification code expired.";
            document.getElementById("resultMessage").className = "error";
        }
    }, 1000);
}

document.getElementById("verifyBtn").addEventListener("click", function() {
    const enteredCode = document.getElementById("codeInput").value;
    
    if (enteredCode === code.toString() && timerValue > 0) {
        clearInterval(countdown);
        document.getElementById("codeStatus").innerText = "Verified";
        document.getElementById("codeStatus").style.color = "green";
        document.getElementById("resultMessage").innerText = "Code Verified";
        document.getElementById("resultMessage").className = "success";
    } else if (timerValue === 0) {
        document.getElementById("resultMessage").innerText = "Verification code expired.";
        document.getElementById("resultMessage").className = "error";
    } else {
        document.getElementById("resultMessage").innerText = "Incorrect code. Try again.";
        document.getElementById("resultMessage").className = "error";
    }
});

startCountdown();
