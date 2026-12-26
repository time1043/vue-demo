# 1. Ready, Set, Code!

44 min

## 1.1 Introduction and Project Over-Vue

00:02:59

- Vue.js Master Class 2024 Edition
- The most comprehensive and in-depth course
- A feature-rich Product Management App

1. Composition API
2. Typescript

```vue
<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import type { Ref } from 'vue'
</script>
```

- EX - For Developers

1. Automated Routing
2. Auto Imports
3. Vue Dev Tools
4. Linting
5. Auto Formatting

- UX - For User

1. CRUD Operations
2. Solid Auth Systems
3. Formkit Forms
4. Supabase Integration
5. Dynamic Interactions
6. Data Visualization
7. Analytics (GA4, GTM, Sentry)

## 1.2 Learning Environment Intro

00:03:15

- Subtitle script
- Commenting section

## 1.3 Prerequisites and Initial Environment

00:05:21

- Terminal
- NodeJS NVM
- Chrome Vue Devtool
- VSCode

## 1.4 Scaffolding a Lightning-Fast Vue.js 3 App with Vite

00:03:31

- https://vuejs.org/guide/quick-start.html
- https://github.com/vuejs/create-vue

## 1.5 Powering Up VS Code P1: Vue.js 3 Official Extension

00:05:15

## 1.6 Powering Up VS Code P2: Eslint for Vue.js 3

00:11:09

## 1.7 Powering Up VS Code P3: Prettier for Vue.js 3

00:05:39

## 1.8 Git Basics for Every Developer

00:07:11

# 2. Project Structure and Routing

38 min

## 2.1 Navigating the Project Directories and Boilerplate Cleanup

00:07:36

## 2.2 Setting Up Vue Router and Navigation with Router Link

00:07:30

- https://router.vuejs.org/guide/

```vue
// vue router link vs a tag // with reloading the page (chrome devtool network
card)
<a href="https://www.google.com">Go to Google</a>

// Single page application experience // This allows Vue Router to change the
URL without reloading the page // registered globally:
https://vuejs.org/guide/components/registration.html#global-registration
<RouterLink to="/about">About Us</RouterLink>
```

## 2.3 Lazy Load Routes with Vite’s Dynamic Imports in Vue Router

00:02:17

```ts
import HomeView from '@/pages/home.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView, // 1️⃣
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../pages/about.vue'), // 2️⃣
    },
  ],
})

export default router
```

## 2.4 Create Dynamic Routes with Wildcards in Vue Router

00:04:18

- https://router.vuejs.org/guide/essentials/dynamic-matching.html#Reacting-to-Params-Changes

## 2.5 Catch All Undefined Routes and Create 404 Not Found Page in Vue Router

00:05:08

- https://router.vuejs.org/guide/essentials/dynamic-matching.html#Catch-all-404-Not-found-Route

## 2.6 Set Up Auto Routes in Vue Router with TypeScript Support

00:05:57

- https://nuxt.com/docs/4.x/directory-structure/app/pages#dynamic-routes
- https://www.npmjs.com/package/vite-plugin-pages
- https://github.com/posva/unplugin-vue-router archived 🙅
- https://somuchthings.tistory.com/382
- https://uvr.esm.is/introduction
- https://uvr.esm.is/guide/typescript#automatically-typed-useroute
- https://uvr.esm.is/guide/extending-routes#sfc-route-custom-block 🎉
- https://router.vuejs.org/file-based-routing/ ✅

## 2.7 Refactor Vue.js Codebase for File-Based Routing

00:05:39

- https://router.vuejs.org/file-based-routing/file-based-routing.html#Dynamic-Routes
- https://router.vuejs.org/file-based-routing/file-based-routing.html#Catch-all-404-Not-found-route

# 3. Bootstrap the App Backend with Supabase

1 hr

## 3.1 Supabase: The Perfect Backend for Vue.js Frontend

00:02:36

- https://supabase.com/

## 3.2 Integrate Supabase and Connect with Vue.js

00:06:05

- https://supabase.com/docs/reference/javascript/installing

## 3.3 Secure Secret App Data with Vite Environment Variables

00:07:29

## 3.4 Use Supabase UI to Create Tables and Rows

00:05:06

## 3.5 Use Supabase SQL Editor to Create Tables and Rows

00:05:42

```sql
DROP TYPE IF EXISTS current_status;

DROP TABLE IF EXISTS projects;

CREATE TYPE current_status AS ENUM ('in-progress', 'completed');

CREATE TABLE projects (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    status current_status DEFAULT 'in-progress' NOT NULL,
    collaborators TEXT ARRAY DEFAULT ARRAY[]::VARCHAR[] NOT NULL
);

INSERT INTO projects (name, slug) VALUES ('Project 1', 'project-1');
```

