import { Layout } from "@/components/layout";
import { useGetProject, useGetShareLink } from "@workspace/api-client-react";
import { useRoute, Link } from "wouter";
import { Lock, Eye, Calendar, Share2, Crown, AlertCircle } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";
import { motion } from "framer-motion";

export function ProjectDetail() {
  const [, params] = useRoute("/projects/:id");
  const projectId = parseInt(params?.id || "0");
  
  const { data: project, isLoading, error } = useGetProject(projectId, {
    query: { retry: false }
  });

  const { data: shareData, refetch: getShare } = useGetShareLink(projectId, {
    query: { enabled: false }
  });

  const [showShare, setShowShare] = useState(false);

  const handleShare = async () => {
    await getShare();
    setShowShare(true);
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-20 animate-pulse">
          <div className="h-8 bg-white/10 rounded w-2/3 mb-6"></div>
          <div className="h-64 bg-white/5 rounded-2xl mb-8"></div>
          <div className="space-y-4">
            <div className="h-4 bg-white/10 rounded w-full"></div>
            <div className="h-4 bg-white/10 rounded w-5/6"></div>
            <div className="h-4 bg-white/10 rounded w-4/6"></div>
          </div>
        </div>
      </Layout>
    );
  }

  if (error || !project) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-32 text-center">
          <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-4">无法加载项目</h1>
          <p className="text-muted-foreground mb-8">该项目可能已被删除，或您没有权限查看。</p>
          <Link href="/projects/all" className="px-6 py-3 rounded-lg bg-primary text-white font-medium">返回列表</Link>
        </div>
      </Layout>
    );
  }

  const isLocked = project.isLocked;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-8">
          <div className="flex gap-2 mb-4">
            <span className={`px-3 py-1 rounded-md text-xs font-bold ${
              project.type === 'paid' ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'
            }`}>
              {project.type === 'paid' ? 'VIP专属' : '免费项目'}
            </span>
            <span className="px-3 py-1 rounded-md text-xs font-medium bg-white/10 text-white">
              {project.category}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">{project.title}</h1>
          
          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground pb-6 border-b border-white/10">
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {format(new Date(project.createdAt), "yyyy-MM-dd")}</span>
            <span className="flex items-center gap-1.5"><Eye className="w-4 h-4" /> {project.viewCount} 阅读</span>
            <span className="flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded text-emerald-400">预期收益: {project.incomeRange}</span>
            <span className="flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded text-primary">难度: {project.difficulty}</span>
            
            <button onClick={handleShare} className="ml-auto flex items-center gap-1.5 text-white hover:text-primary transition-colors">
              <Share2 className="w-4 h-4" /> 推广分享
            </button>
          </div>
        </div>

        {/* Share Modal */}
        {showShare && shareData && (
          <div className="mb-8 p-4 rounded-xl bg-primary/10 border border-primary/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-bold text-primary mb-1">专属推广链接已生成</h4>
              <p className="text-sm text-muted-foreground break-all">{shareData.shareLink}</p>
            </div>
            <button 
              onClick={() => { navigator.clipboard.writeText(shareData.shareLink); alert("已复制"); }}
              className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg shrink-0"
            >
              复制链接
            </button>
          </div>
        )}

        <div className="relative">
          {project.thumbnailUrl && (
            <img src={project.thumbnailUrl} alt="Thumbnail" className="w-full rounded-2xl mb-8 object-cover max-h-[500px]" />
          )}

          {isLocked ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-12 rounded-2xl bg-gradient-to-br from-amber-500/10 to-amber-900/20 border border-amber-500/30 p-8 md:p-12 text-center relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/20 blur-[100px] rounded-full pointer-events-none" />
              
              <Lock className="w-16 h-16 text-amber-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">该内容为VIP会员专属</h3>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                解锁全部核心实操教程、内部渠道资源、配套软件工具。加入会员，少走弯路。
              </p>
              <Link href="/membership" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 text-amber-950 font-bold text-lg hover:shadow-[0_0_30px_rgba(251,191,36,0.4)] transition-all">
                <Crown className="w-5 h-5" /> 立即开通VIP
              </Link>
            </motion.div>
          ) : (
            <div className="prose prose-invert prose-lg max-w-none text-gray-300">
              <div dangerouslySetInnerHTML={{ __html: project.content.replace(/\n/g, '<br/>') }} />
              {/* Note: using dangerouslySetInnerHTML here since the API returns string content which might contain HTML */}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
