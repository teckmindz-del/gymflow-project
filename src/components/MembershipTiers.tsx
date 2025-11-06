import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Sparkles, Crown, Award } from "lucide-react";

const tiers = [
  {
    name: "Silver",
    price: "2,500",
    description: "Perfect for beginners",
    icon: Award,
    gradient: "from-silver to-silver/70",
    features: [
      "Access to Basic gyms",
      "1 gym visit per day",
      "Standard equipment",
      "Basic facilities",
      "Mobile app access",
    ],
    popular: false,
  },
  {
    name: "Silver+",
    price: "4,000",
    description: "Most popular choice",
    icon: Sparkles,
    gradient: "from-primary to-primary-glow",
    features: [
      "Access to Medium gyms",
      "1 gym visit per day",
      "Premium equipment",
      "AC & showers included",
      "Mobile app access",
      "Priority booking",
    ],
    popular: true,
  },
  {
    name: "Gold",
    price: "6,500",
    description: "Ultimate fitness experience",
    icon: Crown,
    gradient: "from-accent to-amber-500",
    features: [
      "Access to Premium gyms",
      "1 gym visit per day",
      "Top-tier equipment",
      "Luxury amenities",
      "Mobile app access",
      "Priority booking",
      "Personal training discounts",
    ],
    popular: false,
  },
];

const MembershipTiers = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold">
            Choose Your{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Perfect Plan
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Flexible monthly memberships with no commitment. Cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, index) => {
            const Icon = tier.icon;
            return (
              <Card
                key={tier.name}
                className={`relative overflow-hidden transition-all duration-300 hover:shadow-custom-lg hover:-translate-y-2 animate-scale-in ${
                  tier.popular ? "border-primary shadow-glow scale-105 md:scale-110" : ""
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {tier.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-primary text-primary-foreground px-4 py-1 text-xs font-semibold rounded-bl-lg">
                    MOST POPULAR
                  </div>
                )}

                <CardHeader className="text-center pb-8">
                  <div className={`mx-auto mb-4 p-4 rounded-2xl bg-gradient-to-br ${tier.gradient} w-fit`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{tier.name}</CardTitle>
                  <CardDescription className="text-base">
                    {tier.description}
                  </CardDescription>
                  <div className="mt-4">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-sm text-muted-foreground">PKR</span>
                      <span className="text-4xl font-bold">{tier.price}</span>
                      <span className="text-sm text-muted-foreground">/month</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className={`h-5 w-5 mt-0.5 flex-shrink-0 ${
                          tier.popular ? "text-primary" : "text-muted-foreground"
                        }`} />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button
                    className={`w-full ${
                      tier.popular
                        ? "bg-gradient-primary shadow-glow"
                        : "bg-gradient-to-r " + tier.gradient
                    }`}
                  >
                    Get Started
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          All plans include mobile app access and flexible cancellation. No hidden fees.
        </p>
      </div>
    </section>
  );
};

export default MembershipTiers;
