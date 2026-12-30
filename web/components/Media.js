export default function Media({ src, titre, className = "" }) {
  if (!src) return <div className={`bg-green-100 ${className}`} />;
  if (/\.(mp4|webm)$/i.test(src))
    return <video src={src} aria-label={titre} className={`object-cover ${className}`} autoPlay muted loop playsInline controls />;
  return <img src={src} alt={titre} className={`object-cover ${className}`} />;
}