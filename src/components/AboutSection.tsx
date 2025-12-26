import { Target, Eye, Heart } from "lucide-react";

const AboutSection = () => {
  const values = [
    {
      icon: Eye,
      title: "Our Vision",
      description: "To empower every organization with intelligent, autonomous, and ethical AI solutions that redefine productivity and accelerate the world's transition into a smarter business era.",
    },
    {
      icon: Target,
      title: "Our Mission",
      description: "To design and deliver cutting-edge, scalable, and secure AI systems that automate conventional activities, enhance operational efficiency, and create measurable value for enterprises globally.",
    },
    {
      icon: Heart,
      title: "Our Values",
      description: "Innovation First • Ethical Intelligence • Customer-Centric Design • Excellence in Execution • Continuous Learning • Data Privacy & Trust",
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">About Us</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            Transforming Businesses Through{" "}
            <span className="text-gradient">Intelligent Automation</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            theaisolutions is a next-generation artificial intelligence and automation technology company 
            committed to transforming businesses through intelligent, scalable, and secure AI solutions.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-accent/30 transition-all duration-300 hover:shadow-lg"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                <value.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-4">
                {value.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
