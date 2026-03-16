import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { useGetProjects, useGetArticles } from "@workspace/api-client-react";
import { ProjectCard, ArticleCard } from "@/components/cards";
import { ArrowRight, ChevronRight, Zap, Target, TrendingUp, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function Home() {
  const { data: projectsData, isLoading: projectsLoading } = useGetProjects({ 
    limit: 6 
  }, { query: { refetchOnWindowFocus: false } });
  
  const { data: articlesData } = useGetArticles({ 
    limit: 3 
  }, { query: { refetchOnWindowFocus: false } });

  const projects = projectsData?.projects || [];
  const articles = articlesData?.articles || [];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium mb-6">
              <Zap className="w-4 h-4" /> 每日更新全网最新实操项目
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
              掌握核心玩法<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-400 to-secondary text-glow">
                开启副业变现之路
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
              为您严选高价值、可落地的互联网掘金项目。无论是零基础小白还是进阶玩家，都能在这里找到适合自己的变现模式。
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/projects/free" className="px-8 py-4 rounded-xl font-bold bg-white text-black hover:bg-gray-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] flex items-center justify-center gap-2">
                探索免费项目 <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/membership" className="px-8 py-4 rounded-xl font-bold bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                了解VIP特权 <Crown className="w-5 h-5 text-amber-400" />
              </Link>
            </div>
          </motion.div>

          {/* Stats / Features Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24"
          >
            {[
              { icon: Target, title: "严选实操", desc: "拒绝割韭菜，所有项目经过真实验证" },
              { icon: TrendingUp, title: "持续更新", desc: "紧跟互联网风口，每日更新最新玩法" },
              { icon: Crown, title: "VIP专属圈子", desc: "加入高质量社群，获取内部核心资源" }
            ].map((f, i) => (
              <div key={i} className="glass-panel p-6 rounded-2xl flex items-start gap-4 hover:bg-white/10 transition-colors">
                <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 text-white">
                  <f.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-3">
                <Sparkles className="w-8 h-8 text-primary" /> 
                精选推荐
              </h2>
              <p className="text-muted-foreground">最新高收益、易上手的互联网项目</p>
            </div>
            <Link href="/projects/all" className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
              查看全部 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {projectsLoading ? (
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
            <div className="text-center py-20 text-muted-foreground">
              暂无项目数据
            </div>
          )}
          
          <div className="mt-8 text-center sm:hidden">
            <Link href="/projects/all" className="inline-flex items-center gap-1 text-sm font-medium text-primary bg-primary/10 px-4 py-2 rounded-full">
              查看全部 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">干货文章</h2>
              <p className="text-muted-foreground">分享心法与避坑指南，提升您的搞钱认知</p>
            </div>
            <Link href="/articles" className="flex items-center gap-1 text-sm font-medium text-secondary hover:text-secondary/80 transition-colors">
              更多文章 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

function Crown(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/></svg>;
}
