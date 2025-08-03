import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah L.",
    avatar: "SL",
    quote: "Working with Dr. Reed changed my life. I've never felt more energetic and in control of my health. Her personalized approach made all the difference.",
  },
  {
    name: "Michael B.",
    avatar: "MB",
    quote: "I struggled with weight management for years. Dr. Reed's guidance was practical, sustainable, and incredibly effective. I'm so grateful for her support.",
  },
  {
    name: "Jessica P.",
    avatar: "JP",
    quote: "My digestive issues are finally under control. The gut health plan was easy to follow and has had a profound impact on my daily life. Highly recommended!",
  },
  {
    name: "David C.",
    avatar: "DC",
    quote: "The hormone balance program was a game-changer for my energy levels and mood. Dr. Reed is knowledgeable, compassionate, and truly invested in her clients' success.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-white">
      <div className="container px-6 md:px-10">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Success Stories from Our Clients
          </h2>
          <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl">
            Hear what others have to say about their journey with Vitality Hub.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="h-full flex flex-col justify-between">
                    <CardContent className="flex flex-col items-center text-center gap-4 p-6">
                       <div className="flex gap-0.5 text-accent">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-current" />
                        ))}
                      </div>
                      <p className="text-base text-muted-foreground italic">
                        "{testimonial.quote}"
                      </p>
                      <div className="flex items-center gap-3 pt-4">
                        <Avatar>
                           <AvatarImage src={`https://placehold.co/40x40.png?text=${testimonial.avatar}`} />
                          <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
