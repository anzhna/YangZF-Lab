<template>
  <GlassCard class="project-card reveal">
    <div class="project-card__content">
      <div class="project-card__heading">
        <h2>{{ project.title }}</h2>
        <p>{{ project.desc }}</p>
      </div>

      <section>
        <h3>Tech Stack</h3>
        <div class="tag-list">
          <n-tag v-for="item in project.tech" :key="item" size="small" :bordered="false">
            {{ item }}
          </n-tag>
        </div>
      </section>

      <section>
        <h3>Highlights</h3>
        <div class="highlight-list">
          <span v-for="item in project.highlights" :key="item">{{ item }}</span>
        </div>
      </section>

      <div class="project-card__actions">
        <n-button
          tag="a"
          :href="project.github || undefined"
          target="_blank"
          :disabled="!project.github"
          secondary
        >
          <template #icon>
            <n-icon :component="LogoGithub" />
          </template>
          GitHub
        </n-button>
        <n-button
          tag="a"
          :href="project.demo || undefined"
          target="_blank"
          :disabled="!project.demo"
          type="primary"
        >
          <template #icon>
            <n-icon :component="OpenOutline" />
          </template>
          Demo
        </n-button>
      </div>
    </div>
  </GlassCard>
</template>

<script setup>
import { LogoGithub, OpenOutline } from '@vicons/ionicons5'
import GlassCard from '@/components/common/GlassCard.vue'

defineProps({
  project: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.project-card {
  height: 100%;
  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.project-card:hover {
  border-color: rgba(94, 234, 212, 0.42);
  box-shadow: 0 24px 70px rgba(8, 145, 178, 0.18);
  transform: translateY(-4px);
}

.project-card__content {
  display: grid;
  min-height: 100%;
  gap: 24px;
  padding: 26px;
}

.project-card__heading h2 {
  margin: 0 0 12px;
  color: var(--color-heading);
  font-size: 1.35rem;
}

.project-card__heading p {
  margin: 0;
  color: var(--color-muted);
  line-height: 1.75;
}

h3 {
  margin: 0 0 12px;
  color: var(--color-subtle);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  text-transform: uppercase;
}

.tag-list,
.highlight-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.highlight-list span {
  border: 1px solid rgba(125, 211, 252, 0.18);
  border-radius: 6px;
  padding: 6px 10px;
  color: #dbeafe;
  background: rgba(14, 165, 233, 0.08);
  font-size: 0.86rem;
}

.project-card__actions {
  display: flex;
  gap: 12px;
  align-items: end;
  margin-top: auto;
}

@media (max-width: 520px) {
  .project-card__content {
    padding: 20px;
  }

  .project-card__actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}
</style>
