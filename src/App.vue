<template>
  <n-config-provider :theme="darkTheme" :theme-overrides="themeOverrides">
    <n-message-provider>
      <n-loading-bar-provider>
        <SiteShell />
      </n-loading-bar-provider>
    </n-message-provider>
  </n-config-provider>
</template>

<script setup>
import { darkTheme } from 'naive-ui'
import SiteShell from '@/layouts/SiteShell.vue'

const themeOverrides = {
  common: {
    primaryColor: '#5eead4',
    primaryColorHover: '#7dd3fc',
    primaryColorPressed: '#2dd4bf',
    bodyColor: '#070b14',
    cardColor: 'rgba(15, 23, 42, 0.72)',
    borderColor: 'rgba(148, 163, 184, 0.18)',
    textColorBase: '#e5edf7',
    textColor1: '#f8fafc',
    textColor2: '#cbd5e1',
    textColor3: '#94a3b8'
  },
  Card: {
    borderRadius: '8px',
    color: 'rgba(15, 23, 42, 0.68)'
  },
  Button: {
    borderRadiusMedium: '8px'
  },
  Tag: {
    borderRadius: '6px'
  }
}
</script>
