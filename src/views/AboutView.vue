<template>
  <section class="section-shell about-page">
    <PageHeader
      eyebrow="About"
      title="是不是很想了解我"
      description="这里只展示学习经历、技术方向、实习经历和联系方式，深入了解请加我微信"
    />

    <div class="about-grid">
      <GlassCard class="profile-card reveal">
        <h2>Profile</h2>
        <dl>
          <div>
            <dt>学校</dt>
            <dd>辽宁石油化工大学</dd>
          </div>
          <div>
            <dt>技术方向</dt>
            <dd>Java 后端、分布式系统、ai应用</dd>
          </div>
          <div>
            <dt>实习经历</dt>
            <dd>2024年7月-2025年2月 上海宇据科技有限公司
                     2026年1月-2026年4月 新开普股份有限公司</dd>
          </div>
          <div>
            <dt>联系方式</dt>
            <dd>
              <a :href="`mailto:${siteConfig.email}`">{{ siteConfig.email }}</a>
            </dd>
          </div>
        </dl>
      </GlassCard>

      <GlassCard class="focus-card reveal">
        <h2>Focus Areas</h2>
        <ul>
          <li v-for="item in siteConfig.focusAreas" :key="item">{{ item }}</li>
        </ul>
      </GlassCard>
    </div>
  </section>
</template>

<script setup>
import GlassCard from '@/components/common/GlassCard.vue'
import PageHeader from '@/components/common/PageHeader.vue'
import { siteConfig } from '@/config/site'
</script>

<style scoped>
.about-page {
  padding-bottom: 88px;
}

.about-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(280px, 0.8fr);
  gap: 22px;
  margin-top: 36px;
}

.profile-card,
.focus-card {
  padding: 30px;
}

h2 {
  margin: 0 0 24px;
  color: var(--color-heading);
}

dl {
  display: grid;
  gap: 22px;
  margin: 0;
}

dl div {
  border-bottom: 1px solid rgba(148, 163, 184, 0.12);
  padding-bottom: 18px;
}

dt {
  margin-bottom: 8px;
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: 0.82rem;
  text-transform: uppercase;
}

dd {
  margin: 0;
  color: var(--color-muted);
  line-height: 1.75;
}

a {
  color: var(--color-heading);
}

ul {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  border: 1px solid rgba(125, 211, 252, 0.16);
  border-radius: 8px;
  padding: 14px 16px;
  color: #dbeafe;
  background: rgba(14, 165, 233, 0.08);
}

@media (max-width: 860px) {
  .about-grid {
    grid-template-columns: 1fr;
  }
}
</style>
