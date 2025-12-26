import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Bot, Brain, Cpu, BarChart3, MessageSquare, Shield, 
  Building2, Stethoscope, ShoppingCart, Landmark, Factory, Truck,
  ArrowRight, Check
} from "lucide-react";

const Products = () => {
  const services = [
    {
      icon: Bot,
      title: "AI Automation",
      description: "Streamline workflows and reduce manual tasks with intelligent automation solutions.",
      features: ["Process Automation", "Workflow Optimization", "Task Scheduling", "Error Reduction"],
    },
    {
      icon: Brain,
      title: "Machine Learning",
      description: "Advanced ML models for predictive analytics and data-driven decision making.",
      features: ["Predictive Analytics", "Pattern Recognition", "Custom Models", "Real-time Insights"],
    },
    {
      icon: MessageSquare,
      title: "Conversational AI",
      description: "Intelligent chatbots and virtual assistants for enhanced customer engagement.",
      features: ["24/7 Support", "Natural Language", "Multi-channel", "Self-learning"],
    },
    {
      icon: BarChart3,
      title: "Data Analytics",
      description: "Transform raw data into actionable insights with advanced analytics solutions.",
      features: ["Data Visualization", "Business Intelligence", "Custom Dashboards", "Reporting"],
    },
    {
      icon: Cpu,
      title: "AI Integration",
      description: "Seamlessly integrate AI capabilities into your existing systems and workflows.",
      features: ["API Integration", "Legacy Systems", "Cloud Solutions", "Scalable Architecture"],
    },
    {
      icon: Shield,
      title: "AI Security",
      description: "Secure and compliant AI implementations that protect your data and systems.",
      features: ["Data Protection", "Compliance", "Risk Assessment", "Secure Deployment"],
    },
  ];

  const industries = [
    { icon: Building2, name: "Enterprise", description: "Large-scale AI solutions for enterprise operations" },
    { icon: Stethoscope, name: "Healthcare", description: "AI-powered healthcare diagnostics and management" },
    { icon: ShoppingCart, name: "Retail", description: "Smart retail solutions and customer analytics" },
    { icon: Landmark, name: "Finance", description: "Intelligent financial analysis and fraud detection" },
    { icon: Factory, name: "Manufacturing", description: "AI-driven manufacturing and quality control" },
    { icon: Truck, name: "Logistics", description: "Optimized supply chain and delivery solutions" },
  ];

  return (
    <>
      <Helmet>
        <title>Products & Services | The AI Solutions</title>
        <meta 
          name="description" 
          content="Explore our comprehensive AI products and services including automation, machine learning, conversational AI, and more. Industries we serve." 
        />
        <link rel="canonical" href="https://www.theaisolutions.com/products" />
      </Helmet>

      <main className="min-h-screen bg-background">
        <Navbar />
        
        {/* Hero Section */}
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
                Products & <span className="text-gradient">Services</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Comprehensive AI solutions designed to transform your business operations and drive growth
              </p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
                Our Services
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                End-to-end AI solutions tailored to meet your specific business needs
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <div 
                  key={service.title}
                  className="bg-card p-6 rounded-xl border border-border hover:shadow-lg hover:border-primary/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-hero flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
                Industries We Serve
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Delivering specialized AI solutions across diverse industry verticals
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {industries.map((industry) => (
                <div 
                  key={industry.name}
                  className="p-6 rounded-xl border border-border bg-card hover:bg-primary/5 hover:border-primary/30 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <industry.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-heading font-semibold text-foreground">{industry.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{industry.description}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center mt-12">
              <Link to="/contact">
                <Button size="lg" className="gap-2">
                  Get Started <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default Products;
