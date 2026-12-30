(() => {
  const key = "marshal_privacy_notice_v2";
  try { if (localStorage.getItem(key) === "seen") return; } catch {}
  const notice = document.createElement("dialog");
  notice.className = "marshal-privacy-notice";
  notice.setAttribute("aria-labelledby", "marshal-privacy-title");
  notice.innerHTML = `<h2 id="marshal-privacy-title">Cookies &amp; privacy</h2><p>This website does not use advertising or visitor-tracking cookies in its own code. External services may process technical request data. Learn more in our <a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a>.</p><button type="button" autofocus>Got it</button>`;
  notice.querySelector("button").addEventListener("click", () => {
    try { localStorage.setItem(key, "seen"); } catch {}
    notice.close();
  });
  notice.addEventListener("cancel", (event) => {
    event.preventDefault();
    notice.querySelector("button").click();
  });
  notice.addEventListener("close", () => {
    document.documentElement.classList.remove("privacy-modal-open");
    notice.remove();
  });
  document.body.append(notice);
  notice.showModal();
  document.documentElement.classList.add("privacy-modal-open");
})();
