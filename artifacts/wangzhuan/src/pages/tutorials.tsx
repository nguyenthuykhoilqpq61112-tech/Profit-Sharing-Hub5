import { Layout } from "@/components/layout";
import { TutorialCard } from "@/components/cards";
import { useGetTutorials } from "@workspace/api-client-react";

export function Tutorials() {
  const { data, isLoading } = useGetTutorials({ limit: 20 });
  const tutorials = data?.tutorials || [];

  return (
    <Layout>
      <div className="bg-card/50 border-b border-white/5 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">系统教程</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            从入门到精通，手把手带你掌握各大平台的变现核心技能。
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1,2,3,4].map(i => (
              <div key={i} className="rounded-2xl bg-card border border-white/5 h-[300px] animate-pulse" />
            ))}
          </div>
        ) : tutorials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tutorials.map((tutorial) => (
              <TutorialCard key={tutorial.id} tutorial={tutorial} />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center text-muted-foreground">暂无教程</div>
        )}
      </div>
    </Layout>
  );
}
