export default function Confidentialite() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      <div className="max-w-2xl mx-auto px-6 py-20">
        <a href="/voxa" className="text-sm text-[#888888] hover:text-[#111111] transition-colors mb-10 inline-block">
          ← Retour
        </a>

        <h1 className="text-3xl font-bold text-[#111111] mb-2" style={{ letterSpacing: "-0.02em" }}>
          Politique de confidentialité
        </h1>
        <p className="text-sm text-[#888888] mb-10">En vigueur au 1er mars 2026</p>

        <div className="space-y-8 text-[#444444] text-sm leading-relaxed">

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">1. Responsable du traitement</h2>
            <p>
              [Nom de la société], [forme juridique], [adresse], est responsable du traitement des données
              personnelles collectées via le site voxa.fr et l&apos;application Voxa.<br />
              Contact DPO : <a href="mailto:contact@voxa.fr" className="underline hover:text-[#111111]">contact@voxa.fr</a>
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">2. Données collectées</h2>
            <p>Voxa collecte les données suivantes :</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Données d&apos;inscription :</strong> nom, prénom, email professionnel, nom de l&apos;entreprise, secteur d&apos;activité</li>
              <li><strong>Données d&apos;usage :</strong> devis et factures créés, historique vocal anonymisé, préférences de catalogue</li>
              <li><strong>Données techniques :</strong> adresse IP, type de navigateur, logs de connexion</li>
              <li><strong>Données de paiement :</strong> traitées directement par notre prestataire de paiement (Stripe) — Voxa ne stocke aucune donnée bancaire</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">3. Finalités du traitement</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse mt-2">
                <thead>
                  <tr className="border-b border-[#EEEEEE]">
                    <th className="text-left py-2 pr-4 text-[#111111] font-semibold">Finalité</th>
                    <th className="text-left py-2 pr-4 text-[#111111] font-semibold">Base légale</th>
                    <th className="text-left py-2 text-[#111111] font-semibold">Durée de conservation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5F5F5]">
                  <tr>
                    <td className="py-2 pr-4">Fourniture du service</td>
                    <td className="py-2 pr-4">Exécution du contrat</td>
                    <td className="py-2">Durée de l&apos;abonnement + 1 an</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Gestion des paiements</td>
                    <td className="py-2 pr-4">Obligation légale</td>
                    <td className="py-2">10 ans (obligations comptables)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Amélioration du service</td>
                    <td className="py-2 pr-4">Intérêt légitime</td>
                    <td className="py-2">2 ans</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Communication commerciale</td>
                    <td className="py-2 pr-4">Consentement</td>
                    <td className="py-2">Jusqu&apos;au désabonnement</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">4. Partage des données</h2>
            <p>Voxa ne vend pas vos données. Elles peuvent être partagées avec :</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Pennylane</strong> (si vous activez la synchronisation, sur votre initiative)</li>
              <li><strong>Stripe</strong> pour le traitement des paiements</li>
              <li><strong>Prestataires techniques</strong> (hébergement Vercel, infrastructure cloud) dans le cadre de contrats garantissant la protection des données</li>
            </ul>
            <p className="mt-2">
              Ces sous-traitants sont soumis à des obligations contractuelles strictes conformes au RGPD.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">5. Transferts hors UE</h2>
            <p>
              Certains de nos prestataires (Vercel, Stripe) sont basés aux États-Unis. Ces transferts sont
              encadrés par les clauses contractuelles types approuvées par la Commission européenne, conformément
              à l&apos;article 46 du RGPD.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">6. Vos droits</h2>
            <p>Conformément au RGPD, vous disposez des droits suivants :</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Accès</strong> : obtenir une copie de vos données</li>
              <li><strong>Rectification</strong> : corriger des données inexactes</li>
              <li><strong>Effacement</strong> : demander la suppression de vos données</li>
              <li><strong>Portabilité</strong> : recevoir vos données dans un format structuré</li>
              <li><strong>Opposition</strong> : vous opposer à certains traitements</li>
              <li><strong>Limitation</strong> : restreindre temporairement un traitement</li>
            </ul>
            <p className="mt-2">
              Pour exercer ces droits : <a href="mailto:contact@voxa.fr" className="underline hover:text-[#111111]">contact@voxa.fr</a>.
              Réponse sous 30 jours. Vous pouvez également introduire une réclamation auprès de la{" "}
              <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#111111]">
                CNIL
              </a>.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">7. Cookies</h2>
            <p>
              Voxa utilise des cookies strictement nécessaires au fonctionnement du service (session, préférences)
              et des cookies analytiques anonymisés pour mesurer l&apos;audience. Aucun cookie publicitaire
              tiers n&apos;est déposé. Vous pouvez gérer vos préférences depuis les paramètres de votre
              navigateur.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">8. Sécurité</h2>
            <p>
              Voxa met en œuvre des mesures techniques et organisationnelles adaptées pour protéger vos données :
              chiffrement TLS en transit, chiffrement au repos, accès restreints aux données, journalisation des
              accès. En cas de violation de données susceptible d&apos;engendrer un risque pour vos droits, vous
              serez informé dans les délais légaux.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#111111] mb-3">9. Modifications</h2>
            <p>
              Cette politique peut être mise à jour. En cas de modification substantielle, vous serez informé
              par email au moins 15 jours avant l&apos;entrée en vigueur des changements.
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
