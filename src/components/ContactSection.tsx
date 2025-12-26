import { Button } from "@/components/ui/button";
import { Mail, MapPin, Globe, ArrowRight } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 lg:py-32 bg-gradient-subtle">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div>
              <span className="text-accent font-medium text-sm uppercase tracking-wider">Get In Touch</span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
                Ready to Transform Your Business?
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Let's discuss how our AI solutions can help you automate, accelerate, 
                and transform your operations. Contact us today.
              </p>

              {/* Contact Info */}
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Email</div>
                    <a href="mailto:info@theaisolutions.com" className="text-foreground font-medium hover:text-accent transition-colors">
                      info@theaisolutions.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Globe className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Website</div>
                    <a href="https://www.theaisolutions.com" target="_blank" rel="noopener noreferrer" className="text-foreground font-medium hover:text-accent transition-colors">
                      www.theaisolutions.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Locations</div>
                    <div className="text-foreground font-medium">India | UAE</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - CTA Card */}
            <div className="bg-card rounded-2xl border border-border p-8 lg:p-10 shadow-lg">
              <h3 className="font-heading text-2xl font-semibold text-foreground mb-4">
                Start Your AI Journey
              </h3>
              <p className="text-muted-foreground mb-8">
                Book a free consultation with our AI experts to discuss your automation 
                needs and discover the possibilities.
              </p>

              <div className="space-y-4">
                <Button variant="hero" size="lg" className="w-full">
                  Schedule a Consultation
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button variant="heroOutline" size="lg" className="w-full">
                  Download Company Brochure
                </Button>
              </div>

              <p className="text-xs text-muted-foreground text-center mt-6">
                No commitment required. We'll get back to you within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
