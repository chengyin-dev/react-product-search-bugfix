# React Product Search Bug Fix

A small React project focused on debugging and fixing stale state issues in a product search feature.

## Project Goal

This project was created as a debugging case study.

The goal was to:
- build a React product search feature
- reproduce a realistic stale state bug
- debug the issue
- identify the root cause
- implement a cleaner fix

---

## The Bug

The original implementation stored filtered products inside component state and updated them using `useEffect`.

Because the effect dependency array was incorrect, the filtered results became stale and did not update when the search input changed.

### Broken Behavior

- Search input updated correctly
- Product list failed to refresh properly
- UI displayed stale results

---

## Root Cause

The filtering logic depended on the `search` value, but the `useEffect` only ran once during initial render.

This caused the filtered product state to become unsynchronized from the current search input.

---

## Fix Applied

The unnecessary filtered state was removed.

Instead of synchronizing separate state with `useEffect`, the filtered product list is now derived directly from the current search value during render.

This simplified the logic and removed the stale state issue.

---

## Skills Demonstrated

- React fundamentals
- useState
- useEffect debugging
- State synchronization debugging
- Derived state vs stored state
- Debugging stale UI issues
- Frontend problem solving

---

## Screenshots

### Broken Search Behavior

![Broken Search Behavior](./portfolio-assets/02-broken-search-filter.png)

### Fixed Search Behavior

![Fixed Search Behavior](./portfolio-assets/03-fixed-search-filter-mac.png)
![Fixed Search Behavior](./portfolio-assets/03-fixed-search-filter-iphone.png)

---

## Tech Used

- React
- JavaScript
- CSS
- Vite

---

## Run Locally

```bash
npm install
npm run dev
```