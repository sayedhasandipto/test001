// CSS-only iridescent sphere. It avoids a WebGL context so the page stays light on low-spec machines.
export function ChromeOrb() {
  return (
    <div aria-hidden="true" className="relative size-full">
      <div
        className="absolute inset-0 rounded-full opacity-50 blur-2xl"
        style={{
          background: 'conic-gradient(from 200deg, #55e6ff, #8857ff, #d7ff64, #ff786b, #55e6ff)',
        }}
      />
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.95) 0 4%, rgba(255,255,255,0.2) 12%, transparent 30%), conic-gradient(from 120deg, #14172b, #55e6ff55, #8857ff, #202034, #d7ff6455, #14172b, #ff786b44, #8857ff, #14172b)',
          boxShadow:
            'inset -18px -22px 48px rgba(0,0,0,0.7), inset 14px 18px 36px rgba(255,255,255,0.12), 0 30px 80px -20px rgba(136,87,255,0.6)',
        }}
      />
      <div className="absolute inset-[18%] animate-orbit rounded-full border border-white/20 border-t-lime" style={{ animationDuration: '18s' }} />
    </div>
  )
}
