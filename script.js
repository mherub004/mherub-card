(function () {
  var cardUrl = "https://card.iamahsan.org/";
  var vcardUrl = "https://card.iamahsan.org/mherub-ahsan.vcf";
  var feedback = document.getElementById("action-feedback");
  var year = document.getElementById("year");

  if (year) year.textContent = new Date().getFullYear();

  function showMessage(message) {
    if (!feedback) return;
    feedback.textContent = message;
    window.setTimeout(function () { feedback.textContent = ""; }, 2800);
  }

  function copyText(value, successMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(function () {
        showMessage(successMessage);
      }).catch(function () {
        showMessage(value);
      });
    } else {
      showMessage(value);
    }
  }

  var shareButton = document.getElementById("share-contact");
  if (shareButton) {
    shareButton.addEventListener("click", function () {
      if (navigator.share) {
        navigator.share({
          title: "Mherub Ahsan — Contact",
          text: "Save my contact details.",
          url: cardUrl
        }).catch(function (error) {
          if (error && error.name !== "AbortError") showMessage("Share cancelled or unavailable.");
        });
      } else {
        copyText(cardUrl, "CARD LINK COPIED");
      }
    });
  }

  var copyLink = document.getElementById("copy-link");
  if (copyLink) {
    copyLink.addEventListener("click", function () {
      copyText(cardUrl, "CARD LINK COPIED");
    });
  }
})();