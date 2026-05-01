interface SectionIntroProps {
  eyebrow?: string;
  title: string;
  accent?: string;
  description: string;
  align?: "left" | "center";
}

export const SectionIntro = ({
  eyebrow,
  title,
  accent,
  description,
  align = "center",
}: SectionIntroProps) => (
  <div className={`section-intro section-intro--${align}`}>
    {eyebrow ? <span className="section-eyebrow">{eyebrow}</span> : null}
    <h2 className="section-title">
      {title}
      {accent ? <span>{accent}</span> : null}
    </h2>
    <p className="section-description">{description}</p>
  </div>
);
