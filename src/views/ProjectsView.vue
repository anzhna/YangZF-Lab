<template>
  <section class="section-shell projects-page section-padding">
    <PageHeader
      :title="projectsConfig.title"
      :description="projectsConfig.description"
    />

    <!-- ============ 核心项目 ============ -->
    <section v-if="featuredProjects.length" class="projects-section">
      <header class="projects-section__head reveal">
        <h2 class="projects-section__title">{{ projectsConfig.featured.title }}</h2>
        <p class="projects-section__desc">{{ projectsConfig.featured.desc }}</p>
      </header>

      <div class="featured-grid">
        <ProjectCard
          v-for="project in featuredProjects"
          :key="project.name"
          :project="project"
          variant="featured"
          class="reveal"
        />
      </div>
    </section>

    <!-- ============ 更多项目 ============ -->
    <section v-if="moreProjects.length" class="projects-section">
      <header class="projects-section__head reveal">
        <h2 class="projects-section__title">{{ projectsConfig.more.title }}</h2>
        <p class="projects-section__desc">{{ projectsConfig.more.desc }}</p>
      </header>

      <div class="more-grid">
        <ProjectCard
          v-for="project in moreProjects"
          :key="project.name"
          :project="project"
          variant="more"
          class="reveal"
        />
      </div>
    </section>
  </section>
</template>

<script setup>
import PageHeader from '@/components/common/PageHeader.vue'
import ProjectCard from '@/components/project/ProjectCard.vue'
import { projects, projectsConfig } from '@/config/projects'

// 仅展示 visible 为 true 的项目
const visibleProjects = projects.filter((p) => p.visible)

// 核心项目
const featuredProjects = visibleProjects.filter((p) => p.featured)

// 更多项目:只要有 name 就展示,有 github 才可跳转
const moreProjects = visibleProjects.filter((p) => !p.featured && p.name)
</script>

<style scoped>
.projects-page {
  display: flex;
  flex-direction: column;
  gap: var(--space-10);
  padding-top: 0;
}

/* 减少页面顶部留白,让大标题更快进入视野 */
.projects-page :deep(.page-header) {
  padding-top: var(--space-6);
}

.projects-section {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.projects-section__head {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.projects-section__title {
  margin: 0;
  color: var(--color-heading);
  font-size: var(--text-xl);
  font-weight: var(--weight-semibold);
  letter-spacing: -0.01em;
}

.projects-section__desc {
  margin: 0;
  color: var(--color-muted);
  font-size: var(--text-sm);
}

/* 核心项目:3 列大卡片 */
.featured-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-5);
}

/* 更多项目:4~5 列小卡片 */
.more-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-3);
}

@media (max-width: 1120px) {
  .featured-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .more-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .featured-grid,
  .more-grid {
    grid-template-columns: 1fr;
  }
}
</style>
