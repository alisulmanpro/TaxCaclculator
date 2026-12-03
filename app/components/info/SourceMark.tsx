import { sourceLogo, type OfficialSourceId } from "@/lib/official-sources";
import { Icon } from "./icons";

/** The logo of an official source when a file was added to public/sources/, otherwise a plain book icon. */
export default function SourceMark({ id }: { id: OfficialSourceId }) {
  const logo = sourceLogo(id);
  if (!logo) {
    return (
      <span className="ft-icon">
        <Icon name="book" size={22} />
      </span>
    );
  }
  return (
    <span className="ft-source-logo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo} alt="" height={40} loading="lazy" decoding="async" />
    </span>
  );
}
