import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import {
  Building2,
  Users,
  Home,
  CreditCard,
  UserCheck,
  Bell,
  Utensils,
  MessageSquare,
  Package,
  Shield,
  BarChart3,
  Smartphone,
} from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: Users,
      title: "Student Management",
      description: "Complete student profiles, registration, and document management",
    },
    {
      icon: Home,
      title: "Room Allocation",
      description: "Smart room and bed allocation with availability tracking",
    },
    {
      icon: CreditCard,
      title: "Fee Management",
      description: "Online payments, installment tracking, and digital receipts",
    },
    {
      icon: UserCheck,
      title: "Attendance System",
      description: "Daily logs with biometric and QR-based check-in support",
    },
    {
      icon: Bell,
      title: "Visitor Management",
      description: "Digital visitor registration with photo and ID verification",
    },
    {
      icon: Utensils,
      title: "Mess Management",
      description: "Menu scheduling, meal booking, and feedback system",
    },
    {
      icon: MessageSquare,
      title: "Complaint System",
      description: "Digital complaint raising and tracking with staff assignment",
    },
    {
      icon: Package,
      title: "Inventory Management",
      description: "Track furniture, appliances, and schedule maintenance",
    },
    {
      icon: Shield,
      title: "Security Features",
      description: "CCTV integration, digital ID cards, and emergency contacts",
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Real-time insights on occupancy, revenue, and operations",
    },
    {
      icon: Bell,
      title: "Smart Notifications",
      description: "SMS, email, and WhatsApp alerts for fees and events",
    },
    {
      icon: Smartphone,
      title: "Mobile Access",
      description: "Student self-service portal with easy payment options",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/80 backdrop-blur-lg z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-[var(--shadow-elegant)]">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              HostelHub
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Features
            </a>
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              About
            </a>
            <Link to="/auth">
              <Button variant="default" className="bg-gradient-to-r from-primary to-primary-glow hover:opacity-90 transition-opacity">
                Sign In
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 -z-10"></div>
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <span className="text-sm font-medium text-primary">Next-Gen Hostel Management</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent leading-tight">
              Complete Hostel Management Solution
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Streamline student management, room allocation, fee collection, and operations with our all-in-one platform. Built for modern hostels.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard">
                <Button size="lg" className="bg-gradient-to-r from-primary to-primary-glow hover:opacity-90 transition-opacity shadow-[var(--shadow-elegant)]">
                  View Demo Dashboard
                </Button>
              </Link>
              <Link to="/auth">
                <Button size="lg" variant="outline" className="border-primary/20 hover:bg-primary/5">
                  Get Started Free
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to Manage Your Hostel
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From student registration to security management, we've got you covered with powerful features
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="border-border hover:shadow-[var(--shadow-elegant)] transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-card to-card/50"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary-glow to-accent relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: "500+", label: "Students Managed" },
              { value: "150+", label: "Rooms Tracked" },
              { value: "99.9%", label: "Uptime" },
              { value: "24/7", label: "Support" },
            ].map((stat, index) => (
              <div key={index} className="text-white">
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-white/80 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="border-border shadow-[var(--shadow-elegant)] bg-gradient-to-br from-card to-secondary/20">
            <CardContent className="text-center py-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Hostel?</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join hundreds of hostels using HostelHub to streamline operations and improve student experience
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/auth">
                  <Button size="lg" className="bg-gradient-to-r from-primary to-primary-glow hover:opacity-90 transition-opacity">
                    Start Free Trial
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-primary/20 hover:bg-primary/5">
                  Schedule Demo
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
                <Building2 className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-foreground">HostelHub</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 HostelHub. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
