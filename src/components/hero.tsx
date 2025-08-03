import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Hero() {
  return (
    <section id="home" className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-center">
      <Image
        src="https://placehold.co/1920x1080.png"
        alt="A vibrant display of healthy food"
        fill
        className="object-cover object-center -z-10 brightness-[0.6]"
        priority
        data-ai-hint="vibrant healthy food"
      />
      <div className="container px-4 md:px-6 text-foreground">
        <div className="mx-auto max-w-3xl space-y-6">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline leading-tight text-white">
            Rediscover Your Vitality. <br />
            Eat Well, Live Fully.
          </h1>
          <p className="text-lg md:text-xl text-white/90">
            Personalized nutrition coaching to help you achieve your health goals, balance your body, and find lasting wellness.
          </p>
          <div>
            <Button size="lg" asChild>
              <Link href="#booking" className="font-bold">Book a Consultation</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
