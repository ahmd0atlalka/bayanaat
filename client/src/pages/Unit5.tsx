import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { PlayCircle, PieChart, Map, BarChart, MousePointerClick } from "lucide-react";

export default function Unit5() {
  return (
    <Layout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-card/30 backdrop-blur-xl p-8 md:p-12 shadow-[0_0_30px_rgba(var(--chart-3),0.1)]">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-transparent to-transparent" />
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-4">
              <Badge variant="outline" className="bg-pink-500/10 text-pink-400 border-pink-500/30 px-4 py-1 text-sm backdrop-blur-md">
                الوحدة الخامسة
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                Tableau لتصور البيانات
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                اكتشف قوة السرد القصصي بالبيانات. استخدم Tableau لإنشاء تصورات مذهلة وتفاعلية
                تساعدك على رؤية وفهم بياناتك بطرق جديدة كليًا.
              </p>
            </div>
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-tr from-pink-500/20 to-purple-500/20 backdrop-blur-3xl flex items-center justify-center border border-white/10 shadow-[0_0_50px_rgba(236,72,153,0.2)] animate-float">
                <img 
                  src="/images/unit5-icon.png" 
                  alt="Tableau Icon" 
                  className="w-32 h-32 md:w-48 md:h-48 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="theory" className="w-full">
          <TabsList className="w-full justify-start bg-card/30 backdrop-blur-md border border-border/40 p-1 rounded-xl mb-8 overflow-x-auto flex-nowrap">
            <TabsTrigger value="theory" className="flex-1 min-w-[120px] data-[state=active]:bg-pink-500/20 data-[state=active]:text-pink-400 data-[state=active]:shadow-[0_0_10px_rgba(236,72,153,0.2)] transition-all duration-300">
              <PieChart className="w-4 h-4 ml-2" />
              مفاهيم أساسية
            </TabsTrigger>
            <TabsTrigger value="charts" className="flex-1 min-w-[120px] data-[state=active]:bg-pink-500/20 data-[state=active]:text-pink-400 data-[state=active]:shadow-[0_0_10px_rgba(236,72,153,0.2)] transition-all duration-300">
              <BarChart className="w-4 h-4 ml-2" />
              أنواع المخططات
            </TabsTrigger>
            <TabsTrigger value="videos" className="flex-1 min-w-[120px] data-[state=active]:bg-pink-500/20 data-[state=active]:text-pink-400 data-[state=active]:shadow-[0_0_10px_rgba(236,72,153,0.2)] transition-all duration-300">
              <PlayCircle className="w-4 h-4 ml-2" />
              فيديوهات تعليمية
            </TabsTrigger>
          </TabsList>

          {/* Theory Content */}
          <TabsContent value="theory" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-card/40 backdrop-blur-sm border-border/40 hover:border-pink-500/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(236,72,153,0.1)] group">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl group-hover:text-pink-400 transition-colors">
                    <MousePointerClick className="w-5 h-5 text-pink-400" />
                    لماذا Tableau؟
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 bg-background/30 p-3 rounded-lg border border-white/5">
                      <span className="mt-1 h-2 w-2 rounded-full bg-pink-400 shadow-[0_0_8px_rgba(244,114,182,0.6)]" />
                      <div>
                        <strong className="text-foreground block mb-1">سهولة الاستخدام (Drag-and-Drop)</strong>
                        واجهة سحب وإفلات بديهية لإنشاء تصورات معقدة دون برمجة.
                      </div>
                    </li>
                    <li className="flex items-start gap-3 bg-background/30 p-3 rounded-lg border border-white/5">
                      <span className="mt-1 h-2 w-2 rounded-full bg-pink-400 shadow-[0_0_8px_rgba(244,114,182,0.6)]" />
                      <div>
                        <strong className="text-foreground block mb-1">اتصال واسع بالبيانات</strong>
                        يتصل بأي مصدر بيانات تقريبًا، من Excel إلى Big Data.
                      </div>
                    </li>
                    <li className="flex items-start gap-3 bg-background/30 p-3 rounded-lg border border-white/5">
                      <span className="mt-1 h-2 w-2 rounded-full bg-pink-400 shadow-[0_0_8px_rgba(244,114,182,0.6)]" />
                      <div>
                        <strong className="text-foreground block mb-1">تفاعلية عالية</strong>
                        فلاتر وإجراءات تسمح للمستخدم باستكشاف البيانات بنفسه.
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-card/40 backdrop-blur-sm border-border/40 hover:border-pink-500/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(236,72,153,0.1)] group">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl group-hover:text-pink-400 transition-colors">
                    <Map className="w-5 h-5 text-pink-400" />
                    خطوات العمل في Tableau
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative border-r-2 border-pink-500/20 pr-6 space-y-6 my-2">
                    {[
                      { title: "Connect", desc: "الاتصال بمصدر البيانات." },
                      { title: "Worksheets", desc: "إنشاء تصورات فردية في أوراق عمل." },
                      { title: "Dashboard", desc: "تجميع أوراق العمل في لوحة معلومات واحدة." },
                      { title: "Interactivity", desc: "إضافة الفلاتر والإجراءات للتفاعل." },
                      { title: "Story", desc: "بناء قصة بيانات متسلسلة (اختياري)." }
                    ].map((step, index) => (
                      <div key={index} className="relative">
                        <span className="absolute -right-[31px] top-1 h-4 w-4 rounded-full border-2 border-pink-500 bg-background shadow-[0_0_10px_rgba(236,72,153,0.4)]" />
                        <h3 className="font-bold text-foreground text-lg">{step.title}</h3>
                        <p className="text-muted-foreground text-sm mt-1">{step.desc}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Charts Content */}
          <TabsContent value="charts" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="bg-card/40 backdrop-blur-sm border-border/40">
              <CardHeader>
                <CardTitle>أنواع المخططات الشائعة</CardTitle>
                <CardDescription>متى تستخدم كل نوع؟</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { name: "Bar Charts", desc: "لمقارنة القيم عبر فئات مختلفة.", icon: "📊" },
                    { name: "Line Charts", desc: "لعرض الاتجاهات بمرور الوقت.", icon: "📈" },
                    { name: "Pie Charts", desc: "لإظهار النسب المئوية (أجزاء من الكل).", icon: "🥧" },
                    { name: "Maps", desc: "لتصور البيانات الجغرافية.", icon: "🌍" },
                    { name: "Scatter Plots", desc: "لإظهار العلاقة بين متغيرين رقميين.", icon: "∴" },
                    { name: "Heat Maps", desc: "لإظهار كثافة البيانات باستخدام الألوان.", icon: "🔥" },
                  ].map((chart, i) => (
                    <div key={i} className="bg-background/30 p-4 rounded-xl border border-white/5 hover:border-pink-500/30 transition-all hover:-translate-y-1">
                      <div className="text-3xl mb-2">{chart.icon}</div>
                      <h3 className="font-bold text-pink-300 mb-1">{chart.name}</h3>
                      <p className="text-sm text-muted-foreground">{chart.desc}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Videos Content */}
          <TabsContent value="videos" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                { id: "mHFvIQmp_C0", title: "شرح التابلو بالكامل Tableau Guide" },
                { id: "UH5aoOoTqLo", title: "شرح كامل لبرنامج تابلو وعمل داش بورد" },
                { id: "RgVH4uyVRgM", title: "Tableau شرح بالعربى - مقدمة" }
              ].map((video) => (
                <Card key={video.id} className="overflow-hidden bg-card/40 backdrop-blur-sm border-border/40 hover:border-pink-500/50 transition-all duration-300 group">
                  <div className="aspect-video w-full relative">
                    <iframe 
                      src={`https://www.youtube.com/embed/${video.id}`}
                      title={video.title}
                      className="absolute inset-0 w-full h-full"
                      allowFullScreen
                    />
                  </div>
                  <CardHeader className="p-4">
                    <CardTitle className="text-base line-clamp-2 group-hover:text-pink-400 transition-colors">
                      {video.title}
                    </CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
