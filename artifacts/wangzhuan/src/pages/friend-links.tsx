import { Layout } from "@/components/layout";
import { useGetFriendLinks } from "@workspace/api-client-react";
import { Link as LinkIcon, ExternalLink } from "lucide-react";

export function FriendLinks() {
  const { data: links, isLoading } = useGetFriendLinks();

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <LinkIcon className="w-12 h-12 text-primary mx-auto mb-6" />
          <h1 className="text-4xl font-bold mb-4">友情链接</h1>
          <p className="text-muted-foreground text-lg">优质资源互换，欢迎站长交换友链</p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-pulse">
            {[1,2,3,4,5,6,7,8].map(i => <div key={i} className="h-24 bg-card rounded-xl border border-white/5" />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {links?.map(link => (
              <a 
                key={link.id} 
                href={link.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl bg-card border border-white/5 hover:border-primary/50 hover:bg-white/5 transition-all flex flex-col items-center text-center gap-3"
              >
                {link.logoUrl ? (
                  <img src={link.logoUrl} alt={link.name} className="w-12 h-12 rounded-full bg-white/10" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-xl">
                    {link.name[0]}
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-white flex items-center gap-1 justify-center">
                    {link.name} <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  {link.description && <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{link.description}</p>}
                </div>
              </a>
            ))}
          </div>
        )}
        
        <div className="mt-20 p-8 rounded-3xl bg-primary/10 border border-primary/20 text-center">
          <h3 className="text-xl font-bold mb-4">申请友链</h3>
          <p className="text-muted-foreground mb-6">本站接受权重大于等于2的同类网站交换友情链接，请先做好本站链接后联系客服。</p>
          <div className="inline-flex flex-col items-center text-sm">
            <span className="text-white bg-black/40 px-4 py-2 rounded mb-2">名称：赚钱宝典</span>
            <span className="text-white bg-black/40 px-4 py-2 rounded">链接：https://wangzhuan.com</span>
          </div>
        </div>
      </div>
    </Layout>
  );
}
