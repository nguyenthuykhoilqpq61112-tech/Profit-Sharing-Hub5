import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { useRegister } from "@workspace/api-client-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Lock, User, KeyRound, ArrowRight } from "lucide-react";

const registerSchema = z.object({
  username: z.string().min(2, "用户名至少2个字符"),
  email: z.string().email("请输入有效的邮箱"),
  password: z.string().min(6, "密码不能少于6位"),
  inviteCode: z.string().optional()
});

type RegisterForm = z.infer<typeof registerSchema>;

export function Register() {
  const registerMutation = useRegister();
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema)
  });

  const onSubmit = async (data: RegisterForm) => {
    try {
      await registerMutation.mutateAsync({ data });
      window.location.href = "/profile";
    } catch (error: any) {
      alert(error.response?.data?.message || "注册失败，请稍后再试。");
    }
  };

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold mb-4">创建账号</h1>
            <p className="text-muted-foreground">加入我们，开启变现第一步</p>
          </div>

          <div className="glass-panel p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-secondary/20 blur-[80px] rounded-full" />
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 relative z-10">
              <div>
                <label className="block text-sm font-medium mb-2">用户名</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input 
                    {...register("username")}
                    type="text"
                    className="w-full pl-12 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                    placeholder="你的昵称"
                  />
                </div>
                {errors.username && <p className="text-destructive text-sm mt-1">{errors.username.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">邮箱</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input 
                    {...register("email")}
                    type="email"
                    className="w-full pl-12 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                {errors.email && <p className="text-destructive text-sm mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">密码</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input 
                    {...register("password")}
                    type="password"
                    className="w-full pl-12 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                    placeholder="至少6位"
                  />
                </div>
                {errors.password && <p className="text-destructive text-sm mt-1">{errors.password.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">邀请码 (选填)</label>
                <div className="relative">
                  <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input 
                    {...register("inviteCode")}
                    type="text"
                    className="w-full pl-12 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                    placeholder="如有邀请人请填写"
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={registerMutation.isPending}
                className="w-full py-3.5 rounded-xl bg-white text-black font-bold hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] mt-4 flex items-center justify-center gap-2"
              >
                {registerMutation.isPending ? "注册中..." : "立即注册"} <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-muted-foreground">
              已有账号？ <Link href="/login" className="text-secondary hover:underline font-medium">直接登录</Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