## 3.6 Use Supabase CLI in Vue.js and Connect to the Remote Project

00:05:07

- https://supabase.com/docs/guides/local-development?queryGroups=package-manager&package-manager=pnpm
- https://supabase.com/docs/reference/cli/supabase-init

## 3.7 Create Supabase Database Migration Files in Vue.js

00:04:41

- https://supabase.com/docs/reference/cli/supabase-migration

## 3.8 Getting Started with Fakerjs

00:04:57

- https://fakerjs.dev/

## 3.9 Set Up Supabase JavaScript Client in Node Environment

00:05:24

## 3.10 Seeding the Supabase Remote Database with Fakerjs

00:06:05

## 3.11 Insert Bulk Entries Into Supabase Database

00:02:57

## 3.12 Query Supabase from Vue.js Script Setup

00:05:20

## 3.13 Use Immediately Invoked Function Expression in Script Setup

00:03:07

## 3.14 Introduction to Vue.js Reactivity System and Using Refs

00:05:22

## 3.15 Provide TypeScript Type Definitions for Refs in Vue.js Script Setup

00:03:48

## 3.16 Add TypeScript Support to Supabase in Vue.js

00:06:38

## 3.17 Create a New Page for Tasks with Database Migration, Seed and Types

00:07:54

# 4. Adding UI Elegance with Style

3 hrs

## 4.1 Getting Started with Shadcn UI and Vue.js

00:06:38

## 4.2 Prepare the Vue App Layout with TailwindCSS

00:06:00

## 4.3 Utilize Shadcn Input and Dropdown Components

00:05:52

## 4.4 Use Lucide Icons with Iconify and Vue.js

00:03:50

## 4.5 Iconify Icon Web Component in Vue.js

00:06:19

## 4.6 Create a Sidebar and Organize Code with Vue Components

00:04:54

## 4.7 Extract a Reusable Vue Component for Sidebar Links

00:06:57

## 4.8 Configure Vue Router Active Links with TailwindCSS

00:03:38

## 4.9 Create Layout Vue.js Component

00:04:50

## 4.10 Build a Vue.js Data Table Component with Shadcn and TanStack

00:06:24

## 4.11 Customize the Data Table Implementation for Our Vue.js App

00:06:13

## 4.12 Create a Data Table for the Projects Page

00:04:03

## 4.13 Make the Data Table Cells Clickable with RouterLink

00:06:58

## 4.14 Exploring Alternative Ways to Integrate Shadcn and TanStack DataTable

00:09:16

# 5. Refactoring The Project Architecture for Scalability

4 hrs

## 5.1 Integrate unplugin-auto-import with Vue and Vite

00:07:13

## 5.2 Configure unplugin-auto-import for unplugin-vue-router

00:05:06

## 5.3 Implement Components Auto Importing Feature in Vue.js 3

00:06:39

## 5.4 Use Vue.js Suspense Component to Handle Async Dependencies

00:06:24

## 5.5 Enhance Vue Router with Suspense for Async Components

00:06:53

## 5.6 Dynamic Page Titles with Pinia

00:09:10

## 5.7 Retrieve Project Details for Tasks: Querying Nested Database Tables

00:04:12

## 5.8 Handle Complex Supabase Queries

00:06:07

## 5.9 Cleaning Time P1: Separating Supabase Queries and Types

00:05:13

## 5.10 Cleaning Time P2: Separating Column Definitions

00:03:12

## 5.11 Fetch the Data for the Individual Project Page

00:07:14

## 5.12 Use the Vue Watch API to Update Pinia Store with the Project Name

00:03:49

## 5.13 Make the Project Page Template Dynamic

00:05:21

## 5.14 Exercise: Create Dynamic Indvidual Task Page

00:07:03

# 6. The Perfect Technique for Global Error Handling

51 min

## 6.1 Intro: Why Error Handling Matters for Developers and Users

00:05:28

## 6.2 Create Global Error Handler in Vue.js with Pinia and Vue Router

00:05:34

## 6.3 Adjust the Error Page for Custom Errors

00:07:43

## 6.4 Adjust the Error Page for Supabase Errors

00:10:08

## 6.5 Adjust the Error Page for Native JavaScript Errors

00:03:27

## 6.6 Handle Uncaught JavaScript Errors in Vue.js with onErrorCaptured Hook

00:04:25

## 6.7 Use Props and Vue.js Deep Pseudo-class to Create a Dev Error Component

00:05:10

## 6.8 Create an Error Page for the Production Server

00:05:26

## 6.9 Use defineAsyncComponent to Conditionally Render the Appropriate Error Page

00:04:18

