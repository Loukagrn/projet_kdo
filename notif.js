// Colle ta clé Web3Forms entre les guillemets :
const CLE = "c2cae7ae-7d3f-4f6a-93dc-0a1c08c13934";

// Envoie un e-mail à chaque ouverture du lien. Seule l'heure est envoyée.
// Ouvre une fois le lien avec ?moi à la fin pour que ton appareil ne compte plus.
(() => {
  try {
    if (new URLSearchParams(location.search).has("moi")) localStorage.setItem("moi", "1");
    if (localStorage.getItem("moi") || sessionStorage.getItem("vu") || navigator.webdriver) return;
    if (CLE.startsWith("COLLE")) return;
    const f = new FormData();
    f.append("access_key", CLE.trim());
    f.append("subject", "Ta surprise vient d'être ouverte");
    f.append("from_name", "Page surprise");
    f.append("message", "Quelqu'un a ouvert le lien le " + new Date().toLocaleString("fr-FR", { dateStyle: "full", timeStyle: "short" }) + ".");
    fetch("https://api.web3forms.com/submit", { method: "POST", body: f, keepalive: true })
      .then(r => { if (r.ok) sessionStorage.setItem("vu", "1"); })
      .catch(() => {});
  } catch (_) {}
})();
