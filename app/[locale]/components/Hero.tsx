import { useTranslations } from "next-intl"
import Link from "next/link"

export default function Hero() {
  const t = useTranslations("hero")

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-16"
    >
      <div className="max-w-3xl text-center px-4">
        <div className="badge badge-primary badge-outline mb-6">
          {t("available")}
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          {t("title1")} <span className="text-primary">{t("title2")}</span>
        </h1>

        <p className="text-lg text-base-content/70 max-w-xl mx-auto mb-10">
          {t("subtitle1")}
        </p>
        <p className="text-lg text-base-content/70 max-w-xl mx-auto mb-10">
          {t("subtitle2")}
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <a href="#contact" className="btn btn-primary">
            {t("cta")}
          </a>
          <a href="#projects" className="btn btn-outline">
            {t("projects")}
          </a>
          <a href="/CV-melany-maigne.pdf" download className="btn btn-outline">
            {t("download")}
          </a>
        </div>
      </div>
    </section>
  )
}
