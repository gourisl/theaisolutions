import { Landmark, ShoppingCart, Factory, Truck, Heart, Building2 } from "lucide-react";

const IndustriesSection = () => {
  const industries = [
    {
      icon: Landmark,
      name: "Finance & Banking",
      description: "Fraud detection, risk analytics, regulatory compliance, and automated reporting.",
    },
    {
      icon: ShoppingCart,
      name: "Retail",
      description: "Demand forecasting, customer insights, inventory optimization, and personalization.",
    },
    {
      icon: Factory,
      name: "Manufacturing",
      description: "Predictive maintenance, quality control, production optimization, and supply chain AI.",
    },
    {
      icon: Truck,
      name: "Supply Chain & Logistics",
      description: "Route optimization, demand planning, warehouse automation, and delivery prediction.",
    },
    {
      icon: Heart,
      name: "Healthcare",
      description: "Automated records, diagnostic assistance, patient analytics, and operational efficiency.",
    },
    {
      icon: Building2,
      name: "Government",
      description: "Public service automation, data analytics, citizen engagement, and compliance management.",
    },
  ];

  return (
    <section id="industries" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Industries</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            Industries We Serve
          </h2>
          <p className="text-muted-foreground text-lg">
            Our AI solutions are tailored to meet the unique challenges 
            and opportunities across diverse industry verticals.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry) => (
            <div
              key={industry.name}
              className="group flex items-start gap-4 p-6 rounded-xl bg-card border border-border hover:border-accent/30 hover:bg-accent/5 transition-all duration-300"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                <industry.icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors duration-300" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  {industry.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {industry.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
