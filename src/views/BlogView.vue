<template>
  <section class="section-shell blog-page">
    <PageHeader
      eyebrow="Engineering Notes"
      title="Blog"
      description="我的日记晚点再分享给你们吧。"
    />

    <div class="blog-layout">
      <GlassCard v-for="item in roadmap" :key="item.title" class="blog-card reveal">
        <p>{{ item.phase }}</p>
        <h2>{{ item.title }}</h2>
        <span>{{ item.desc }}</span>
      </GlassCard>
    </div>
  </section>
</template>

<script setup>
import GlassCard from '@/components/common/GlassCard.vue'
import PageHeader from '@/components/common/PageHeader.vue'

const roadmap = [
  {
    phase: 'Stage 01',
    title: 'Markdown Blog',
    desc: '将文章以 Markdown 文件维护，适合沉淀 Java、Redis、MySQL、分布式系统笔记。'
  },
  {
    phase: 'Stage 02',
    title: 'VitePress Integration',
    desc: '把系统化文档迁移到 VitePress，形成独立的知识库和教程入口。'
  },
  {
    phase: 'Stage 03',
    title: 'Article Showcase',
    desc: '按技术标签、项目关联和发布时间展示文章，和项目页形成互相引用。'
  }
]
</script>

<style scoped>
.blog-page {
  padding-bottom: 88px;
}

.blog-layout {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  margin-top: 36px;
}

.blog-card {
  padding: 28px;
}

.blog-card p {
  margin: 0 0 14px;
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  text-transform: uppercase;
}

.blog-card h2 {
  margin: 0 0 16px;
  color: var(--color-heading);
}

.blog-card span {
  color: var(--color-muted);
  line-height: 1.75;
}

@media (max-width: 920px) {
  .blog-layout {
    grid-template-columns: 1fr;
  }
}
</style>
