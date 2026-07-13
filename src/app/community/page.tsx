"use client";

import { Heart, Send, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { CosmicShell } from "@/components/cosmic-shell";
import { GlassCard } from "@/components/glass-card";
import { PageHeader } from "@/components/page-header";
import { communityPosts } from "@/lib/mock-data";

type Post = {
  name: string;
  mood: string;
  text: string;
  hearts: number;
};

export default function CommunityPage() {
  const [text, setText] = useState("");
  const [posts, setPosts] = useState<Post[]>(communityPosts);

  return (
    <CosmicShell>
      <PageHeader title="匿名心情社区" subtitle="不展示真实身份，只交换温柔回应" />
      <GlassCard glow className="p-4">
        <div className="mb-3 flex items-center gap-2 text-sm text-aurora">
          <ShieldCheck className="h-4 w-4" />
          匿名发布已开启
        </div>
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={3}
          className="w-full resize-none rounded-2xl border border-white/12 bg-white/10 p-3 text-sm leading-6 text-white outline-none placeholder:text-white/34"
          placeholder="把此刻的心情放进星空里..."
        />
        <button
          type="button"
          onClick={() => {
            if (!text.trim()) return;
            setPosts((value) => [
              { name: "匿名星球 99", mood: "此刻", text: text.trim(), hearts: 0 },
              ...value
            ]);
            setText("");
          }}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-roseglow to-aurora px-4 py-3 text-sm font-semibold text-white shadow-glow"
        >
          <Send className="h-4 w-4" />
          发布心情
        </button>
      </GlassCard>

      <div className="mt-5 space-y-3">
        {posts.map((post, index) => (
          <GlassCard key={`${post.name}-${index}`} className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="font-medium">{post.name}</h3>
                <p className="text-xs text-white/45">{post.mood}</p>
              </div>
              <button
                type="button"
                onClick={() => setPosts((value) => value.map((item, itemIndex) => itemIndex === index ? { ...item, hearts: item.hearts + 1 } : item))}
                className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-2 text-sm text-roseglow"
              >
                <Heart className="h-4 w-4 fill-current" />
                {post.hearts}
              </button>
            </div>
            <p className="text-sm leading-7 text-white/68">{post.text}</p>
          </GlassCard>
        ))}
      </div>
    </CosmicShell>
  );
}
