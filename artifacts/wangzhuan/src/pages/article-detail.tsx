import { Layout } from "@/components/layout";
import { useGetArticle } from "@workspace/api-client-react";
import { useRoute } from "wouter";
import { Calendar, User, Eye, Hash } from "lucide-react";
import { format } from "date-fns";

export function ArticleDetail() {
  const [, params] = useRoute("/articles/:id");
  const id = parseInt(params?.id || "0");
  const { data: article, isLoading } = useGetArticle(id);

  if (isLoading) return <Layout><div className="flex justify-center py-32"><div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" /></div></Layout>;
  if (!article) return <Layout><div className="text-center py-32">文章不存在</div></Layout>;

  return (
    <Layout>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="mb-10 text-center">
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {article.tags.map(tag => (
              <span key={tag} className="flex items-center text-xs font-medium text-secondary bg-secondary/10 px-2.5 py-1 rounded-full">
                <Hash className="w-3 h-3 mr-0.5" /> {tag}
              </span>
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{article.title}</h1>
          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> {article.author}</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {format(new Date(article.createdAt), "yyyy-MM-dd")}</span>
            <span className="flex items-center gap-1.5"><Eye className="w-4 h-4" /> {article.viewCount} 阅读</span>
          </div>
        </div>

        {article.thumbnailUrl && (
          <img src={article.thumbnailUrl} alt={article.title} className="w-full rounded-2xl mb-12 shadow-xl" />
        )}

        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-primary mb-10 text-lg text-gray-300 italic">
          "{article.summary}"
        </div>

        <div className="prose prose-invert prose-lg max-w-none text-gray-300">
          <div dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, '<br/>') }} />
        </div>
      </article>
    </Layout>
  );
}
