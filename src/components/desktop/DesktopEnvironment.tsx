"use client";

import { useOsStore } from "@/store/osStore";
import BootSequence from "./BootSequence";
import Desktop from "./Desktop";
import { useEffect } from "react";

export default function DesktopEnvironment() {
  const { isBooting, isBooted } = useOsStore();

  if (isBooting) {
    return <BootSequence />;
  }

  if (isBooted) {
    return <Desktop />;
  }

  return null;
}
