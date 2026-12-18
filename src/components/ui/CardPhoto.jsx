/**
 * Photo header for a catalogue card. Shows the photo with a dark gradient for legibility,
 * and falls back to the colour band when no photo is set.
 */
export default function CardPhoto({ src, fallback, children }) {
  return (
    <div className="relative h-44 overflow-hidden text-white" style={src ? undefined : { background: fallback }}>
      {src && <img src={src} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />}
      <span className="absolute inset-0 bg-gradient-to-t from-forestDark/85 via-forestDark/25 to-transparent" aria-hidden="true" />
      <div className="relative flex h-full flex-col justify-between p-4">{children}</div>
    </div>
  );
}
