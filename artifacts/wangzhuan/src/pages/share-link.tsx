import { Layout } from "@/components/layout";
import { Link } from "wouter";

// Standalone generic share link page for global tools if needed
export function ShareLink() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-6">获取分享链接</h1>
        <p className="text-muted-foreground mb-12">前往具体项目页面，点击"推广分享"即可生成您的专属推广链接。</p>
        <Link href="/projects/all" className="px-6 py-3 rounded-lg bg-primary text-white">
          前往项目库
        </Link>
      </div>
    </Layout>
  );
}
