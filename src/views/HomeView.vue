<template>
  <section class="home-page section-shell">
    <div class="hero">
      <div class="hero__copy reveal">
        <p class="eyebrow">Personal Technical Portal</p>
        <h1>{{ siteConfig.name }}</h1>
        <h2>{{ siteConfig.headline }}</h2>
        <p class="intro">{{ siteConfig.intro }}</p>

        <div class="hero__actions">
          <n-button type="primary" size="large" @click="goProjects">
            <template #icon>
              <n-icon :component="RocketOutline" />
            </template>
            View Projects
          </n-button>
          <n-button tag="a" :href="siteConfig.github" target="_blank" size="large" secondary>
            <template #icon>
              <n-icon :component="LogoGithub" />
            </template>
            GitHub
          </n-button>
          <n-button size="large" quaternary @click="goBlog">Blog</n-button>
        </div>
      </div>

      <GlassCard class="hero-panel reveal">
        <div class="panel-grid">
          <div>
            <span>Focus</span>
            <strong>Backend + AI</strong>
          </div>
          <div>
            <span>Projects</span>
            <strong>{{ projects.length }}+</strong>
          </div>
          <div>
            <span>Stack</span>
            <strong>Java / RAG</strong>
          </div>
          <div>
            <span>Deploy</span>
            <strong>Vercel Ready</strong>
          </div>
        </div>
      </GlassCard>
    </div>

    <section class="content-grid">
      <GlassCard class="stack-card reveal">
        <div class="section-title">
          <p>Tech Stack</p>
          <h3>面向真实业务的后端与 AI 工程栈</h3>
        </div>
        <div class="tech-cloud">
          <span v-for="tech in siteConfig.techStack" :key="tech">{{ tech }}</span>
        </div>
      </GlassCard>

      <GlassCard class="entry-card reveal">
        <div class="section-title">
          <p>Entrances</p>
          <h3>统一入口</h3>
        </div>
        <div class="entry-list">
          <RouterLink to="/projects">项目实验室</RouterLink>
          <RouterLink to="/blog">技术文章</RouterLink>
          <RouterLink to="/about">关于我</RouterLink>
        </div>
      </GlassCard>
    </section>
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { LogoGithub, RocketOutline } from '@vicons/ionicons5'
import GlassCard from '@/components/common/GlassCard.vue'
import projects from '@/data/projects.json'
import { siteConfig } from '@/config/site'

const router = useRouter()

const goProjects = () => router.push('/projects')
const goBlog = () => router.push('/blog')
</script>

<style scoped>
.home-page {
  min-height: calc(100vh - 72px);
}

.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(300px, 0.65fr);
  gap: clamp(28px, 5vw, 72px);
  align-items: center;
  min-height: calc(100vh - 160px);
  padding: 70px 0 48px;
}

.eyebrow {
  margin: 0 0 18px;
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: 0.86rem;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  color: var(--color-heading);
  font-size: clamp(3.3rem, 9vw, 8.2rem);
  line-height: 0.94;
}

h2 {
  margin: 22px 0 0;
  color: #bfdbfe;
  font-size: clamp(1.15rem, 2.4vw, 2rem);
  font-weight: 600;
}

.intro {
  max-width: 760px;
  margin: 24px 0 0;
  color: var(--color-muted);
  font-size: 1.08rem;
  line-height: 1.85;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 34px;
}

.hero-panel {
  padding: 26px;
}

.panel-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.panel-grid div {
  min-height: 118px;
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 8px;
  padding: 18px;
  background: rgba(2, 6, 23, 0.36);
}

.panel-grid span,
.section-title p {
  display: block;
  color: var(--color-subtle);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  text-transform: uppercase;
}

.panel-grid strong {
  display: block;
  margin-top: 20px;
  color: var(--color-heading);
  font-size: 1.2rem;
}

.content-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(280px, 0.6fr);
  gap: 22px;
  padding-bottom: 72px;
}

.stack-card,
.entry-card {
  padding: 28px;
}

.section-title h3 {
  margin: 8px 0 0;
  color: var(--color-heading);
  font-size: 1.4rem;
}

.tech-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 24px;
}

.tech-cloud span {
  border: 1px solid rgba(94, 234, 212, 0.18);
  border-radius: 6px;
  padding: 8px 12px;
  color: #ccfbf1;
  background: rgba(20, 184, 166, 0.08);
}

.entry-list {
  display: grid;
  gap: 12px;
  margin-top: 24px;
}

.entry-list a {
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 8px;
  padding: 14px 16px;
  color: var(--color-heading);
  background: rgba(15, 23, 42, 0.42);
  text-decoration: none;
  transition:
    border-color 0.2s ease,
    transform 0.2s ease;
}

.entry-list a:hover {
  border-color: rgba(94, 234, 212, 0.4);
  transform: translateX(3px);
}

@media (max-width: 920px) {
  .hero,
  .content-grid {
    grid-template-columns: 1fr;
  }

  .hero {
    min-height: auto;
  }
}

@media (max-width: 540px) {
  .hero {
    padding-top: 46px;
  }

  .hero__actions {
    display: grid;
  }

  .panel-grid {
    grid-template-columns: 1fr;
  }
}
</style>
