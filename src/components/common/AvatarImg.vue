<template>
  <img
    :src="avatarSrc"
    :alt="alt || name || 'User Avatar'"
    class="avatar-img"
    :class="customClass"
    @error="handleError"
  />
</template>

<script setup>
import { computed, ref } from 'vue';
import { getUserAvatar, generateInitialsAvatar } from '@/constants/roles.js';

const props = defineProps({
  user: {
    type: [Object, String],
    default: null
  },
  name: {
    type: String,
    default: ''
  },
  src: {
    type: String,
    default: ''
  },
  alt: {
    type: String,
    default: ''
  },
  customClass: {
    type: [String, Object, Array],
    default: ''
  }
});

const fallback = ref(false);

const avatarSrc = computed(() => {
  if (fallback.value) {
    return generateInitialsAvatar(props.name || (typeof props.user === 'string' ? props.user : props.user?.name) || 'User');
  }
  if (props.src) return props.src;
  if (props.user) return getUserAvatar(props.user);
  if (props.name) return getUserAvatar(props.name);
  return getUserAvatar('Customer');
});

function handleError() {
  fallback.value = true;
}
</script>

<style scoped>
.avatar-img {
  display: inline-block;
  object-fit: cover;
  border-radius: 50%;
}
</style>
