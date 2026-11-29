(function () {
  var cardUrl = "https://card.iamahsan.org/";
  var feedback = document.getElementById("feedback");
  var year = document.getElementById("year");

  if (year) year.textContent = new Date().getFullYear();

  function announce(message) {
    if (!feedback) return;
    feedback.textContent = message;
  }

  function copyLink() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cardUrl).then(function () {
        announce("LINK COPIED — READY TO SHARE");
      }).catch(function () {
        announce("Copy unavailable. Share this address: " + cardUrl);
      });
    } else {
      announce("Share this address: " + cardUrl);
    }
  }

  var shareButton = document.getElementById("share-contact");
  if (shareButton) {
    shareButton.addEventListener("click", function () {
      if (navigator.share) {
        navigator.share({
          title: "Mherub Ahsan — Contact",
          text: "My contact card. Save my details or get in touch.",
          url: cardUrl
        }).catch(function (error) {
          if (error && error.name !== "AbortError") announce("Sharing is unavailable on this device. Use Copy Link instead.");
        });
      } else {
        copyLink();
      }
    });
  }

  var copyButton = document.getElementById("copy-link");
  if (copyButton) copyButton.addEventListener("click", copyLink);
})();