import { MapPin, QrCode, CreditCard, Shield, Clock, Users } from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "500+ Gyms Nationwide",
    description: "Access gyms across Karachi, Lahore, Islamabad, and 12 more cities",
  },
  {
    icon: QrCode,
    title: "QR Code Check-in",
    description: "Seamless check-in at any partner gym with your unique daily QR code",
  },
  {
    icon: CreditCard,
    title: "Easy Payments",
    description: "Pay with JazzCash, Easypaisa, or credit/debit cards",
  },
  {
    icon: Shield,
    title: "No Commitment",
    description: "Cancel anytime. No long-term contracts or hidden fees",
  },
  {
    icon: Clock,
    title: "24/7 Access",
    description: "Many partner gyms open 24 hours for your convenience",
  },
  {
    icon: Users,
    title: "Growing Network",
    description: "New gyms added every week across Pakistan",
  },
];

const Features = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold">
            Why Choose{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              GymPass PK
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            The smartest way to stay fit in Pakistan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-custom-lg animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 p-3 rounded-xl bg-gradient-primary w-fit group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
