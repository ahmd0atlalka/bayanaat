import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlayCircle, FileSpreadsheet, Calculator, Filter, Table as TableIcon, Activity, Sigma, BarChart3 } from "lucide-react";

export default function Unit2() {
  return (
    <Layout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-card/30 backdrop-blur-xl p-8 md:p-12 shadow-[0_0_30px_rgba(var(--chart-4),0.1)]">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-transparent" />
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-4">
              <Badge variant="outline" className="bg-green-500/10 text-green-400 border-green-500/30 px-4 py-1 text-sm backdrop-blur-md">
                الوحدة الثانية
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                Excel لتحليل البيانات
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                تعلم كيفية استخدام الأداة الأكثر شيوعًا في العالم لتنظيم البيانات، تنظيفها، وتحليلها
                باستخدام الجداول المحورية والدوال المتقدمة.
              </p>
            </div>
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-tr from-green-500/20 to-emerald-500/20 backdrop-blur-3xl flex items-center justify-center border border-white/10 shadow-[0_0_50px_rgba(34,197,94,0.2)] animate-float">
                <img 
                  src="/images/unit2-icon.png" 
                  alt="Excel Icon" 
                  className="w-32 h-32 md:w-48 md:h-48 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="theory" className="w-full">
          <TabsList className="w-full justify-start bg-card/30 backdrop-blur-md border border-border/40 p-1 rounded-xl mb-8 overflow-x-auto flex-nowrap">
            <TabsTrigger value="theory" className="flex-1 min-w-[120px] data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400 data-[state=active]:shadow-[0_0_10px_rgba(34,197,94,0.2)] transition-all duration-300">
              <FileSpreadsheet className="w-4 h-4 ml-2" />
              الشرح النظري
            </TabsTrigger>
            <TabsTrigger value="functions" className="flex-1 min-w-[120px] data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400 data-[state=active]:shadow-[0_0_10px_rgba(34,197,94,0.2)] transition-all duration-300">
              <Calculator className="w-4 h-4 ml-2" />
              الدوال الأساسية
            </TabsTrigger>
            <TabsTrigger value="statistics" className="flex-1 min-w-[120px] data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400 data-[state=active]:shadow-[0_0_10px_rgba(34,197,94,0.2)] transition-all duration-300">
              <Activity className="w-4 h-4 ml-2" />
              الإحصاء والتحليل
            </TabsTrigger>
            <TabsTrigger value="advanced" className="flex-1 min-w-[120px] data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400 data-[state=active]:shadow-[0_0_10px_rgba(34,197,94,0.2)] transition-all duration-300">
              <Filter className="w-4 h-4 ml-2" />
              متقدم (جداول ومنطق)
            </TabsTrigger>
            <TabsTrigger value="videos" className="flex-1 min-w-[120px] data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400 data-[state=active]:shadow-[0_0_10px_rgba(34,197,94,0.2)] transition-all duration-300">
              <PlayCircle className="w-4 h-4 ml-2" />
              فيديوهات تعليمية
            </TabsTrigger>
          </TabsList>

          {/* Theory Content */}
          <TabsContent value="theory" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-card/40 backdrop-blur-sm border-border/40 hover:border-green-500/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,197,94,0.1)] group">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl group-hover:text-green-400 transition-colors">
                    <Filter className="w-5 h-5 text-green-400" />
                    تنظيف وتجهيز البيانات
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>قبل البدء في التحليل، يجب التأكد من نظافة البيانات:</p>
                  <ul className="space-y-3 mt-4">
                    <li className="flex items-start gap-3 bg-background/30 p-3 rounded-lg border border-white/5">
                      <span className="mt-1 h-2 w-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]" />
                      <div>
                        <strong className="text-foreground block mb-1">إزالة التكرارات (Remove Duplicates)</strong>
                        حذف الصفوف المكررة لضمان دقة النتائج.
                      </div>
                    </li>
                    <li className="flex items-start gap-3 bg-background/30 p-3 rounded-lg border border-white/5">
                      <span className="mt-1 h-2 w-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]" />
                      <div>
                        <strong className="text-foreground block mb-1">معالجة القيم المفقودة</strong>
                        ملء الخلايا الفارغة بقيم مناسبة (مثل الصفر أو المتوسط) أو حذفها.
                      </div>
                    </li>
                    <li className="flex items-start gap-3 bg-background/30 p-3 rounded-lg border border-white/5">
                      <span className="mt-1 h-2 w-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]" />
                      <div>
                        <strong className="text-foreground block mb-1">توحيد التنسيق</strong>
                        التأكد من أن التواريخ والأرقام لها نفس التنسيق في العمود الواحد.
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-card/40 backdrop-blur-sm border-border/40 hover:border-green-500/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,197,94,0.1)] group">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl group-hover:text-green-400 transition-colors">
                    <TableIcon className="w-5 h-5 text-green-400" />
                    الجداول المحورية (PivotTables)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    أداة قوية لتلخيص كميات كبيرة من البيانات بسرعة. تمكنك من:
                  </p>
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    {[
                      "تجميع البيانات حسب الفئات",
                      "حساب المجاميع والمتوسطات",
                      "تصفية وفرز البيانات",
                      "إنشاء تقارير ديناميكية"
                    ].map((item, i) => (
                      <div key={i} className="bg-background/30 p-3 rounded-lg border border-white/5 text-center text-sm font-medium text-foreground">
                        {item}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-4 bg-green-500/10 rounded-xl border border-green-500/20">
                    <h4 className="font-bold text-green-400 mb-2">مثال عملي:</h4>
                    <p className="text-sm">
                      لديك جدول مبيعات ضخم؟ استخدم PivotTable لمعرفة "إجمالي المبيعات لكل منطقة" أو "المنتج الأكثر مبيعًا" في ثوانٍ.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Advanced Content */}
          <TabsContent value="advanced" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-8">
              {/* Logical Functions */}
              <Card className="bg-card/40 backdrop-blur-sm border-border/40">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl text-green-400">
                    <Calculator className="w-6 h-6" />
                    1. دوال الأعمدة والمنطق (Logical Functions)
                  </CardTitle>
                  <CardDescription>تستخدم لإنشاء أعمدة جديدة واتخاذ قرارات بناءً على شروط.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader className="bg-background/50">
                      <TableRow>
                        <TableHead className="text-right font-bold text-green-400 w-[150px]">الدالة</TableHead>
                        <TableHead className="text-right font-bold">الوصف</TableHead>
                        <TableHead className="text-right font-bold font-mono text-xs md:text-sm w-[250px]">مثال</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-bold font-mono text-green-300">IF</TableCell>
                        <TableCell>ترجع قيمة إذا تحقق الشرط، وأخرى إذا لم يتحقق.</TableCell>
                        <TableCell dir="ltr" className="font-mono text-xs text-muted-foreground">=IF(A2&gt;=60, "Pass", "Fail")</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-bold font-mono text-green-300">AND</TableCell>
                        <TableCell>ترجع TRUE فقط إذا تحققت <strong className="text-white">جميع</strong> الشروط.</TableCell>
                        <TableCell dir="ltr" className="font-mono text-xs text-muted-foreground">=AND(A2&gt;0, A2&lt;100)</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-bold font-mono text-green-300">OR</TableCell>
                        <TableCell>ترجع TRUE إذا تحقق <strong className="text-white">أي</strong> شرط.</TableCell>
                        <TableCell dir="ltr" className="font-mono text-xs text-muted-foreground">=OR(A2="Red", A2="Blue")</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Conditional Aggregation */}
              <Card className="bg-card/40 backdrop-blur-sm border-border/40">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl text-green-400">
                    <Sigma className="w-6 h-6" />
                    2. دوال التجميع الشرطي (Conditional Aggregation)
                  </CardTitle>
                  <CardDescription>تجمع بين القياس (العد/الجمع) والشرط. تستخدم للتلخيص.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader className="bg-background/50">
                      <TableRow>
                        <TableHead className="text-right font-bold text-green-400 w-[150px]">الدالة</TableHead>
                        <TableHead className="text-right font-bold">الوصف</TableHead>
                        <TableHead className="text-right font-bold font-mono text-xs md:text-sm w-[250px]">مثال</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-bold font-mono text-green-300">COUNTIF</TableCell>
                        <TableCell>عد الخلايا التي تحقق شرطاً واحداً.</TableCell>
                        <TableCell dir="ltr" className="font-mono text-xs text-muted-foreground">=COUNTIF(B:B, "Male")</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-bold font-mono text-green-300">SUMIF</TableCell>
                        <TableCell>جمع القيم بناءً على شرط واحد.</TableCell>
                        <TableCell dir="ltr" className="font-mono text-xs text-muted-foreground">=SUMIF(C:C, "&gt;1000")</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-bold font-mono text-green-300">COUNTIFS</TableCell>
                        <TableCell>عد الخلايا التي تحقق <strong className="text-white">عدة</strong> شروط.</TableCell>
                        <TableCell dir="ltr" className="font-mono text-xs text-muted-foreground">=COUNTIFS(B:B,"M", C:C,"Pass")</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-bold font-mono text-green-300">SUMIFS</TableCell>
                        <TableCell>جمع القيم بناءً على <strong className="text-white">عدة</strong> شروط.</TableCell>
                        <TableCell dir="ltr" className="font-mono text-xs text-muted-foreground">=SUMIFS(D:D, B:B,"East")</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Tables & Cleaning */}
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="bg-card/40 backdrop-blur-sm border-border/40">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl text-green-400">
                      <TableIcon className="w-6 h-6" />
                      3. الجداول (Tables)
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-muted-foreground">
                    <p>تحويل النطاق لجدول (Ctrl+T) يوفر:</p>
                    <ul className="list-disc list-inside space-y-2 marker:text-green-400">
                      <li><strong className="text-foreground">تنسيق تلقائي:</strong> ألوان متبادلة.</li>
                      <li><strong className="text-foreground">مراجع هيكلية:</strong> استخدام أسماء الأعمدة في المعادلات <code>[@Price]</code>.</li>
                      <li><strong className="text-foreground">صف الإجمالي:</strong> حساب المجموع والمتوسط بضغطة زر.</li>
                      <li><strong className="text-foreground">تحديث تلقائي:</strong> المعادلات تشمل البيانات الجديدة تلقائياً.</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-card/40 backdrop-blur-sm border-border/40">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl text-green-400">
                      <Filter className="w-6 h-6" />
                      4. تنظيف البيانات (Cleaning)
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-muted-foreground">
                    <ul className="list-disc list-inside space-y-2 marker:text-green-400">
                      <li><strong className="text-foreground">إزالة التكرارات:</strong> من تبويب Data &gt; Remove Duplicates.</li>
                      <li><strong className="text-foreground">تمييز التكرارات:</strong> باستخدام Conditional Formatting.</li>
                      <li><strong className="text-foreground">التحقق من الصحة:</strong> Data Validation لمنع الإدخال الخاطئ.</li>
                      <li><strong className="text-foreground">القيم الشاذة:</strong> اكتشافها بالفرز (Sort) أو التصفية.</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Statistics Content */}
          <TabsContent value="statistics" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-8">
              <Card className="bg-card/40 backdrop-blur-sm border-border/40">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl text-green-400">
                    <BarChart3 className="w-6 h-6" />
                    أهمية التحليل الإحصائي في Excel
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    التحليل الإحصائي ليس مجرد حساب أرقام، بل هو أداة لفهم "قصة" البيانات. يساعدك في:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div className="bg-background/30 p-4 rounded-lg border border-white/5">
                      <strong className="text-foreground block mb-1">التلخيص (Summarization)</strong>
                      بدلاً من النظر إلى 1000 عملية بيع، يمكنك النظر إلى "المتوسط" لتعرف الأداء العام.
                    </div>
                    <div className="bg-background/30 p-4 rounded-lg border border-white/5">
                      <strong className="text-foreground block mb-1">المقارنة (Comparison)</strong>
                      هل أداء الفرع (أ) أفضل من الفرع (ب)؟ دوال الجمع والمتوسط تجيبك بدقة.
                    </div>
                    <div className="bg-background/30 p-4 rounded-lg border border-white/5">
                      <strong className="text-foreground block mb-1">اكتشاف الشذوذ (Outliers)</strong>
                      دوال الحد الأقصى والأدنى تكشف لك القيم المتطرفة (مثل خطأ في إدخال سعر).
                    </div>
                    <div className="bg-background/30 p-4 rounded-lg border border-white/5">
                      <strong className="text-foreground block mb-1">قياس التشتت (Dispersion)</strong>
                      الانحراف المعياري يخبرك بمدى استقرار البيانات (هل المبيعات ثابتة أم متذبذبة؟).
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/40 backdrop-blur-sm border-border/40">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl text-green-400">
                    <Sigma className="w-6 h-6" />
                    الدوال الإحصائية والرياضية (2.6.1)
                  </CardTitle>
                  <CardDescription>شرح مفصل للدوال المطلوبة في المنهج مع أمثلة عملية</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-xl border border-border/40 overflow-hidden">
                    <Table>
                      <TableHeader className="bg-background/50">
                        <TableRow>
                          <TableHead className="text-right font-bold text-green-400 w-[200px]">الدالة (Function)</TableHead>
                          <TableHead className="text-right font-bold">الوصف والاستخدام</TableHead>
                          <TableHead className="text-right font-bold font-mono text-xs md:text-sm w-[250px]">مثال (Syntax)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {[
                          { func: "COUNT", name: "دالة العد", desc: "تعد الخلايا التي تحتوي على أرقام فقط.", ex: "=COUNT(A1:A10)" },
                          { func: "AVERAGE", name: "المتوسط الحسابي", desc: "تحسب مجموع القيم مقسوماً على عددها.", ex: "=AVERAGE(B2:B20)" },
                          { func: "SUM", name: "دالة الجمع", desc: "تجمع كافة الأرقام في النطاق المحدد.", ex: "=SUM(C2:C100)" },
                          { func: "MIN", name: "الحد الأدنى", desc: "تستخرج أصغر قيمة رقمية في النطاق.", ex: "=MIN(D2:D50)" },
                          { func: "MAX", name: "الحد الأقصى", desc: "تستخرج أكبر قيمة رقمية في النطاق.", ex: "=MAX(D2:D50)" },
                          { func: "POWER", name: "دالة الأس", desc: "ترفع رقماً لأس معين (بديل لعلامة ^).", ex: "=POWER(5, 2) // Result: 25" },
                          { func: "SUBTOTAL", name: "المجموع الفرعي", desc: "تجري عمليات (جمع، عد..) مع تجاهل الخلايا المخفية بالفلتر.", ex: "=SUBTOTAL(9, A1:A10)" },
                          { func: "STDEV.P", name: "الانحراف المعياري (مجتمع)", desc: "لقياس التشتت عندما تملك بيانات المجتمع بالكامل.", ex: "=STDEV.P(Range)" },
                          { func: "STDEV.S", name: "الانحراف المعياري (عينة)", desc: "لقياس التشتت لعينة من البيانات (الأكثر استخداماً).", ex: "=STDEV.S(Range)" },
                          { func: "VAR.P", name: "التباين (مجتمع)", desc: "مربع الانحراف المعياري للمجتمع.", ex: "=VAR.P(Range)" },
                          { func: "VAR.S", name: "التباين (عينة)", desc: "مربع الانحراف المعياري للعينة.", ex: "=VAR.S(Range)" },
                        ].map((row, i) => (
                          <TableRow key={i} className="hover:bg-green-500/5 transition-colors">
                            <TableCell>
                              <div className="font-bold text-foreground">{row.name}</div>
                              <div className="font-mono text-green-300 text-sm dir-ltr text-right">{row.func}</div>
                            </TableCell>
                            <TableCell className="text-muted-foreground">{row.desc}</TableCell>
                            <TableCell className="font-mono text-xs md:text-sm text-muted-foreground dir-ltr text-left bg-background/50 p-2 rounded">{row.ex}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Functions Content */}
          <TabsContent value="functions" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="bg-card/40 backdrop-blur-sm border-border/40">
              <CardHeader>
                <CardTitle>أهم دوال Excel لتحليل البيانات</CardTitle>
                <CardDescription>مرجع سريع للدوال الأكثر استخدامًا</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-xl border border-border/40 overflow-hidden">
                  <Table>
                    <TableHeader className="bg-background/50">
                      <TableRow>
                        <TableHead className="text-right font-bold text-green-400">الدالة</TableHead>
                        <TableHead className="text-right font-bold">الوصف</TableHead>
                        <TableHead className="text-right font-bold font-mono text-xs md:text-sm">مثال</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { func: "SUM, AVERAGE, COUNT", desc: "حساب المجموع، المتوسط، والعدد.", ex: "=SUM(A1:A100)" },
                        { func: "SUMIF, COUNTIF", desc: "حساب المجموع/العدد بشرط واحد.", ex: '=SUMIF(B:B, "North", C:C)' },
                        { func: "VLOOKUP", desc: "البحث عن قيمة في جدول وإرجاع قيمة مقابلة.", ex: "=VLOOKUP(D1, A:B, 2, 0)" },
                        { func: "IF", desc: "إجراء اختبار منطقي (لو).", ex: '=IF(A1>50, "Pass", "Fail")' },
                        { func: "CONCATENATE", desc: "دمج النصوص من خلايا مختلفة.", ex: "=CONCATENATE(A1, \" \", B1)" },
                      ].map((row, i) => (
                        <TableRow key={i} className="hover:bg-green-500/5 transition-colors">
                          <TableCell className="font-mono font-bold text-green-300 dir-ltr text-left">{row.func}</TableCell>
                          <TableCell>{row.desc}</TableCell>
                          <TableCell className="font-mono text-xs md:text-sm text-muted-foreground dir-ltr text-left">{row.ex}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Videos Content */}
          <TabsContent value="videos" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                { id: "DXNg8wjRgRQ", title: "كورس تحليل البيانات بالإكسل" },
                { id: "9Z5MPeyuLhg", title: "مبادئ تحليل البيانات باستخدام إكسل" },
                { id: "IM666zAXFtc", title: "احترف ال Pivot Tables في الاكسل" }
              ].map((video) => (
                <Card key={video.id} className="overflow-hidden bg-card/40 backdrop-blur-sm border-border/40 hover:border-green-500/50 transition-all duration-300 group">
                  <div className="aspect-video w-full relative">
                    <iframe 
                      src={`https://www.youtube.com/embed/${video.id}`}
                      title={video.title}
                      className="absolute inset-0 w-full h-full"
                      allowFullScreen
                    />
                  </div>
                  <CardHeader className="p-4">
                    <CardTitle className="text-base line-clamp-2 group-hover:text-green-400 transition-colors">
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
