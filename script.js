// Week 8 | The same decision works for any time allowance.
const cedarMinutes = 30;

function checkTrail(available) {
  const gap = Math.abs(available - cedarMinutes);
  const unit = gap === 1 ? " minute" : " minutes";
  if (available < cedarMinutes) {
    return "Cedar Loop is " + gap + unit + " over your limit.";
  }
  if (available === cedarMinutes) {
    return "Cedar Loop fits exactly.";
  }
  return "Cedar Loop fits with " + gap + unit + " to spare.";
}

const result = document.querySelector("#result");

// Week 9 | React to typing, then check the time on request.
const walker = document.querySelector("#walker");
const preview = document.querySelector("#preview");
const minutes = document.querySelector("#minutes");

walker.addEventListener("input", function () {
  const name = walker.value.trim();
  preview.textContent = name ? "Walk for " + name : "Your walk";
  preview.classList.toggle("named", Boolean(name));
  result.textContent = "";
});

minutes.addEventListener("input", function () {
  result.textContent = "";
});

// Week 10 | Show each problem next to its field and focus the first one.
const planner = document.querySelector("#planner");

function showError(field, message) {
  document.getElementById(field.id + "-error").textContent = message;
  field.setAttribute("aria-invalid", String(Boolean(message)));
}

planner.addEventListener("submit", function (event) {
  event.preventDefault();
  const nameIssue = walker.value.trim() ? "" : "Enter a nickname.";
  const timeIssue = minutes.validity.valid ? "" : "Use a whole number of minutes greater than zero.";
  showError(walker, nameIssue);
  showError(minutes, timeIssue);
  result.textContent = "";

  if (nameIssue || timeIssue) {
    const firstProblem = nameIssue ? walker : minutes;
    firstProblem.focus();
    return;
  }
  result.textContent = checkTrail(minutes.valueAsNumber);
});

walker.addEventListener("input", function () {
  showError(walker, "");
});
minutes.addEventListener("input", function () {
  showError(minutes, "");
});
