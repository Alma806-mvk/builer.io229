import { TopNavigation } from '@/components/navigation/TopNavigation';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Zap, Target } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <TopNavigation />
      
      {/* Hero Section */}
      <main className="relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/50 border border-border mb-8">
              <Sparkles className="h-4 w-4 gradient-text" />
              <span className="text-sm text-muted-foreground">Welcome to CreateGen Studio</span>
            </div>
            
            <h1 className="text-6xl font-bold tracking-tight mb-6">
              <span className="gradient-text">Create</span> with the power of{' '}
              <span className="text-foreground">AI</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
              Your creative command center for AI-powered content generation, 
              trend analysis, and strategic planning all in one beautiful workspace.
            </p>
            
            <div className="flex items-center justify-center gap-4">
              <Button className="upgrade-button group">
                Start Creating
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg" className="border-border hover:bg-accent">
                Explore Features
              </Button>
            </div>
          </div>
          
          {/* Feature Grid */}
          <div className="grid md:grid-cols-3 gap-8 mt-20">
            <div className="glass-dropdown p-6 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl gradient-brand mb-4">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">AI Creation Suite</h3>
              <p className="text-muted-foreground">Generate, design, and create with powerful AI tools tailored for content creators.</p>
            </div>
            
            <div className="glass-dropdown p-6 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl gradient-brand mb-4">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Smart Intelligence</h3>
              <p className="text-muted-foreground">Analyze trends, track performance, and make data-driven decisions with AI insights.</p>
            </div>
            
            <div className="glass-dropdown p-6 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl gradient-brand mb-4">
                <Target className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-3">Strategic Planning</h3>
              <p className="text-muted-foreground">Plan, schedule, and optimize your content strategy with intelligent workflows.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
