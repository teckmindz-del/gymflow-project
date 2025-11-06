import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { QrCode, Calendar, TrendingUp, MapPin, Award, Crown } from "lucide-react";

const Dashboard = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Welcome back, Ahmed!</h1>
            <p className="text-muted-foreground">Track your fitness journey</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* QR Code Card */}
              <Card className="overflow-hidden border-primary/50 shadow-glow">
                <CardHeader className="bg-gradient-primary text-primary-foreground">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl mb-1">Today's Check-in</CardTitle>
                      <CardDescription className="text-primary-foreground/80">
                        Valid for {new Date().toLocaleDateString('en-PK', { dateStyle: 'full' })}
                      </CardDescription>
                    </div>
                    <Badge className="bg-accent text-accent-foreground">
                      <Crown className="h-4 w-4 mr-1" />
                      Gold
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center p-12">
                  <div className="bg-white p-8 rounded-2xl shadow-lg">
                    <QrCode className="h-48 w-48 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground mt-6 text-center">
                    Show this QR code at any gym to check in
                  </p>
                </CardContent>
              </Card>

              {/* Visit History */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Visits</CardTitle>
                  <CardDescription>Your gym check-ins this month</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { gym: "FitZone Gulshan", date: "Today, 6:30 AM", location: "Karachi" },
                      { gym: "PowerHouse DHA", date: "Yesterday, 7:00 AM", location: "Karachi" },
                      { gym: "Fitness Arena", date: "2 days ago, 6:45 AM", location: "Karachi" },
                    ].map((visit, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <MapPin className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold">{visit.gym}</p>
                            <p className="text-sm text-muted-foreground">{visit.location}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{visit.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Membership Card */}
              <Card className="overflow-hidden">
                <div className="h-2 bg-gradient-gold"></div>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-accent" />
                    Gold Membership
                  </CardTitle>
                  <CardDescription>Active until Dec 31, 2025</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Monthly Cost</span>
                      <span className="font-semibold">PKR 6,500</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Next Billing</span>
                      <span className="font-semibold">Jan 1, 2026</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">
                    Manage Plan
                  </Button>
                </CardContent>
              </Card>

              {/* Stats Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    This Month
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Total Visits</span>
                      <span className="text-2xl font-bold text-primary">18</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Gyms Visited</span>
                      <span className="text-2xl font-bold text-primary">5</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Streak</span>
                      <span className="text-2xl font-bold text-primary">7 🔥</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Upgrade CTA */}
              <Card className="bg-gradient-to-br from-secondary/50 to-primary/10 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg">Refer a Friend</CardTitle>
                  <CardDescription>
                    Get 7 days free when they sign up
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-gradient-primary shadow-glow">
                    Share Link
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
