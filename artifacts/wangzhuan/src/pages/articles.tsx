import { Layout } from "@/components/layout";
import { ArticleCard } from "@/components/cards";
import { useGetArticles } from "@workspace/api-client-react";

export function Articles() {
  const { data, isLoading } = useGetArticles({ limit: 20 });
  const articles = data?.articles || [];

  return (
    <Layout>
      <div className="bg-card/50 border-b border-white/5 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">网赚文章</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            干货心法、避坑指南、行业风向标。读懂大佬思维，提升你的商业认知。
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isLoading ? (
          <div className="space-y-6">
            {[1,2,3].map(i => (
              <div key={i} className="rounded-2xl bg-card border border-white/5 h-[200px] animate-pulse" />
            ))}
          </div>
        ) : articles.length > 0 ? (
          <div className="space-y-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center text-muted-foreground">暂无文章</div>
        )}
      </div>
    </Layout>
  );
}
