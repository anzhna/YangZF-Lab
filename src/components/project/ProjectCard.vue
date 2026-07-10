<template>
  <!-- 核心项目大卡片 -->
  <article
    v-if="variant === 'featured'"
    class="project-card project-card--featured"
    :class="{ 'project-card--clickable': hasDetail }"
    @click="handleCardClick"
  >
    <header class="project-card__head">
      <div class="project-card__title-row">
        <h3 class="project-card__title">{{ project.name }}</h3>
        <a
          v-if="project.github"
          :href="project.github"
          target="_blank"
          rel="noopener noreferrer"
          class="project-card__github"
          aria-label="查看 GitHub 仓库"
          @click.stop
        >
          <svg
            class="project-card__github-icon"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M12 .5C5.65.5.5 5.65.5 12.02c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.13c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.78 2.7 1.27 3.36.97.1-.75.4-1.27.73-1.56-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55 4.57-1.52 7.85-5.83 7.85-10.91C23.5 5.65 18.35.5 12 .5z"
            />
          </svg>
        </a>
      </div>
      <p class="project-card__desc">{{ project.desc }}</p>
    </header>

    <div v-if="project.tech.length" class="project-card__tech">
      <span
        v-for="item in project.tech.slice(0, 6)"
        :key="item"
        class="project-card__chip"
      >{{ item }}</span>
    </div>

    <footer class="project-card__foot">
      <span class="project-card__status" :style="{ color: statusInfo.color }">
        <span
          class="project-card__status-dot"
          :style="{ background: statusInfo.color }"
        ></span>
        {{ statusInfo.label }}
      </span>
    </footer>
  </article>

  <!-- 更多项目小卡片:有 github 才渲染为可跳转的 a 标签,否则渲染为 div -->
  <component
    v-else
    :is="project.github ? 'a' : 'div'"
    :href="project.github || undefined"
    :target="project.github ? '_blank' : undefined"
    :rel="project.github ? 'noopener noreferrer' : undefined"
    class="project-card project-card--more"
    :class="{ 'project-card--more-static': !project.github }"
  >
    <span class="project-card__more-name">{{ project.name }}</span>
    <svg
      class="project-card__more-icon"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        d="M12 .5C5.65.5.5 5.65.5 12.02c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.13c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.78 2.7 1.27 3.36.97.1-.75.4-1.27.73-1.56-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55 4.57-1.52 7.85-5.83 7.85-10.91C23.5 5.65 18.35.5 12 .5z"
      />
    </svg>
  </component>
</template>

<script setup>
import { computed } from 'vue'
import { projectStatus } from '@/config/projects'

const props = defineProps({
  project: {
    type: Object,
    required: true
  },
  variant: {
    type: String,
    default: 'featured' // 'featured' | 'more'
  }
})

const statusInfo = computed(() => {
  const s = projectStatus[props.project.status] || projectStatus.completed
  return {
    label: s.label,
    color: s.dot
  }
})

const hasDetail = computed(() => !!props.project.detail)

const handleCardClick = () => {
  if (props.project.detail) {
    // 内链以 / 开头,外链直接打开
    if (props.project.detail.startsWith('/')) {
      window.location.href = props.project.detail
    } else {
      window.open(props.project.detail, '_blank', 'noopener,noreferrer')
    }
  }
}
</script>

<style scoped>
/* ============ 核心项目卡片 ============ */
.project-card--featured {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  height: 100%;
  padding: var(--space-6);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  transition:
    border-color var(--transition-base),
    box-shadow var(--transition-base);
}

.project-card--clickable {
  cursor: pointer;
}

.project-card--clickable:hover {
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-hover);
}

/* 卡片头部 */
.project-card__head {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.project-card__title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.project-card__title {
  margin: 0;
  color: var(--color-heading);
  font-size: var(--text-lg);
  font-weight: var(--weight-semibold);
  line-height: 1.3;
}

.project-card__desc {
  margin: 0;
  color: var(--color-secondary);
  font-size: var(--text-sm);
  line-height: 1.6;
}

/* GitHub 图标 */
.project-card__github {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface-muted);
  color: var(--color-secondary);
  font-size: var(--text-md);
  transition:
    color var(--transition-base),
    border-color var(--transition-base);
}

.project-card__github:hover {
  color: var(--color-accent);
  border-color: var(--color-accent);
}

.project-card__github-icon {
  width: 18px;
  height: 18px;
  fill: currentColor;
}

/* 技术栈 */
.project-card__tech {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.project-card__chip {
  padding: 3px 8px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface-muted);
  color: var(--color-secondary);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
  line-height: 1.4;
}

/* 底部状态 */
.project-card__foot {
  display: flex;
  align-items: center;
  margin-top: auto;
}

.project-card__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
}

.project-card__status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

/* ============ 更多项目小卡片 ============ */
.project-card--more {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-5);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  transition:
    border-color var(--transition-base),
    box-shadow var(--transition-base);
}

.project-card--more:hover {
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-hover);
}

.project-card__more-name {
  color: var(--color-heading);
  font-size: var(--text-base);
  font-weight: var(--weight-medium);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color var(--transition-base);
}

.project-card--more:hover .project-card__more-name {
  color: var(--color-accent);
}

.project-card__more-icon {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  color: var(--color-muted);
  transition: color var(--transition-base);
}

.project-card--more:hover .project-card__more-icon {
  color: var(--color-accent);
}

@media (max-width: 520px) {
  .project-card--featured {
    padding: var(--space-5);
  }
}
</style>
