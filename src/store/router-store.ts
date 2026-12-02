import { makeAutoObservable } from "mobx";
import { makeLoggable } from "mobx-log";
import { persist } from "../lib/persist";
import { soundStore } from "./sound-store";

type Screen = "rules" | "start-modal" | "game" | "finish" | "settings";

class RouterStore {
  screen: Screen = "start-modal";
  hasSeenRules = false;

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
    makeLoggable(this);
    persist(this, { name: "RouterStore", fields: ["hasSeenRules"] });
    if (this.isFirstVisit) {
      this.screen = "rules";
    }
  }

  get isFirstVisit() {
    return !this.hasSeenRules;
  }

  navigate(screen: Screen) {
    this.screen = screen;
  }

  openSettings() {
    soundStore.play("open");
    this.screen = "settings";
  }

  closeSettings() {
    soundStore.play("close");
    this.screen = "start-modal";
  }

  openRules() {
    soundStore.play("open");
    this.screen = "rules";
  }

  closeRules() {
    soundStore.play("close");
    this.hasSeenRules = true;
    this.screen = "start-modal";
  }
}

export const routerStore = new RouterStore();
