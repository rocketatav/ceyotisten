import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Leaf, Scale, FlaskConical } from "lucide-react";

const services = [
  {
    icon: <Scale className="h-8 w-8 text-primary" />,
    title: "Weight Management",
    description: "Achieve and maintain your ideal weight with a personalized plan that fits your lifestyle and preferences.",
  },
  {
    icon: <FlaskConical className="h-8 w-8 text-primary" />,
    title: "Hormone Balance",
    description: "Address hormonal imbalances through targeted nutrition to improve energy, mood, and overall well-being.",
  },
  {
    icon: <Leaf className="h-8 w-8 text-primary" />,
    title: "Gut Health",
    description: "Optimize your digestive health to enhance nutrient absorption, reduce inflammation, and boost immunity.",
  },
];

export function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-6 md:px-10">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Our Approach to Your Health
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We focus on three key areas to build a foundation for lifelong health and vitality. Our methods are science-backed and tailored to you.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-12 lg:max-w-none mt-12">
          {services.map((service, index) => (
            <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="items-center">
                {service.icon}
                <CardTitle className="mt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
