import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { PlayCircle, FileText, Database, Search, CheckCircle2 } from "lucide-react";

export default function Unit1() {
  return (
    <Layout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-card/30 backdrop-blur-xl p-8 md:p-12 shadow-[0_0_30px_rgba(var(--primary),0.1)]">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-4">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 px-4 py-1 text-sm backdrop-blur-md">
                الوحدة الأولى
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                أساسيات تحليل البيانات
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                اكتشف عالم البيانات وتعلم كيف تحول الأرقام الخام إلى رؤى قيمة تدعم اتخاذ القرارات.
                هذه الوحدة هي بوابتك لفهم لغة العصر الحديث.
              </p>
            </div>
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-tr from-primary/20 to-secondary/20 backdrop-blur-3xl flex items-center justify-center border border-white/10 shadow-[0_0_50px_rgba(var(--primary),0.2)] animate-float">
                <img 
                  src="/images/unit1-icon.png" 
                  alt="Data Analysis Icon" 
                  className="w-32 h-32 md:w-48 md:h-48 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="theory" className="w-full">
          <TabsList className="w-full justify-start bg-card/30 backdrop-blur-md border border-border/40 p-1 rounded-xl mb-8 overflow-x-auto flex-nowrap">
            <TabsTrigger value="theory" className="flex-1 min-w-[120px] data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:shadow-[0_0_10px_rgba(var(--primary),0.2)] transition-all duration-300">
              <FileText className="w-4 h-4 ml-2" />
              الشرح النظري
            </TabsTrigger>
            <TabsTrigger value="videos" className="flex-1 min-w-[120px] data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:shadow-[0_0_10px_rgba(var(--primary),0.2)] transition-all duration-300">
              <PlayCircle className="w-4 h-4 ml-2" />
              فيديوهات تعليمية
            </TabsTrigger>
          </TabsList>

          {/* Theory Content */}
          <TabsContent value="theory" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-card/40 backdrop-blur-sm border-border/40 hover:border-primary/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(var(--primary),0.1)] group">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl group-hover:text-primary transition-colors">
                    <Database className="w-5 h-5 text-primary" />
                    ما هي البيانات؟
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    البيانات هي مجموعة من الحقائق الأولية، مثل الأرقام والكلمات والقياسات والملاحظات.
                    يمكن تصنيفها إلى ثلاثة أنواع رئيسية:
                  </p>
                  <ul className="space-y-3 mt-4">
                    <li className="flex items-start gap-3 bg-background/30 p-3 rounded-lg border border-white/5">
                      <span className="mt-1 h-2 w-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]" />
                      <div>
                        <strong className="text-foreground block mb-1">منظمة (Structured)</strong>
                        بيانات ذات نموذج محدد مسبقًا، منظمة في صفوف وأعمدة (مثل Excel).
                      </div>
                    </li>
                    <li className="flex items-start gap-3 bg-background/30 p-3 rounded-lg border border-white/5">
                      <span className="mt-1 h-2 w-2 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.6)]" />
                      <div>
                        <strong className="text-foreground block mb-1">شبه منظمة (Semi-structured)</strong>
                        تحتوي على علامات لتنظيمها ولكن ليس لها هيكل صارم (مثل JSON).
                      </div>
                    </li>
                    <li className="flex items-start gap-3 bg-background/30 p-3 rounded-lg border border-white/5">
                      <span className="mt-1 h-2 w-2 rounded-full bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.6)]" />
                      <div>
                        <strong className="text-foreground block mb-1">غير منظمة (Unstructured)</strong>
                        ليس لها هيكل تنظيمي محدد (مثل الصور، الفيديو، النصوص الحرة).
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-card/40 backdrop-blur-sm border-border/40 hover:border-primary/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(var(--primary),0.1)] group">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl group-hover:text-primary transition-colors">
                    <Search className="w-5 h-5 text-primary" />
                    خطوات تحليل البيانات
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative border-r-2 border-primary/20 pr-6 space-y-8 my-2">
                    {[
                      { title: "تحديد السؤال", desc: "ما هي المشكلة التي نحاول حلها؟" },
                      { title: "جمع البيانات", desc: "من مصادر مختلفة مثل قواعد البيانات والاستبيانات." },
                      { title: "تنظيف البيانات", desc: "معالجة القيم المفقودة والأخطاء والتكرارات." },
                      { title: "تحليل البيانات", desc: "استكشاف الأنماط والعلاقات باستخدام الإحصاء." },
                      { title: "تفسير وعرض النتائج", desc: "استخلاص الاستنتاجات وعرضها بشكل مرئي." }
                    ].map((step, index) => (
                      <div key={index} className="relative">
                        <span className="absolute -right-[31px] top-1 h-4 w-4 rounded-full border-2 border-primary bg-background shadow-[0_0_10px_rgba(var(--primary),0.4)]" />
                        <h3 className="font-bold text-foreground text-lg">{step.title}</h3>
                        <p className="text-muted-foreground text-sm mt-1">{step.desc}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-card/40 backdrop-blur-sm border-border/40 mt-6">
              <CardHeader>
                <CardTitle className="text-xl">أنواع تحليل البيانات</CardTitle>
                <CardDescription>أربعة مستويات من التحليل تجيب على أسئلة مختلفة</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {[
                    { title: "الوصفي", q: "ماذا حدث؟", color: "bg-blue-500/20 text-blue-300 border-blue-500/30" },
                    { title: "التشخيصي", q: "لماذا حدث؟", color: "bg-green-500/20 text-green-300 border-green-500/30" },
                    { title: "التنبؤي", q: "ماذا سيحدث؟", color: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30" },
                    { title: "التوجيهي", q: "ماذا يجب أن نفعل؟", color: "bg-red-500/20 text-red-300 border-red-500/30" }
                  ].map((type, i) => (
                    <div key={i} className={`p-4 rounded-xl border ${type.color} backdrop-blur-md flex flex-col items-center text-center gap-2 transition-transform hover:scale-105`}>
                      <h3 className="font-bold text-lg">{type.title}</h3>
                      <p className="text-sm opacity-80">{type.q}</p>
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
                { id: "oOv1gE0ER3I", title: "كورس تحليل البيانات للمبتدئين" },
                { id: "-PDckX34514", title: "الدليل الشامل لتعلم تحليل البيانات" },
                { id: "emnESmfeWso", title: "مفهوم تحليل البيانات بالعربي" }
              ].map((video) => (
                <Card key={video.id} className="overflow-hidden bg-card/40 backdrop-blur-sm border-border/40 hover:border-primary/50 transition-all duration-300 group">
                  <div className="aspect-video w-full relative">
                    <iframe 
                      src={`https://www.youtube.com/embed/${video.id}`}
                      title={video.title}
                      className="absolute inset-0 w-full h-full"
                      allowFullScreen
                    />
                  </div>
                  <CardHeader className="p-4">
                    <CardTitle className="text-base line-clamp-2 group-hover:text-primary transition-colors">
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
