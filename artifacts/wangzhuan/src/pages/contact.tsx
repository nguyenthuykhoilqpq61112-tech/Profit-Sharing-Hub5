import { Layout } from "@/components/layout";
import { Mail, MessageSquare, Send } from "lucide-react";

export function Contact() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">联系我们</h1>
        <p className="text-lg text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          如有任何商务合作、版权问题或VIP开通异常，请通过以下方式联系我们。
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold mb-6">官方客服</h3>
            
            <div className="glass-panel p-6 rounded-2xl flex items-center gap-4">
              <div className="p-4 rounded-full bg-emerald-500/20 text-emerald-400">
                <MessageSquare className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">官方微信</p>
                <p className="text-xl font-bold">WzProject_Official</p>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl flex items-center gap-4">
              <div className="p-4 rounded-full bg-blue-500/20 text-blue-400">
                <Mail className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">合作邮箱</p>
                <p className="text-xl font-bold">business@wzproject.com</p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-6">在线留言</h3>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("留言已发送"); }}>
              <div>
                <label className="block text-sm font-medium mb-2 text-muted-foreground">您的称呼</label>
                <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary" placeholder="张三" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-muted-foreground">联系方式</label>
                <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary" placeholder="微信/QQ/邮箱" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-muted-foreground">留言内容</label>
                <textarea rows={4} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary resize-none" placeholder="请简述您的问题..." />
              </div>
              <button className="w-full py-4 rounded-xl bg-white text-black font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors">
                提交留言 <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}
