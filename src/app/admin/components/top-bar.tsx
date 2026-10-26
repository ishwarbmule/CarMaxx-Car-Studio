"use client";

import { LogOut, Volume2, VolumeX } from "lucide-react";
import { BrandLogo } from "@/components/carmaxx/logo";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/**
 * Sticky app top bar — brand, alarm sound toggle, logout (menu).
 */
export function TopBar({
  soundOn,
  onToggleSound,
  onLogout,
}: {
  soundOn: boolean;
  onToggleSound: () => void;
  onLogout: () => void;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-lg">
      <div
        className="mx-auto flex h-14 w-full max-w-md items-center gap-2 px-4"
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <BrandLogo className="h-7 w-auto" />
        <span className="rounded-md border border-border bg-card px-1.5 py-0.5 text-[10px] font-bold tracking-widest text-muted-foreground">
          ADMIN
        </span>
        <div className="flex-1" />
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSound}
          aria-label={soundOn ? "Mute booking alarm sound" : "Unmute booking alarm sound"}
          aria-pressed={soundOn}
          className="h-11 w-11 rounded-xl text-muted-foreground hover:text-foreground"
        >
          {soundOn ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Account menu"
              className="h-11 w-11 rounded-xl text-muted-foreground hover:text-foreground"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44 rounded-xl border-border bg-popover">
            <DropdownMenuItem onClick={onLogout} className="text-[13px]">
              <LogOut className="mr-2 h-4 w-4" /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
