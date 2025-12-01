import { useState } from "react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, RefreshCcw, Trophy, BrainCircuit } from "lucide-react";
import { cn } from "@/lib/utils";

// Quiz Data
const quizzes = [
  {
    id: "variables",
    title: "أنواع المتغيرات",
    description: "اختبر فهمك للفرق بين المتغيرات النوعية والكمية (المتصلة والمنفصلة).",
    questions: [
      {
        id: 1,
        question: "ما نوع المتغير 'لون العيون'؟",
        options: ["كمي متصل", "كمي منفصل", "نوعي (Qualitative)", "لا شيء مما سبق"],
        correctAnswer: 2,
        explanation: "لون العيون هو صفة لا يمكن قياسها بأرقام، لذا فهو متغير نوعي."
      },
      {
        id: 2,
        question: "عدد الطلاب في الفصل يعتبر متغيراً:",
        options: ["كمي متصل", "كمي منفصل (Discrete)", "نوعي اسمي", "نوعي ترتيبي"],
        correctAnswer: 1,
        explanation: "لأنه يأخذ قيماً صحيحة فقط (لا يمكن وجود نصف طالب)، فهو كمي منفصل."
      },
      {
        id: 3,
        question: "وزن الشخص يعتبر متغيراً:",
        options: ["كمي متصل (Continuous)", "كمي منفصل", "نوعي", "ثابت"],
        correctAnswer: 0,
        explanation: "الوزن يمكن أن يأخذ أي قيمة بما في ذلك الكسور (مثلاً 70.5 كجم)، لذا فهو متصل."
      }
    ]
  },
  {
    id: "scales",
    title: "سلالم القياس",
    description: "هل يمكنك التمييز بين السلالم الاسمية، الترتيبية، الفتروية والنسبية؟",
    questions: [
      {
        id: 1,
        question: "ما هو سلم القياس المستخدم لتقديرات الطلاب (ممتاز، جيد جداً، جيد)؟",
        options: ["اسمي (Nominal)", "ترتيبي (Ordinal)", "فتروي (Interval)", "نسبي (Ratio)"],
        correctAnswer: 1,
        explanation: "لأن البيانات مرتبة ولها أفضلية، لكن الفروق بينها غير متساوية بدقة."
      },
      {
        id: 2,
        question: "درجة الحرارة المئوية تتبع سلم القياس:",
        options: ["الاسمي", "الترتيبي", "الفتروي (Interval)", "النسبي"],
        correctAnswer: 2,
        explanation: "لأن الصفر فيها افتراضي ولا يعني انعدام الحرارة."
      },
      {
        id: 3,
        question: "أي من التالي يتبع السلم النسبي (Ratio)؟",
        options: ["فصيلة الدم", "رتبة عسكرية", "الطول", "درجة الحرارة"],
        correctAnswer: 2,
        explanation: "الطول له صفر حقيقي (انعدام الطول)، لذا فهو نسبي."
      }
    ]
  },
  {
    id: "central_tendency",
    title: "مقاييس النزعة المركزية",
    description: "أسئلة حول المتوسط، الوسيط، والمنوال وعلاقتهم بالقيم المتطرفة.",
    questions: [
      {
        id: 1,
        question: "أي مقياس يتأثر بشدة بالقيم المتطرفة (Outliers)؟",
        options: ["الوسيط", "المنوال", "المتوسط الحسابي (Mean)", "المدى الربيعي"],
        correctAnswer: 2,
        explanation: "المتوسط الحسابي يدخل في حسابه جميع القيم، لذا تسحبه القيم الشاذة نحوها."
      },
      {
        id: 2,
        question: "القيمة التي تقسم البيانات المرتبة إلى نصفين متساويين هي:",
        options: ["المتوسط", "الوسيط (Median)", "المنوال", "الانحراف المعياري"],
        correctAnswer: 1,
        explanation: "الوسيط هو القيمة الوسطى تماماً بعد الترتيب."
      },
      {
        id: 3,
        question: "في التوزيع الملتوي لليمين (Right Skewed)، تكون العلاقة:",
        options: ["المتوسط > الوسيط", "المتوسط < الوسيط", "المتوسط = الوسيط", "لا توجد علاقة"],
        correctAnswer: 0,
        explanation: "في الالتواء لليمين، القيم المتطرفة الكبيرة تسحب المتوسط ليكون أكبر من الوسيط."
      }
    ]
  },
  {
    id: "dispersion",
    title: "مقاييس التشتت",
    description: "اختبر معرفتك بالمدى، التباين، والانحراف المعياري.",
    questions: [
      {
        id: 1,
        question: "ما هو المقياس الذي يعبر عن الجذر التربيعي للتباين؟",
        options: ["المدى", "الانحراف المعياري (Standard Deviation)", "المدى الربيعي", "المتوسط"],
        correctAnswer: 1,
        explanation: "الانحراف المعياري هو الجذر التربيعي للتباين وهو أهم مقياس للتشتت."
      },
      {
        id: 2,
        question: "المدى الربيعي (IQR) يحسب عن طريق:",
        "options": ["Max - Min", "Q3 - Q1", "Mean - Median", "Q2 - Q1"],
        "correctAnswer": 1,
        explanation: "المدى الربيعي هو الفرق بين الربيع الثالث والربيع الأول."
      }
    ]
  }
];

