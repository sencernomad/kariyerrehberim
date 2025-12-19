import { useState } from "react";
import { INITIAL_RESOURCES } from "@/data/resources";
import ResourceCard from "@/components/ResourceCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen } from "lucide-react";

const Resources = () => {
  const [resources] = useState(INITIAL_RESOURCES);

  const categories = Array.from(new Set(resources.map(r => r.category)));

  const getResourcesByCategory = (category: string) => {
    return resources.filter(r => r.category === category);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container max-w-6xl mx-auto py-12 px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="w-10 h-10 text-primary" />
            <h1 className="text-4xl font-bold">Öğrenme Kaynakları</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Startup yolculuğunuz için seçilmiş video, makale ve blog yazıları
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-7 mb-8">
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
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          </TabsContent>

          {categories.map(category => (
            <TabsContent key={category} value={category} className="space-y-4">
              <div className="grid gap-6 md:grid-cols-2">
                {getResourcesByCategory(category).map(resource => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

export default Resources;

