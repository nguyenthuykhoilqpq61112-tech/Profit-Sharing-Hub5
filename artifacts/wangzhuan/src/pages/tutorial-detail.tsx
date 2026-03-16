import { Layout } from "@/components/layout";
import { useGetTutorial } from "@workspace/api-client-react";
import { useRoute, Link } from "wouter";
import { PlayCircle, Lock, Crown } from "lucide-react";

export function TutorialDetail() {
  const [, params] = useRoute("/tutorials/:id");
  const id = parseInt(params?.id || "0");
  const { data: tutorial, isLoading } = useGetTutorial(id, { query: { retry: false }});

  if (isLoading) return <Layout><div className="flex justify-center py-32"><div className="animate-spin w-8 h-8 border-4 border-secondary border-t-transparent rounded-full" /></div></Layout>;
  if (!tutorial) return <Layout><div className="text-center py-32">教程不存在或无权限</div></Layout>;

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        {/* Video Player placeholder area */}
        <div className="w-full aspect-video bg-black rounded-3xl overflow-hidden relative border border-white/10 shadow-2xl mb-12">
          {tutorial.isLocked ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md z-10 p-4">
              <Lock className="w-16 h-16 text-amber-400 mb-6" />
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">该视频教程为 VIP 专属</h2>
              <p className="text-muted-foreground mb-8 text-center max-w-md">升级VIP即可解锁观看全部高阶视频教程，掌握核心变现玩法。</p>
              <Link href="/membership" className="px-8 py-4 rounded-xl bg-amber-500 text-amber-950 font-bold flex items-center gap-2">
                <Crown className="w-5 h-5" /> 立即升级
              </Link>
            </div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="text-white/50 hover:text-white transition-colors hover:scale-110 transform duration-300">
                <PlayCircle className="w-24 h-24" />
              </button>
            </div>
          )}
          {tutorial.thumbnailUrl && <img src={tutorial.thumbnailUrl} alt="Video Cover" className="w-full h-full object-cover opacity-30" />}
        </div>

        <div className="max-w-3xl">
          <div className="flex gap-2 mb-4">
            <span className="px-3 py-1 rounded-md text-xs font-medium bg-white/10 text-white">
              难度: {tutorial.difficulty}
            </span>
            <span className="px-3 py-1 rounded-md text-xs font-medium bg-secondary/20 text-secondary">
              时长: {tutorial.duration}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-6">{tutorial.title}</h1>
          <p className="text-lg text-muted-foreground mb-8">{tutorial.summary}</p>

          <div className="prose prose-invert max-w-none">
            <h3 className="text-xl font-bold text-white border-b border-white/10 pb-2 mb-4">教程图文解析</h3>
            <div dangerouslySetInnerHTML={{ __html: tutorial.content.replace(/\n/g, '<br/>') }} />
          </div>
        </div>
      </div>
    </Layout>
  );
}
