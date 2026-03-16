export default function MentionsLegales() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      <div className="max-w-2xl mx-auto px-6 py-20">
        <a href="/voxa" className="text-sm text-[#888888] hover:text-[#111111] transition-colors mb-10 inline-block">
          ← Retour
        </a>

        <h1 className="text-3xl font-bold text-[#111111] mb-10" style={{ letterSpacing: "-0.02em" }}>
          Mentions légales
        </h1>

        <div className="space-y-8 text-[#444444] text-sm leading-relaxed">
          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">Éditeur du site</h2>
            <p>
              Le site <strong>voxa.fr</strong> est édité par la société <strong>[Nom de la société]</strong>,
              [forme juridique] au capital de [montant] €, immatriculée au Registre du Commerce et des Sociétés
              de [ville] sous le numéro SIREN [000 000 000].
            </p>
            <p className="mt-2">
              Siège social : [adresse complète]<br />
              Numéro de TVA intracommunautaire : FR[XX 000 000 000]<br />
              Email : contact@voxa.fr
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">Directeur de la publication</h2>
            <p>[Prénom Nom], en qualité de [fonction].</p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">Hébergement</h2>
            <p>
              Le site est hébergé par <strong>Vercel Inc.</strong><br />
              440 N Barranca Ave #4133, Covina, CA 91723, États-Unis<br />
              <a href="https://vercel.com" className="underline hover:text-[#111111]">vercel.com</a>
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">Propriété intellectuelle</h2>
            <p>
              L&apos;ensemble du contenu de ce site (textes, images, logos, icônes, code source) est la propriété
              exclusive de [Nom de la société] ou de ses partenaires. Toute reproduction, représentation,
              modification ou exploitation, totale ou partielle, sans autorisation écrite préalable est interdite
              et constitue une contrefaçon sanctionnée par le Code de la propriété intellectuelle.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">Limitation de responsabilité</h2>
            <p>
              [Nom de la société] s&apos;efforce de maintenir les informations publiées sur ce site aussi précises
              et à jour que possible. Toutefois, elle ne saurait garantir l&apos;exactitude, la complétude ou
              l&apos;actualité de ces informations et décline toute responsabilité pour les dommages directs ou
              indirects résultant de l&apos;utilisation du site.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">Données personnelles</h2>
            <p>
              Les informations collectées via les formulaires de ce site font l&apos;objet d&apos;un traitement
              informatique destiné à la gestion de la relation client. Pour en savoir plus, consultez notre{" "}
              <a href="/voxa/confidentialite" className="underline hover:text-[#111111]">
                Politique de confidentialité
              </a>.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">Droit applicable</h2>
            <p>
              Les présentes mentions légales sont soumises au droit français. En cas de litige, les tribunaux
              français seront seuls compétents.
            </p>
          </section>

          <p className="text-xs text-[#999999] pt-4 border-t border-[#EEEEEE]">
            Dernière mise à jour : mars 2026
          </p>
        </div>
      </div>
    </div>
  );
}
