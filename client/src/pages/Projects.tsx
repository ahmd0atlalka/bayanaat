import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Download } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "تحليل مبيعات متجر إلكتروني",
      desc: "مشروع متكامل يحلل بيانات مبيعات متجر إلكتروني لمدة عام كامل. يهدف إلى تحديد المنتجات الأكثر مبيعًا، أوقات الذروة، وسلوك العملاء.",
      tools: ["Excel", "Power BI"],
      difficulty: "متوسط",
      color: "blue",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
    },
    {
      title: "لوحة معلومات الموارد البشرية",
      desc: "بناء لوحة معلومات تفاعلية لقسم الموارد البشرية لمتابعة أداء الموظفين، معدلات الغياب، والرواتب، مما يساعد في اتخاذ قرارات التوظيف.",
      tools: ["SQL", "Tableau"],
      difficulty: "متقدم",
      color: "purple",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
    },
    {
      title: "تحليل بيانات كوفيد-19",
      desc: "استكشاف وتصور بيانات انتشار فيروس كورونا عالميًا. يتضمن تنظيف البيانات، حساب معدلات الإصابة والوفيات، وعرضها على خرائط تفاعلية.",
      tools: ["Python", "Pandas", "Matplotlib"],
      difficulty: "مبتدئ",
      color: "green",
      image: "/images/covid-project.png"
    }
  ];

  return (
    <Layout>
      <div className="space-y-8">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-400 to-secondary">
            مشاريع تطبيقية كاملة
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            التطبيق العملي هو أفضل وسيلة للتعلم. إليك مجموعة من المشاريع المتكاملة التي تغطي
            جميع المهارات التي تعلمتها في الوحدات الخمس.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden bg-card/40 backdrop-blur-sm border-border/40 hover:border-primary/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(var(--primary),0.15)] group flex flex-col h-full">
              <div className="aspect-video w-full overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <Badge className={`absolute top-4 right-4 z-20 bg-${project.color}-500/20 text-${project.color}-300 border-${project.color}-500/30 backdrop-blur-md`}>
                  {project.difficulty}
                </Badge>
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <div className="flex gap-2 mt-2">
                  {project.tools.map((tool) => (
                    <Badge key={tool} variant="secondary" className="text-xs">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </CardHeader>
              
              <CardContent className="flex-1">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.desc}
                </p>
              </CardContent>
              
              <CardFooter className="gap-2 pt-0">
                <Button className="w-full gap-2 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/20">
                  <Download className="w-4 h-4" />
                  تحميل البيانات
                </Button>
                <Button variant="outline" size="icon" className="shrink-0">
                  <Github className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" className="shrink-0">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}
