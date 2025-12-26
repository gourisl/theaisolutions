import { Zap, Shield, Globe, Code, HeadphonesIcon, TrendingUp } from "lucide-react";

const WhyUsSection = () => {
  const reasons = [
    {
      icon: Code,
      title: "Global-Standard AI Engineering",
      description: "World-class AI capabilities with cutting-edge machine learning and deep learning expertise.",
    },
    {
      icon: Zap,
      title: "Rapid Deployment",
      description: "Faster time-to-value with streamlined development processes and agile methodologies.",
    },
    {
      icon: Shield,
      title: "Data Privacy & Compliance",
      description: "GDPR, ISO 27001, UAE data laws, and India DPDP compliant. Your data security is our priority.",
    },
    {
      icon: Globe,
      title: "Cloud-First Architecture",
      description: "Scalable solutions built on Azure, AWS, and Google Cloud for seamless global deployment.",
    },
    {
      icon: TrendingUp,
      title: "Cost-Effective Solutions",
      description: "Competitive pricing without compromising on quality, delivering exceptional ROI.",
    },
    {
      icon: HeadphonesIcon,
      title: "Dedicated Support",
      description: "Customer success teams ensuring smooth adoption, training, and ongoing optimization.",
    },
  ];

  return (
    <section id="why-us" className="py-20 lg:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Your Trusted AI Partner
          </h2>
          <p className="text-primary-foreground/80 text-lg">
            We combine deep technical expertise with industry knowledge 
            to deliver AI solutions that drive real business outcomes.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="group text-center p-6"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary-foreground/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                <reason.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-3">
                {reason.title}
              </h3>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
