import { useTranslations } from "next-intl"
import Link from "next/link"

export default function Navbar() {
  const t = useTranslations("nav")

  return (
    <div className="navbar fixed top-0 z-50 bg-base-100 bg-opacity-80 backdrop-blur-md border-b border-base-200">
      <div className="navbar-start">
        <Link href="#hero" className="text-xl font-bold text-primary">
          Melany Maigné
        </Link>
      </div>
      <div className="navbar-end hidden md:flex">
        <ul className="menu menu-horizontal gap-1">
          <li>
            <Link href="#about">{t("about")}</Link>
          </li>
          <li>
            <Link href="#skills">{t("skills")}</Link>
          </li>
          <li>
            <Link href="#projects">{t("projects")}</Link>
          </li>
          <li>
            <Link href="#experience">{t("experience")}</Link>
          </li>
          <li>
            <Link href="#contact">{t("contact")}</Link>
          </li>
        </ul>
      </div>
    </div>
  )
}
