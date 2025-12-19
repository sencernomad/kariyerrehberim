import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  MessageSquare, 
  BookOpen, 
  Brain, 
  CheckCircle2,
  Zap,
  TrendingUp,
  Users,
  FileText,
  Lightbulb
} from "lucide-react";

const Index = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-muted/30 to-primary/5 min-h-[90vh] flex items-center">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />
        <div className="container relative py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8 flex flex-col justify-center">
              {/* Main Heading */}
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                <span className="block">AI Kariyer</span>
                <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Mentorun
                </span>
              </h1>
              
              {/* Subtitle */}
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                Startup fikirlerinden co-founder seçimine, girişimcilik yolculuğunda 
                <span className="font-semibold text-foreground"> her adımda yanında.</span>
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button asChild size="lg" className="text-lg px-8 py-6 shadow-elegant transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-glow">
                  <Link to="/chat">
                    <MessageSquare className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                    Sohbet Başlat
                    <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6 transition-all duration-300 hover:scale-105 active:scale-95 hover:border-primary/40">
                  <Link to="/quiz">
                    <Brain className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                    Quiz Çöz
                  </Link>
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="flex gap-8 pt-4">
                <div>
                  <div className="text-2xl font-bold text-primary mb-1">30+</div>
                  <div className="text-sm text-muted-foreground">Quiz Sorusu</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-1">6</div>
                  <div className="text-sm text-muted-foreground">Öğrenme Modülü</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-1">7/24</div>
                  <div className="text-sm text-muted-foreground">AI Sohbet</div>
                </div>
              </div>
            </div>

            {/* Right Column - Mockup Components */}
            <div className="relative hidden lg:block">
              <div className="relative space-y-6">
                {/* Resource Card Mockup - First Component */}
                <div className="transform hover:scale-[1.02] transition-transform duration-300">
                  <Card className="shadow-2xl border-2 border-primary/20 bg-card backdrop-blur-sm">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-3 flex-1">
                          <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950 flex-shrink-0">
                            <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <CardTitle className="text-base leading-tight font-semibold">How to Get Startup Ideas</CardTitle>
                            <p className="text-xs text-muted-foreground mt-1.5">by Paul Graham</p>
                          </div>
                        </div>
                        <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 text-xs whitespace-nowrap">
                          Startup Ideas
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-center justify-end">
                        <div className="px-3 py-1.5 bg-primary/10 text-primary text-xs font-medium rounded-md opacity-70">
                          Oku
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Quiz Card Mockup - Second Component */}
                <div className="transform hover:scale-[1.02] transition-transform duration-300 ml-8">
                  <Card className="shadow-2xl border-2 border-primary/20 bg-card backdrop-blur-sm">
                    <CardHeader className="pb-3">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                          <Lightbulb className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-base leading-tight font-semibold">How to Get Startup Ideas</CardTitle>
                          <p className="text-xs text-muted-foreground mt-1.5">Paul Graham'ın startup fikri bulma rehberi</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-3">
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">Sonuç</span>
                            <span className="font-medium">0/5</span>
                          </div>
                          <div className="relative h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div className="absolute inset-0 bg-gray-300 dark:bg-gray-600 rounded-full" />
                          </div>
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>✓ Doğru: 0</span>
                            <span>✗ Yanlış: 0</span>
                          </div>
                        </div>
                        <div className="px-3 py-1.5 bg-muted text-muted-foreground text-xs font-medium rounded-md text-center opacity-70">
                          Başla
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">
              Neler Sunuyoruz?
            </h2>
            <p className="text-lg text-muted-foreground">
              Startup yolculuğun için ihtiyacın olan her şey tek platformda
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
            <Card className="text-center shadow-elegant hover:shadow-glow transition-all duration-300 border-2 hover:border-primary/20 hover:scale-[1.02] hover:-translate-y-1 group">
              <CardContent className="p-8">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl hero-gradient flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <MessageSquare className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">AI Mentor Sohbeti</h3>
                <p className="text-muted-foreground">
                  Startup fikirleri, co-founder seçimi, değerleme ve daha fazlası hakkında anında uzman tavsiyesi
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center shadow-elegant hover:shadow-glow transition-all duration-300 border-2 hover:border-primary/20 hover:scale-[1.02] hover:-translate-y-1 group">
              <CardContent className="p-8">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl hero-gradient flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Brain className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">İnteraktif Quizler</h3>
                <p className="text-muted-foreground">
                  6 modülde 30 soru ile startup bilgini test et ve geliştir
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center shadow-elegant hover:shadow-glow transition-all duration-300 border-2 hover:border-primary/20 hover:scale-[1.02] hover:-translate-y-1 group">
              <CardContent className="p-8">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl hero-gradient flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <BookOpen className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Öğrenme Kaynakları</h3>
                <p className="text-muted-foreground">
                  Seçilmiş video, makale ve blog yazıları ile bilgini derinleştir
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What You'll Learn Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Ne Öğreneceksin?
              </h2>
              <p className="text-lg text-muted-foreground">
                Startup yolculuğunun her aşaması için pratik bilgiler
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 border-2 hover:border-primary/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-md group">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Zap className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Startup Fikirleri</h3>
                    <p className="text-muted-foreground text-sm">
                      İyi bir startup fikri nasıl bulunur ve değerlendirilir?
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2 hover:border-primary/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-md group">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Co-founder Seçimi</h3>
                    <p className="text-muted-foreground text-sm">
                      Doğru ortağı bulmak ve ekip kurmak için kritik ipuçları
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2 hover:border-primary/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-md group">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Değerleme & Yatırım</h3>
                    <p className="text-muted-foreground text-sm">
                      İş fikrinin yatırım almaya uygun olup olmadığını anlama
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2 hover:border-primary/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-md group">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Fikir Doğrulama</h3>
                    <p className="text-muted-foreground text-sm">
                      Startup fikrini test etme ve gerçek talep olup olmadığını anlama
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-secondary/5 to-primary/10">
        <div className="container text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold mb-4">
              Startup Yolculuğuna Hazır mısın?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              AI mentorunla sohbet et, quiz çöz, kaynakları keşfet. 
              <br />
              <span className="font-medium text-foreground">Her şey ücretsiz ve anında erişilebilir.</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8 py-6 shadow-glow transition-all duration-300 hover:scale-105 active:scale-95 group">
                <Link to="/chat">
                  <MessageSquare className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                  Hemen Başla
                  <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6 transition-all duration-300 hover:scale-105 active:scale-95 hover:border-primary/40 group">
                <Link to="/resources">
                  <BookOpen className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                  Kaynakları Keşfet
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
