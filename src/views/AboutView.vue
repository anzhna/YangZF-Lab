<template>
  <section class="section-shell about-page section-padding">
    <PageHeader
      eyebrow="关于"
      title="关于我"
      description="这里展示学习经历、技术方向与联系方式,深入了解请加微信。"
    />

    <div class="about-grid">
      <section class="about-block reveal">
        <h2 class="about-block__title">个人简介</h2>
        <dl class="profile-list">
          <div class="profile-item">
            <dt>学校</dt>
            <dd>{{ profileConfig.basic.school }}</dd>
          </div>
          <div class="profile-item">
            <dt>专业</dt>
            <dd>{{ profileConfig.basic.major }}</dd>
          </div>
          <div class="profile-item">
            <dt>技术方向</dt>
            <dd>{{ profileConfig.basic.direction }}</dd>
          </div>
          <div class="profile-item">
            <dt>联系方式</dt>
            <dd>
              <a :href="`mailto:${siteConfig.email}`" class="link">{{ siteConfig.email }}</a>
            </dd>
          </div>
        </dl>
      </section>

      <section class="about-block reveal">
        <h2 class="about-block__title">实习经历</h2>
        <ul class="experience-list">
          <li
            v-for="exp in profileConfig.experiences"
            :key="exp.org"
            class="experience-item"
          >
            <span class="experience-item__period">{{ exp.period }}</span>
            <span class="experience-item__org">{{ exp.org }}</span>
            <span class="experience-item__role">{{ exp.role }}</span>
            <p class="experience-item__desc">{{ exp.desc }}</p>
          </li>
        </ul>
      </section>
    </div>
  </section>
</template>

<script setup>
import PageHeader from '@/components/common/PageHeader.vue'
import { siteConfig } from '@/config/site'
import { profileConfig } from '@/config/profile'
</script>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5);
  margin-top: var(--space-8);
}

.about-block {
  padding: var(--space-6);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.about-block:nth-child(1) {
  grid-column: 1 / -1;
}

.about-block__title {
  margin: 0 0 var(--space-5);
  color: var(--color-heading);
  font-size: var(--text-md);
  font-weight: var(--weight-semibold);
  letter-spacing: -0.01em;
}

/* —— Profile —— */
.profile-list {
  display: grid;
  gap: var(--space-4);
  margin: 0;
}

.profile-item {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: var(--space-4);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border);
}

.profile-item:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

.profile-item dt {
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
}

.profile-item dd {
  margin: 0;
  color: var(--color-text);
  font-size: var(--text-base);
  line-height: 1.6;
}

.link {
  color: var(--color-accent);
}

.link:hover {
  color: var(--color-accent-hover);
  text-decoration: underline;
}

/* —— Experience —— */
.experience-list {
  display: grid;
  gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}

.experience-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border);
}

.experience-item:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

.experience-item__period {
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
}

.experience-item__org {
  color: var(--color-text);
  font-size: var(--text-base);
  font-weight: var(--weight-medium);
}

.experience-item__role {
  color: var(--color-secondary);
  font-size: var(--text-sm);
}

.experience-item__desc {
  margin: 4px 0 0;
  color: var(--color-secondary);
  font-size: var(--text-sm);
  line-height: 1.6;
}

@media (max-width: 760px) {
  .about-grid {
    grid-template-columns: 1fr;
  }

  .profile-item {
    grid-template-columns: 1fr;
    gap: var(--space-1);
  }
}
</style>
