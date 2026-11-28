// Petit confort : cliquer sur l'adresse affichée la copie dans le presse-papiers.
// Le lien mailto au-dessus reste fonctionnel dans tous les cas.
const adresse = document.querySelector(".contact-adresse");

if (adresse && navigator.clipboard) {
  adresse.style.cursor = "pointer";
  adresse.title = "Cliquer pour copier";
  const texteInitial = adresse.textContent;

  adresse.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(texteInitial.trim());
      adresse.textContent = "Adresse copiée !";
      setTimeout(() => {
        adresse.textContent = texteInitial;
      }, 1500);
    } catch (err) {
      // Silencieux : le lien "Écrire un email" au-dessus fonctionne toujours.
    }
  });
}
