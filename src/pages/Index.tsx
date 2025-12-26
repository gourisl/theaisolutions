import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Bot, Brain, Zap, Target, Shield, Users, ArrowRight, Sparkles, Cpu, BarChart3 } from "lucide-react";

const Index = () => {
  const aimItems = [
    {
      icon: Zap,
      letter: "A",
      title: "Automate",
      description: "Streamline your business processes with intelligent automation that reduces manual work and increases efficiency.",
    },
    {
      icon: Brain,
      letter: "I",
      title: "Intelligence",
      description: "Harness the power of artificial intelligence to make smarter decisions and gain competitive advantage.",
    },
    {
      icon: Sparkles,
      letter: "M",
      title: "Modernize",
      description: "Transform your legacy systems with cutting-edge technology that prepares your business for the future.",
    },
  ];

  const expertise = [
    { icon: Bot, title: "AI Development", description: "Custom AI solutions tailored to your needs" },
    { icon: Cpu, title: "Machine Learning", description: "Advanced ML models for predictive analytics" },
    { icon: BarChart3, title: "Data Analytics", description: "Turn your data into actionable insights" },
    { icon: Shield, title: "AI Security", description: "Secure and compliant AI implementations" },
  ];

  const whyChooseUs = [
    { icon: Target, title: "Proven Expertise", description: "Years of experience delivering AI solutions across industries" },
    { icon: Users, title: "Dedicated Team", description: "Expert professionals committed to your success" },
    { icon: Shield, title: "Trusted Partner", description: "Reliable and transparent partnership approach" },
  ];

  return (
    <>
      <Helmet>
        <title>The AI Solutions | Automate, Intelligence, Modernize</title>
        <meta 
          name="description" 
          content="The AI Solutions empowers businesses with intelligent AI automation, machine learning, and digital transformation. Automate, Intelligence, Modernize - AIM for success." 
        />
        <meta name="keywords" content="AI automation, machine learning, digital transformation, business automation, AI solutions" />
        <link rel="canonical" href="https://www.theaisolutions.com" />
      </Helmet>

      <main className="min-h-screen bg-background">
        <Navbar />
        
        {/* Hero Section */}
        <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Welcome to The AI Solutions</span>
              </div>
              
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                <span className="text-gradient">AIM</span> for Success
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                <span className="font-semibold text-primary">A</span>utomate • 
                <span className="font-semibold text-primary"> I</span>ntelligence • 
                <span className="font-semibold text-primary"> M</span>odernize
              </p>
              
              <p className="text-muted-foreground mb-10 max-w-xl mx-auto">
                Transform your business with cutting-edge AI solutions that drive growth, efficiency, and innovation.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="gap-2">
                  Get Started <ArrowRight className="w-4 h-4" />
                </Button>
                <Link to="/products">
                  <Button variant="outline" size="lg">
                    Explore Services
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* AIM Section */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                Our Approach: <span className="text-gradient">AIM</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                A comprehensive methodology to transform your business through AI
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {aimItems.map((item, index) => (
                <div 
                  key={item.title}
                  className="bg-card p-8 rounded-xl border border-border hover:shadow-lg hover:border-primary/30 transition-all duration-300 group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-hero flex items-center justify-center">
                      <item.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <span className="text-4xl font-heading font-bold text-primary">{item.letter}</span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Expertise Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                Our Expertise
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive AI solutions powered by cutting-edge technology
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {expertise.map((item, index) => (
                <div 
                  key={item.title}
                  className="p-6 rounded-xl border border-border bg-card hover:bg-primary/5 hover:border-primary/30 transition-all duration-300 text-center group"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                Why Choose The AI Solutions?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Partner with us for reliable, innovative, and results-driven AI solutions
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {whyChooseUs.map((item) => (
                <div key={item.title} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-hero flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Link to="/about">
                <Button variant="outline" size="lg" className="gap-2">
                  Learn More About Us <ArrowRight className="w-4 h-4" />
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

export default Index;
