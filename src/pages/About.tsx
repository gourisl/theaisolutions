import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Eye, Target, Building2, Users, Award, Globe } from "lucide-react";

const About = () => {
  const companyOverview = [
    { icon: Building2, title: "Established Excellence", description: "Years of expertise in delivering AI solutions to businesses worldwide" },
    { icon: Users, title: "Expert Team", description: "A dedicated team of AI specialists, engineers, and consultants" },
    { icon: Award, title: "Quality Driven", description: "Committed to delivering the highest quality AI implementations" },
    { icon: Globe, title: "Global Reach", description: "Serving clients across multiple industries and regions" },
  ];

  return (
    <>
      <Helmet>
        <title>About Us | The AI Solutions</title>
        <meta 
          name="description" 
          content="Learn about The AI Solutions - our vision, mission, and commitment to transforming businesses through intelligent AI solutions." 
        />
        <link rel="canonical" href="https://www.theaisolutions.com/about" />
      </Helmet>

      <main className="min-h-screen bg-background">
        <Navbar />
        
        {/* Hero Section */}
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
                About <span className="text-gradient">The AI Solutions</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Pioneering the future of business through intelligent automation and innovative AI technology
              </p>
            </div>
          </div>
        </section>

        {/* Vision & Mission Section */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Vision */}
              <div className="bg-card p-8 rounded-xl border border-border">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-hero flex items-center justify-center">
                    <Eye className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-foreground">Our Vision</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  To be the global leader in AI-driven business transformation, empowering organizations 
                  of all sizes to harness the full potential of artificial intelligence. We envision a 
                  future where intelligent automation seamlessly integrates with human creativity, 
                  driving unprecedented innovation and sustainable growth across industries.
                </p>
              </div>

              {/* Mission */}
              <div className="bg-card p-8 rounded-xl border border-border">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-hero flex items-center justify-center">
                    <Target className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-foreground">Our Mission</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  To deliver cutting-edge AI solutions that automate processes, enhance intelligence, 
                  and modernize businesses. We are committed to providing accessible, scalable, and 
                  ethical AI technologies that drive measurable results for our clients while 
                  maintaining the highest standards of quality and innovation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Company Overview Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                Company Overview
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The AI Solutions is a forward-thinking technology company dedicated to bridging the gap 
                between traditional business operations and the limitless possibilities of artificial intelligence.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {companyOverview.map((item) => (
                <div 
                  key={item.title}
                  className="p-6 rounded-xl border border-border bg-card hover:shadow-lg hover:border-primary/30 transition-all duration-300 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>

            {/* Additional Overview Content */}
            <div className="mt-16 max-w-3xl mx-auto">
              <div className="bg-secondary/50 p-8 rounded-xl">
                <h3 className="font-heading text-xl font-semibold text-foreground mb-4 text-center">
                  Our Commitment
                </h3>
                <p className="text-muted-foreground text-center leading-relaxed">
                  At The AI Solutions, we believe that artificial intelligence should be accessible to 
                  everyone. Our team of experts works tirelessly to develop solutions that not only 
                  meet but exceed our clients' expectations. We are committed to ethical AI practices, 
                  continuous innovation, and building lasting partnerships with our clients.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default About;
