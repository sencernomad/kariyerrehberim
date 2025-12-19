import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Resource } from "@/types/resource";
import { ExternalLink, Youtube, FileText, BookOpen } from "lucide-react";

interface ResourceCardProps {
  resource: Resource;
}

const ResourceCard = ({ resource }: ResourceCardProps) => {
  const getIcon = () => {
    switch (resource.type) {
      case 'youtube':
        return <Youtube className="w-5 h-5 text-red-500" />;
      case 'article':
        return <FileText className="w-5 h-5 text-blue-500" />;
      case 'blog':
        return <BookOpen className="w-5 h-5 text-green-500" />;
      default:
        return <ExternalLink className="w-5 h-5 text-gray-500" />;
    }
  };

  const getCategoryColor = () => {
    const colors: Record<string, string> = {
      'Startup Ideas': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'Co-founder': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'Validation': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'Fundraising': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'Product': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
      'Growth': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    };
    return colors[resource.category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <Card className="hover:shadow-lg transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 border-2 hover:border-primary/20 group">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-3 flex-1">
            <div className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
              {getIcon()}
            </div>
            <div className="flex-1">
              <CardTitle className="text-lg leading-tight">{resource.title}</CardTitle>
              {resource.author && (
                <p className="text-sm text-muted-foreground mt-1">by {resource.author}</p>
              )}
            </div>
          </div>
          <Badge className={getCategoryColor()}>{resource.category}</Badge>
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
  );
};

export default ResourceCard;

