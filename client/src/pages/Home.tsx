import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { ArrowLeft, Activity, FileSpreadsheet, Database, BarChart2, PieChart, CheckCircle2 } from "lucide-react";

export default function Home() {
  const units = [
    {
      id: 1,
      title: "أساسيات تحليل البيانات",
      desc: "مدخل شامل لعالم البيانات، أنواعها، ودورة حياة التحليل.",
      icon: Activity,
      path: "/unit1",
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20"
    },
    {
      id: 2,
      title: "Excel للتحليل",
      desc: "احتراف الجداول المحورية، الدوال المتقدمة، وتنظيف البيانات.",
      icon: FileSpreadsheet,
      path: "/unit2",
      color: "text-green-400",
      bg: "bg-green-500/10",
      border: "border-green-500/20"
    },
    {
      id: 3,
      title: "SQL وقواعد البيانات",
      desc: "لغة الاستعلام الهيكلية لإدارة واسترجاع البيانات الضخمة.",
      icon: Database,
      path: "/unit3",
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      border: "border-cyan-500/20"
    },
    {
      id: 4,
      title: "Power BI",
      desc: "بناء لوحات معلومات تفاعلية وتقارير ذكية للأعمال.",
      icon: BarChart2,
      path: "/unit4",
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
      border: "border-yellow-500/20"
    },
    {
      id: 5,
      title: "Tableau",
      desc: "فن سرد القصص بالبيانات من خلال تصورات بصرية مذهلة.",
      icon: PieChart,
      path: "/unit5",
      color: "text-pink-400",
      bg: "bg-pink-500/10",
      border: "border-pink-500/20"
    }
  ];

  return (
    <Layout>
      <div className="space-y-20">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="container relative z-10 flex flex-col items-center text-center">
            <Badge variant="outline" className="mb-6 px-4 py-1 text-sm border-primary/50 text-primary bg-primary/10 backdrop-blur-md animate-in fade-in zoom-in duration-700">
              مشروع الخمس وحدات
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-primary-foreground to-white animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              رحلتك نحو احتراف
              <br />
              <span className="text-primary drop-shadow-[0_0_30px_rgba(var(--primary),0.5)]">علم البيانات</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
              منصة تعليمية شاملة تغطي كل ما تحتاجه من الأساسيات النظرية إلى التطبيق العملي
              بأحدث الأدوات والتقنيات العالمية.
            </p>
            <div className="flex flex-wrap justify-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <Link href="/unit1">
                <Button size="lg" className="text-lg px-8 py-6 rounded-full bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(var(--primary),0.4)] transition-all hover:scale-105">
                  ابدأ التعلم الآن
                  <ArrowLeft className="mr-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/projects">
                <Button variant="outline" size="lg" className="text-lg px-8 py-6 rounded-full border-primary/30 hover:bg-primary/10 hover:text-primary transition-all hover:scale-105">
                  استعرض المشاريع
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Background Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-primary/10 blur-[120px] rounded-full -z-10 animate-pulse" />
        </section>

        {/* Units Grid */}
        <section className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">مسار التعلم المتكامل</h2>
            <p className="text-muted-foreground">خمس محطات رئيسية تأخذك من المبتدئ إلى المحترف</p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {units.map((unit, index) => (
              <Link key={unit.id} href={unit.path}>
                <Card className={`h-full bg-card/30 backdrop-blur-sm border-border/40 hover:border-primary/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(var(--primary),0.1)] hover:-translate-y-2 group cursor-pointer overflow-hidden relative`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${unit.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-xl ${unit.bg} ${unit.border} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <unit.icon className={`w-6 h-6 ${unit.color}`} />
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {unit.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {unit.desc}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="container py-12">
          <div className="bg-card/20 backdrop-blur-md border border-border/40 rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold">لماذا هذا المشروع؟</h2>
                <ul className="space-y-4">
                  {[
                    "محتوى عربي شامل ومبسط",
                    "تطبيقات عملية ومشاريع حقيقية",
                    "تغطية لأهم أدوات سوق العمل",
                    "تصميم تفاعلي وجذاب للتعلم"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-6 h-6 text-green-400 shrink-0" />
                      <span className="text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative h-[300px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src="/images/hero-bg.png" 
                  alt="Data Visualization" 
                  className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 right-6 left-6">
                  <p className="text-sm font-mono text-primary/80 mb-2">System Status: Online</p>
                  <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[85%] animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
