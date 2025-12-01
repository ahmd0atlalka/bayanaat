import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { PlayCircle, BarChart2, LayoutDashboard, Activity, Layers } from "lucide-react";

export default function Unit4() {
  return (
    <Layout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-card/30 backdrop-blur-xl p-8 md:p-12 shadow-[0_0_30px_rgba(var(--chart-5),0.1)]">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-transparent to-transparent" />
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-4">
              <Badge variant="outline" className="bg-yellow-500/10 text-yellow-400 border-yellow-500/30 px-4 py-1 text-sm backdrop-blur-md">
                الوحدة الرابعة
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                Power BI ولوحات المعلومات
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                حول بياناتك إلى قصص مرئية تفاعلية. تعلم كيفية بناء لوحات معلومات (Dashboards) احترافية
                تساعد في مراقبة الأداء واتخاذ القرارات الذكية.
              </p>
            </div>
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-tr from-yellow-500/20 to-orange-500/20 backdrop-blur-3xl flex items-center justify-center border border-white/10 shadow-[0_0_50px_rgba(234,179,8,0.2)] animate-float">
                <img 
                  src="/images/unit4-icon.png" 
                  alt="Power BI Icon" 
                  className="w-32 h-32 md:w-48 md:h-48 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="theory" className="w-full">
          <TabsList className="w-full justify-start bg-card/30 backdrop-blur-md border border-border/40 p-1 rounded-xl mb-8 overflow-x-auto flex-nowrap">
            <TabsTrigger value="theory" className="flex-1 min-w-[120px] data-[state=active]:bg-yellow-500/20 data-[state=active]:text-yellow-400 data-[state=active]:shadow-[0_0_10px_rgba(234,179,8,0.2)] transition-all duration-300">
              <LayoutDashboard className="w-4 h-4 ml-2" />
              مفاهيم أساسية
            </TabsTrigger>
            <TabsTrigger value="kpi" className="flex-1 min-w-[120px] data-[state=active]:bg-yellow-500/20 data-[state=active]:text-yellow-400 data-[state=active]:shadow-[0_0_10px_rgba(234,179,8,0.2)] transition-all duration-300">
              <Activity className="w-4 h-4 ml-2" />
              مؤشرات الأداء (KPIs)
            </TabsTrigger>
            <TabsTrigger value="videos" className="flex-1 min-w-[120px] data-[state=active]:bg-yellow-500/20 data-[state=active]:text-yellow-400 data-[state=active]:shadow-[0_0_10px_rgba(234,179,8,0.2)] transition-all duration-300">
              <PlayCircle className="w-4 h-4 ml-2" />
              فيديوهات تعليمية
            </TabsTrigger>
          </TabsList>

          {/* Theory Content */}
          <TabsContent value="theory" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-card/40 backdrop-blur-sm border-border/40 hover:border-yellow-500/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(234,179,8,0.1)] group">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl group-hover:text-yellow-400 transition-colors">
                    <Layers className="w-5 h-5 text-yellow-400" />
                    مكونات Power BI
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 bg-background/30 p-3 rounded-lg border border-white/5">
                      <span className="mt-1 h-2 w-2 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.6)]" />
                      <div>
                        <strong className="text-foreground block mb-1">Power BI Desktop</strong>
                        تطبيق مجاني لسطح المكتب لتصميم التقارير والتحليلات.
                      </div>
                    </li>
                    <li className="flex items-start gap-3 bg-background/30 p-3 rounded-lg border border-white/5">
                      <span className="mt-1 h-2 w-2 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.6)]" />
                      <div>
                        <strong className="text-foreground block mb-1">Power BI Service</strong>
                        خدمة سحابية لنشر التقارير ومشاركتها مع الفريق.
                      </div>
                    </li>
                    <li className="flex items-start gap-3 bg-background/30 p-3 rounded-lg border border-white/5">
                      <span className="mt-1 h-2 w-2 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.6)]" />
                      <div>
                        <strong className="text-foreground block mb-1">Power BI Mobile</strong>
                        تطبيقات للهواتف لعرض التقارير أثناء التنقل.
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-card/40 backdrop-blur-sm border-border/40 hover:border-yellow-500/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(234,179,8,0.1)] group">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl group-hover:text-yellow-400 transition-colors">
                    <LayoutDashboard className="w-5 h-5 text-yellow-400" />
                    خطوات بناء لوحة المعلومات
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative border-r-2 border-yellow-500/20 pr-6 space-y-6 my-2">
                    {[
                      { title: "Get Data", desc: "الاتصال بمصادر البيانات (Excel, SQL, Web)." },
                      { title: "Transform Data", desc: "تنظيف وتشكيل البيانات باستخدام Power Query." },
                      { title: "Data Modeling", desc: "إنشاء علاقات بين الجداول المختلفة." },
                      { title: "Visualizations", desc: "اختيار المخططات المناسبة لعرض البيانات." },
                      { title: "Publish", desc: "نشر التقرير ومشاركته." }
                    ].map((step, index) => (
                      <div key={index} className="relative">
                        <span className="absolute -right-[31px] top-1 h-4 w-4 rounded-full border-2 border-yellow-500 bg-background shadow-[0_0_10px_rgba(234,179,8,0.4)]" />
                        <h3 className="font-bold text-foreground text-lg">{step.title}</h3>
                        <p className="text-muted-foreground text-sm mt-1">{step.desc}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* KPI Content */}
          <TabsContent value="kpi" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="bg-card/40 backdrop-blur-sm border-border/40">
              <CardHeader>
                <CardTitle>مؤشرات الأداء الرئيسية (KPIs)</CardTitle>
                <CardDescription>قياس النجاح مقابل الأهداف</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      مقياس مرئي وقابل للقياس يُستخدم لتقييم مدى نجاح مؤسسة في تحقيق أهدافها.
                      يتكون عادة من:
                    </p>
                    <ul className="grid grid-cols-2 gap-4">
                      <li className="bg-background/30 p-3 rounded-lg border border-white/5 text-center">
                        <span className="block text-2xl font-bold text-yellow-400 mb-1">Value</span>
                        القيمة الحالية
                      </li>
                      <li className="bg-background/30 p-3 rounded-lg border border-white/5 text-center">
                        <span className="block text-2xl font-bold text-green-400 mb-1">Target</span>
                        الهدف
                      </li>
                      <li className="bg-background/30 p-3 rounded-lg border border-white/5 text-center">
                        <span className="block text-2xl font-bold text-blue-400 mb-1">Status</span>
                        الحالة (لون)
                      </li>
                      <li className="bg-background/30 p-3 rounded-lg border border-white/5 text-center">
                        <span className="block text-2xl font-bold text-purple-400 mb-1">Trend</span>
                        الاتجاه (رسم)
                      </li>
                    </ul>
                  </div>
                  
                  {/* KPI Visualization Example */}
                  <div className="bg-background/50 rounded-xl p-6 border border-white/10 flex flex-col items-center justify-center gap-4 shadow-inner">
                    <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">مثال: المبيعات الشهرية</h4>
                    <div className="text-5xl font-bold text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]">
                      $110,000
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-muted-foreground">الهدف: $100,000</span>
                      <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/30">
                        +10%
                      </Badge>
                    </div>
                    <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden mt-2">
                      <div className="h-full bg-green-400 w-[110%] shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Videos Content */}
          <TabsContent value="videos" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                { id: "ZN-0YucK2f0", title: "شرح برنامج Power BI من البداية" },
                { id: "naXGcw_I2k0", title: "استخدام مؤشر تقييم الأداء KPI" },
                { id: "PDYoJa1CW28", title: "مشروع كامل Power BI و SQL" }
              ].map((video) => (
                <Card key={video.id} className="overflow-hidden bg-card/40 backdrop-blur-sm border-border/40 hover:border-yellow-500/50 transition-all duration-300 group">
                  <div className="aspect-video w-full relative">
                    <iframe 
                      src={`https://www.youtube.com/embed/${video.id}`}
                      title={video.title}
                      className="absolute inset-0 w-full h-full"
                      allowFullScreen
                    />
                  </div>
                  <CardHeader className="p-4">
                    <CardTitle className="text-base line-clamp-2 group-hover:text-yellow-400 transition-colors">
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
