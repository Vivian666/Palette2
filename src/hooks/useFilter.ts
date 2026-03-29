import { useState, useMemo, useCallback } from 'react';
import { Palette, SortOption, FilterState } from '../types/palette';

export const useFilter = (palettes: Palette[]) => {
  const [filterState, setFilterState] = useState<FilterState>({
    searchQuery: '',
    sortBy: 'popular',
    selectedTags: ['all'],
  });

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    palettes.forEach((p) => p.tags.forEach((t) => tags.add(t)));
    return Array.from(tags).sort();
  }, [palettes]);

  const filteredAndSortedPalettes = useMemo(() => {
    let result = [...palettes];

    if (filterState.searchQuery) {
      const query = filterState.searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.tags.some((t) => t.toLowerCase().includes(query)) ||
          p.colors.some((c) => c.toLowerCase().includes(query))
      );
    }

    if (filterState.selectedTags.length > 0 && !filterState.selectedTags.includes('all')) {
      result = result.filter((p) =>
        filterState.selectedTags.some((tag) => p.tags.includes(tag))
      );
    }

    switch (filterState.sortBy) {
      case 'popular':
        result.sort((a, b) => b.likes - a.likes);
        break;
      case 'newest':
        result.sort((a, b) => parseInt(b.id) - parseInt(a.id));
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [palettes, filterState]);

  const setSearchQuery = useCallback((query: string) => {
    setFilterState((prev) => ({ ...prev, searchQuery: query }));
  }, []);

  const setSortBy = useCallback((sortBy: SortOption) => {
    setFilterState((prev) => ({ ...prev, sortBy }));
  }, []);

  const toggleTag = useCallback((tag: string) => {
    setFilterState((prev) => {
      let selectedTags = [...prev.selectedTags];
      
      if (tag === 'all') {
        // If "all" is selected, deselect all other tags
        if (selectedTags.includes('all')) {
          selectedTags = [];
        } else {
          selectedTags = ['all'];
        }
      } else {
        // For other tags, toggle normally
        if (selectedTags.includes(tag)) {
          selectedTags = selectedTags.filter((t) => t !== tag);
        } else {
          selectedTags = [...selectedTags, tag];
        }
        // If "all" was selected and we select another tag, remove "all"
        if (selectedTags.includes('all') && selectedTags.length > 1) {
          selectedTags = selectedTags.filter((t) => t !== 'all');
        }
      }
      
      return { ...prev, selectedTags };
    });
  }, []);

  const clearFilters = useCallback(() => {
    setFilterState({
      searchQuery: '',
      sortBy: 'popular',
      selectedTags: ['all'],
    });
  }, []);

  return {
    filterState,
    allTags,
    filteredAndSortedPalettes,
    setSearchQuery,
    setSortBy,
    toggleTag,
    clearFilters,
  };
};
