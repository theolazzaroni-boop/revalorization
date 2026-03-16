export default function CGU() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      <div className="max-w-2xl mx-auto px-6 py-20">
        <a href="/voxa" className="text-sm text-[#888888] hover:text-[#111111] transition-colors mb-10 inline-block">
          ← Retour
        </a>

        <h1 className="text-3xl font-bold text-[#111111] mb-2" style={{ letterSpacing: "-0.02em" }}>
          Conditions Générales d&apos;Utilisation
        </h1>
        <p className="text-sm text-[#888888] mb-10">En vigueur au 1er mars 2026</p>

        <div className="space-y-8 text-[#444444] text-sm leading-relaxed">

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">1. Objet</h2>
            <p>
              Les présentes Conditions Générales d&apos;Utilisation (CGU) régissent l&apos;accès et
              l&apos;utilisation du service Voxa, plateforme SaaS de création de devis et factures par dictée
              vocale, éditée par [Nom de la société] (ci-après « Voxa »). Toute utilisation du service implique
              l&apos;acceptation pleine et entière des présentes CGU.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">2. Accès au service</h2>
            <p>
              Voxa est accessible aux professionnels (TPE, PME, indépendants) disposant d&apos;un compte valide.
              L&apos;accès est nominatif et les identifiants sont strictement personnels. L&apos;utilisateur est
              responsable de la confidentialité de ses accès et de toute activité effectuée depuis son compte.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">3. Description du service</h2>
            <p>Voxa permet à ses utilisateurs de :</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Créer des devis et factures par dictée vocale</li>
              <li>Exporter des documents au format PDF</li>
              <li>Synchroniser les documents avec Pennylane (plan Pro)</li>
              <li>Gérer un catalogue de prix et un historique vocal</li>
            </ul>
            <p className="mt-2">
              Voxa se réserve le droit de faire évoluer les fonctionnalités du service sans préavis, dans la
              mesure où ces modifications n&apos;altèrent pas substantiellement le service souscrit.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">4. Tarifs et facturation</h2>
            <p>
              Les abonnements sont proposés en formule mensuelle ou annuelle selon les tarifs en vigueur affichés
              sur la page Tarifs. Le paiement est dû en début de période. En cas de non-paiement, Voxa se réserve
              le droit de suspendre l&apos;accès au service sans préavis.
            </p>
            <p className="mt-2">
              Les tarifs peuvent être modifiés. L&apos;utilisateur sera informé par email au moins 30 jours avant
              toute modification tarifaire.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">5. Résiliation</h2>
            <p>
              L&apos;utilisateur peut résilier son abonnement à tout moment depuis son espace client. La
              résiliation prend effet à la fin de la période d&apos;abonnement en cours. Aucun remboursement
              prorata temporis n&apos;est effectué sauf disposition légale contraire.
            </p>
            <p className="mt-2">
              Voxa peut résilier un compte en cas de violation des présentes CGU, de comportement abusif ou
              frauduleux, avec un préavis de 48h sauf urgence.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">6. Données et confidentialité</h2>
            <p>
              Les données saisies par l&apos;utilisateur (clients, devis, factures) lui appartiennent. Voxa ne
              revendique aucun droit de propriété sur ces données et s&apos;engage à ne pas les exploiter à des
              fins commerciales. Pour plus de détails, consultez notre{" "}
              <a href="/voxa/confidentialite" className="underline hover:text-[#111111]">
                Politique de confidentialité
              </a>.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">7. Disponibilité et maintenance</h2>
            <p>
              Voxa s&apos;engage à maintenir une disponibilité du service de 99 % par mois hors maintenance
              planifiée. Des interruptions ponctuelles peuvent survenir pour des raisons techniques. Voxa ne
              saurait être tenu responsable des préjudices résultant d&apos;une indisponibilité temporaire.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">8. Limitation de responsabilité</h2>
            <p>
              Voxa est un outil d&apos;aide à la création de documents commerciaux. Il appartient à
              l&apos;utilisateur de vérifier la conformité des documents générés avant leur envoi. Voxa ne
              saurait être tenu responsable d&apos;erreurs dans les documents produits, ni de pertes financières
              qui en résulteraient.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">9. Droit applicable et litiges</h2>
            <p>
              Les présentes CGU sont soumises au droit français. En cas de litige, une solution amiable sera
              recherchée en priorité. À défaut, les tribunaux compétents de [ville du siège social] seront seuls
              compétents.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">10. Contact</h2>
            <p>
              Pour toute question relative aux présentes CGU : <a href="mailto:contact@voxa.fr" className="underline hover:text-[#111111]">contact@voxa.fr</a>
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
