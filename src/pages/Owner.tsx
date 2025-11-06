import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Users, TrendingUp, Calendar, Plus } from "lucide-react";

const Owner = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Gym Owner Dashboard</h1>
              <p className="text-muted-foreground">Manage your gym and track earnings</p>
            </div>
            <Button className="bg-gradient-primary shadow-glow">
              <Plus className="h-5 w-5 mr-2" />
              Add New Gym
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Earnings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-primary">PKR 45,000</p>
                    <p className="text-xs text-muted-foreground mt-1">This month</p>
                  </div>
                  <div className="p-3 rounded-lg bg-primary/10">
                    <DollarSign className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Today's Check-ins
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-primary">24</p>
                    <p className="text-xs text-muted-foreground mt-1">Active members</p>
                  </div>
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Average Daily
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-primary">32</p>
                    <p className="text-xs text-muted-foreground mt-1">Visits per day</p>
                  </div>
                  <div className="p-3 rounded-lg bg-primary/10">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Pending Payout
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-accent">PKR 12,500</p>
                    <p className="text-xs text-muted-foreground mt-1">Due Jan 5</p>
                  </div>
                  <div className="p-3 rounded-lg bg-accent/10">
                    <Calendar className="h-6 w-6 text-accent" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Recent Check-ins */}
              <Card>
                <CardHeader>
                  <CardTitle>Today's Check-ins</CardTitle>
                  <CardDescription>Members who visited today</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "Ahmed Khan", tier: "Gold", time: "6:30 AM", amount: "250" },
                      { name: "Fatima Ali", tier: "Silver+", time: "7:15 AM", amount: "200" },
                      { name: "Hassan Shah", tier: "Gold", time: "8:00 AM", amount: "250" },
                      { name: "Ayesha Ahmed", tier: "Silver", time: "9:30 AM", amount: "150" },
                    ].map((checkin, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-4 rounded-lg bg-secondary/50"
                      >
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
                            {checkin.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="font-semibold">{checkin.name}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="secondary" className="text-xs">
                                {checkin.tier}
                              </Badge>
                              <span className="text-sm text-muted-foreground">{checkin.time}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-primary">+PKR {checkin.amount}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Payout History */}
              <Card>
                <CardHeader>
                  <CardTitle>Payout History</CardTitle>
                  <CardDescription>Your recent payments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { date: "December 2024", amount: "42,000", status: "Paid" },
                      { date: "November 2024", amount: "38,500", status: "Paid" },
                      { date: "October 2024", amount: "35,200", status: "Paid" },
                    ].map((payout, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-4 rounded-lg bg-secondary/50"
                      >
                        <div>
                          <p className="font-semibold">{payout.date}</p>
                          <Badge className="mt-1 bg-primary/10 text-primary border-0">
                            {payout.status}
                          </Badge>
                        </div>
                        <p className="text-lg font-bold">PKR {payout.amount}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Your Gyms */}
              <Card>
                <CardHeader>
                  <CardTitle>Your Gyms</CardTitle>
                  <CardDescription>Manage your locations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-lg border border-primary/20 bg-primary/5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold">FitZone Gulshan</p>
                        <p className="text-sm text-muted-foreground">Karachi</p>
                      </div>
                      <Badge className="bg-gradient-gold">Premium</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">Daily Rate</p>
                        <p className="font-semibold">PKR 250</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Status</p>
                        <p className="font-semibold text-primary">Active</p>
                      </div>
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    Edit Gym Details
                  </Button>
                </CardContent>
              </Card>

              {/* Growth Tips */}
              <Card className="bg-gradient-to-br from-secondary/50 to-primary/10 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg">Grow Your Business</CardTitle>
                  <CardDescription>
                    Partner with us to reach more members
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Get featured in premium listings</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Access to 10,000+ active members</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Marketing support & promotions</span>
                    </li>
                  </ul>
                  <Button className="w-full bg-gradient-primary shadow-glow">
                    Learn More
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

export default Owner;
