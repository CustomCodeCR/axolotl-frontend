<script setup lang="ts">
const props = withDefaults(defineProps<{ padded?: boolean; hoverable?: boolean }>(), {
  padded: true,
  hoverable: false,
})
</script>

<template>
  <section
    :class="[
      'rounded-2xl border border-slate-200 bg-white shadow-[0_10px_30px_-15px_rgba(0,0,0,0.15)]',
      hoverable ? 'transition hover:shadow-[0_18px_38px_-12px_rgba(0,0,0,0.25)]' : ''
    ]"
  >
    <header v-if="$slots.header" class="border-b border-slate-200 px-5 py-4">
      <slot name="header" />
    </header>

    <div :class="padded ? 'px-5 py-5' : ''">
      <slot />
    </div>

    <footer v-if="$slots.footer" class="border-t border-slate-200 px-5 py-4">
      <slot name="footer" />
    </footer>
  </section>
</template>
