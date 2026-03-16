import { Layout } from "@/components/layout";
import { useGetUserProfile, useUpdateUserProfile } from "@workspace/api-client-react";
import { User, Mail, Crown, Key, Copy, Share2, Award, Edit2 } from "lucide-react";
import { useState } from "react";

export function Profile() {
  const { data: profile, isLoading, refetch } = useGetUserProfile({ query: { retry: false } });
  const updateMutation = useUpdateUserProfile();
  const [isEditing, setIsEditing] = useState(false);
  const [newUsername, setNewUsername] = useState("");

  if (isLoading) {
    return <Layout><div className="flex justify-center py-32"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div></Layout>;
  }

  if (!profile) {
    return <Layout><div className="text-center py-32 text-xl">请先登录</div></Layout>;
  }

  const isVip = profile.membershipType !== 'free';

  const handleUpdate = async () => {
    if (!newUsername) return setIsEditing(false);
    try {
      await updateMutation.mutateAsync({ data: { username: newUsername } });
      await refetch();
      setIsEditing(false);
    } catch (e) {
      alert("更新失败");
    }
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="relative rounded-3xl overflow-hidden mb-8">
          <div className="absolute inset-0 z-0">
            <img src={`${import.meta.env.BASE_URL}images/profile-bg.png`} alt="Profile BG" className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
          </div>
          
          <div className="relative z-10 p-8 sm:p-12 flex flex-col sm:flex-row items-center sm:items-end gap-6 pt-32">
            <div className={`w-24 h-24 sm:w-32 sm:h-32 rounded-full p-1 bg-gradient-to-tr ${isVip ? 'from-amber-400 to-yellow-600' : 'from-primary to-secondary'}`}>
              <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
                <User className="w-12 h-12 text-muted-foreground" />
              </div>
            </div>
            
            <div className="flex-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-3 mb-2">
                {isEditing ? (
                  <div className="flex items-center gap-2">
                    <input 
                      type="text" 
                      defaultValue={profile.username}
                      onChange={(e) => setNewUsername(e.target.value)}
                      className="bg-black/50 border border-white/20 rounded px-3 py-1 text-2xl font-bold w-48 text-white"
                      autoFocus
                    />
                    <button onClick={handleUpdate} className="text-sm px-3 py-1 bg-primary text-white rounded">保存</button>
                    <button onClick={() => setIsEditing(false)} className="text-sm px-3 py-1 bg-white/10 text-white rounded">取消</button>
                  </div>
                ) : (
                  <>
                    <h1 className="text-3xl sm:text-4xl font-bold text-white">{profile.username}</h1>
                    <button onClick={() => setIsEditing(true)} className="text-muted-foreground hover:text-white transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
              <p className="text-muted-foreground flex items-center justify-center sm:justify-start gap-2">
                <Mail className="w-4 h-4" /> {profile.email}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Membership */}
          <div className="lg:col-span-1 space-y-8">
            <div className={`glass-panel rounded-2xl p-6 relative overflow-hidden ${isVip ? 'border-amber-500/30' : ''}`}>
              {isVip && <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl rounded-full" />}
              
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <div className={`p-3 rounded-xl ${isVip ? 'bg-amber-500/20 text-amber-400' : 'bg-white/10 text-white'}`}>
                  <Crown className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">会员状态</h3>
                  <p className={`text-sm ${isVip ? 'text-amber-400' : 'text-muted-foreground'}`}>
                    {profile.membershipType.toUpperCase()}
                  </p>
                </div>
              </div>
              
              {isVip && profile.membershipExpiry ? (
                <div className="bg-black/30 rounded-xl p-4 text-center border border-white/5">
                  <p className="text-sm text-muted-foreground mb-1">到期时间</p>
                  <p className="font-mono text-white">{new Date(profile.membershipExpiry).toLocaleDateString()}</p>
                </div>
              ) : (
                <a href="/membership" className="block w-full text-center py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 text-amber-950 font-bold hover:opacity-90 transition-opacity">
                  升级 VIP
                </a>
              )}
            </div>
          </div>

          {/* Right Column - Stats & Invite */}
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center text-center">
                <Award className="w-8 h-8 text-primary mb-3" />
                <p className="text-3xl font-bold font-display text-white">{profile.inviteCount}</p>
                <p className="text-sm text-muted-foreground mt-1">成功邀请人数</p>
              </div>
              <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center text-center">
                <Share2 className="w-8 h-8 text-secondary mb-3" />
                <p className="text-3xl font-bold font-display text-white">¥ {(profile.inviteCount * 10).toFixed(2)}</p>
                <p className="text-sm text-muted-foreground mt-1">累计推广收益</p>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <Key className="w-5 h-5 text-primary" /> 我的邀请码
              </h3>
              <p className="text-muted-foreground mb-6">邀请好友注册，每成功邀请一人可获得收益和免费VIP时长。</p>
              
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-4 font-mono text-xl tracking-widest text-center text-primary font-bold">
                  {profile.inviteCode}
                </div>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(profile.inviteCode);
                    alert("邀请码已复制");
                  }}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-colors text-muted-foreground"
                >
                  <Copy className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
