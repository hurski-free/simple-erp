<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';

import { useUserStore } from '../stores/user.store';
// import i18n, { LOCALES, changePreferredLocale } from '../i18n';
import router from '../router';

import { AuthApi } from '../api/AuthApi';

interface MenuItem {
  label: string;
  icon: string;
  to: string;
  tabIndex: number;

  subItems?: MenuItem[];
}

const userStore = useUserStore();
const route = useRoute();

const menuItems = computed<MenuItem[]>(() => {
  return [
    {
      label: 'Dashboard',
      icon: '/menu/dashboard',
      to: '/dashboard',
      tabIndex: 1,
    },
    {
      label: 'Orders',
      icon: '/menu/orders',
      to: '/orders',
      tabIndex: 2,
    },
    {
      label: 'Handbooks',
      icon: '/menu/handbooks',
      to: '',
      tabIndex: 3,

      subItems: [
      {
        label: 'Categories',
        icon: '/menu/categories',
        to: '/categories',
        tabIndex: 4,
      },
      {
        label: 'Tags',
        icon: '/menu/tags',
        to: '/tags',
        tabIndex: 5,
      },
      ],
    }
  ];
});

const signOutTabIndex = computed(() => {
  return menuItems.value.reduce((acc, item) => {
    return acc + (item.subItems?.length ?? 0) + 1;
  }, 0);
});

async function signOut() {
  try {
    await AuthApi.signOut();

    // if the route requires authentication, redirect to home page
    if (route.meta.requiresAuth) {
      router.push('/');
    }
  } catch (error) {
    // ignore error
  } finally {
    userStore.signOut();
  }
}
</script>

<template>
  <div class="layout">
    <div class="sidebar">
      <div class="logo">ERP</div>

      <nav class="nav">
        <template v-for="item in menuItems" :key="item.tabIndex">
          <Expand v-if="item.subItems" :title="item.label" :expanded="true" headerClass="nav__link">
            <div class="nav__sub-items">
              <template v-for="subItem in item.subItems" :key="subItem.tabIndex">
                <router-link
                  class="nav__link"
                  :to="subItem.to"
                  :tabindex="subItem.tabIndex"
                >
                  <span>{{ subItem.label }}</span>
                  <SvgIcon :path="subItem.icon" />
                </router-link>
              </template>
            </div>
          </Expand>
          <router-link
            v-else
            class="nav__link"
            :to="item.to"
            :tabindex="item.tabIndex"
          >
            <span>{{ item.label }}</span>
            <SvgIcon :path="item.icon" />
          </router-link>

        </template>
      </nav>

      <div class="sidebar-footer">
        <div @click="signOut" :tabindex="signOutTabIndex">
          <SvgIcon :path="'/menu/sign-out'" class="cursor-pointer" size="lg" />
        </div>
      </div>
    </div>
    <div class="content">
      <router-view></router-view>
    </div>
  </div>
</template>

<style lang="scss">
@use '../styles/tokens/_color.scss' as *;

.layout {
  display: flex;
  height: 100vh;
  overflow-y: hidden;
}

.sidebar {
  display: flex;
  flex-direction: column;

  position: relative;
}

.logo {
  padding: 0.5rem;
  font-size: 1.5rem;
  font-weight: bold;
}

.sidebar-footer {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
}

.nav {
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  scrollbar-gutter: stable;

  &__link {
    text-decoration: none;
    color: var(--text-color);

    padding: 0.25rem 0.5rem;

    transition: color 0.4s ease-in-out, background-color 0.4s ease-in-out;

    &:hover {
      color: $primary;
      background-color: #e9fcff;
    }
  }

  &__sub-items {
    display: flex;
    flex-direction: column;
  }
}

.router-link-exact-active {
  color: $primary;
  background-color: #e9fcff;
}

.content {
  flex: 1;
  padding: 0 0.5rem;
}
</style>