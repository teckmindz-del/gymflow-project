import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Star, Lock, Navigation } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const mockGyms = [
  {
    id: 1,
    name: "FitZone Gulshan",
    city: "Karachi",
    tier: "premium",
    rating: 4.8,
    address: "Main Shahrah-e-Faisal, Gulshan-e-Iqbal",
    distance: "2.3 km",
    amenities: ["AC", "Shower", "Parking", "Women's Section"],
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=300&fit=crop",
  },
  {
    id: 2,
    name: "PowerHouse DHA",
    city: "Karachi",
    tier: "medium",
    rating: 4.6,
    address: "Phase 5, Defence Housing Authority",
    distance: "5.1 km",
    amenities: ["AC", "Shower", "Parking"],
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=500&h=300&fit=crop",
  },
  {
    id: 3,
    name: "Fitness Arena Clifton",
    city: "Karachi",
    tier: "basic",
    rating: 4.3,
    address: "Block 2, Clifton",
    distance: "3.8 km",
    amenities: ["Basic Equipment", "Lockers"],
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=500&h=300&fit=crop",
  },
];

const Gyms = () => {
  const getTierBadge = (tier: string) => {
    switch (tier) {
      case "premium":
        return <Badge className="bg-gradient-gold">Gold</Badge>;
      case "medium":
        return <Badge className="bg-gradient-primary">Silver+</Badge>;
      case "basic":
        return <Badge className="bg-gradient-silver">Silver</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Header */}
        <section className="bg-gradient-to-br from-background via-secondary/30 to-background py-12 border-b">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Find Your{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Perfect Gym
              </span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Discover gyms near you across Pakistan
            </p>

            {/* Filters */}
            <div className="bg-card p-4 rounded-2xl shadow-custom-lg border border-border/50">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-2 bg-secondary/50 rounded-lg px-4 py-3">
                  <Search className="h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Search gyms..."
                    className="border-0 bg-transparent shadow-none focus-visible:ring-0 p-0"
                  />
                </div>

                <Select defaultValue="all-cities">
                  <SelectTrigger className="bg-secondary/50">
                    <SelectValue placeholder="City" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-cities">All Cities</SelectItem>
                    <SelectItem value="karachi">Karachi</SelectItem>
                    <SelectItem value="lahore">Lahore</SelectItem>
                    <SelectItem value="islamabad">Islamabad</SelectItem>
                  </SelectContent>
                </Select>

                <Select defaultValue="all-tiers">
                  <SelectTrigger className="bg-secondary/50">
                    <SelectValue placeholder="Tier" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-tiers">All Tiers</SelectItem>
                    <SelectItem value="basic">Silver (Basic)</SelectItem>
                    <SelectItem value="medium">Silver+ (Medium)</SelectItem>
                    <SelectItem value="premium">Gold (Premium)</SelectItem>
                  </SelectContent>
                </Select>

                <Button className="bg-gradient-primary shadow-glow">
                  <Search className="h-5 w-5 mr-2" />
                  Search
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{mockGyms.length}</span> gyms
              </p>
              <Button variant="outline" size="sm">
                <Navigation className="h-4 w-4 mr-2" />
                Sort by Distance
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockGyms.map((gym) => (
                <Card key={gym.id} className="overflow-hidden hover:shadow-custom-lg transition-all duration-300 group">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={gym.image}
                      alt={gym.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3">
                      {getTierBadge(gym.tier)}
                    </div>
                  </div>

                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl mb-1">{gym.name}</CardTitle>
                        <CardDescription className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {gym.address}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-accent text-accent" />
                        <span className="font-semibold">{gym.rating}</span>
                      </div>
                      <span className="text-muted-foreground">{gym.distance} away</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {gym.amenities.map((amenity) => (
                        <Badge key={amenity} variant="secondary" className="text-xs">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>

                  <CardFooter>
                    {gym.tier === "premium" ? (
                      <Button variant="outline" className="w-full" disabled>
                        <Lock className="h-4 w-4 mr-2" />
                        Upgrade to Gold
                      </Button>
                    ) : (
                      <Button className="w-full bg-gradient-primary">
                        Book Now
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Gyms;
