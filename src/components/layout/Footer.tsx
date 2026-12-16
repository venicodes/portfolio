import { navLinks, siteConfig, socials } from "@/data/site";
import { SocialLinks } from "@/components/ui/SocialIcons";
import { CurrentYear } from "@/components/ui/CurrentYear";

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-bg">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_auto]">
        <div>
          <p className="font-display text-xl font-bold tracking-[0.18em]">
            {siteConfig.shortName}
            <span className="text-cyan">.</span>
          </p>
          <p className="mt-3 text-sm text-muted">{siteConfig.name}</p>
          <p className="text-sm text-muted">{siteConfig.title}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`/#${l.id}`} className="text-muted transition-colors hover:text-text">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <SocialLinks links={socials} />
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-muted sm:px-8">
          © <CurrentYear /> {siteConfig.name}. Designed &amp; built with Next.js and Three.js.
        </p>
      </div>
    </footer>
  );
}
