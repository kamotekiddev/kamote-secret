"use client";

import { ColorModeScript } from "@chakra-ui/react";
import { COLOR_MODE_KEY } from "./theme";

/** Sets dark mode before first paint so the graphite ground never flashes white. */
const ColorModeBoot = () => <ColorModeScript initialColorMode="dark" storageKey={COLOR_MODE_KEY} />;

export default ColorModeBoot;
