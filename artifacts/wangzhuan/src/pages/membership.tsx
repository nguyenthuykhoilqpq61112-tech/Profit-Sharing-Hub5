import { Layout } from "@/components/layout";
import { useGetMembershipPlans, usePurchaseMembership, useGetCurrentUser } from "@workspace/api-client-react";
import { Check, Crown, Zap } from "lucide-react";
import { useState } from "react";
import { formatCurrency } from "@/lib/utils";

export function Membership() {
  const { data: plans, isLoading } = useGetMembershipPlans();
  const { data: user } = useGetCurrentUser({ query: { retry: false } });
  const purchaseMutation = usePurchaseMembership();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handlePurchase = async (planId: string) => {
    if (!user) {
      alert("请先登录！");
      window.location.href = "/login";
      return;
    }
    try {
      await purchaseMutation.mutateAsync({ data: { planId, paymentMethod: "wechat" } });
      alert("购买成功！已解锁VIP权限。");
      window.location.href = "/profile";
    } catch (err: any) {
      alert("购买失败: " + (err.response?.data?.message || "未知错误"));
    }
  };

  return (
    <Layout>
      <div className="relative pt-24 pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/20 via-background to-background pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-600 mb-6 shadow-[0_0_40px_rgba(251,191,36,0.3)]">
              <Crown className="w-8 h-8 text-yellow-950" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">升级高级会员</h1>
            <p className="text-xl text-muted-foreground">获取所有核心变现玩法，告别信息差，和高端圈子一起成长。</p>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div></div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {plans?.map((plan) => (
                <div 
                  key={plan.id}
                  className={`relative rounded-3xl p-1 overflow-hidden transition-all duration-300 ${
                    plan.type === 'svip' 
                      ? 'bg-gradient-to-b from-amber-200 via-amber-500 to-amber-700 shadow-[0_0_50px_-12px_rgba(251,191,36,0.4)] scale-105 z-10' 
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  <div className="h-full bg-card rounded-[22px] p-8 flex flex-col relative overflow-hidden">
                    {plan.type === 'svip' && (
                      <div className="absolute top-0 right-0">
                        <div className="bg-gradient-to-r from-amber-200 to-amber-500 text-amber-950 text-xs font-bold px-8 py-1.5 rotate-45 translate-x-[30%] translate-y-[50%] shadow-lg">
                          极力推荐
                        </div>
                      </div>
                    )}
                    
                    <h3 className={`text-2xl font-bold mb-2 ${plan.type === 'svip' ? 'text-amber-400' : 'text-white'}`}>
                      {plan.name}
                    </h3>
                    <div className="flex items-end gap-1 mb-8">
                      <span className="text-4xl font-extrabold">{formatCurrency(plan.price)}</span>
                      <span className="text-muted-foreground mb-1">/{plan.duration}天</span>
                    </div>

                    <ul className="space-y-4 mb-8 flex-1">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Check className={`w-5 h-5 shrink-0 ${plan.type === 'svip' ? 'text-amber-400' : 'text-emerald-400'}`} />
                          <span className="text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <button 
                      onClick={() => handlePurchase(plan.id)}
                      disabled={purchaseMutation.isPending}
                      className={`w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                        plan.type === 'svip'
                          ? 'bg-gradient-to-r from-amber-400 to-amber-600 text-amber-950 hover:shadow-[0_0_30px_rgba(251,191,36,0.5)] hover:scale-[1.02]'
                          : 'bg-white text-black hover:bg-gray-200'
                      }`}
                    >
                      {purchaseMutation.isPending ? "处理中..." : "立即开通"} <Zap className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
