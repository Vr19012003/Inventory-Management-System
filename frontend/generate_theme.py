import json
import colorsys

colors = {
  "surface-dim": "#cbdbf5",
  "inverse-surface": "#213145",
  "on-secondary-container": "#00714d",
  "on-background": "#0b1c30",
  "tertiary-container": "#885500",
  "on-tertiary-fixed-variant": "#653e00",
  "on-tertiary-container": "#ffd4a4",
  "surface-container-lowest": "#ffffff",
  "tertiary-fixed-dim": "#ffb95f",
  "outline": "#777587",
  "surface-container-highest": "#d3e4fe",
  "background": "#f8f9ff",
  "surface-container-high": "#dce9ff",
  "tertiary-fixed": "#ffddb8",
  "on-primary-fixed-variant": "#3323cc",
  "inverse-primary": "#c3c0ff",
  "surface": "#f8f9ff",
  "surface-container": "#e5eeff",
  "surface-bright": "#f8f9ff",
  "tertiary": "#684000",
  "on-surface-variant": "#464555",
  "on-secondary-fixed-variant": "#005236",
  "on-error-container": "#93000a",
  "on-error": "#ffffff",
  "error": "#ba1a1a",
  "secondary-fixed": "#6ffbbe",
  "inverse-on-surface": "#eaf1ff",
  "surface-container-low": "#eff4ff",
  "surface-variant": "#d3e4fe",
  "on-primary-container": "#dad7ff",
  "surface-tint": "#4d44e3",
  "secondary-fixed-dim": "#4edea3",
  "on-primary-fixed": "#0f0069",
  "on-secondary-fixed": "#002113",
  "on-tertiary": "#ffffff",
  "primary-fixed": "#e2dfff",
  "on-primary": "#ffffff",
  "primary-fixed-dim": "#c3c0ff",
  "secondary-container": "#6cf8bb",
  "on-secondary": "#ffffff",
  "primary": "#3525cd",
  "primary-container": "#4f46e5",
  "on-surface": "#0b1c30",
  "on-tertiary-fixed": "#2a1700",
  "outline-variant": "#c7c4d8",
  "error-container": "#ffdad6",
  "secondary": "#006c49"
}

def hex_to_hsl(hex_color):
    hex_color = hex_color.lstrip('#')
    if len(hex_color) != 6:
        return 0, 0, 0
    r, g, b = tuple(int(hex_color[i:i+2], 16) for i in (0, 2, 4))
    return colorsys.rgb_to_hls(r/255.0, g/255.0, b/255.0)

def hsl_to_hex(h, l, s):
    r, g, b = colorsys.hls_to_rgb(h, l, s)
    return "#{:02x}{:02x}{:02x}".format(int(r*255), int(g*255), int(b*255))

def invert_lightness(hex_color):
    h, l, s = hex_to_hsl(hex_color)
    # Simple inversion: 1.0 - l
    # To keep extreme blacks/whites slightly visible
    new_l = 1.0 - l
    # Shift slightly to avoid pure black/white
    if new_l < 0.05: new_l = 0.05
    if new_l > 0.95: new_l = 0.95
    return hsl_to_hex(h, new_l, s)

root_vars = []
dark_vars = []
tailwind_colors = []

for name, hex_val in colors.items():
    root_vars.append(f"  --color-{name}: {hex_val};")
    dark_vars.append(f"  --color-{name}: {invert_lightness(hex_val)};")
    tailwind_colors.append(f'        "{name}": "var(--color-{name})",')

print(":root {")
print("\n".join(root_vars))
print("}")
print()
print(".dark {")
print("\n".join(dark_vars))
print("}")
print()
print("tailwind colors:")
print("\n".join(tailwind_colors))