export default function Quizzes() {
  const [activeQuiz, setActiveQuiz] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);

  const handleStartQuiz = (quizId: string) => {
    setActiveQuiz(quizId);
    setAnswers({});
    setShowResults(false);
  };

  const handleAnswer = (questionId: number, optionIndex: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const calculateScore = (quizId: string) => {
    const quiz = quizzes.find(q => q.id === quizId);
    if (!quiz) return 0;
    let correct = 0;
    quiz.questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) correct++;
    });
    return correct;
  };

  const currentQuiz = quizzes.find(q => q.id === activeQuiz);

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-card/30 backdrop-blur-xl p-8 md:p-12 shadow-[0_0_30px_rgba(var(--primary),0.1)]">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-transparent" />
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-4">
              <Badge variant="outline" className="bg-purple-500/10 text-purple-400 border-purple-500/30 px-4 py-1 text-sm backdrop-blur-md">
                اختبر معلوماتك
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                الاختبارات التفاعلية
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                مجموعة من الاختبارات القصيرة لتقييم فهمك للمفاهيم الإحصائية الأساسية مع نتائج فورية وشرح للإجابات.
              </p>
            </div>
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="relative w-40 h-40 md:w-56 md:h-56 rounded-full bg-gradient-to-tr from-purple-500/20 to-pink-500/20 backdrop-blur-3xl flex items-center justify-center border border-white/10 shadow-[0_0_50px_rgba(168,85,247,0.2)] animate-float">
                <BrainCircuit className="w-20 h-20 text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
              </div>
            </div>
          </div>
        </div>

        {/* Quiz Selection or Active Quiz */}
        {!activeQuiz ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
            {quizzes.map((quiz) => (
              <Card key={quiz.id} className="group hover:border-purple-500/50 transition-all duration-300 bg-card/40 backdrop-blur-sm border-border/40">
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-purple-400 transition-colors">{quiz.title}</CardTitle>
                  <CardDescription>{quiz.description}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button onClick={() => handleStartQuiz(quiz.id)} className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                    ابدأ الاختبار ({quiz.questions.length} أسئلة)
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-500">
            <div className="flex justify-between items-center">
              <Button variant="ghost" onClick={() => setActiveQuiz(null)} className="text-muted-foreground hover:text-white">
                ← العودة للقائمة
              </Button>
              <h2 className="text-2xl font-bold text-purple-400">{currentQuiz?.title}</h2>
            </div>

            {showResults && (
              <Card className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 border-purple-500/30">
                <CardContent className="p-6 text-center space-y-4">
                  <Trophy className="w-16 h-16 mx-auto text-yellow-400 drop-shadow-lg animate-bounce" />
                  <h3 className="text-2xl font-bold text-white">النتيجة: {calculateScore(activeQuiz)} / {currentQuiz?.questions.length}</h3>
                  <p className="text-muted-foreground">راجع إجاباتك بالأسفل لمعرفة التفسير الصحيح.</p>
                  <Button onClick={() => handleStartQuiz(activeQuiz)} variant="outline" className="mt-4 border-purple-500/50 hover:bg-purple-500/20">
                    <RefreshCcw className="w-4 h-4 mr-2" /> إعادة الاختبار
                  </Button>
                </CardContent>
              </Card>
            )}

            <div className="space-y-6">
              {currentQuiz?.questions.map((q, index) => {
                const isCorrect = answers[q.id] === q.correctAnswer;
                const isAnswered = answers[q.id] !== undefined;
                
                return (
                  <Card key={q.id} className={cn(
                    "border-border/40 transition-all duration-300",
                    showResults && isCorrect && "border-green-500/50 bg-green-500/5",
                    showResults && !isCorrect && "border-red-500/50 bg-red-500/5"
                  )}>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-start gap-3">
                        <span className="bg-muted/50 w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0">{index + 1}</span>
                        {q.question}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <RadioGroup 
                        disabled={showResults}
                        value={answers[q.id]?.toString()} 
                        onValueChange={(val) => handleAnswer(q.id, parseInt(val))}
                      >
                        {q.options.map((option, optIndex) => (
                          <div key={optIndex} className={cn(
                            "flex items-center space-x-2 space-x-reverse p-3 rounded-lg border border-transparent transition-colors",
                            !showResults && "hover:bg-muted/30",
                            answers[q.id] === optIndex && "bg-purple-500/10 border-purple-500/30",
                            showResults && q.correctAnswer === optIndex && "bg-green-500/20 border-green-500/50",
                            showResults && answers[q.id] === optIndex && answers[q.id] !== q.correctAnswer && "bg-red-500/20 border-red-500/50"
                          )}>
                            <RadioGroupItem value={optIndex.toString()} id={`q${q.id}-opt${optIndex}`} />
                            <Label htmlFor={`q${q.id}-opt${optIndex}`} className="flex-1 cursor-pointer font-normal">
                              {option}
                            </Label>
                            {showResults && q.correctAnswer === optIndex && <CheckCircle2 className="w-5 h-5 text-green-400" />}
                            {showResults && answers[q.id] === optIndex && answers[q.id] !== q.correctAnswer && <XCircle className="w-5 h-5 text-red-400" />}
                          </div>
                        ))}
                      </RadioGroup>

                      {showResults && (
                        <div className="mt-4 p-4 bg-muted/30 rounded-lg text-sm border-r-2 border-purple-500">
                          <span className="font-bold text-purple-400 block mb-1">التفسير:</span>
                          {q.explanation}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {!showResults && (
              <Button 
                onClick={() => setShowResults(true)} 
                className="w-full py-6 text-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg shadow-purple-500/20"
                disabled={Object.keys(answers).length < (currentQuiz?.questions.length || 0)}
              >
                عرض النتيجة
              </Button>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
