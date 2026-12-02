import Image from "next/image";

export function HeroArtwork() {
  return (
    <div
      className="hero-art relative mx-auto flex aspect-square w-full max-w-[500px] items-center justify-center"
      aria-hidden="true"
    >
      <div className="hero-art-aura absolute inset-[7%] rounded-full" />
      <div className="hero-art-float relative size-full">
        <Image
          src="/images/hero/steiden-glass-object.png"
          alt=""
          width={640}
          height={640}
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 48vw, 500px"
          preload
          className="hero-glass-object relative z-10 size-full object-contain"
        />
      </div>
    </div>
  );
}
