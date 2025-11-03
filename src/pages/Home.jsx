import React from "react";
import { Link } from "react-router-dom";
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Camera, Heart, Leaf, Search, Sparkles, ArrowRight, CheckCircle2, Shield } from 'lucide-react';
import { motion } from "framer-motion";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Animated background elements */}
        <motion.div 
          className="absolute top-20 left-[10%] text-primary/10"
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, 10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <Leaf size={120} />
        </motion.div>
        <motion.div 
          className="absolute bottom-20 right-[10%] text-primary/10"
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, -10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          <Leaf size={80} />
        </motion.div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-primary/5 px-6 py-3 rounded-full border border-primary/10 hover:bg-primary/10 transition-colors cursor-pointer"
            >
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="text-base font-medium text-primary">Discover Natural Healing</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Discover Nature's
              <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Healing Power
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Identify plants instantly, explore herbal remedies, and learn about
              nature's medicine cabinet. Your digital herbalist companion.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/identifier">
                  <Camera className="h-5 w-5" />
                  Start Identifying Plants
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/diseases">
                  <Search className="h-5 w-5" />
                  Explore Remedies
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Three Powerful Modules
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools to explore the world of herbal medicine
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="gradient-card shadow-medium hover:shadow-strong dark:bg-card/50 dark:backdrop-blur-sm transition-smooth group">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-bounce shadow-soft">
                  <Leaf className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-primary dark:text-primary-foreground">HerbCure</CardTitle>
                <CardDescription className="text-muted-foreground dark:text-muted-foreground/80">Disease → Plant Remedies</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Search for diseases and discover natural plant-based treatments.
                  Filter by body systems and save your favorite remedies.
                </p>
                <Button variant="secondary" size="sm" asChild className="w-full">
                  <Link to="/diseases">Explore HerbCure</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="gradient-card transition-smooth hover:shadow-strong group">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-bounce">
                  <Heart className="h-6 w-6 text-secondary-foreground" />
                </div>
                <CardTitle>Healify</CardTitle>
                <CardDescription>Home Remedies & Wellness</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Access verified home remedies, natural healing tips, and daily wellness
                  advice for common ailments.
                </p>
                <Button variant="secondary" size="sm" asChild className="w-full">
                  <Link to="/diseases">Explore Healify</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="gradient-card transition-smooth hover:shadow-strong group">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-bounce">
                  <Search className="h-6 w-6 text-accent-foreground" />
                </div>
                <CardTitle>FloraMed</CardTitle>
                <CardDescription>Digital Herbalist</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Search herbs by name, learn their properties, origins, and which
                  diseases they help treat.
                </p>
                <Button variant="secondary" size="sm" asChild className="w-full">
                  <Link to="/diseases">Explore FloraMed</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Plant Vision CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto gradient-primary text-primary-foreground overflow-hidden relative shadow-strong dark:shadow-accent/20">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.3),transparent)] dark:bg-[radial-gradient(circle_at_50%_120%,rgba(0,0,0,0.3),transparent)]" />
            </div>
            <CardHeader className="text-center relative pb-0">
              <div className="inline-flex h-16 w-16 rounded-full bg-primary-foreground/10 items-center justify-center mx-auto mb-4 animate-float shadow-medium">
                <Camera className="h-8 w-8" />
              </div>
              <CardTitle className="text-3xl text-primary-foreground">Plant Vision Module</CardTitle>
              <CardDescription className="text-primary-foreground/90 text-lg">
                Identify any plant in seconds
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-6 relative">
              <p className="text-primary-foreground/90 max-w-2xl mx-auto">
                Simply upload or capture a photo of any plant to identify it,
                showing you its medicinal properties, uses, and related health benefits.
              </p>
              <Button
                variant="accent"
                size="lg"
                asChild
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              >
                <Link to="/identifier">
                  Try Plant Vision
                  <Sparkles className="h-5 w-5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/30 dark:bg-muted/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { value: '5000+', label: 'Medicinal Plants' },
              { value: '200+', label: 'Common Ailments' },
              { value: '98%', label: 'Accuracy' },
              { value: '100%', label: 'Natural & Safe' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 rounded-xl gradient-card shadow-medium hover:shadow-strong transition-smooth"
              >
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-br from-primary via-secondary to-accent bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground dark:text-muted-foreground/80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;