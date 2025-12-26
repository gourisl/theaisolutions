import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Globe, Mail, Phone, MapPin, Clock, ArrowRight } from "lucide-react";

const Contact = () => {
  const contactDetails = [
    {
      icon: Globe,
      title: "Global Presence",
      details: ["Coming Soon"],
      placeholder: true,
    },
    {
      icon: Mail,
      title: "Email",
      details: ["Coming Soon"],
      placeholder: true,
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["Coming Soon"],
      placeholder: true,
    },
    {
      icon: MapPin,
      title: "Office Locations",
      details: ["Coming Soon"],
      placeholder: true,
    },
  ];

  return (
    <>
      <Helmet>
        <title>Contact Us | The AI Solutions</title>
        <meta 
          name="description" 
          content="Get in touch with The AI Solutions. Contact us for AI automation, machine learning, and digital transformation solutions." 
        />
        <link rel="canonical" href="https://www.theaisolutions.com/contact" />
      </Helmet>

      <main className="min-h-screen bg-background">
        <Navbar />
        
        {/* Hero Section */}
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
                Contact <span className="text-gradient">Us</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Ready to transform your business with AI? Get in touch with our team today.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Details Section */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {contactDetails.map((item) => (
                <div 
                  key={item.title}
                  className="bg-card p-6 rounded-xl border border-border text-center hover:shadow-lg hover:border-primary/30 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-full bg-gradient-hero flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mb-3">{item.title}</h3>
                  {item.details.map((detail, index) => (
                    <p key={index} className={`text-sm ${item.placeholder ? 'text-muted-foreground/60 italic' : 'text-muted-foreground'}`}>
                      {detail}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Info Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="bg-card p-8 md:p-12 rounded-xl border border-border text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                  We're Here to Help
                </h2>
                <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                  Our team is dedicated to providing you with the best AI solutions for your business. 
                  Contact details will be updated soon. In the meantime, feel free to explore our services.
                </p>
                <Button size="lg" className="gap-2">
                  Schedule a Consultation <ArrowRight className="w-4 h-4" />
                </Button>
              </div>

              {/* Placeholder for future contact form */}
              <div className="mt-12 p-8 rounded-xl border-2 border-dashed border-border text-center">
                <p className="text-muted-foreground">
                  <span className="font-semibold">Contact Form Coming Soon</span>
                  <br />
                  <span className="text-sm">A full contact form will be added here in the future.</span>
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

export default Contact;
