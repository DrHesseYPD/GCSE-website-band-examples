function validateNewsletterForm(event) {
  if (event && event.preventDefault) {
    event.preventDefault();
  }

  const emailField = document.getElementById("userEmail");
  const feedback = document.getElementById("formFeedback");
  if (!emailField || !feedback) return false;

  const emailInput = emailField.value.trim();

  if (emailInput === "") {
    feedback.textContent = "Error: Email field cannot be empty. Please enter your email address.";
    feedback.style.color = "#d32f2f";
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(emailInput)) {
    feedback.textContent = "Error: Please enter a valid email address format (e.g. name@domain.com).";
    feedback.style.color = "#d32f2f";
    return false;
  }

  feedback.textContent = "Success! You have been subscribed to cycling tips and route alerts.";
  feedback.style.color = "#2e7d32";

  emailField.value = "";
  return true;
}

document.addEventListener("DOMContentLoaded", function() {
  const isLocalFile = window.location.protocol === "file:";
  if (isLocalFile) {
    const videoContainers = document.querySelectorAll(".video-container");
    videoContainers.forEach(function(container) {
      const videoId = container.getAttribute("data-videoid");
      const videoTitle = container.getAttribute("data-title") || "Watch Cycle Safety Video";
      const domain = "youtube" + ".com";
      const ytUrl = "https://www." + domain + "/watch?v=" + videoId;
      container.innerHTML = '<div class="video-fallback-card"><h4>' + videoTitle + '</h4><p>Local File Mode Detected. Video embeds require web server hosting.</p><a href="' + ytUrl + '" target="_blank" rel="noopener" class="play-youtube-btn">Watch Video directly</a></div>';
    });
  }
});