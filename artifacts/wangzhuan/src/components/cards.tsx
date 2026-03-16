import { Link } from "wouter";
import { Project, Article, Tutorial } from "@workspace/api-client-react";
import { Eye, Lock, Unlock, Calendar, ArrowRight, User } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export function ProjectCard({ project }: { project: Project }) {
  const isPaid = project.type === "paid";
  
  return (
    <Link href={`/projects/${project.id}`}>
      <div className="group relative rounded-2xl bg-card border border-white/5 overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-[0_8px_30px_-10px_rgba(168,85,247,0.3)] hover:-translate-y-1 flex flex-col h-full">
        {/* Thumbnail Area */}
        <div className="aspect-[16/9] w-full relative bg-muted overflow-hidden">
          {project.thumbnailUrl ? (
            <img src={project.thumbnailUrl} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
              <span className="text-white/20 font-display font-bold text-2xl">{project.title.substring(0, 2)}</span>
            </div>
          )}
          
          <div className="absolute top-3 right-3 flex gap-2">
            <span className={cn(
              "px-2.5 py-1 rounded-md text-xs font-bold shadow-lg backdrop-blur-md",
              isPaid ? "bg-gradient-to-r from-amber-200 to-yellow-500 text-yellow-950" : "bg-emerald-500/90 text-white"
            )}>
              {isPaid ? "VIP专属" : "免费"}
            </span>
          </div>
          
          {project.isLocked && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="flex flex-col items-center text-white">
                <Lock className="w-8 h-8 mb-2 text-amber-400" />
                <span className="text-sm font-medium">解锁查看详情</span>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-white/5 text-muted-foreground border border-white/10">
              {project.category}
            </span>
            <span className="text-xs text-muted-foreground flex items-center gap-1 ml-auto">
              <Eye className="w-3 h-3" /> {project.viewCount}
            </span>
          </div>
          <h3 className="font-bold text-lg text-white mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
            {project.description}
          </p>
          <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
            <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">
              收益: {project.incomeRange}
            </span>
            <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              详情 <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/articles/${article.id}`}>
      <div className="group p-5 rounded-2xl bg-card/50 border border-white/5 hover:bg-card hover:border-white/20 transition-all duration-300 flex flex-col sm:flex-row gap-5">
        {article.thumbnailUrl && (
          <div className="w-full sm:w-48 aspect-video sm:aspect-square rounded-xl overflow-hidden shrink-0">
            <img src={article.thumbnailUrl} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
        )}
        <div className="flex flex-col justify-center flex-1">
          <div className="flex gap-2 mb-2">
            {article.tags?.slice(0, 2).map(tag => (
              <span key={tag} className="text-xs font-medium text-secondary">#{tag}</span>
            ))}
          </div>
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {article.title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
            {article.summary}
          </p>
          <div className="flex items-center gap-4 mt-auto text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <User className="w-3.5 h-3.5" /> {article.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> {format(new Date(article.createdAt), "yyyy-MM-dd")}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" /> {article.viewCount}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function TutorialCard({ tutorial }: { tutorial: Tutorial }) {
  const isPaid = tutorial.type === "paid";
  
  return (
    <Link href={`/tutorials/${tutorial.id}`}>
      <div className="group relative rounded-xl bg-card border border-white/5 overflow-hidden hover:border-secondary/50 transition-all duration-300 hover:shadow-[0_0_20px_-5px_rgba(34,211,238,0.2)]">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div className={cn(
              "p-2.5 rounded-xl",
              isPaid ? "bg-gradient-to-br from-amber-500/20 to-amber-500/5 text-amber-400" : "bg-secondary/20 text-secondary"
            )}>
              {isPaid ? <Lock className="w-6 h-6" /> : <Unlock className="w-6 h-6" />}
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full border border-white/10 text-muted-foreground">
              {tutorial.difficulty}
            </span>
          </div>
          <h3 className="font-bold text-lg text-white mb-2 line-clamp-1 group-hover:text-secondary transition-colors">
            {tutorial.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4 h-10">
            {tutorial.summary}
          </p>
          <div className="flex items-center justify-between text-xs text-muted-foreground font-medium pt-4 border-t border-white/5">
            <span>时长: {tutorial.duration}</span>
            {isPaid ? (
              <span className="text-amber-400">VIP解锁</span>
            ) : (
              <span className="text-emerald-400">免费观看</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
