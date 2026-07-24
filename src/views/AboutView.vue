<template>
  <section class="section-shell about-page section-padding">
    <PageHeader
      :title="aboutConfig.title"
      :description="aboutConfig.description"
    />

    <div class="about-layout">
      <!-- ============ 左侧:个人简介 ============ -->
      <section class="about-block reveal">
        <h3 class="about-block__title">{{ aboutConfig.profile.sectionTitle }}</h3>
        <dl class="profile-list">
          <div
            v-for="item in aboutConfig.profile.items"
            :key="item.label"
            class="profile-item"
          >
            <dt>{{ item.label }}</dt>
            <dd>
              <a v-if="item.isEmail" :href="`mailto:${item.value}`" class="link">{{ item.value }}</a>
              <template v-else>{{ item.value }}</template>
            </dd>
          </div>
        </dl>
      </section>

      <!-- ============ 右侧:实习经历 ============ -->
      <section class="about-block reveal">
        <h3 class="about-block__title">{{ aboutConfig.experience.sectionTitle }}</h3>
        <ul class="experience-list">
          <li
            v-for="exp in aboutConfig.experience.items"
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
import { aboutConfig } from '@/config/about'
</script>

<style scoped>
/* ============ 左右两栏:个人简介 | 实习经历 ============ */
.about-layout {
  display: grid;
  grid-template-columns: 35fr 65fr;
  gap: var(--space-6);
  margin-top: var(--space-6);
  align-items: start;
}

.about-block {
  padding: var(--space-6);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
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
  grid-template-columns: 100px 1fr;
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

/* —— 响应式:移动端恢复上下布局 —— */
@media (max-width: 760px) {
  .about-layout {
    grid-template-columns: 1fr;
    gap: var(--space-5);
  }

  .profile-item {
    grid-template-columns: 1fr;
    gap: var(--space-1);
  }
}
</style>
