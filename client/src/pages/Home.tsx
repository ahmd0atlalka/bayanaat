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

  const instructorHighlights = [
    {
      title: "تصميم تجارب تفاعلية",
      desc: "مزج الشرح النظري مع تطبيقات عملية حقيقية تمنح المتعلمين ثقة أثناء تنفيذ المشاريع."
    },
    {
      title: "تبسيط المفاهيم التقنية",
      desc: "تحويل المفاهيم المعقدة في التحليلات والنماذج الإحصائية إلى خطوات واضحة وسهلة التطبيق."
    },
    {
      title: "دعم بناء المشاريع",
      desc: "مرافقة المتدربين خطوة بخطوة لبناء حلول تحليل بيانات جاهزة لسوق العمل."
    },
    {
      title: "رؤية سوقية حديثة",
      desc: "مواءمة المحتوى مع أحدث طلبات السوق في الذكاء الاصطناعي وإدارة المعرفة."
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

        {/* Instructor Spotlight */}
        <section className="container">
          <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-slate-950 via-primary/15 to-slate-900 border border-white/10 shadow-[0_30px_70px_rgba(15,23,42,0.45)]">
            <div className="absolute -top-24 -right-16 w-72 h-72 bg-primary/30 blur-[160px]" />
            <div className="absolute -bottom-20 -left-10 w-80 h-80 bg-slate-800/60 blur-[180px]" />
            <div className="relative grid gap-12 xl:gap-16 items-center lg:grid-cols-[1.4fr_1fr] p-8 md:p-14">
              <div className="relative order-2 lg:order-1">
                <div className="absolute -inset-6 bg-gradient-to-tr from-primary/20 via-transparent to-transparent blur-3xl" />
                <div className="relative rounded-[48px] overflow-hidden border border-white/15 shadow-[0_40px_120px_rgba(15,23,42,0.5)] bg-gradient-to-br from-slate-900 to-slate-800">
                  <div className="absolute inset-0 border border-white/10 rounded-[48px] pointer-events-none" />
                  <img
                    src="/images/ahmd.jpg"
                    alt="أحمد الطلالقة"
                    loading="lazy"
                    className="w-full h-[620px] object-cover object-center transition-transform duration-700 hover:scale-110"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = "/images/hero-bg.png";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <div className="absolute bottom-8 inset-x-8 flex flex-col gap-4">
                    <div className="flex items-center justify-between text-white/85 text-base font-semibold">
                      <span>تعلم تطبيقي</span>
                      <span>إلهام مهني</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                      <div className="h-full w-[88%] bg-primary animate-[pulse_2s_ease-in-out_infinite]" />
                    </div>
                    <p className="text-sm text-white/70">
                      حضور واقعي يعكس الخبرة والتجربة في جلسات أحمد الطلالقة التعليمية.
                    </p>
                  </div>
                </div>

                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-10 bg-white/95 text-slate-900 rounded-3xl shadow-[0_20px_50px_rgba(15,23,42,0.35)] px-6 py-5 w-[260px] border border-slate-100/80">
                  <p className="text-xs text-slate-500 mb-2">مجالات التركيز</p>
                  <ul className="space-y-1 text-sm font-semibold leading-relaxed">
                    <li>تحليل البيانات المتقدم</li>
                    <li>إدارة المعرفة المؤسسية</li>
                    <li>النمذجة الإحصائية التطبيقية</li>
                    <li>حلول الذكاء الاصطناعي</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-6 text-right order-1 lg:order-2">
                <Badge variant="secondary" className="w-fit rounded-full px-4 py-1 text-sm bg-white/10 text-white/90 border-white/20">
                  من أنا؟
                </Badge>
                <div>
                  <p className="text-sm tracking-[0.4em] text-primary/70 mb-3">AHMAD AL-TALALQA</p>
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-relaxed">
                    أحمد الطلالقة
                  </h2>
                  <p className="text-lg text-white/80 leading-9">
                    مدرّس ومتخصص في علم البيانات وتحليل المعلومات، بخبرة في تصميم تجارب تعليمية تفاعلية وتبسيط المفاهيم التقنية للطلاب بشكل عملي وواضح. يعمل على بناء محتوى تعليمي مبتكر يساعد المتعلمين على اكتساب مهارات تحليل البيانات، إدارة المعرفة، النماذج الإحصائية، وتطبيقات الذكاء الاصطناعي.
                  </p>
                  <p className="text-lg text-white/80 leading-9">
                    يؤمن بأن التعليم الحقيقي يعتمد على الفهم العميق والتطبيق العملي، لذلك يدمج بين الشرح النظري والأمثلة الواقعية، ويوجه الطلاب في بناء مشاريع عملية تُعدّهم لسوق العمل.
                  </p>
                  <p className="text-lg text-white/80 leading-9">
                    ومن خلال هذه المنصة التعليمية، يسعى إلى توفير بيئة تعلم داعمة وواضحة، مبنية على خبرة أكاديمية وميدانية، تمكّن الطلاب من تطوير قدراتهم واستكشاف عالم البيانات بثقة.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {instructorHighlights.map((item) => (
                    <Card key={item.title} className="bg-white/5 border-white/10 backdrop-blur-md text-right">
                      <CardHeader className="space-y-2 pb-0">
                        <CardTitle className="text-white text-lg">{item.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm text-white/70 leading-relaxed pt-2">
                        {item.desc}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

            </div>
          </div>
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
                    "تغطية لأهم أدوات مواد البجروت ",
                    "تصميم تفاعلي وجذاب للتعلم",
                     "متابعة مستمرة وتحديثات دورية"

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
