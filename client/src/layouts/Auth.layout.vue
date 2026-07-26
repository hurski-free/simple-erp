<script setup lang="ts">

import ArrowIcon from '@/assets/icons/arrow.svg';
import i18n, { LOCALES, changePreferredLocale } from '../i18n';

const starCount = 15;
const stars = Array.from({ length: starCount }, (_, index) => {
  const horizontalPosition = 45 + Math.random() * 50; // 45-95%
  const verticalPosition = Math.random() * 85 + 5; // 5-90%
  const size = 3 + Math.random() * 3; // 3-6px

  return {
    id: `star-${index}}`,
    style: {
      left: `${horizontalPosition}%`,
      top: `${verticalPosition}%`,
      width: `${size}px`,
      height: `${size}px`,
    },
  };
});

</script>

<template>
  <div class="auth-layout">
    <div class="auth-stars">
      <div class="star" v-for="(star) in stars" :key="star.id" :style="star.style"></div>
    </div>
    <div class="auth-left-part">
      <div class="auth-left-part-container">
        <div class="auth-left-part-form">
          <router-view></router-view>
        </div>
  
        <router-link to="/" class="auth-left-part-form-back">
          <ArrowIcon class="back-icon" />
          <span class="aml-md">{{ $t('auth.back') }}</span>
        </router-link>
      </div>
    </div>
    <div class="auth-right-part">
      <img src="/auth-img.svg" alt="">
    </div>

    <div class="locale-selector apa-xs" style="top: 2px!important; left: 2px!important;">
      <space-select v-model="i18n.global.locale.value" :options="[...LOCALES]" size="xs" @update:modelValue="changePreferredLocale" />
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '../styles/mixins/_media' as *;
@use '../styles/tokens/_color' as *;

.auth-layout {
  display: flex;
  flex-direction: row;
  height: 100vh;
  position: relative;

  .auth-stars {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;

    .star {
      position: absolute;
      background-color: white;
      border-radius: 50%;
      opacity: 0.8;
    }
  }

  .auth-left-part {
    width: 100%;
    display: flex;
    justify-content: center;
    position: relative;
    z-index: 1;

    @include respond-to('md') {
      width: 75%;
    }

    @include respond-to('lg') {
      width: 50%;
    }

    &-container {
      display: flex;
      align-items: center;
      width: fit-content;
      position: relative;
      height: 100%;
    }

    &-form {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    &-form-back {
      text-decoration: none;
      color: $white;
      position: absolute;
      bottom: 14px;
      left: 0;
      display: flex;
      flex-direction: row;
      align-items: center;
      cursor: pointer;

      @include respond-to('sm') {
        bottom: 18px;
      }

      @include respond-to('md') {
        bottom: 22px;
      }

      @include respond-to('lg') {
        bottom: 26px;
      }

      @include respond-to('xl') {
        bottom: 30px;
      }
    }

    .back-icon {
      width: 16px;
      height: 16px;
    }

    @include respond-to('sm') {
      .back-icon {
        width: 20px;
        height: 20px;
      }
    }

    @include respond-to('md') {
      .back-icon {
        width: 24px;
        height: 24px;
      }
    }

    @include respond-to('lg') {
      .back-icon {
        width: 28px;
        height: 28px;
      }
    }

    @include respond-to('xl') {
      .back-icon {
        width: 32px;
        height: 32px;
      }
    }
  }

  .auth-right-part {
    display: none;
    position: relative;
    z-index: 1;

    @include respond-to('md') {
      width: 50%;
      display: flex;
      align-items: center;
    }

    img {
      width: 75%;
      transform: translateY(10%);
    }
  }
}

</style>