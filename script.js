const form = document.getElementById("feedbackForm");
const feedbackList = document.getElementById("feedbackList");
const message = document.getElementById("message");
const clearBtn = document.getElementById("clearBtn");

let feedbacks = JSON.parse(localStorage.getItem("studentFeedbacks")) || [];

function displayFeedback() {
  feedbackList.innerHTML = "";

  if (feedbacks.length === 0) {
    feedbackList.innerHTML = '<p class="empty">No feedback submitted yet.</p>';
    return;
  }

  feedbacks.forEach((item) => {
    const card = document.createElement("div");
    card.className = "feedback-item";

    const title = document.createElement("h3");
    title.textContent = item.name + " - " + item.subject;

    const details = document.createElement("p");
    details.textContent = item.department + " | Rating: " + item.rating + "/5";

    const comment = document.createElement("p");
    comment.textContent = item.comments;

    card.append(title, details, comment);
    feedbackList.appendChild(card);
  });
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const rating = document.querySelector('input[name="rating"]:checked');
  if (!rating) return;

  const newFeedback = {
    name: document.getElementById("studentName").value.trim(),
    department: document.getElementById("department").value,
    subject: document.getElementById("subject").value.trim(),
    rating: rating.value,
    comments: document.getElementById("comments").value.trim()
  };

  feedbacks.unshift(newFeedback);
  localStorage.setItem("studentFeedbacks", JSON.stringify(feedbacks));
  displayFeedback();

  form.reset();
  message.textContent = "Feedback submitted successfully!";
  setTimeout(() => message.textContent = "", 3000);
});

clearBtn.addEventListener("click", function() {
  if (feedbacks.length && confirm("Are you sure you want to clear all feedback?")) {
    feedbacks = [];
    localStorage.removeItem("studentFeedbacks");
    displayFeedback();
    message.textContent = "All feedback cleared.";
  }
});

displayFeedback();
