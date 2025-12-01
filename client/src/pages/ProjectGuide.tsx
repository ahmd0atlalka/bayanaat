import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle2, Database, FileSearch, GitMerge, Layers, Settings, Users } from "lucide-react";

export default function ProjectGuide() {
  return (
    <Layout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-card/30 backdrop-blur-xl p-8 md:p-12 shadow-[0_0_30px_rgba(var(--primary),0.1)]">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-transparent to-transparent" />
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-4">
              <Badge variant="outline" className="bg-purple-600/10 text-purple-400 border-purple-600/30 px-4 py-1 text-sm backdrop-blur-md">
                دليل المشروع
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                خطوات بناء مشروع البيانات
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                الدليل الشامل لخطوات مشروعك من الألف إلى الياء: من اختيار الفكرة والعميل، مروراً بتجهيز البيانات وتنظيفها، وصولاً إلى التحليل والعرض.
              </p>
            </div>
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-tr from-purple-600/20 to-pink-500/20 backdrop-blur-3xl flex items-center justify-center border border-white/10 shadow-[0_0_50px_rgba(147,51,234,0.2)] animate-float">
                <Settings className="w-32 h-32 md:w-48 md:h-48 text-purple-300/80 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
              </div>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="planning" className="w-full">
          <TabsList className="w-full justify-start bg-card/30 backdrop-blur-md border border-border/40 p-1 rounded-xl mb-8 overflow-x-auto flex-nowrap">
            <TabsTrigger value="planning" className="flex-1 min-w-[120px] data-[state=active]:bg-purple-600/20 data-[state=active]:text-purple-400 data-[state=active]:shadow-[0_0_10px_rgba(147,51,234,0.2)] transition-all duration-300">
              <Users className="w-4 h-4 ml-2" />
              التخطيط والعميل
            </TabsTrigger>
            <TabsTrigger value="classification" className="flex-1 min-w-[120px] data-[state=active]:bg-purple-600/20 data-[state=active]:text-purple-400 data-[state=active]:shadow-[0_0_10px_rgba(147,51,234,0.2)] transition-all duration-300">
              <Layers className="w-4 h-4 ml-2" />
              تصنيف البيانات
            </TabsTrigger>
            <TabsTrigger value="preprocessing" className="flex-1 min-w-[120px] data-[state=active]:bg-purple-600/20 data-[state=active]:text-purple-400 data-[state=active]:shadow-[0_0_10px_rgba(147,51,234,0.2)] transition-all duration-300">
              <GitMerge className="w-4 h-4 ml-2" />
              تحسين المعطيات
            </TabsTrigger>
            <TabsTrigger value="sources" className="flex-1 min-w-[120px] data-[state=active]:bg-purple-600/20 data-[state=active]:text-purple-400 data-[state=active]:shadow-[0_0_10px_rgba(147,51,234,0.2)] transition-all duration-300">
              <Database className="w-4 h-4 ml-2" />
              مصادر البيانات
            </TabsTrigger>
          </TabsList>

          {/* Planning Content */}
          <TabsContent value="planning" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-card/40 backdrop-blur-sm border-border/40 hover:border-purple-600/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(147,51,234,0.1)]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl text-purple-400">
                    <Users className="w-5 h-5" />
                    اختيار العميل والفئة المستهدفة
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    الخطوة الأولى هي تحديد "لمن" هذا المشروع. لا يوجد تحليل بيانات في الفراغ؛ يجب أن يخدم هدفاً.
                  </p>
                  <div className="space-y-4 mt-4">
                    <div className="bg-background/30 p-4 rounded-lg border border-white/5">
                      <h4 className="font-bold text-foreground mb-2">العميل (Client)</h4>
                      <p className="text-sm">الجهة صاحبة المشكلة أو المستفيدة من الحل (مثل: مدير مدرسة، وزارة الصحة، صاحب متجر).</p>
                    </div>
                    <div className="bg-background/30 p-4 rounded-lg border border-white/5">
                      <h4 className="font-bold text-foreground mb-2">الفئة المستهدفة (Target Audience)</h4>
                      <p className="text-sm">الأشخاص الذين تتأثر حياتهم أو تجربتهم بالنتائج (مثل: الطلاب، المرضى، الزبائن).</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/40 backdrop-blur-sm border-border/40 hover:border-purple-600/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(147,51,234,0.1)]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl text-purple-400">
                    <FileSearch className="w-5 h-5" />
                    صياغة أسئلة البحث
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>تحويل المشكلة العامة إلى أسئلة محددة يمكن للبيانات الإجابة عليها.</p>
                  <ul className="space-y-3 mt-2">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 shrink-0" />
                      <div>
                        <strong className="text-foreground">سؤال وصفي:</strong>
                        <span className="block text-sm">ماذا حدث؟ (مثال: كم عدد الطلاب الناجحين؟)</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-400 mt-1 shrink-0" />
                      <div>
                        <strong className="text-foreground">سؤال تشخيصي:</strong>
                        <span className="block text-sm">لماذا حدث؟ (مثال: لماذا انخفضت الدرجات في الشتاء؟)</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-yellow-400 mt-1 shrink-0" />
                      <div>
                        <strong className="text-foreground">سؤال تنبؤي:</strong>
                        <span className="block text-sm">ماذا سيحدث؟ (مثال: كم متوقع أن تكون نسبة النجاح العام القادم؟)</span>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Classification Content */}
          <TabsContent value="classification" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="bg-card/40 backdrop-blur-sm border-border/40">
              <CardHeader>
                <CardTitle>تصنيف البيانات وسلالم القياس</CardTitle>
                <CardDescription>فهم نوع كل متغير لتحديد التحليل الإحصائي المناسب</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-xl border border-border/40 overflow-hidden">
                  <Table>
                    <TableHeader className="bg-background/50">
                      <TableRow>
                        <TableHead className="text-right font-bold text-purple-400">النوع الرئيسي</TableHead>
                        <TableHead className="text-right font-bold text-purple-300">سلم القياس</TableHead>
                        <TableHead className="text-right font-bold">الوصف</TableHead>
                        <TableHead className="text-right font-bold">أمثلة</TableHead>
                        <TableHead className="text-right font-bold">العمليات المسموحة</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow className="hover:bg-purple-500/5">
                        <TableCell className="font-bold">نوعي (Qualitative)</TableCell>
                        <TableCell className="text-purple-300">اسمي (Nominal)</TableCell>
                        <TableCell>وصفية، لا ترتيب لها</TableCell>
                        <TableCell>الجنس، اللون، المدينة</TableCell>
                        <TableCell>العد، المنوال</TableCell>
                      </TableRow>
                      <TableRow className="hover:bg-purple-500/5">
                        <TableCell className="font-bold">نوعي (Qualitative)</TableCell>
                        <TableCell className="text-purple-300">ترتيبي (Ordinal)</TableCell>
                        <TableCell>وصفية، لها ترتيب</TableCell>
                        <TableCell>التقدير (ممتاز/جيد)، الرضا</TableCell>
                        <TableCell>الترتيب، الوسيط</TableCell>
                      </TableRow>
                      <TableRow className="hover:bg-purple-500/5">
                        <TableCell className="font-bold">كمي (Quantitative)</TableCell>
                        <TableCell className="text-purple-300">فتروي (Interval)</TableCell>
                        <TableCell>أرقام، الصفر افتراضي</TableCell>
                        <TableCell>درجة الحرارة، السنة</TableCell>
                        <TableCell>الجمع، الطرح، المتوسط</TableCell>
                      </TableRow>
                      <TableRow className="hover:bg-purple-500/5">
                        <TableCell className="font-bold">كمي (Quantitative)</TableCell>
                        <TableCell className="text-purple-300">نسبي (Ratio)</TableCell>
                        <TableCell>أرقام، الصفر حقيقي</TableCell>
                        <TableCell>الطول، الوزن، الراتب</TableCell>
                        <TableCell>كل العمليات الحسابية</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Preprocessing Content */}
          <TabsContent value="preprocessing" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-card/40 backdrop-blur-sm border-border/40 hover:border-purple-600/40 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-purple-400">1. استكشاف البيانات (Data Exploration)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground">
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-purple-500" />
                      <span>فحص أنواع البيانات (Check Data Types)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-purple-500" />
                      <span>اكتشاف القيم الشاذة (Outliers)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-purple-500" />
                      <span>فهم توزيع البيانات</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-card/40 backdrop-blur-sm border-border/40 hover:border-purple-600/40 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-purple-400">2. تنظيف البيانات (Data Cleaning)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground">
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-purple-500" />
                      <span>إزالة التكرارات (Remove Duplicates)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-purple-500" />
                      <span>معالجة القيم المفقودة (Handle Missing Values)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-purple-500" />
                      <span>تصحيح الأخطاء الإملائية</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-card/40 backdrop-blur-sm border-border/40 hover:border-purple-600/40 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-purple-400">3. تحويل الأعمدة (Transformation)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground">
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-purple-500" />
                      <span><strong>Trim:</strong> إزالة المسافات الزائدة</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-purple-500" />
                      <span><strong>Proper:</strong> توحيد حالة الأحرف</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-purple-500" />
                      <span><strong>Find & Replace:</strong> استبدال القيم</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-card/40 backdrop-blur-sm border-border/40 hover:border-purple-600/40 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-purple-400">4. هندسة الميزات (Feature Engineering)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground">
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-purple-500" />
                      <span>إضافة أعمدة جديدة (Add New Columns)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-purple-500" />
                      <span>حساب معادلات (مثل: السعر × الكمية)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-purple-500" />
                      <span>تجميع الفئات (Binning)</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Sources Content */}
          <TabsContent value="sources" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="bg-card/40 backdrop-blur-sm border-border/40">
              <CardHeader>
                <CardTitle>أين تجد البيانات؟ (Datasets)</CardTitle>
                <CardDescription>أفضل المصادر المجانية للحصول على بيانات لمشروعك</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {[
                    { name: "Kaggle", desc: "أكبر مجتمع لعلوم البيانات، يحتوي على آلاف المجموعات المتنوعة.", url: "https://www.kaggle.com/datasets" },
                    { name: "Google Dataset Search", desc: "محرك بحث من جوجل مخصص للبحث عن البيانات العلمية والحكومية.", url: "https://datasetsearch.research.google.com/" },
                    { name: "Data.gov", desc: "بوابة البيانات المفتوحة للحكومة الأمريكية، غنية بالبيانات العامة.", url: "https://data.gov/" },
                    { name: "World Bank Open Data", desc: "بيانات عالمية حول التنمية، الاقتصاد، والصحة.", url: "https://data.worldbank.org/" },
                    { name: "UCI Machine Learning", desc: "مستودع كلاسيكي للبيانات المخصصة لتعلم الآلة.", url: "https://archive.ics.uci.edu/ml/index.php" },
                    { name: "Our World in Data", desc: "بيانات ورسوم بيانية حول التحديات العالمية الكبرى.", url: "https://ourworldindata.org/" },
                  ].map((source, i) => (
                    <a key={i} href={source.url} target="_blank" rel="noopener noreferrer" className="block group">
                      <div className="h-full p-6 rounded-xl border border-white/10 bg-background/30 hover:bg-purple-500/10 hover:border-purple-500/30 transition-all duration-300">
                        <h3 className="text-lg font-bold text-purple-300 group-hover:text-purple-400 mb-2 flex items-center gap-2">
                          {source.name}
                          <FileSearch className="w-4 h-4 opacity-50 group-hover:opacity-100" />
                        </h3>
                        <p className="text-sm text-muted-foreground">{source.desc}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
