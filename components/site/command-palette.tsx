"use client";

import { useState } from "react";
import { ArrowUpRight, Languages, Mail, Search } from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
} from "@ui-sdk/react/command";
import {
  Dialog,
  DialogBackdrop,
  DialogContent,
  DialogShortcut,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";
import { email, projects, projectTitle } from "./content";
import { dictionaries, homePath, type Locale } from "./i18n";

const linked = projects.filter((p) => p.url);

export function CommandPalette({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const t = dictionaries[locale].palette;
  const other: Locale = locale === "en" ? "fr" : "en";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger shortcut="mod+k" className="dl-kbd" aria-label={t.trigger.replace("…", "")}>
        <Search aria-hidden="true" size={14} />
        <span>{t.trigger}</span>
        <DialogShortcut className="dl-kbd-key" />
      </DialogTrigger>
      <DialogBackdrop className="dl-backdrop" />
      <DialogContent className="dl-palette">
        <DialogTitle className="dl-sr">{t.title}</DialogTitle>
        <Command
          onAction={(value) => {
            setOpen(false);
            if (value === "email") {
              void navigator.clipboard?.writeText(email);
              return;
            }
            if (value === "language") {
              window.location.href = homePath[other];
              return;
            }
            const project = linked.find((p) => p.id === value);
            if (project?.url) {
              window.open(project.url, "_blank", "noopener");
              return;
            }
            document.getElementById(value)?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <div className="dl-palette-input">
            <Search aria-hidden="true" size={16} />
            <CommandInput
              aria-label={t.inputLabel}
              placeholder={t.placeholder}
            />
          </div>
          <CommandEmpty className="dl-palette-empty">{t.empty}</CommandEmpty>
          <CommandList className="dl-palette-list">
            <CommandGroup>
              <CommandGroupLabel>{t.projects}</CommandGroupLabel>
              {linked.map((p) => (
                <CommandItem key={p.id} value={p.id} keywords={[p.title, projectTitle(p, locale)]}>
                  <span>{projectTitle(p, locale)}</span>
                  <ArrowUpRight aria-hidden="true" size={14} />
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup>
              <CommandGroupLabel>{t.goTo}</CommandGroupLabel>
              <CommandItem value="work">{dictionaries[locale].work.title}</CommandItem>
              <CommandItem value="contact">{dictionaries[locale].contact.label}</CommandItem>
            </CommandGroup>
            <CommandGroup>
              <CommandGroupLabel>{t.actions}</CommandGroupLabel>
              <CommandItem value="email" keywords={["copy", "mail", "copier", "courriel"]}>
                <span>{t.copyEmail}</span>
                <Mail aria-hidden="true" size={14} />
              </CommandItem>
              <CommandItem
                value="language"
                keywords={["language", "langue", "english", "français", "french", "anglais"]}
              >
                <span lang={other}>{t.switchLanguage}</span>
                <Languages aria-hidden="true" size={14} />
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
