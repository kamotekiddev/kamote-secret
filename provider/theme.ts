import { extendTheme, type ThemeConfig } from "@chakra-ui/react";

/** Separate from Chakra's default key, which old sessions left set to "light". */
export const COLOR_MODE_KEY = "secukey-color-mode";

const config: ThemeConfig = {
  initialColorMode: "dark",
  useSystemColorMode: false,
};

// Graphite: panels divided by hairline seams, one sage accent,
// state colours (amber = unlocked, red = destructive) only where they mean something.
const colors = {
  graphite: {
    ground: "#1B1D21",
    panel: "#202328",
    raised: "#2A2D33",
    hover: "#262A30",
    seam: "#2F3238",
    seamStrong: "#3A3E45",
    text: "#E6E8EB",
    muted: "#A0A5AD",
    faint: "#878D96",
  },
  sage: {
    50: "#EEF8F2",
    100: "#D3EEDF",
    200: "#B3E1C8",
    300: "#97D4B3",
    400: "#7CC4A0",
    500: "#62AE89",
    600: "#4C8F6F",
    700: "#3A6F56",
    800: "#28503E",
    900: "#14261D",
  },
  amber: {
    300: "#F0C185",
    400: "#E5A452",
    900: "#3A2C17",
    border: "#5A4526",
  },
  danger: {
    300: "#EE9BA1",
    400: "#E06C75",
    border: "#6B3439",
    bg: "#2E1D20",
  },
};

const fonts = {
  heading: "var(--font-geist-sans), system-ui, sans-serif",
  body: "var(--font-geist-sans), system-ui, sans-serif",
  mono: "var(--font-geist-mono), ui-monospace, monospace",
};

const focusRing = {
  boxShadow: "none",
  outline: "2px solid #7CC4A0",
  outlineOffset: "2px",
};

