import { Button } from "@/components/ui/button";
import { Search, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary/30 to-background py-20 md:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm font-medium text-primary">500+ Gyms Across Pakistan</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            One Membership.{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Any Gym
            </span>
            {" "}in Pakistan.
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Access hundreds of premium gyms across Karachi, Lahore, Islamabad, and more. 
            One subscription. Unlimited possibilities.
          </p>

          {/* Search Bar */}
          <div className="bg-card p-4 rounded-2xl shadow-custom-lg max-w-3xl mx-auto animate-slide-up border border-border/50">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 flex items-center gap-2 bg-secondary/50 rounded-lg px-4 py-3">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <Select defaultValue="all">
                  <SelectTrigger className="border-0 bg-transparent shadow-none focus:ring-0">
                    <SelectValue placeholder="Select City" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Cities</SelectItem>
                    <SelectItem value="karachi">Karachi</SelectItem>
                    <SelectItem value="lahore">Lahore</SelectItem>
                    <SelectItem value="islamabad">Islamabad</SelectItem>
                    <SelectItem value="rawalpindi">Rawalpindi</SelectItem>
                    <SelectItem value="faisalabad">Faisalabad</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex-1 flex items-center gap-2 bg-secondary/50 rounded-lg px-4 py-3">
                <Search className="h-5 w-5 text-muted-foreground" />
                <Select defaultValue="all">
                  <SelectTrigger className="border-0 bg-transparent shadow-none focus:ring-0">
                    <SelectValue placeholder="Membership Tier" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Tiers</SelectItem>
                    <SelectItem value="basic">Silver (Basic)</SelectItem>
                    <SelectItem value="medium">Silver+ (Medium)</SelectItem>
                    <SelectItem value="premium">Gold (Premium)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button className="bg-gradient-primary shadow-glow hover:shadow-xl transition-all">
                <Search className="h-5 w-5 mr-2" />
                Find Gyms
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                500+
              </div>
              <div className="text-sm text-muted-foreground mt-1">Partner Gyms</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                10K+
              </div>
              <div className="text-sm text-muted-foreground mt-1">Active Members</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                15
              </div>
              <div className="text-sm text-muted-foreground mt-1">Cities</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
    </section>
  );
};

export default Hero;
