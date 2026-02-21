import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, CheckCircle2, Dumbbell, Target, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LeadModal } from "@/components/LeadModal";
import { SectionHeader } from "@/components/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <LeadModal isOpen={isModalOpen} onOpenChange={setIsModalOpen} />
      
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                <Dumbbell className="text-primary-foreground w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl tracking-wide">IRON<span className="text-primary">SCALE</span></span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#problems" className="text-sm font-medium hover:text-primary transition-colors">Problems</a>
              <a href="#process" className="text-sm font-medium hover:text-primary transition-colors">Our Process</a>
              <a href="#results" className="text-sm font-medium hover:text-primary transition-colors">Results</a>
              <Button onClick={openModal} variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold tracking-wide uppercase">
                Free Strategy Call
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Abstract Background Gradient */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-primary mr-2 animate-pulse" />
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Accepting New Partners for Q4</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold leading-tight mb-8"
            >
              STOP CHASING LEADS. <br />
              <span className="text-gradient">START BUILDING MEMBERS.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              We help local gyms add <span className="text-white font-semibold">20-50 high-ticket members</span> in 90 days using our "Member Activation Protocol"—guaranteed.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button 
                onClick={openModal} 
                size="lg" 
                className="w-full sm:w-auto text-lg h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-bold tracking-wide uppercase shadow-[0_0_30px_rgba(34,197,94,0.3)] hover:shadow-[0_0_50px_rgba(34,197,94,0.5)] transition-all duration-300 transform hover:-translate-y-1"
              >
                Book Your Free Strategy Call
              </Button>
              <Button 
                onClick={openModal}
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto text-lg h-14 px-8 border-white/20 hover:bg-white/5 hover:text-white font-bold tracking-wide uppercase backdrop-blur-sm"
              >
                View Case Studies
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problems" className="py-24 bg-secondary/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="The 'Hope Marketing' Trap" subtitle="Why Most Gyms Struggle" />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Inconsistent Lead Flow",
                desc: "Relying on referrals and walk-ins creates unpredictable revenue. You never know where next month's rent is coming from."
              },
              {
                icon: Users,
                title: "Low Quality Prospects",
                desc: "Tired of tire-kickers who complain about price? Most agencies send you quantity, not quality. We filter for commitment."
              },
              {
                icon: BarChart3,
                title: "No Follow-Up System",
                desc: "Leads grow cold in minutes. Without an automated nurture system, you're leaving thousands of dollars on the table every month."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-background/50 border border-white/5 p-8 rounded-2xl hover:border-primary/50 transition-colors duration-300 group"
              >
                <div className="w-14 h-14 bg-secondary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="process" className="py-24 bg-background relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Our 3-Step Protocol" subtitle="The Engine for Growth" />

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connector Line */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0" />

            {[
              {
                step: "01",
                title: "Targeted Acquisition",
                desc: "We deploy high-converting ads targeting locals who are actively looking for transformation, not just a cheap gym pass."
              },
              {
                step: "02",
                title: "Automated Nurture",
                desc: "Our AI-driven SMS and email systems follow up with leads instantly, booking appointments on your calendar 24/7."
              },
              {
                step: "03",
                title: "Show-Up Guarantee",
                desc: "We use pre-appointment framing sequences to ensure prospects actually walk through your doors excited to sign up."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative z-10"
              >
                <div className="w-24 h-24 bg-background border-4 border-secondary rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                  <span className="text-3xl font-bold font-display text-primary">{item.step}</span>
                </div>
                <div className="text-center px-4">
                  <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                  <p className="text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us / Social Proof */}
      <section id="results" className="py-24 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader 
                align="left" 
                title="We Speak 'Gym Owner'" 
                subtitle="Built by Industry Veterans"
                className="mb-8"
              />
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Most agencies are run by generalists who sell to dentists one day and gyms the next. We exclusively partner with fitness facilities. We understand your margins, your culture, and your headaches.
              </p>
              
              <div className="space-y-4 mb-10">
                {[
                  "Exclusively for physical gym locations",
                  "100% done-for-you lead generation",
                  "Guaranteed ROI or we work for free",
                  "No long-term binding contracts"
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <CheckCircle2 className="text-primary w-5 h-5 flex-shrink-0" />
                    <span className="font-medium text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <Button onClick={openModal} size="lg" className="bg-white text-background hover:bg-white/90 font-bold uppercase tracking-wide">
                See If You Qualify
              </Button>
            </div>

            <div className="grid gap-6">
              {/* Result Card 1 */}
              <Card className="glass-card border-l-4 border-l-primary p-6">
                <CardContent className="p-0">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-bold text-lg">CrossFit Apex</h4>
                      <p className="text-sm text-muted-foreground">Local Box • 45 New Members</p>
                    </div>
                    <div className="bg-primary/10 text-primary px-3 py-1 rounded text-xs font-bold uppercase">
                      + $12k MRR
                    </div>
                  </div>
                  <p className="text-sm italic text-muted-foreground">
                    "We were struggling to break even. Within 60 days of partnering with IronScale, we hit capacity for our morning classes. Game changer."
                  </p>
                </CardContent>
              </Card>

              {/* Result Card 2 */}
              <Card className="glass-card border-l-4 border-l-accent p-6 opacity-80 hover:opacity-100 transition-opacity">
                <CardContent className="p-0">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-bold text-lg">Metro Flex Gym</h4>
                      <p className="text-sm text-muted-foreground">Bodybuilding Gym • 62 New Members</p>
                    </div>
                    <div className="bg-accent/10 text-accent px-3 py-1 rounded text-xs font-bold uppercase">
                      + $18k MRR
                    </div>
                  </div>
                  <p className="text-sm italic text-muted-foreground">
                    "The quality of leads is night and day compared to our old agency. These people actually show up and sign up."
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,0.15),transparent_70%)]" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-secondary border border-white/10 rounded-3xl p-12 shadow-2xl"
          >
            <Zap className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display uppercase">
              Ready to <span className="text-primary">Dominate</span> Your Local Market?
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              We only work with one gym per zip code to ensure maximum results. Check if your territory is still available.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                onClick={openModal} 
                size="lg" 
                className="w-full sm:w-auto text-lg h-16 px-10 bg-primary hover:bg-primary/90 text-primary-foreground font-bold tracking-wide uppercase shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_40px_rgba(34,197,94,0.6)] hover:-translate-y-1 transition-all duration-300"
              >
                Check Availability Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              No obligation. 100% Free Strategy Session.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Dumbbell className="text-primary w-5 h-5" />
              <span className="font-display font-bold text-lg tracking-wide">IRON<span className="text-primary">SCALE</span></span>
            </div>
            <div className="flex space-x-8 text-sm text-muted-foreground">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <span>© {new Date().getFullYear()} IronScale Marketing</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
