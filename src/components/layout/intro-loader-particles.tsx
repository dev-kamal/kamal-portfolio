import { INTRO_PARTICLES } from "@/lib/intro-loader";

export function IntroLoaderParticles() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {INTRO_PARTICLES.map((particle, index) => (
        <span
          className="intro-loader__particle"
          key={`${particle.left}-${particle.top}-${index}`}
          style={{
            background: `radial-gradient(circle, ${particle.color} 0%, transparent 72%)`,
            height: particle.size,
            left: particle.left,
            top: particle.top,
            width: particle.size,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
          }}
        />
      ))}
    </div>
  );
}