# 7. Authentication System with Supabase and State Management

2 hrs

## 7.1 Set Up Vue.js and Supabase for Seamless Auth Integration

00:05:32

## 7.2 Use v-model to Collect Form Data Values

00:04:29

## 7.3 Register new Users with Supabase Auth and Vue.js

00:05:30

## 7.4 Automatically Generate User Profiles on Registration

00:03:33

## 7.5 Login Users with Supabase Auth and Vue.js

00:04:37

## 7.6 Quick Cleanup for the Login and Register Pages

00:06:06

## 7.7 Set Up Auth Store and Integrate It with Utility Functions

00:05:42

## 7.8 Fetch the User Profile and Update the Auth Store

00:06:13

## 7.9 Retrieve the Auth Session using Supabase Client

00:05:08

## 7.10 Create a Vue Router Guard to Validate the Supabase Auth Session

00:02:52

## 7.11 Manage v-for loops with v-if in Vue.js Using Filters

00:08:21

## 7.12 Use the Vue.js Template Special Element with v-for Loops

00:03:55

## 7.13 Emit Custom Events from Child to Parent in Vue.js

00:07:22

## 7.14 Overcome Challenges of Using Pinia Stores in External Files

00:07:08

## 7.15 Watch for Supabase Auth changes and Update Auth Store

00:05:24

## 7.16 Protect Routes with Navigation Guards

00:05:51

## 7.17 Wait for Pinia Store Updates Before Navigating

00:04:25

## 7.18 Changes to Default Email Provider in Supabase

00:05:42

## 7.19 Handle Supabase Server Auth Errors

00:05:45

## 7.20 Create a Composable for Handling Form Errors

00:05:20

## 7.21 Implement Realtime Form Validation

00:09:49

## 7.22 Use watchDebounced from VueUse

00:05:07

## 7.23 TypeScript Mapping and Generics

00:05:32

# 8. CRUD Operations

7 hrs

## 8.1 Create Dynamic User Profiles

00:07:03

## 8.2 Using Pinia for Efficient Data Loading and Caching

00:06:27

## 8.3 Use useMemoize from VueUse to Optimize Pinia Loader Functions

00:03:20

## 8.4 Implement Stale While Revalidate with Pinia and useMemoize

00:06:07

## 8.5 Update Stale Data with Fresh Data

00:03:17

## 8.6 Set Up Eslint 9 with Flat Config in Vue.js

00:08:22

## 8.7 Create a Vue.js Composable for Projects Collaborators

00:07:20

## 8.8 Fetch and Collect Collaborators Across All Projects

00:09:28

## 8.9 Use Vue.js Render Functions to Render Collaborators

00:04:46

## 8.10 Load the Collaborators Without Impacting Page Loading Speed

00:05:03

## 8.11 Reuse the Pinia Loader to Load Single Project

00:06:15

## 8.12 Make the Pinia Loader Cache Invalidation Logic Reusable

00:07:00

## 8.13 Fix a Little Bug with the Project Title Watcher

00:02:39

## 8.14 Create Text Field Component with defineModel

00:04:09

## 8.15 Emit Custom Events on Input Blur

00:03:10

## 8.16 Update Project Title in the Database

00:06:21

## 8.17 Create a Toggle Component for the Project Status

00:06:00

## 8.18 Update the Project Status in the Database

00:05:40

## 8.19 Use Vue.js Props Destructure to Assign Default Values for Props

00:04:05

## 8.20 Reuse the useCollab Composable in the Project Page

00:07:09

## 8.21 Use defineModel with Textarea and Adjust the Database Schema

00:04:07

## 8.22 It's Showtime: Apply Your Skills to Tasks!

00:02:44

## 8.23 Add Tasks and Projects From Anywhere in the App

00:07:11

## 8.24 How to Install and Use FormKit in Vue.js 3

00:05:24

## 8.25 Create a Form for Tasks using FormKit

00:05:08

## 8.26 Fetch the Select Fields Options from the Database

00:06:07

## 8.27 Validate and Create Tasks

00:05:51

## 8.28 Delete Tasks

00:08:45

# 9. Wrapping Up

37 min

## 9.1 Render the Appropriate Layout

00:03:25

## 9.2 Implement Global State with Composables

00:09:47

## 9.3 Use Vue.js Provide and Inject with TypeScript

00:05:17

## 9.4 Combine RouterView and Suspense with the Vue Transition Component

00:06:54

## 9.5 Add Dark Mode Toggle in Vue With useDark from VueUse

00:05:54

## 9.6 Use Vue Meta to Set Dynamic Title and Meta Data

00:04:08

## 9.7 Finished? Not Really—We’re Just Warming Up!

00:01:56
