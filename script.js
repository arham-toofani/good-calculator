const resultForm = document.getElementById("resultForm");
const resultCard = document.getElementById("result");
const resultPlaceholder = document.getElementById("resultPlaceholder");
const errorMessage = document.getElementById("errorMessage");
const resetBtn = document.getElementById("resetBtn");

const studentName = document.getElementById("studentName");

const englishInput = document.getElementById("english");
const computerInput = document.getElementById("computer");
const mathsInput = document.getElementById("maths");

const markInputs = [
    englishInput,
    computerInput,
    mathsInput
];

function showError(message, input = null) {
    errorMessage.textContent = message;
    errorMessage.hidden = false;

    if (input) {
        input.classList.add("invalid");
        input.focus();
    }
}

function clearErrors() {
    errorMessage.textContent = "";
    errorMessage.hidden = true;

    document.querySelectorAll(".invalid").forEach(function(input) {
        input.classList.remove("invalid");
    });
}

markInputs.forEach(function(input) {
    input.addEventListener("input", function() {
        input.classList.remove("invalid");

        if (input.value.trim() === "") {
            return;
        }

        const marks = Number(input.value);

        if (marks > 100) {
            input.classList.add("invalid");

            errorMessage.textContent =
                "Error: Marks cannot exceed 100. Please correct " +
                input.labels[0].textContent.replace("(Out of 100)", "").trim() +
                ".";

            errorMessage.hidden = false;
        } else if (marks < 0) {
            input.classList.add("invalid");
            errorMessage.textContent =
                "Error: Marks cannot be negative.";
            errorMessage.hidden = false;
        } else if (!Number.isInteger(marks)) {
            input.classList.add("invalid");
            errorMessage.textContent =
                "Error: Enter whole-number marks only.";
            errorMessage.hidden = false;
        } else {
            const hasOtherInvalidInput = markInputs.some(function(field) {
                return field.value.trim() !== "" &&
                    (
                        Number(field.value) > 100 ||
                        Number(field.value) < 0 ||
                        !Number.isInteger(Number(field.value))
                    );
            });

            if (!hasOtherInvalidInput) {
                clearErrors();
            }
        }
    });
});

function animatePercentage(targetPercentage) {
    const percentageElement = document.getElementById("showPercentage");
    const progressBar = document.getElementById("progressBar");

    let startTime = null;
    const duration = 1000;

    progressBar.style.width = "0%";
    percentageElement.textContent = "0.00%";

    function updateAnimation(timestamp) {
        if (startTime === null) {
            startTime = timestamp;
        }

        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const currentPercentage = targetPercentage * easedProgress;

        percentageElement.textContent =
            currentPercentage.toFixed(2) + "%";

        progressBar.style.width = currentPercentage + "%";

        if (progress < 1) {
            requestAnimationFrame(updateAnimation);
        }
    }

    requestAnimationFrame(updateAnimation);
}

resultForm.addEventListener("submit", function(event) {
    event.preventDefault();
    clearErrors();

    const name = studentName.value.trim();

    const englishValue = englishInput.value.trim();
    const computerValue = computerInput.value.trim();
    const mathsValue = mathsInput.value.trim();

    if (!name) {
        showError("Please enter the student's name.", studentName);
        return;
    }

    const values = [
        { input: englishInput, value: englishValue, subject: "English" },
        { input: computerInput, value: computerValue, subject: "Computer" },
        { input: mathsInput, value: mathsValue, subject: "Mathematics" }
    ];

    for (const item of values) {
        if (item.value === "") {
            showError("Please enter marks for " + item.subject + ".", item.input);
            return;
        }

        const marks = Number(item.value);

        if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
            showError(
                item.subject + " marks must be between 0 and 100.",
                item.input
            );
            return;
        }

        if (!Number.isInteger(marks)) {
            showError(
                item.subject + " marks must be a whole number.",
                item.input
            );
            return;
        }
    }

    const english = Number(englishValue);
    const computer = Number(computerValue);
    const maths = Number(mathsValue);

    const total = english + computer + maths;
    const percentage = (total / 300) * 100;

    let grade;
    let status;
    let message;

    if (english < 40 || computer < 40 || maths < 40) {
        grade = "F";
        status = "FAIL";
        message = "You did not pass every subject. Each subject requires at least 40 marks.";
    } else if (percentage >= 80) {
        grade = "A";
        status = "PASS";
        message = "Excellent performance! Keep up the great work.";
    } else if (percentage >= 70) {
        grade = "B";
        status = "PASS";
        message = "Very good work! Keep building on your progress.";
    } else if (percentage >= 60) {
        grade = "C";
        status = "PASS";
        message = "Good effort! You can improve further with consistent practice.";
    } else if (percentage >= 50) {
        grade = "D";
        status = "PASS";
        message = "You passed. Focus on improving your weaker subjects.";
    } else {
        grade = "F";
        status = "FAIL";
        message = "Your overall percentage is below 50%. Keep practicing and try again.";
    }

    document.getElementById("showName").textContent = name;
    document.getElementById("showTotal").textContent = total;
    animatePercentage(percentage);
    document.getElementById("showGrade").textContent = grade;

    document.getElementById("showEnglish").textContent =
        english + " / 100";
    document.getElementById("showComputer").textContent =
        computer + " / 100";
    document.getElementById("showMaths").textContent =
        maths + " / 100";

    document.getElementById("statusBadge").textContent = status;
    document.getElementById("statusBadge").classList.toggle(
        "fail",
        status === "FAIL"
    );

    document.getElementById("message").textContent = message;
    document.getElementById("message").classList.toggle(
        "fail",
        status === "FAIL"
    );

    resultPlaceholder.hidden = true;
    resultCard.hidden = false;

    resultForm.reset();
    clearErrors();
});

resetBtn.addEventListener("click", function() {
    resultForm.reset();
    clearErrors();

    resultCard.hidden = true;
    resultPlaceholder.hidden = false;

    studentName.focus();
});