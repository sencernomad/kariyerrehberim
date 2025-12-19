import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Brain, Trophy, ExternalLink, Youtube, FileText, BookOpen as BookIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { DIGITAL_RESOURCES } from "@/data/digitalResources";
import { DIGITAL_QUIZ_MODULES } from "@/data/digitalQuizModules";
import QuizModuleCard from "@/components/QuizModuleCard";

const DijitalKopru = () => {
    const [resources] = useState(DIGITAL_RESOURCES);
    const [modules] = useState(DIGITAL_QUIZ_MODULES);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Toplam doğru soru sayısını hesapla
        const totalCorrectAnswers = modules.reduce((total, module) => {
            if (module.score !== undefined) {
                return total + module.score;
            }
            return total;
        }, 0);

        const totalQuestions = modules.length * 5; // Her modül 5 soru
        const progressPercentage = (totalCorrectAnswers / totalQuestions) * 100;
        setProgress(progressPercentage);
    }, [modules]);

    const completedCount = modules.filter(m => m.score !== undefined).length;
    const totalCorrectAnswers = modules.reduce((total, module) => {
        if (module.score !== undefined) {
            return total + module.score;
        }
        return total;
    }, 0);

    const categories = Array.from(new Set(resources.map(r => r.category)));

    const getResourcesByCategory = (category: string) => {
        return resources.filter(r => r.category === category);
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'youtube':
                return <Youtube className="w-5 h-5 text-red-500" />;
            case 'article':
                return <FileText className="w-5 h-5 text-blue-500" />;
            case 'blog':
                return <BookIcon className="w-5 h-5 text-green-500" />;
            default:
                return <ExternalLink className="w-5 h-5 text-gray-500" />;
        }
    };

    const getCategoryColor = (category: string) => {
        const colors: Record<string, string> = {
            'Dijital Bankacılık': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
            'E-Ticaret': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
            'Dijital Dönüşüm': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
            'Müşteri Hizmetleri': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
            'Sürdürülebilirlik': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200',
            'Finansal Kiralama': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
        };
        return colors[category] || 'bg-gray-100 text-gray-800';
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
            <div className="container max-w-6xl mx-auto py-12 px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <BookOpen className="w-10 h-10 text-primary" />
                        <h1 className="text-4xl font-bold">Dijital Köprü Kaynakları</h1>
                    </div>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Dijital dönüşümünüz için seçilmiş video, makale ve quiz'ler
                    </p>
                </div>

                {/* Tabs */}
                <Tabs defaultValue="kaynaklar" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-8">
                        <TabsTrigger value="kaynaklar">Kaynaklar</TabsTrigger>
                        <TabsTrigger value="quiz">Quiz</TabsTrigger>
                    </TabsList>

                    {/* Kaynaklar Tab */}
                    <TabsContent value="kaynaklar" className="space-y-4">
                        <Tabs defaultValue="all" className="w-full">
                            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 mb-8">
                                <TabsTrigger value="all">Tümü ({resources.length})</TabsTrigger>
                                {categories.map(category => (
                                    <TabsTrigger key={category} value={category}>
                                        {category}
                                    </TabsTrigger>
                                ))}
                            </TabsList>

                            <TabsContent value="all" className="space-y-4">
                                <div className="grid gap-6 md:grid-cols-2">
                                    {resources.map(resource => (
                                        <Card key={resource.id} className="hover:shadow-lg transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 border-2 hover:border-primary/20 group">
                                            <CardHeader>
                                                <div className="flex items-start justify-between gap-2">
                                                    <div className="flex items-start gap-3 flex-1">
                                                        <div className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                                                            {getIcon(resource.type)}
                                                        </div>
                                                        <div className="flex-1">
                                                            <CardTitle className="text-lg leading-tight">{resource.title}</CardTitle>
                                                            {resource.author && (
                                                                <p className="text-sm text-muted-foreground mt-1">by {resource.author}</p>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <Badge className={getCategoryColor(resource.category)}>{resource.category}</Badge>
                                                </div>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="flex items-center justify-end">
                                                    <Button asChild variant="default" size="sm" className="transition-all duration-300 hover:scale-105 active:scale-95">
                                                        <a href={resource.url} target="_blank" rel="noopener noreferrer">
                                                            {resource.type === 'youtube' ? 'İzle' : 'Oku'}
                                                            <ExternalLink className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-0.5" />
                                                        </a>
                                                    </Button>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            </TabsContent>

                            {categories.map(category => (
                                <TabsContent key={category} value={category} className="space-y-4">
                                    <div className="grid gap-6 md:grid-cols-2">
                                        {getResourcesByCategory(category).map(resource => (
                                            <Card key={resource.id} className="hover:shadow-lg transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 border-2 hover:border-primary/20 group">
                                                <CardHeader>
                                                    <div className="flex items-start justify-between gap-2">
                                                        <div className="flex items-start gap-3 flex-1">
                                                            <div className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                                                                {getIcon(resource.type)}
                                                            </div>
                                                            <div className="flex-1">
                                                                <CardTitle className="text-lg leading-tight">{resource.title}</CardTitle>
                                                                {resource.author && (
                                                                    <p className="text-sm text-muted-foreground mt-1">by {resource.author}</p>
                                                                )}
                                                            </div>
                                                        </div>
                                                        <Badge className={getCategoryColor(resource.category)}>{resource.category}</Badge>
                                                    </div>
                                                </CardHeader>
                                                <CardContent>
                                                    <div className="flex items-center justify-end">
                                                        <Button asChild variant="default" size="sm" className="transition-all duration-300 hover:scale-105 active:scale-95">
                                                            <a href={resource.url} target="_blank" rel="noopener noreferrer">
                                                                {resource.type === 'youtube' ? 'İzle' : 'Oku'}
                                                                <ExternalLink className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-0.5" />
                                                            </a>
                                                        </Button>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </TabsContent>
                            ))}
                        </Tabs>
                    </TabsContent>

                    {/* Quiz Tab */}
                    <TabsContent value="quiz" className="space-y-4">
                        {/* Progress */}
                        <div className="max-w-2xl mx-auto mb-12">
                            <div className="bg-card rounded-lg p-6 border shadow-sm">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                        <Trophy className="w-5 h-5 text-yellow-500" />
                                        <h3 className="font-semibold">Genel İlerleme</h3>
                                    </div>
                                    <span className="text-sm text-muted-foreground">
                                        {totalCorrectAnswers}/{modules.length * 5} Doğru Soru
                                    </span>
                                </div>
                                <Progress value={progress} className="h-3 bg-gray-200 transition-all duration-500 ease-out" />
                                <p className="text-sm text-muted-foreground mt-2 text-center">
                                    %{Math.round(progress)} tamamlandı ({totalCorrectAnswers}/{modules.length * 5})
                                </p>
                            </div>
                        </div>

                        {/* Modules Grid */}
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
                            {modules.map(module => (
                                <QuizModuleCard key={module.id} module={module} basePath="/dijital-kopru/quiz" />
                            ))}
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
};

export default DijitalKopru;
