export function AmbientBackdrop() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-20">
        <div className="gov-grid absolute inset-0 opacity-45" />
        <div className="absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(circle_at_top,rgba(69,119,182,0.18),transparent_54%)]" />
        <div className="hero-orb absolute left-[8%] top-24 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(111,163,213,0.26),rgba(111,163,213,0))]" />
        <div className="hero-orb absolute right-[10%] top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(46,127,137,0.16),rgba(46,127,137,0))]" style={{ animationDelay: "1.4s" }} />
        <div className="hero-orb absolute bottom-16 left-[28%] h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(182,148,93,0.11),rgba(182,148,93,0))]" style={{ animationDelay: "0.7s" }} />
      </div>
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-24 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),transparent)]" />
    </>
  )
}
