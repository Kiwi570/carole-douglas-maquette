/* Parcours propres à Carole Douglas : demande de rendez-vous en trois étapes (simulée),
   choix prérempli depuis un bouton (?prestation=renaissance), récapitulatif en direct. */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  for (const taille of ['390×844', '1366×768']) {
    const { ctx, page } = await contexte({ taille: T(taille) });
    try {
      await page.goto(BASE + '/rendez-vous', { waitUntil: 'load' });
      await attendrePret(page);
      const f = page.locator('[data-rdv]');
      /* Continuer sans choix : message d'erreur, on reste à l'étape 1. */
      await f.locator('[data-etape="1"] [data-suivant]').click();
      await attendre(300);
      if (!(await f.locator('[data-etape="1"] .rdv-erreur').count())) R.echec('rendez-vous', 'aucun message quand on continue sans choisir de prestation', { page: '/rendez-vous', taille });
      await f.locator('input[name="prestation"][value="sophrologie"]').check({ force: true });
      await attendre(200);
      const recap = await page.locator('[data-recap-prestation]').textContent();
      if (!/Sophrologie/.test(recap || '') || !/65/.test(recap || '')) R.echec('rendez-vous', `récapitulatif non mis à jour (${recap})`, { page: '/rendez-vous', taille });
      await f.locator('[data-etape="1"] [data-suivant]').click();
      await attendre(600);
      if (!(await f.locator('[data-etape="2"]').isVisible())) R.echec('rendez-vous', 'l’étape 2 ne s’affiche pas', { page: '/rendez-vous', taille });
      await f.locator('input[name="lieu"][value="visio"]').check({ force: true });
      await f.locator('input[name="moment"][value="soir"]').check({ force: true });
      await f.locator('[data-etape="2"] [data-suivant]').click();
      await attendre(600);
      await page.fill('#r-nom', 'Essai Audit');
      await page.fill('#r-email', 'essai@exemple.fr');
      await page.fill('#r-tel', '06 00 00 00 00');
      const envoi = f.locator('[type="submit"]');
      await envoi.click();
      await attendre(400);
      if (!(await f.locator('[data-message-envoi]').isVisible())) R.echec('rendez-vous', 'pas de message « simulé » après l’envoi', { page: '/rendez-vous', taille });
      if (!(await envoi.isDisabled())) R.echec('rendez-vous', 'le bouton d’envoi reste actif (double envoi possible)', { page: '/rendez-vous', taille });
      /* Choix prérempli depuis un bouton. */
      await page.goto(BASE + '/rendez-vous?prestation=renaissance', { waitUntil: 'load' });
      await attendrePret(page);
      const coche = await page.locator('input[name="prestation"][value="renaissance"]').isChecked();
      const etape2 = await page.locator('[data-etape="2"]').isVisible();
      if (!coche || !etape2) R.echec('rendez-vous', 'le lien « Réserver l’appel découverte » ne préremplit pas la prestation', { page: '/rendez-vous', taille });
    } finally { await ctx.close(); }
  }
}
