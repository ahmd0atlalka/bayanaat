import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { PlayCircle, Database, Code, Server, Link as LinkIcon } from "lucide-react";

export default function Unit3() {
  return (
    <Layout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-card/30 backdrop-blur-xl p-8 md:p-12 shadow-[0_0_30px_rgba(var(--primary),0.1)]">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-transparent" />
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-4">
              <Badge variant="outline" className="bg-blue-600/10 text-blue-400 border-blue-600/30 px-4 py-1 text-sm backdrop-blur-md">
                الوحدة الثالثة
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                SQL وقواعد البيانات
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                تعلم لغة البيانات العالمية. كيف تخزن، تسترجع، وتعالج البيانات الضخمة بكفاءة
                باستخدام أوامر SQL وقواعد البيانات العلائقية.
              </p>
            </div>
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-tr from-blue-600/20 to-cyan-500/20 backdrop-blur-3xl flex items-center justify-center border border-white/10 shadow-[0_0_50px_rgba(37,99,235,0.2)] animate-float">
                <img 
                  src="/images/unit3-icon.png" 
                  alt="SQL Icon" 
                  className="w-32 h-32 md:w-48 md:h-48 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="theory" className="w-full">
          <TabsList className="w-full justify-start bg-card/30 backdrop-blur-md border border-border/40 p-1 rounded-xl mb-8 overflow-x-auto flex-nowrap">
            <TabsTrigger value="theory" className="flex-1 min-w-[120px] data-[state=active]:bg-blue-600/20 data-[state=active]:text-blue-400 data-[state=active]:shadow-[0_0_10px_rgba(37,99,235,0.2)] transition-all duration-300">
              <Database className="w-4 h-4 ml-2" />
              مفاهيم أساسية
            </TabsTrigger>
            <TabsTrigger value="commands" className="flex-1 min-w-[120px] data-[state=active]:bg-blue-600/20 data-[state=active]:text-blue-400 data-[state=active]:shadow-[0_0_10px_rgba(37,99,235,0.2)] transition-all duration-300">
              <Code className="w-4 h-4 ml-2" />
              أوامر SQL
            </TabsTrigger>
            <TabsTrigger value="videos" className="flex-1 min-w-[120px] data-[state=active]:bg-blue-600/20 data-[state=active]:text-blue-400 data-[state=active]:shadow-[0_0_10px_rgba(37,99,235,0.2)] transition-all duration-300">
              <PlayCircle className="w-4 h-4 ml-2" />
              فيديوهات تعليمية
            </TabsTrigger>
          </TabsList>

          {/* Theory Content */}
          <TabsContent value="theory" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-card/40 backdrop-blur-sm border-border/40 hover:border-blue-600/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(37,99,235,0.1)] group">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl group-hover:text-blue-400 transition-colors">
                    <Server className="w-5 h-5 text-blue-400" />
                    ما هي قاعدة البيانات؟
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    مجموعة منظمة من البيانات المخزنة إلكترونيًا. تسمح بتخزين كميات هائلة من المعلومات والوصول إليها وإدارتها بكفاءة.
                  </p>
                  <div className="space-y-3 mt-4">
                    <div className="bg-background/30 p-4 rounded-lg border border-white/5">
                      <h4 className="font-bold text-foreground mb-2">قواعد البيانات العلائقية (Relational)</h4>
                      <p className="text-sm">تخزن البيانات في جداول (صفوف وأعمدة) مع علاقات محددة بينها. تستخدم SQL. (مثل MySQL, SQL Server).</p>
                    </div>
                    <div className="bg-background/30 p-4 rounded-lg border border-white/5">
                      <h4 className="font-bold text-foreground mb-2">قواعد البيانات غير العلائقية (NoSQL)</h4>
                      <p className="text-sm">مرنة وقابلة للتطوير، تخزن البيانات كنماذج مختلفة (مستندات، رسوم بيانية). (مثل MongoDB).</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/40 backdrop-blur-sm border-border/40 hover:border-blue-600/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(37,99,235,0.1)] group">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl group-hover:text-blue-400 transition-colors">
                    <LinkIcon className="w-5 h-5 text-blue-400" />
                    ربط الجداول (JOINs)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    جوهر قوة قواعد البيانات العلائقية هو القدرة على دمج البيانات من جداول متعددة.
                  </p>
                  <ul className="grid grid-cols-1 gap-2 mt-2">
                    {[
                      { name: "INNER JOIN", desc: "السجلات المتطابقة في كلا الجدولين فقط." },
                      { name: "LEFT JOIN", desc: "كل السجلات من اليسار + المتطابقة من اليمين." },
                      { name: "RIGHT JOIN", desc: "كل السجلات من اليمين + المتطابقة من اليسار." },
                      { name: "FULL JOIN", desc: "كل السجلات عند وجود تطابق في أي منهما." }
                    ].map((join, i) => (
                      <li key={i} className="flex items-center gap-3 bg-background/30 p-2 rounded-lg border border-white/5">
                        <Badge variant="outline" className="bg-blue-500/10 text-blue-300 border-blue-500/30 min-w-[100px] justify-center font-mono text-xs">
                          {join.name}
                        </Badge>
                        <span className="text-sm">{join.desc}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Commands Content */}
          <TabsContent value="commands" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-card/40 backdrop-blur-sm border-border/40">
                <CardHeader>
                  <CardTitle>أوامر الاستعلام (DQL)</CardTitle>
                  <CardDescription>استرجاع البيانات من قاعدة البيانات</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-black/40 rounded-xl p-4 font-mono text-sm text-blue-300 border border-white/10 dir-ltr text-left space-y-4">
                    <div>
                      <span className="text-gray-500">-- استرداد جميع الأعمدة</span>
                      <br />
                      <span className="text-purple-400">SELECT</span> * <span className="text-purple-400">FROM</span> Customers;
                    </div>
                    <div>
                      <span className="text-gray-500">-- تصفية النتائج</span>
                      <br />
                      <span className="text-purple-400">SELECT</span> Name, City 
                      <br />
                      <span className="text-purple-400">FROM</span> Customers 
                      <br />
                      <span className="text-purple-400">WHERE</span> Country = <span className="text-green-400">'Germany'</span>;
                    </div>
                    <div>
                      <span className="text-gray-500">-- ترتيب النتائج</span>
                      <br />
                      <span className="text-purple-400">SELECT</span> * <span className="text-purple-400">FROM</span> Products 
                      <br />
                      <span className="text-purple-400">ORDER BY</span> Price <span className="text-purple-400">DESC</span>;
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/40 backdrop-blur-sm border-border/40">
                <CardHeader>
                  <CardTitle>أوامر المعالجة (DML)</CardTitle>
                  <CardDescription>إضافة، تعديل، وحذف البيانات</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-black/40 rounded-xl p-4 font-mono text-sm text-blue-300 border border-white/10 dir-ltr text-left space-y-4">
                    <div>
                      <span className="text-gray-500">-- إضافة سجل جديد</span>
                      <br />
                      <span className="text-purple-400">INSERT INTO</span> Users (Name, Age)
                      <br />
                      <span className="text-purple-400">VALUES</span> (<span className="text-green-400">'Ahmed'</span>, 25);
                    </div>
                    <div>
                      <span className="text-gray-500">-- تحديث بيانات</span>
                      <br />
                      <span className="text-purple-400">UPDATE</span> Products
                      <br />
                      <span className="text-purple-400">SET</span> Price = 20
                      <br />
                      <span className="text-purple-400">WHERE</span> ID = 5;
                    </div>
                    <div>
                      <span className="text-gray-500">-- حذف سجل</span>
                      <br />
                      <span className="text-purple-400">DELETE FROM</span> Orders
                      <br />
                      <span className="text-purple-400">WHERE</span> Date &lt; <span className="text-green-400">'2020-01-01'</span>;
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Videos Content */}
          <TabsContent value="videos" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                { id: "N-WPYk417yE", title: "تعلم أساسيات SQL | كورس كامل" },
                { id: "-_wLgK0IKfo", title: "MS SQL Server For Beginners" },
                { id: "r1BIE9yxXSs", title: "Learn SQL in Arabic - MySQL" }
              ].map((video) => (
                <Card key={video.id} className="overflow-hidden bg-card/40 backdrop-blur-sm border-border/40 hover:border-blue-600/50 transition-all duration-300 group">
                  <div className="aspect-video w-full relative">
                    <iframe 
                      src={`https://www.youtube.com/embed/${video.id}`}
                      title={video.title}
                      className="absolute inset-0 w-full h-full"
                      allowFullScreen
                    />
                  </div>
                  <CardHeader className="p-4">
                    <CardTitle className="text-base line-clamp-2 group-hover:text-blue-400 transition-colors">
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
