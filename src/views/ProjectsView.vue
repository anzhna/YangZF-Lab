<template>
  <section class="section-shell projects-page">
    <PageHeader
      eyebrow="Project Lab"
      title="Projects"
      description="还上线的项目可以直接点击进入，剩下的都已经下线了。"
    />

    <div class="project-toolbar reveal">
      <n-input v-model:value="keyword" placeholder="搜索项目、技术栈或亮点" clearable>
        <template #prefix>
          <n-icon :component="SearchOutline" />
        </template>
      </n-input>
      <n-select v-model:value="selectedTech" :options="techOptions" clearable placeholder="按技术筛选" />
    </div>

    <div class="project-grid">
      <ProjectCard v-for="project in filteredProjects" :key="project.title" :project="project" />
    </div>

    <n-empty v-if="filteredProjects.length === 0" class="empty-state" description="没有匹配的项目" />
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { SearchOutline } from '@vicons/ionicons5'
import PageHeader from '@/components/common/PageHeader.vue'
import ProjectCard from '@/components/project/ProjectCard.vue'
import projects from '@/data/projects.json'

const keyword = ref('')
const selectedTech = ref(null)

const techOptions = computed(() => {
  const techSet = new Set(projects.flatMap((project) => project.tech))
  return Array.from(techSet)
    .sort((a, b) => a.localeCompare(b))
    .map((tech) => ({ label: tech, value: tech }))
})

const filteredProjects = computed(() => {
  const normalizedKeyword = keyword.value.trim().toLowerCase()

  return projects.filter((project) => {
    const matchesTech = selectedTech.value ? project.tech.includes(selectedTech.value) : true
    const searchable = [
      project.title,
      project.desc,
      ...project.tech,
      ...project.highlights
    ]
      .join(' ')
      .toLowerCase()

    return matchesTech && (!normalizedKeyword || searchable.includes(normalizedKeyword))
  })
})
</script>

<style scoped>
.projects-page {
  padding-bottom: 88px;
}

.project-toolbar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(220px, 280px);
  gap: 14px;
  margin: 34px 0 24px;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.empty-state {
  margin-top: 72px;
}

@media (max-width: 1120px) {
  .project-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .project-toolbar,
  .project-grid {
    grid-template-columns: 1fr;
  }
}
</style>
