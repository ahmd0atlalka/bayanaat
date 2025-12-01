import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sigma, BarChart3, PieChart, TrendingUp, Scale, BoxSelect, Activity } from "lucide-react";

export default function StatisticsIntro() {
  return (
    <Layout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-card/30 backdrop-blur-xl p-8 md:p-12 shadow-[0_0_30px_rgba(var(--primary),0.1)]">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-transparent" />
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-4">
              <Badge variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/30 px-4 py-1 text-sm backdrop-blur-md">
                أساسيات علم البيانات
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                مقدمة في الإحصاء
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                الدليل الشامل لفهم المفاهيم الإحصائية الأساسية، من أنواع المتغيرات وسلالم القياس إلى التوزيعات واختبار الفرضيات.
              </p>
            </div>
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-tr from-blue-500/20 to-indigo-500/20 backdrop-blur-3xl flex items-center justify-center border border-white/10 shadow-[0_0_50px_rgba(59,130,246,0.2)] animate-float">
                <Sigma className="w-24 h-24 text-blue-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
              </div>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="basics" className="w-full">
          <TabsList className="w-full justify-start bg-card/30 backdrop-blur-md border border-border/40 p-1 rounded-xl mb-8 overflow-x-auto flex-nowrap">
            <TabsTrigger value="basics" className="flex-1 min-w-[120px] data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400 transition-all duration-300">
              <Scale className="w-4 h-4 ml-2" />
              المفاهيم الأساسية
            </TabsTrigger>
            <TabsTrigger value="variables" className="flex-1 min-w-[120px] data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400 transition-all duration-300">
              <Activity className="w-4 h-4 ml-2" />
              المتغيرات والقياس
            </TabsTrigger>
            <TabsTrigger value="descriptive" className="flex-1 min-w-[120px] data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400 transition-all duration-300">
              <BarChart3 className="w-4 h-4 ml-2" />
              الإحصاء الوصفي
            </TabsTrigger>
            <TabsTrigger value="distributions" className="flex-1 min-w-[120px] data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400 transition-all duration-300">
              <TrendingUp className="w-4 h-4 ml-2" />
              التوزيعات
            </TabsTrigger>
          </TabsList>

          {/* Basics Tab */}
          <TabsContent value="basics" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-card/40 backdrop-blur-sm border-border/40">
                <CardHeader>
                  <CardTitle className="text-blue-400">أنواع الإحصاء</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-background/30 p-4 rounded-lg border border-white/5">
                    <h3 className="font-bold text-lg mb-2">1.1 الإحصاء الوصفي (Descriptive)</h3>
                    <p className="text-muted-foreground text-sm">يهتم بتلخيص ووصف البيانات المتاحة (جداول، رسوم، متوسطات) لإعطاء صورة واضحة دون تعميم.</p>
                  </div>
                  <div className="bg-background/30 p-4 rounded-lg border border-white/5">
                    <h3 className="font-bold text-lg mb-2">1.2 الإحصاء الاستدلالي (Inferential)</h3>
                    <p className="text-muted-foreground text-sm">يستخدم بيانات عينة صغيرة للوصول إلى استنتاجات أو تعميمات وتنبؤات حول مجتمع أكبر.</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/40 backdrop-blur-sm border-border/40">
                <CardHeader>
                  <CardTitle className="text-blue-400">المجتمع والعينة</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4 bg-background/30 p-4 rounded-lg border border-white/5">
                    <div className="bg-blue-500/20 p-3 rounded-full">
                      <PieChart className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-bold">1.4 المجتمع (Population)</h3>
                      <p className="text-muted-foreground text-sm">المجموعة الكاملة التي نريد دراستها (مثل: جميع سكان الدولة).</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-background/30 p-4 rounded-lg border border-white/5">
                    <div className="bg-green-500/20 p-3 rounded-full">
                      <BoxSelect className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <h3 className="font-bold">1.3 العينة (Sample)</h3>
                      <p className="text-muted-foreground text-sm">جزء صغير يتم اختياره من المجتمع لتمثيله (مثل: 500 شخص مختار عشوائياً).</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Variables Tab */}
          <TabsContent value="variables" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="bg-card/40 backdrop-blur-sm border-border/40">
              <CardHeader>
                <CardTitle className="text-blue-400">2. أنواع المتغيرات (Variables)</CardTitle>
                <CardDescription>المتغير هو أي خاصية يمكن أن تأخذ قيماً مختلفة.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold border-b border-border/50 pb-2">2.1 متغير نوعي (Qualitative)</h3>
                    <p className="text-muted-foreground">يصف صفة أو فئة ولا يمكن قياسه بأرقام حقيقية.</p>
                    <ul className="list-disc list-inside text-sm text-muted-foreground marker:text-blue-400">
                      <li>لون العيون</li>
                      <li>الجنسية</li>
                      <li>نوع السيارة</li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold border-b border-border/50 pb-2">2.2 متغير كمي (Quantitative)</h3>
                    <p className="text-muted-foreground">يعبر عنه بأرقام ويمكن إجراء عمليات حسابية عليه.</p>
                    <div className="grid grid-cols-1 gap-2">
                      <div className="bg-background/30 p-3 rounded border border-white/5">
                        <strong className="text-blue-300">2.3 منفصل (Discrete):</strong> قيم صحيحة فقط (عدد الطلاب).
                      </div>
                      <div className="bg-background/30 p-3 rounded border border-white/5">
                        <strong className="text-blue-300">2.4 متصل (Continuous):</strong> أي قيمة بما فيها الكسور (الطول، الوزن).
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/40 backdrop-blur-sm border-border/40">
              <CardHeader>
                <CardTitle className="text-blue-400">4. سلالم القياس (Measurement Scales)</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">السلم</TableHead>
                      <TableHead className="text-right">الوصف</TableHead>
                      <TableHead className="text-right">مثال</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-bold text-blue-300">4.1 اسمي (Nominal)</TableCell>
                      <TableCell>مجرد تسميات للتصنيف، لا يوجد ترتيب.</TableCell>
                      <TableCell>ذكر/أنثى، ألوان</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-bold text-blue-300">4.2 ترتيبي (Ordinal)</TableCell>
                      <TableCell>يصنف ويرتب، لكن الفروق غير متساوية.</TableCell>
                      <TableCell>تقديرات: ممتاز، جيد جداً</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-bold text-blue-300">4.3 فتروي (Interval)</TableCell>
                      <TableCell>مسافات متساوية، الصفر افتراضي.</TableCell>
                      <TableCell>درجة الحرارة (C)</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-bold text-blue-300">4.4 نسبي (Ratio)</TableCell>
                      <TableCell>أعلى مستوى، له صفر حقيقي.</TableCell>
                      <TableCell>الطول، الوزن، الدخل</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Descriptive Stats Tab */}
          <TabsContent value="descriptive" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-card/40 backdrop-blur-sm border-border/40">
                <CardHeader>
                  <CardTitle className="text-blue-400">8. مقاييس النزعة المركزية</CardTitle>
                  <CardDescription>أين تتمركز البيانات؟</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center border-b border-border/30 pb-2">
                    <span>8.1 المتوسط (Mean)</span>
                    <Badge variant="secondary">مجموع ÷ عدد</Badge>
                  </div>
                  <div className="flex justify-between items-center border-b border-border/30 pb-2">
                    <span>8.2 الوسيط (Median)</span>
                    <Badge variant="secondary">القيمة الوسطى</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>8.3 المنوال (Mode)</span>
                    <Badge variant="secondary">الأكثر تكراراً</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/40 backdrop-blur-sm border-border/40">
                <CardHeader>
                  <CardTitle className="text-blue-400">9. مقاييس التشتت</CardTitle>
                  <CardDescription>كم تتباعد البيانات؟</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center border-b border-border/30 pb-2">
                    <span>9.1 المدى (Range)</span>
                    <span className="text-sm text-muted-foreground">Max - Min</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-border/30 pb-2">
                    <span>9.3 الانحراف المعياري</span>
                    <span className="text-sm text-muted-foreground">أهم مقياس للتشتت</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>9.5 المدى الربيعي (IQR)</span>
                    <span className="text-sm text-muted-foreground">Q3 - Q1</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-card/40 backdrop-blur-sm border-border/40">
              <CardHeader>
                <CardTitle className="text-blue-400">10. مخطط الصندوق (Box Plot)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="flex-1 space-y-4 text-muted-foreground">
                    <p>رسم بياني يلخص 5 قيم أساسية ويكشف القيم المتطرفة (Outliers):</p>
                    <ol className="list-decimal list-inside space-y-1 marker:text-blue-400">
                      <li>الحد الأدنى (Minimum)</li>
                      <li>الربيع الأول (Q1 - 25%)</li>
                      <li>الوسيط (Median - Q2 - 50%)</li>
                      <li>الربيع الثالث (Q3 - 75%)</li>
                      <li>الحد الأقصى (Maximum)</li>
                    </ol>
                  </div>
                  <div className="w-full md:w-1/2 bg-white/5 rounded-xl p-6 flex items-center justify-center">
                    {/* Simple CSS Box Plot Representation */}
                    <div className="relative w-full h-24 flex items-center">
                      <div className="absolute left-0 w-full h-0.5 bg-muted-foreground/50"></div>
                      <div className="absolute left-[10%] h-4 w-0.5 bg-muted-foreground"></div> {/* Min */}
                      <div className="absolute right-[10%] h-4 w-0.5 bg-muted-foreground"></div> {/* Max */}
                      <div className="absolute left-[25%] right-[25%] h-16 bg-blue-500/20 border-2 border-blue-400 rounded flex items-center justify-center">
                        <div className="h-full w-0.5 bg-blue-400"></div> {/* Median */}
                      </div>
                      <span className="absolute top-full mt-2 left-[10%] text-xs">Min</span>
                      <span className="absolute top-full mt-2 left-[25%] text-xs">Q1</span>
                      <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-xs">Median</span>
                      <span className="absolute top-full mt-2 right-[25%] text-xs">Q3</span>
                      <span className="absolute top-full mt-2 right-[10%] text-xs">Max</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Distributions Tab */}
          <TabsContent value="distributions" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1" className="border-border/40">
                <AccordionTrigger className="text-lg font-bold hover:text-blue-400">11. أشكال التوزيع (Distribution Shapes)</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-2">
                  <p><strong className="text-foreground">11.1 متماثل (Symmetric):</strong> شكل الجرس (المتوسط = الوسيط).</p>
                  <p><strong className="text-foreground">11.3 ملتوي لليمين (Right Skewed):</strong> الذيل يمتد لليمين (المتوسط &gt; الوسيط).</p>
                  <p><strong className="text-foreground">11.4 ملتوي لليسار (Left Skewed):</strong> الذيل يمتد لليسار (المتوسط &lt; الوسيط).</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border-border/40">
                <AccordionTrigger className="text-lg font-bold hover:text-blue-400">12. التوزيع الطبيعي (Normal Distribution)</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  توزيع احتمالي متماثل يشبه الجرس، تتركز فيه معظم البيانات حول المتوسط. يعتبر أهم توزيع في الإحصاء.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="border-border/40">
                <AccordionTrigger className="text-lg font-bold hover:text-blue-400">12.1 نظرية النهاية المركزية (CLT)</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  تنص على أنه كلما زاد حجم العينة، فإن توزيع متوسطات العينات يقترب من التوزيع الطبيعي، بغض النظر عن شكل توزيع المجتمع الأصلي. هذا هو الأساس الذي يبنى عليه الإحصاء الاستدلالي.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
