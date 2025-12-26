import { Bot, Cloud, LineChart, Settings, Brain, Cog } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Bot,
      title: "AI Automation Solutions",
      description: "Intelligent document processing, workflow automation, AI-powered reporting, and conversational chatbots.",
      features: ["Workflow Automation", "Document Processing", "Reporting Automation"],
    },
    {
      icon: Cloud,
      title: "AI-as-a-Service (AIaaS)",
      description: "Subscription-based AI models with API-driven services and cloud-hosted automation tools.",
      features: ["Subscription Models", "API Services", "Cloud Hosting"],
    },
    {
      icon: LineChart,
      title: "Predictive Analytics",
      description: "Advanced analytics and forecasting solutions to drive data-driven decision making.",
      features: ["Demand Forecasting", "Risk Analytics", "Business Intelligence"],
    },
    {
      icon: Brain,
      title: "Enterprise AI Consulting",
      description: "AI readiness assessments, automation roadmaps, and digital transformation advisory.",
      features: ["Readiness Assessment", "Strategy Roadmap", "Transformation Advisory"],
    },
    {
      icon: Cog,
      title: "System Integration",
      description: "Seamless integration with SAP, Oracle, Microsoft Dynamics, and other enterprise systems.",
      features: ["ERP Integration", "CRM Connectivity", "API Development"],
    },
    {
      icon: Settings,
      title: "Industry-Specific AI",
      description: "Custom AI products for supply chain, retail, banking, healthcare, and manufacturing.",
      features: ["Custom Solutions", "Domain Expertise", "Scalable Deployment"],
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-32 bg-gradient-subtle">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            Comprehensive AI Solutions
          </h2>
          <p className="text-muted-foreground text-lg">
            From automation to analytics, we deliver end-to-end AI solutions 
            that transform how businesses operate.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative p-8 rounded-2xl bg-card border border-border hover:border-accent/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors duration-300" />
              </div>

              {/* Content */}
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
