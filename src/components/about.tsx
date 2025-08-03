import Image from "next/image";

export function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-white">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="order-last lg:order-first">
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  About Dr. Evelyn Reed
                </h2>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  With over a decade of experience in nutritional science, Dr. Reed is dedicated to empowering individuals to take control of their health through personalized, evidence-based dietary plans. Her holistic approach addresses the root causes of health issues, fostering sustainable lifestyle changes.
                </p>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold">Specializations</h3>
                  <ul className="list-disc list-inside mt-2 text-muted-foreground space-y-1">
                    <li>Weight Management & Metabolic Health</li>
                    <li>Hormonal Balance & Women's Health</li>
                    <li>Gut Health & Digestive Disorders</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Credentials</h3>
                  <ul className="list-disc list-inside mt-2 text-muted-foreground space-y-1">
                    <li>Registered Dietitian Nutritionist (RDN)</li>
                    <li>Master of Science in Clinical Nutrition</li>
                    <li>Certified Specialist in Obesity and Weight Management (CSOWM)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <Image
              src="https://placehold.co/400x500.png"
              alt="Dr. Evelyn Reed"
              width={400}
              height={500}
              className="rounded-lg object-cover shadow-2xl"
              data-ai-hint="professional dietitian portrait"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
