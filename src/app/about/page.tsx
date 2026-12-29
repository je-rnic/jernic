import type { Metadata } from "next";
import { aboutPage } from "@/content/site";
import FadeImage from "@/components/FadeImage";
import Quote from "@/components/case-study/Quote";
import MediaFrame from "@/components/media/MediaFrame";

export const metadata: Metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <main id="main">
      <header className="page-header about-header container">
        <h1 className="type-eyebrow about-header__title">{aboutPage.title}</h1>
      </header>

      <div className="about container">
        <div className="about__copy flow">
          <h2 className="type-display">a little about me</h2>
          {aboutPage.paragraphs.map((paragraph, index) => (
            <p key={paragraph} className="type-body">
              {paragraph}
            </p>
          ))}
          <Quote className="about__quote">
            <em>
              Currently working at Accenture, where I help improve enterprise digital products
              used across Singapore's public sector. With a background in Information Systems,
              frontend engineering and UX design, I'm particularly interested in how technology
              can make complex experiences simpler and more accessible.
            </em>
          </Quote>
        </div>

        <MediaFrame className="about__portrait" fit="cover">
          <FadeImage
            src="/images/background-about.jpeg"
            alt="Portrait of the author outdoors"
            fill
            sizes="(min-width: 90rem) 39rem, (min-width: 48rem) 45vw, 100vw"
            loading="eager"
          />
        </MediaFrame>
      </div>
    </main>
  );
}
