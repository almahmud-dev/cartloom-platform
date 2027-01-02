import Link from "next/link";

export default function SectionHeading({ title, href, linkText = "View all" }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="heading-section">{title}</h2>
      {href && (
        <Link href={href} className="text-sm font-medium text-brand">
          {linkText} →
        </Link>
      )}
    </div>
  );
}
