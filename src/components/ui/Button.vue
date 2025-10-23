<template>
  <button :class="classes" v-bind="$attrs"><slot /></button>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps({
  variant: { type: String, default: "default" },
  size: { type: String, default: "default" },
  class: { type: String, default: "" },
});

const classes = computed(() => {
  // Minimal mapping; full CVA porting left for later
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium";
  const variantCls =
    props.variant === "outline"
      ? "border bg-background"
      : "bg-primary text-white";
  const sizeCls = props.size === "sm" ? "h-8 px-3" : "h-9 px-4";
  return cn(base, variantCls, sizeCls, props.class);
});
</script>
