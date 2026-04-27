export function PageBackground({ url, variant = 'default' }: { url: string, variant?: 'default' | 'bio' | 'music' }) {
  return (
    <>
      {variant === 'music' && (
        <div className="absolute inset-0 z-0 bg-[#041c2c]" />
      )}
      <div 
        className={`absolute inset-0 z-0 bg-cover bg-no-repeat ${
          variant === 'music' ? 'opacity-50 bg-top mix-blend-luminosity' : 'opacity-40 bg-center mix-blend-luminosity'
        }`}
        style={{ backgroundImage: `url("${url}")` }}
      />
      
      {variant === 'music' ? (
        // Start much lighter at top to reveal desktop texture, deeply fading to black
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#041c2c]/10 via-[#010a10]/80 to-black" />
      ) : (
        // Standard home/bio gradient: dark teal at the bottom fading up
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#041c2c] via-[#041c2c]/80 to-transparent" />
      )}
      
      <div className="absolute inset-0 z-0 bg-teal-900/10 mix-blend-overlay pointer-events-none" />
    </>
  );
}
