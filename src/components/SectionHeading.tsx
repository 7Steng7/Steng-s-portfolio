import type { IconType } from "react-icons";

type Props = {
  icon: IconType;
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
};

/** Encabezado de sección: el guiño pirata va en el "eyebrow", el título es claro. */
export default function SectionHeading({ icon: Icon, eyebrow, title, description, center = false }: Props) {
  return (
    <header className={`section-header ${center ? "mx-auto text-center" : ""}`}>
      <p className={`t-eyebrow ${center ? "justify-center" : ""}`}>
        <Icon aria-hidden className="i-md" />
        {eyebrow}
      </p>
      <h2 className="t-h2 mt-2">{title}</h2>
      {description && <p className="t-lead mt-4">{description}</p>}
    </header>
  );
}
