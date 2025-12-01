import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight, Clock, Construction } from "lucide-react";

export default function ComingSoon({ title, desc }: { title: string; desc: string }) {
  return (
    <Layout>
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="max-w-2xl w-full bg-card/30 backdrop-blur-xl border-border/50 shadow-[0_0_50px_rgba(var(--primary),0.1)] overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
          
          <CardContent className="p-12 text-center space-y-8 relative z-10">
            <div className="mx-auto w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-6 animate-pulse">
              <Construction className="w-12 h-12 text-primary" />
            </div>
            
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                {title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {desc}
              </p>
              <div className="flex items-center justify-center gap-2 text-primary/80 font-medium bg-primary/5 py-2 px-4 rounded-full w-fit mx-auto border border-primary/10">
                <Clock className="w-4 h-4" />
                <span>قريباً جداً</span>
              </div>
            </div>

            <div className="pt-8">
              <Link href="/">
                <Button variant="outline" size="lg" className="gap-2 rounded-full hover:bg-primary/10 hover:text-primary border-primary/20">
                  العودة للرئيسية
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
