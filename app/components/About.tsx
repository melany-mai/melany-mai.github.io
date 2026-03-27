export default function About() {
    return (
        <section id="about" className="py-24 px-4 max-w-5xl mx-auto">

            <p className="text-sm font-semibold tracking-widest text-primary uppercase mb-3">
                À propos
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-12">
                Qui <span className="text-primary">suis-je</span> ?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                <div className="space-y-4 text-base-content/70 leading-relaxed">
                    <p>
                        Développeuse full stack passionnée, j'ai forgé mon expérience pendant 4 ans
                        au sein d'agences web. Mon terrain de jeu principal ? Symfony pour le backend,
                        avec une vraie appétence pour le front-end moderne (Vue, React, Angular).
                    </p>
                    <p>
                        Titulaire d'un Expert en Développement Logiciel (RNCP Niveau 7 — Bac+5),
                        je suis à l'aise sur de la logique métier complexe, la conception d'API
                        Platform ou l'optimisation SQL.
                    </p>
                    <p>
                        Quand je ne code pas, je collectionne les plantes d'intérieur et je planifie
                        mon prochain voyage en van 🌿
                    </p>
                    <div className="flex gap-3 pt-2">
                        <a href="https://github.com/melany-mai" target="_blank" className="btn btn-outline btn-sm">
                            GitHub →
                        </a>
                        <a href="https://linkedin.com/in/melany-maigne" target="_blank" className="btn btn-outline btn-sm">
                            LinkedIn →
                        </a>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="stat bg-base-200 rounded-2xl">
                        <div className="stat-value text-primary">4</div>
                        <div className="stat-desc">ans d'expérience</div>
                    </div>
                    <div className="stat bg-base-200 rounded-2xl">
                        <div className="stat-value text-primary">8+</div>
                        <div className="stat-desc">projets livrés</div>
                    </div>
                    <div className="stat bg-base-200 rounded-2xl">
                        <div className="stat-value text-primary">C1</div>
                        <div className="stat-desc">Anglais</div>
                    </div>
                    <div className="stat bg-base-200 rounded-2xl">
                        <div className="stat-value text-primary">895</div>
                        <div className="stat-desc">Opquast /1000</div>
                    </div>
                </div>

            </div>
        </section>
    )
}