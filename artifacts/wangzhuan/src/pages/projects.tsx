import { Layout } from "@/components/layout";
import { ProjectCard } from "@/components/cards";
import { useGetProjects } from "@workspace/api-client-react";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Search, Filter } from "lucide-react";

export function Projects() {
  const [location] = useLocation();
  const [typeFilter, setTypeFilter] = useState<"free" | "paid" | "all">("all");
  
  useEffect(() => {
    if (location.includes("/projects/free")) setTypeFilter("free");
    else if (location.includes("/projects/paid")) setTypeFilter("paid");
    else setTypeFilter("all");
  }, [location]);

  const { data, isLoading } = useGetProjects({ type: typeFilter }, {
    query: { keepPreviousData: true }
  });

  const projects = data?.projects || [];

  return (
    <Layout>
      <div className="bg-card/50 border-b border-white/5 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            {typeFilter === "free" ? "免费项目" : typeFilter === "paid" ? "付费项目" : "全部项目"}
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            {typeFilter === "free" 
              ? "精选全网真实可操作的零门槛副业项目，适合新手起步。"
              : typeFilter === "paid"
              ? "高阶核心变现玩法，独家内部渠道，VIP/SVIP专属内容。"
              : "发现属于你的下一个财富增长点。"}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
          <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
            {["all", "free", "paid"].map((t) => (
              <button
                key={t}
                onClick={() => setTypeFilter(t as any)}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  typeFilter === t 
                    ? "bg-white text-black shadow-lg" 
                    : "bg-white/5 text-muted-foreground hover:bg-white/10"
                }`}
              >
                {t === "all" ? "全部" : t === "free" ? "免费" : "VIP专属"}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="搜索项目..." 
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-background border border-white/10 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="rounded-2xl bg-card border border-white/5 h-[400px] animate-pulse" />
            ))}
          </div>
        ) : projects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="py-32 flex flex-col items-center justify-center text-center border border-white/5 border-dashed rounded-2xl bg-white/[0.02]">
            <Filter className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
            <h3 className="text-xl font-bold text-white mb-2">未找到相关项目</h3>
            <p className="text-muted-foreground">请尝试更改筛选条件或稍后再来看看。</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
