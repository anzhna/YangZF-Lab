<template>
  <n-config-provider :theme="null" :theme-overrides="themeOverrides">
    <n-message-provider>
      <n-loading-bar-provider>
        <SiteShell />
      </n-loading-bar-provider>
    </n-message-provider>
  </n-config-provider>
</template>

<script setup>
import SiteShell from '@/layouts/SiteShell.vue'

const themeOverrides = {
  common: {
    primaryColor: '#2563EB',
    primaryColorHover: '#1D4ED8',
    primaryColorPressed: '#1E40AF',
    primaryColorSuppl: '#2563EB',
    bodyColor: '#FFFFFF',
    cardColor: '#FFFFFF',
    modalColor: '#FFFFFF',
    popoverColor: '#FFFFFF',
    borderColor: '#E5E7EB',
    dividerColor: '#E5E7EB',
    textColorBase: '#111111',
    textColor1: '#111111',
    textColor2: '#666666',
    textColor3: '#9CA3AF',
    borderRadius: '8px',
    borderRadiusSmall: '6px',
    fontFamily:
      '"Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',
    fontWeight: '400',
    fontSize: '14px'
  },
  Card: {
    color: '#FFFFFF',
    colorModal: '#FFFFFF',
    borderRadius: '8px',
    borderColor: '#E5E7EB'
  },
  Button: {
    borderRadiusMedium: '8px',
    borderRadiusLarge: '8px',
    fontWeight: '500'
  },
  Tag: {
    borderRadius: '6px',
    fontWeightStrong: '500'
  },
  Input: {
    borderRadius: '8px',
    border: '1px solid #E5E7EB',
    borderHover: '1px solid #9CA3AF',
    borderFocus: '1px solid #2563EB',
    boxShadowFocus: '0 0 0 2px rgba(37, 99, 235, 0.12)'
  },
  Select: {
    peers: {
      InternalSelection: {
        borderRadius: '8px',
        border: '1px solid #E5E7EB',
        borderHover: '1px solid #9CA3AF',
        borderFocus: '1px solid #2563EB',
        borderActive: '1px solid #2563EB',
        boxShadowFocus: '0 0 0 2px rgba(37, 99, 235, 0.12)',
        boxShadowActive: '0 0 0 2px rgba(37, 99, 235, 0.12)'
      }
    }
  },
  Empty: {
    textColor: '#9CA3AF'
  }
}
</script>
