"use client";

import { useEffect, useState } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/react/tooltip";
import { dictionaries, type Locale } from "./i18n";

function montrealTime() {
  return new Date().toLocaleTimeString("en-GB", {
    timeZone: "America/Toronto",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function MontrealClock({ locale }: { locale: Locale }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(montrealTime());
    const id = setInterval(() => setTime(montrealTime()), 10_000);
    return () => clearInterval(id);
  }, []);

  return (
    <Tooltip>
      <TooltipTrigger className="dl-time">{time ?? "--:--"}</TooltipTrigger>
      <TooltipContent className="dl-tip">
        {dictionaries[locale].clock.tip}
      </TooltipContent>
    </Tooltip>
  );
}
