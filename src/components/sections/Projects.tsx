"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { matchesFilter, projectFilters, projects } from "@/data/projects";
import { site } from "@/data/site";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Select } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Pup, PupFace } from "@/components/fun/Pup";
import { useDebounce } from "@/hooks/useDebounce";
import { cn, spring } from "@/lib/utils";

type Sort = "featured" | "az";

const filterIds = projectFilters.map((f) => f.id);
const defaultFilter = projectFilters[0].id;
const t = site.projects;

export function Projects() {
  const [filter, setFilter] = useState<string>(defaultFilter);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");
  const [hydrated, setHydrated] = useState(false);
  const q = useDebounce(query.trim().toLowerCase(), 250);
  const searchRef = useRef<HTMLInputElement>(null);

  // Read the initial state from the URL (?filter=mobile&q=stripe&sort=az).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const f = params.get("filter");
    if (f && filterIds.includes(f)) setFilter(f);
    const qs = params.get("q");
    if (qs) setQuery(qs);
    if (params.get("sort") === "az") setSort("az");
    setHydrated(true);
  }, []);

  // Keep the URL in sync so filtered views are shareable. Only on the home page:
  // while a project modal is open the URL belongs to the modal route.
  useEffect(() => {
    if (!hydrated || window.location.pathname !== "/") return;
    const params = new URLSearchParams(window.location.search);
    const set = (k: string, v: string | null) => (v ? params.set(k, v) : params.delete(k));
    set("filter", filter === defaultFilter ? null : filter);
    set("q", q || null);
    set("sort", sort === "az" ? "az" : null);
    const search = params.toString();
    const next = `${window.location.pathname}${search ? `?${search}` : ""}${window.location.hash}`;
    if (next !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.replaceState(window.history.state, "", next);
    }
  }, [filter, q, sort, hydrated]);

  const visible = useMemo(() => {
    const list = projects.filter((p) => {
      if (!matchesFilter(p, filter)) return false;
      if (!q) return true;
      const hay = [p.title, p.tagline, ...p.tags, ...p.stack].join(" ").toLowerCase();
      return hay.includes(q);
    });
    if (sort === "az") return [...list].sort((a, b) => a.title.localeCompare(b.title));
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [filter, q, sort]);

  const reset = () => {
    setFilter(defaultFilter);
    setQuery("");
    searchRef.current?.focus();
  };

  return (
    <Section id="projects" labelledBy="projects-title" className="overflow-hidden pb-40 md:pb-44">
      <SectionHeading
        id="projects-title"
        {...site.sections.projects}
      />

      {/* Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter projects" className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <div className="flex gap-1 rounded-full border border-border bg-surface p-1">
            {projectFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
                  filter === f.id ? "text-on-primary" : "text-muted hover:text-text",
                )}
              >
                {filter === f.id && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-primary" transition={spring} />}
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative sm:w-64">
            <label htmlFor="project-search" className="sr-only">
              {t.searchLabel}
            </label>
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              ref={searchRef}
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="h-11 w-full rounded-full border border-border bg-surface pr-10 pl-10 text-sm text-text placeholder:text-muted focus:border-primary focus:ring-4 focus:ring-primary/20 focus:outline-none focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-text"
                aria-label="Clear search"
              >
                <X className="size-4" aria-hidden />
              </button>
            )}
          </div>
          <div className="sm:w-44">
            <label htmlFor="project-sort" className="sr-only">
              {t.sortLabel}
            </label>
            <Select id="project-sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-11 rounded-full text-sm">
              {t.sortOptions.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </Select>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length === 0 ? "No projects found" : `Showing ${visible.length} project${visible.length === 1 ? "" : "s"}`}
      </p>

      <LayoutGroup>
        <motion.ul layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>

      <AnimatePresence>
        {visible.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mx-auto flex max-w-md flex-col items-center py-10 text-center"
          >
            <div className="animate-sniff w-32">
              <PupFace className="w-full" />
            </div>
            <p className="font-display mt-6 text-2xl font-semibold">{t.emptyTitle}</p>
            <p className="mt-2 text-muted">Nothing matches “{query || projectFilters.find((f) => f.id === filter)?.label}” yet.</p>
            <Button variant="secondary" className="mt-6" onClick={reset}>
              {t.emptyCta}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <Pup className="right-6 md:right-16" />
    </Section>
  );
}