const theme = extendTheme({
  config,
  colors,
  fonts,
  radii: { sm: "4px", md: "6px", lg: "8px" },
  shadows: { outline: "0 0 0 2px #7CC4A0" },
  styles: {
    global: {
      "html, body": {
        bg: "graphite.ground",
        color: "graphite.text",
        fontFeatureSettings: '"tnum" 1',
        WebkitFontSmoothing: "antialiased",
      },
      "::selection": { bg: "sage.800", color: "graphite.text" },
      "*": { scrollbarWidth: "thin", scrollbarColor: "#3A3E45 transparent" },
      "*::-webkit-scrollbar": { width: "10px", height: "10px" },
      "*::-webkit-scrollbar-thumb": {
        background: "#3A3E45",
        borderRadius: "10px",
        border: "3px solid transparent",
        backgroundClip: "content-box",
      },
      "*::placeholder": { color: "graphite.faint" },
      ":focus-visible": focusRing,
      "@media (prefers-reduced-motion: reduce)": {
        "*, *::before, *::after": { animationDuration: "1ms !important", transitionDuration: "1ms !important" },
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: 500,
        borderRadius: "md",
        _focusVisible: focusRing,
      },
      sizes: {
        md: { h: "40px", fontSize: "sm", px: 4 },
        sm: { h: "32px", fontSize: "13px", px: 3 },
      },
      variants: {
        primary: {
          bg: "sage.400",
          color: "sage.900",
          fontWeight: 600,
          _hover: { bg: "sage.300", _disabled: { bg: "sage.400" } },
          _active: { bg: "sage.500" },
        },
        secondary: {
          bg: "graphite.raised",
          color: "graphite.text",
          border: "1px solid",
          borderColor: "graphite.seamStrong",
          _hover: { bg: "#33373E" },
          _active: { bg: "graphite.seam" },
        },
        ghost: {
          color: "graphite.muted",
          _hover: { bg: "graphite.hover", color: "graphite.text" },
          _active: { bg: "graphite.raised" },
        },
        danger: {
          bg: "transparent",
          color: "danger.300",
          border: "1px solid",
          borderColor: "danger.border",
          _hover: { bg: "danger.bg" },
          _focusVisible: { ...focusRing, outlineColor: "#E06C75", bg: "danger.bg" },
        },
        dangerSolid: {
          bg: "danger.400",
          color: "#1B1D21",
          fontWeight: 600,
          _hover: { bg: "danger.300", _disabled: { bg: "danger.400" } },
        },
        link: {
          color: "sage.400",
          fontWeight: 500,
          _hover: { color: "sage.300", textDecoration: "underline", textUnderlineOffset: "3px" },
        },
      },
      defaultProps: { variant: "secondary" },
    },
    Input: {
      variants: {
        graphite: {
          field: {
            bg: "graphite.ground",
            border: "1px solid",
            borderColor: "graphite.seamStrong",
            color: "graphite.text",
            borderRadius: "md",
            _hover: { borderColor: "#4A4F57" },
            _focusVisible: { borderColor: "sage.400", boxShadow: "0 0 0 1px #7CC4A0", outline: "none" },
            _invalid: { borderColor: "danger.400", boxShadow: "0 0 0 1px #E06C75" },
          },
        },
      },
      defaultProps: { variant: "graphite" },
    },
    Textarea: {
      variants: {
        graphite: {
          bg: "graphite.ground",
          border: "1px solid",
          borderColor: "graphite.seamStrong",
          borderRadius: "md",
          _hover: { borderColor: "#4A4F57" },
          _focusVisible: { borderColor: "sage.400", boxShadow: "0 0 0 1px #7CC4A0", outline: "none" },
          _invalid: { borderColor: "danger.400", boxShadow: "0 0 0 1px #E06C75" },
        },
      },
      defaultProps: { variant: "graphite" },
    },
    FormLabel: {
      baseStyle: { fontSize: "13px", fontWeight: 500, color: "graphite.muted", mb: 1.5 },
    },
    FormError: {
      baseStyle: { text: { color: "danger.300", fontSize: "13px" } },
    },
    Form: {
      baseStyle: {
        requiredIndicator: { color: "danger.300" },
        helperText: { color: "graphite.muted", fontSize: "13px" },
      },
    },
    Modal: {
      baseStyle: {
        overlay: { bg: "rgba(10, 11, 13, 0.72)" },
        dialog: {
          bg: "graphite.panel",
          border: "1px solid",
          borderColor: "graphite.seam",
          borderRadius: "lg",
          boxShadow: "0 24px 48px -16px rgba(0,0,0,.6)",
          mx: 4,
        },
        header: { fontSize: "lg", fontWeight: 600, pb: 2 },
        body: { color: "graphite.text" },
        footer: { gap: 2 },
        closeButton: { color: "graphite.muted", _hover: { bg: "graphite.hover" } },
      },
    },
    Menu: {
      baseStyle: {
        list: {
          bg: "graphite.raised",
          border: "1px solid",
          borderColor: "graphite.seamStrong",
          borderRadius: "lg",
          boxShadow: "0 16px 32px -12px rgba(0,0,0,.6)",
          py: 1,
          minW: "200px",
        },
        item: {
          bg: "transparent",
          fontSize: "sm",
          color: "graphite.text",
          px: 3,
          py: 2,
          _hover: { bg: "#33373E" },
          _focus: { bg: "#33373E" },
        },
        divider: { borderColor: "graphite.seamStrong", my: 1 },
      },
    },
    Skeleton: {
      baseStyle: {
        borderRadius: "md",
        "--skeleton-start-color": "#24272C",
        "--skeleton-end-color": "#2F3238",
      },
    },
    Alert: {
      variants: {
        subtle: (props: { status?: string }) => {
          const tone =
            props.status === "error"
              ? "#E06C75"
              : props.status === "success"
              ? "#7CC4A0"
              : props.status === "warning"
              ? "#E5A452"
              : "#A0A5AD";
          return {
            container: {
              bg: "graphite.raised",
              border: "1px solid",
              borderColor: "graphite.seamStrong",
              borderRadius: "lg",
              color: "graphite.text",
            },
            icon: { color: tone },
            title: { fontWeight: 600 },
            description: { color: "graphite.muted" },
          };
        },
      },
    },
    Avatar: {
      baseStyle: { container: { bg: "graphite.raised", color: "graphite.text" } },
    },
    Tooltip: {
      baseStyle: { bg: "graphite.raised", color: "graphite.text", border: "1px solid", borderColor: "graphite.seamStrong", borderRadius: "md", fontSize: "12px" },
    },
  },
});

export default theme;
