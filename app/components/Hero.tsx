export default function Hero() {
    return(
        <section id="hero" className="min-h-screen flex items-center justify-center pt-16">
            <div className="max-w-3xl text-center px-4">

                <div className="badge badge-primary badge-outline mb-6">
                    Disponible · Bordeaux &amp; remote
                </div>

                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                    Développeuse{" "}
                    <span className="text-primary">Full Stack</span>
                </h1>

                <p className="text-lg text-base-content/70 max-w-xl mx-auto mb-10">
                    Symfony · PHP · JavaScript
                </p>
                <p className="text-lg text-base-content/70 max-w-xl mx-auto mb-10">4 ans d'expérience en agence sur des projets web en production.</p>

                <div className="flex flex-wrap gap-4 justify-center">
                    <a href="#contact" className="btn btn-primary">
                        Me contacter →
                    </a>
                    <a href="#projects" className="btn btn-outline">
                        Voir mes projets
                    </a>
                    <a href="/CV-melany-maigne.pdf" download className="btn btn-outline">
                        ↓ Télécharger le CV
                    </a>
                </div>

            </div>
        </section>
    )
}